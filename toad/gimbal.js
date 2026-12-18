// 3D views of the TOAD gimbal.
//
// media/toad-gimbal.glb is the MVP5 Onshape assembly, simplified for the web and
// re-rigged as a joint chain: link0 > joint1 (shoulder) > joint2 (elbow) > joint3 (wrist).
// Every joint at 0 deg is the rest pose: wrist axis level, lens pointing straight ahead (+Z).

import {
  Scene, OrthographicCamera, WebGLRenderer, Vector2, Vector3, Box3,
  Mesh, MeshLambertMaterial, MeshBasicMaterial, LineBasicMaterial, HemisphereLight, DirectionalLight,
  Raycaster, DoubleSide, BackSide, OrbitControls, GLTFLoader, MeshoptDecoder,
  LineSegments2, LineSegmentsGeometry, LineMaterial,
} from './lib/three.bundle.js';

const MODEL = new URL('./media/toad-gimbal.glb', import.meta.url).href;

// One colour per joint, used everywhere on the page. Keep in step with styles.css.
const JOINTS = [
  { color: 0xa60c21, label: 'Shoulder' },
  { color: 0xe3a500, label: 'Elbow' },
  { color: 0x1f6fb5, label: 'Wrist' },
];

const SHADED = {
  structure: 0xdadee1, motor: 0x50575e, encoder: 0x3b4147, pcb: 0x3f7fc4, magnet: 0xb9c0c6,
  hardware: 0xa9b1b8, camera: 0x79828b, glass: 0xbcd6e4,
  rotor1: JOINTS[0].color, rotor2: JOINTS[1].color, rotor3: JOINTS[2].color,
};

// What the part readout calls each node in the model.
const NAMES = {
  'Base housing': 'Base housing',
  'M1 encoder': 'Shoulder encoder', 'M1 stator': 'Shoulder stator (GM5208)', 'M1 rotor': 'Shoulder rotor (GM5208)',
  'M1 motor plate': 'Shoulder motor plate', 'M1 bracket': 'Shoulder bracket', 'M1 screws': 'Shoulder stator screws',
  'Arm 1': 'Arm 1, shoulder to elbow',
  'M2 encoder': 'Elbow encoder', 'M2 stator': 'Elbow stator (GM5208)', 'M2 rotor': 'Elbow rotor (GM5208)',
  'M2 motor plate': 'Elbow motor plate', 'M2 bracket': 'Elbow bracket',
  'M2 stator screws': 'Elbow stator screws', 'M2 rotor screws': 'Elbow rotor screws',
  'Arm 2': 'Arm 2, elbow to wrist',
  'M3 encoder': 'Wrist encoder board (AS5600)', 'M3 stator': 'Wrist stator (FIT1036)', 'M3 rotor': 'Wrist rotor (FIT1036)',
  'M3 magnets': 'Wrist rotor magnets', 'M3 bearings': 'Wrist bearings', 'M3 mounting plate': 'Wrist mounting plate',
  'M3 bracket': 'Wrist bracket', 'M3 stator screws': 'Wrist stator screws', 'M3 rotor screws': 'Wrist rotor screws',
  'Arm 3': 'Arm 3, wrist to camera', 'Camera sliders': 'Camera mount sliders', 'Camera bolt': 'Camera mounting bolt',
  'Camera': 'Camera body', 'Lens': 'Lens',
};

// Exploded view: how far each part or joint slides at 100 %, in metres.
const E = [0, Math.SQRT1_2, Math.SQRT1_2]; // elbow axis
const along = (v, mm) => v.map((c) => (c * mm) / 1000);
const sum = (...vs) => [0, 1, 2].map((i) => vs.reduce((t, v) => t + v[i], 0));
const up = (mm) => [0, mm / 1000, 0];
const side = (mm) => [mm / 1000, 0, 0];
const ARM1 = up(66);
const ARM2 = along(E, 62);
const ARM3 = side(62);
const EXPLODE = {
  'M1 screws': up(14), 'M1 encoder': up(26), 'M1 stator': up(42),
  joint1: up(56), 'M1 motor plate': up(20), 'M1 bracket': up(40), 'Arm 1': ARM1,
  'M2 stator screws': sum(ARM1, along(E, -20)), 'M2 encoder': sum(ARM1, along(E, 16)), 'M2 stator': sum(ARM1, along(E, 32)),
  joint2: sum(ARM1, along(E, 48)), 'M2 rotor screws': along(E, 12), 'M2 motor plate': along(E, 24), 'M2 bracket': along(E, 42),
  'Arm 2': ARM2, 'M3 stator screws': sum(ARM2, side(-34)), 'M3 encoder': sum(ARM2, side(-22)), 'M3 stator': ARM2,
  joint3: sum(ARM2, side(26)), 'M3 bearings': side(-12), 'M3 magnets': side(-6), 'M3 rotor screws': side(16),
  'M3 mounting plate': side(22), 'M3 bracket': side(42), 'Arm 3': ARM3,
  'Camera sliders': sum(ARM3, up(-24)), 'Camera bolt': sum(ARM3, up(-60)), 'Camera': sum(ARM3, up(48)), 'Lens': sum(ARM3, up(48), [0, 0, 0.05]),
};

const INK = 0x1d2226;

let modelPromise;
function loadModel() {
  modelPromise ??= new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync(MODEL).then((g) => g.scene);
  return modelPromise;
}

const rad = (d) => (d * Math.PI) / 180;
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

// GLTFLoader turns "Arm 1" into "Arm_1" for node names; undo that.
const nodeName = (n) => n.name.replace(/_/g, ' ');

class GimbalView {
  constructor(host, source, { direction, fit = 0.2, axes = false }) {
    this.host = host;
    this.fit = fit;
    this.renderer = new WebGLRenderer({ alpha: true, antialias: true });
    this.renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    this.canvas = this.renderer.domElement;
    this.scene = new Scene();
    this.scene.add(new HemisphereLight(0xffffff, 0xaab2b9, 2.1));
    const key = new DirectionalLight(0xffffff, 1.7);
    key.position.set(0.5, 1, 0.9);
    this.scene.add(key);

    this.camera = new OrthographicCamera(-1, 1, 1, -1, -1, 3);
    this.model = source.clone(true);
    this.scene.add(this.model);

    this.joints = [null, null, null];
    this.angles = [0, 0, 0];
    this.moving = []; // nodes that slide in the exploded view
    this.meshes = [];
    this.materials = {};
    this.labels = [];
    this.explode = 0;
    this.style = 'shaded';
    this.index();
    this.model.updateMatrixWorld(true);
    this.center = new Box3().setFromObject(this.model).getCenter(new Vector3());
    this.slideParts(1);
    this.model.updateMatrixWorld(true);
    this.spread = new Box3().setFromObject(this.model).getCenter(new Vector3()).sub(this.center);
    this.slideParts(0);
    this.model.updateMatrixWorld(true);
    if (axes) this.addAxes();

    this.target = this.center.clone();
    this.look(direction);
    host.append(this.canvas);
    host.classList.add('is-live');
    new ResizeObserver(() => this.resize()).observe(host);
    this.resize();
  }

  index() {
    // Feature edges, nudged toward the viewer so they win against the faces they sit on.
    const edge = new LineBasicMaterial({ color: INK });
    edge.onBeforeCompile = (s) => {
      s.vertexShader = s.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\ngl_Position.z -= 0.0002;');
    };
    // Silhouettes: back faces grown outward by a fixed number of pixels, in ink.
    this.size = { value: new Vector2(1, 1) };
    const outline = new MeshBasicMaterial({ color: INK, side: BackSide });
    outline.onBeforeCompile = (s) => {
      s.uniforms.viewSize = this.size;
      s.vertexShader = `uniform vec2 viewSize;\n${s.vertexShader}`.replace('#include <project_vertex>',
        '#include <project_vertex>\ngl_Position.xy += normalize(normalMatrix * normal).xy * 2.2 / viewSize;');
    };
    const solids = [];
    this.model.traverse((n) => {
      const name = nodeName(n);
      const j = /^joint([123])$/.exec(name);
      if (j) this.joints[j[1] - 1] = n;
      if (EXPLODE[name] && !n.userData.home) {
        n.userData.home = n.position.clone();
        n.userData.slide = new Vector3(...EXPLODE[name]);
        this.moving.push(n);
      }
      if (n.isLineSegments) n.material = edge;
      else if (n.isMesh) {
        const key = n.material.name;
        this.materials[key] ??= { shaded: null, line: null };
        const set = this.materials[key];
        set.shaded ??= new MeshLambertMaterial({ color: SHADED[key] ?? 0xcccccc, side: DoubleSide });
        set.line ??= new MeshBasicMaterial({ color: key.startsWith('rotor') ? SHADED[key] : 0xffffff, side: DoubleSide });
        n.material = set.shaded;
        n.userData.set = set;
        let p = n;
        while (p && !NAMES[nodeName(p)]) p = p.parent;
        n.userData.part = p ? nodeName(p) : '';
        this.meshes.push(n);
        if (key !== 'hardware' && key !== 'magnet') solids.push(n);
      }
    });
    for (const n of solids) n.add(new Mesh(n.geometry, outline));
  }

  // Dash-dot centrelines, as on a drawing. Each sits in the joint's parent so it
  // stays put while its own joint turns, and moves with the joints below it.
  addAxes() {
    const dirs = [new Vector3(0, 1, 0), new Vector3(...E), new Vector3(1, 0, 0)];
    const spans = [[-0.31, 0.06], [-0.2, 0.06], [-0.18, 0.12]];
    this.axisLines = this.joints.map((joint, i) => {
      const pts = [];
      const [a, b] = spans[i];
      for (let s = a; s < b; s += 0.02) {
        for (const [p, q] of [[s, s + 0.011], [s + 0.014, s + 0.017]]) {
          pts.push(...dirs[i].clone().multiplyScalar(p).toArray(), ...dirs[i].clone().multiplyScalar(Math.min(q, b)).toArray());
        }
      }
      const mat = new LineMaterial({ color: JOINTS[i].color, linewidth: 2, depthTest: false, transparent: true });
      const line = new LineSegments2(new LineSegmentsGeometry().setPositions(pts), mat);
      line.renderOrder = 10;
      joint.parent.add(line);
      line.position.copy(joint.position);
      const tag = document.createElement('span');
      tag.className = `axis-tag joint-${i + 1}`;
      tag.textContent = JOINTS[i].label;
      this.host.append(tag);
      this.labels.push({ tag, line, at: dirs[i].clone().multiplyScalar(a) });
      return line;
    });
  }

  look([x, y, z]) {
    this.camera.position.copy(this.target).add(new Vector3(x, y, z).normalize());
    this.camera.up.set(0, 1, 0);
    this.camera.lookAt(this.target);
    this.camera.updateMatrixWorld();
  }

  setAngle(i, deg) {
    this.angles[i] = deg;
    this.joints[i].quaternion.setFromAxisAngle(
      [new Vector3(0, 1, 0), new Vector3(...E), new Vector3(1, 0, 0)][i], rad(deg));
    this.draw();
  }

  slideParts(t) {
    for (const n of this.moving) n.position.copy(n.userData.home).addScaledVector(n.userData.slide, t);
  }

  // 0 = assembled, 1 = fully exploded. The camera slides and widens to keep it all in frame.
  setExplode(t) {
    this.slideParts(t);
    this.axisLines?.forEach((l, i) => l.position.copy(this.joints[i].position));
    const shift = this.spread.clone().multiplyScalar(t - this.explode);
    this.target.add(shift);
    this.camera.position.add(shift);
    this.explode = t;
    this.resize();
  }

  setStyle(style) {
    this.style = style;
    for (const m of this.meshes) m.material = m.userData.set[style];
    this.draw();
  }

  showCamera(on) {
    this.model.traverse((n) => { if (nodeName(n) === 'Camera' || nodeName(n) === 'Lens') n.visible = on; });
    for (const m of this.meshes) if (['Camera', 'Lens'].includes(m.userData.part)) m.visible = on;
    this.draw();
  }

  resize() {
    const w = this.host.clientWidth;
    const h = this.host.clientHeight;
    if (!w || !h) return;
    this.renderer.setSize(w, h);
    this.size.value.set(w, h);
    const half = this.fit * (1 + 0.55 * this.explode) * Math.max(1, (h / w) * 0.95);
    Object.assign(this.camera, { left: (-half * w) / h, right: (half * w) / h, top: half, bottom: -half });
    this.camera.updateProjectionMatrix();
    this.draw();
  }

  draw() {
    if (this.queued) return;
    this.queued = true;
    requestAnimationFrame(() => { this.queued = false; this.render(); });
  }

  render() {
    this.axisLines?.forEach((l) => l.material.resolution.set(this.host.clientWidth, this.host.clientHeight));
    this.renderer.render(this.scene, this.camera);
    const w = this.host.clientWidth;
    const h = this.host.clientHeight;
    for (const { tag, line, at } of this.labels) {
      const p = line.localToWorld(at.clone()).project(this.camera);
      const x = clamp((p.x * 0.5 + 0.5) * w, 8, w - tag.offsetWidth - 8);
      const y = clamp((-p.y * 0.5 + 0.5) * h, 8, h - tag.offsetHeight - 8);
      tag.style.transform = `translate(${Math.round(x)}px, ${Math.round(y)}px)`;
    }
  }
}

// ---------------------------------------------------------------- hero: follow the pointer

function follow(view, root) {
  const area = view.host;
  const reticle = root.querySelector('.reticle');
  let delay = 160;
  let samples = [];
  let inside = false;
  let pan = 0;
  let tilt = 0;
  let last = 0;
  let running = false;
  const pivot = new Vector3(0, 0.1955, -0.0356); // where the three axes nearly meet
  const right = new Vector3();
  const upv = new Vector3();
  const back = new Vector3();

  root.querySelectorAll('input[name="delay"]').forEach((r) => {
    if (r.checked) delay = +r.value;
    r.addEventListener('change', () => { delay = +r.value; });
  });

  const push = (e) => {
    const b = area.getBoundingClientRect();
    samples.push({ t: performance.now(), x: e.clientX - b.left, y: e.clientY - b.top });
    inside = true;
    start();
  };
  area.addEventListener('pointermove', push);
  area.addEventListener('pointerdown', push);
  area.addEventListener('pointerleave', () => { inside = false; });

  function start() {
    if (running) return;
    running = true;
    last = performance.now();
    requestAnimationFrame(step);
  }

  function step(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    while (samples.length > 1 && samples[1].t <= now - delay) samples.shift();
    const seen = samples[0] && samples[0].t <= now - delay ? samples[0] : null;

    let wantPan = 0;
    let wantTilt = 0;
    if (seen && inside) {
      const w = area.clientWidth;
      const h = area.clientHeight;
      view.camera.matrixWorld.extractBasis(right, upv, back);
      const scale = (view.camera.right - view.camera.left) / w;
      const c = pivot.clone().project(view.camera);
      const dx = (seen.x - (c.x * 0.5 + 0.5) * w) * scale;
      const dy = -(seen.y - (-c.y * 0.5 + 0.5) * h) * scale;
      const aim = new Vector3().addScaledVector(right, dx).addScaledVector(upv, dy).addScaledVector(back, 0.32);
      wantPan = clamp((Math.atan2(aim.x, aim.z) * 180) / Math.PI, -75, 75);
      wantTilt = clamp((-Math.atan2(aim.y, Math.hypot(aim.x, aim.z)) * 180) / Math.PI, -30, 30);
      reticle.style.transform = `translate(${seen.x}px, ${seen.y}px)`;
    }
    reticle.classList.toggle('is-on', Boolean(seen && inside));

    const k = 1 - Math.exp(-dt * 14);
    pan += (wantPan - pan) * k;
    tilt += (wantTilt - tilt) * k;
    view.setAngle(0, pan);
    view.setAngle(2, tilt);

    const settled = Math.abs(wantPan - pan) < 0.05 && Math.abs(wantTilt - tilt) < 0.05;
    const pending = inside && samples.length > 1;
    const waiting = inside && !seen && samples.length;
    if (settled && !pending && !waiting) {
      running = false;
      if (!inside) samples = [];
      return;
    }
    requestAnimationFrame(step);
  }
}

// ---------------------------------------------------------------- mechanical: inspect the CAD

const VIEWS = { angled: [0.85, 0.5, 1], front: [0, 0, 1], side: [-1, 0, 0], top: [0, 1, 0.0001] };

function inspect(view, root) {
  const controls = new OrbitControls(view.camera, view.canvas);
  view.target = controls.target.copy(view.target); // one shared target, so exploding can move it
  controls.enableZoom = false;
  controls.enablePan = false;
  controls.enableDamping = false;
  controls.addEventListener('change', () => view.draw());
  view.canvas.style.touchAction = 'pan-y'; // leave vertical swipes to the page

  const $ = (s) => root.querySelector(s);
  const all = (s) => [...root.querySelectorAll(s)];
  const sliders = all('input[data-joint]');
  const explode = $('input[data-explode]');

  const show = (input, unit) => { input.parentElement.querySelector('output').textContent = `${input.value}${unit}`; };
  const applyJoint = (s) => { view.setAngle(+s.dataset.joint, +s.value); show(s, '°'); };
  const applyExplode = () => { view.setExplode(explode.value / 100); show(explode, '%'); };
  const setView = (name) => {
    view.look(VIEWS[name]);
    controls.update();
    view.draw();
    all('button[data-view]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.view === name)));
  };

  sliders.forEach((s) => s.addEventListener('input', () => applyJoint(s)));
  explode.addEventListener('input', applyExplode);
  all('button[data-view]').forEach((b) => b.addEventListener('click', () => setView(b.dataset.view)));
  controls.addEventListener('start', () => all('button[data-view]').forEach((b) => b.setAttribute('aria-pressed', 'false')));
  all('button[data-zoom]').forEach((b) => b.addEventListener('click', () => {
    view.camera.zoom = clamp(view.camera.zoom * (b.dataset.zoom === 'in' ? 1.25 : 0.8), 0.6, 5);
    view.camera.updateProjectionMatrix();
    view.draw();
  }));
  const drawing = $('input[data-drawing]');
  const body = $('input[data-camera]');
  drawing.addEventListener('change', () => view.setStyle(drawing.checked ? 'line' : 'shaded'));
  body.addEventListener('change', () => view.showCamera(body.checked));

  $('button[data-reset]').addEventListener('click', () => {
    sliders.forEach((s) => { s.value = 0; applyJoint(s); });
    explode.value = 0;
    applyExplode();
    view.camera.zoom = 1;
    view.camera.updateProjectionMatrix();
    drawing.checked = false; view.setStyle('shaded');
    body.checked = true; view.showCamera(true);
    setView('angled');
  });

  // Name the part under the pointer.
  const readout = $('.part-name');
  const idle = readout.textContent;
  const ray = new Raycaster();
  let pending = null;
  view.canvas.addEventListener('pointermove', (e) => {
    if (e.buttons) return;
    const first = !pending;
    pending = e;
    if (!first) return;
    requestAnimationFrame(() => {
      const b = view.canvas.getBoundingClientRect();
      ray.setFromCamera(new Vector2(((pending.clientX - b.left) / b.width) * 2 - 1, 1 - ((pending.clientY - b.top) / b.height) * 2), view.camera);
      pending = null;
      const hit = ray.intersectObjects(view.meshes.filter((m) => m.visible), false)[0];
      readout.textContent = hit ? NAMES[hit.object.userData.part] ?? idle : idle;
    });
  });
  view.canvas.addEventListener('pointerleave', () => { readout.textContent = idle; });

  setView('angled');

  // Browsers restore form values on reload, so start from whatever the inputs say.
  sliders.forEach(applyJoint);
  applyExplode();
  view.setStyle(drawing.checked ? 'line' : 'shaded');
  view.showCamera(body.checked);
  root.querySelectorAll('[disabled]').forEach((el) => { el.disabled = false; });
}

// ---------------------------------------------------------------- start

const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

async function mount(host, options, then) {
  try {
    const view = new GimbalView(host, await loadModel(), options);
    then(view);
    host.gimbal = view;
  } catch (err) {
    // The poster image stays in place if WebGL or the model is unavailable.
    console.warn('3D view unavailable:', err);
    host.closest('[data-3d]')?.classList.add('no-3d');
  }
}

const hero = document.querySelector('#hero-view');
if (hero && !still) mount(hero, { direction: [0.6, 0.3, 1], fit: 0.185 }, (v) => follow(v, hero.closest('[data-3d]')));
if (hero && still) hero.closest('[data-3d]').classList.add('no-3d');

const bench = document.querySelector('#inspect-view');
if (bench) {
  const go = () => mount(bench, { direction: VIEWS.angled, fit: 0.2, axes: true }, (v) => inspect(v, bench.closest('[data-3d]')));
  const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { io.disconnect(); go(); } }, { rootMargin: '600px' });
  io.observe(bench);
}

export { GimbalView, loadModel };
