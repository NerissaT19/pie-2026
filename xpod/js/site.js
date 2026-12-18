/* Builds the pages from content.js. You shouldn't need to edit this file. */
(function () {
  const main = document.getElementById("page");
  const data = window.SITE;

  if (!data) {
    main.textContent = "The site content did not load. Check js/content.js for a missing comma or quotation mark.";
    return;
  }

  // Create an element: el("p", { class: "x" }, "text", otherElement)
  function el(tag, attrs, ...children) {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(attrs || {})) node.setAttribute(key, value);
    node.append(...children.flat().filter((c) => c !== null && c !== undefined && c !== ""));
    return node;
  }

  /* ---------- Images, video and text ---------- */

  const isVideo = (src) => /\.(mp4|webm|ogg|mov)$/i.test(src);
  const captionFor = (item) => (item.caption ? el("figcaption", {}, item.caption) : null);

  // A photo or a video, or nothing when src is empty
  function media(item, { background = false, lazy = true } = {}) {
    if (!item.src) return null;
    if (isVideo(item.src)) {
      const video = el("video", { class: "media", src: item.src, playsinline: "", "aria-label": item.alt || "" });
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (background) {
        video.muted = true;
        video.loop = true;
        video.autoplay = !reduceMotion;
      } else {
        video.controls = true;
        video.preload = item.poster ? "none" : "metadata";
        if (item.poster) video.poster = item.poster;
      }
      return video;
    }
    const img = el("img", { class: "media", alt: item.alt || item.caption || "" });
    if (lazy) img.loading = "lazy";
    img.src = item.src;
    return img;
  }

  const placeholder = (shape) =>
    el("div", { class: "placeholder", style: "aspect-ratio:" + shape, "aria-hidden": "true" });

  const figure = (item, shape = "4 / 3") =>
    el("figure", {}, media(item) || placeholder(shape), captionFor(item));

  // Click a photo to enlarge it
  function enlargeable(item) {
    const fig = figure(item);
    const img = fig.querySelector("img");
    if (!img) return fig;

    const button = el("button", { class: "zoom", type: "button", "aria-label": "Enlarge photo: " + (item.alt || item.caption || "project photo") });
    img.replaceWith(button);
    button.append(img);
    button.addEventListener("click", () => {
      const close = el("button", { type: "button" }, "Close");
      const dialog = el("dialog", {}, close,
        el("figure", {}, el("img", { src: item.src, alt: item.alt || item.caption || "" }), captionFor(item)));
      close.addEventListener("click", () => dialog.close());
      dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });
      dialog.addEventListener("close", () => dialog.remove());
      document.body.append(dialog);
      dialog.showModal();
    });
    return fig;
  }

  const photoGrid = (items) => el("div", { class: "gallery" }, items.map(enlargeable));

  // Home page: photos slide past one at a time and loop forever
  function slideshow(items, seconds = 4) {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const track = el("div", { class: "slides" }, items.map(enlargeable));
    const button = (label, text) => el("button", { type: "button", "aria-label": label }, text);
    const prev = button("Previous photo", "‹");
    const next = button("Next photo", "›");
    const pause = el("button", { type: "button" });
    const show = el("div", { class: "slideshow", role: "region", "aria-label": "Project photos" },
      el("div", { class: "slides-window" }, track),
      el("div", { class: "slide-controls" }, prev, pause, next));
    let playing = !reduceMotion;
    let moving = false;

    // Only visible photos can be tabbed to; nearby ones load early so they're ready
    function refresh() {
      const visible = Math.max(1, Math.round(track.clientWidth / track.children[0].offsetWidth));
      [...track.children].forEach((slide, i, all) => {
        slide.inert = i >= visible;
        const img = slide.querySelector("img");
        if (img && (i <= visible + 1 || i === all.length - 1)) img.loading = "eager";
      });
    }

    async function move(direction) {
      if (moving || items.length < 2) return;
      moving = true;
      const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      const shifted = "translateX(" + -(track.children[0].offsetWidth + gap) + "px)";
      // The photo leaving one end is moved to the other end
      if (direction < 0) track.prepend(track.lastElementChild);
      const frames = direction > 0 ? ["none", shifted] : [shifted, "none"];
      try {
        await track.animate({ transform: frames }, { duration: reduceMotion ? 0 : 600, easing: "ease-in-out" }).finished;
      } finally {
        if (direction > 0) track.append(track.firstElementChild);
        refresh();
        moving = false;
      }
    }

    const label = () => { pause.textContent = playing ? "Pause" : "Play"; };
    prev.addEventListener("click", () => move(-1));
    next.addEventListener("click", () => move(1));
    pause.addEventListener("click", () => { playing = !playing; label(); });
    label();

    setInterval(() => {
      // Hold still while someone is pointing at, tabbing through, or enlarging a photo
      const busy = track.matches(":hover") || track.querySelector(":focus-visible") || document.querySelector("dialog[open]");
      if (playing && !busy && !document.hidden) move(1);
    }, seconds * 1000);
    new ResizeObserver(refresh).observe(track);
    return show;
  }

  function banner(item, features) {
    const hasText = features && features.length;
    const content = media(item, { background: Boolean(hasText), lazy: false });
    const classes = ["banner-frame", content && item.fit === "contain" && "contain"].filter(Boolean).join(" ");
    const frame = el("div", { class: classes }, content,
      hasText ? el("ul", { class: "features" }, features.map((f) => el("li", {}, f))) : null);
    if (hasText && content && isVideo(item.src)) frame.append(playButton(content));
    return el("figure", { class: "banner" }, frame, captionFor(item));
  }

  // Lets visitors pause the looping background video
  function playButton(video) {
    const button = el("button", { class: "play", type: "button" });
    const update = () => { button.textContent = video.paused ? "Play video" : "Pause video"; };
    button.addEventListener("click", () => (video.paused ? video.play() : video.pause()));
    video.addEventListener("play", update);
    video.addEventListener("pause", update);
    update();
    return button;
  }

  // One entry of a content: [ ... ] list. See the top of content.js.
  function block(b) {
    if (typeof b === "string") return el("p", {}, b);
    if (b.heading) return el("h3", {}, b.heading);
    if (b.list) return el(b.ordered ? "ol" : "ul", {}, b.list.map((t) => el("li", {}, t)));
    if (b.images) return el("div", { class: "section-images" }, b.images.map(enlargeable));
    const fig = enlargeable(b);
    if (b.width) fig.style.maxWidth = b.width + "px";
    return fig;
  }
  const blocks = (content) => (content || []).map(block);

  const pageTitle = (text) => el("h1", { class: "page-title" }, text);
  const section = (s) => el("section", { class: "section" }, el("h2", {}, s.title), blocks(s.content));

  /* ---------- Larger pieces ---------- */

  const tiles = (items) =>
    el("div", { class: "tiles" }, items.map((t) =>
      el("a", { class: "tile", href: t.link },
        t.src ? el("img", { src: t.src, alt: "", style: "object-position:" + (t.position || "center") }) : null,
        el("span", {}, t.title))));

  const ICONS = {
    LinkedIn: "M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854V1.146zm4.943 12.248V6.169H2.542v7.225h2.401zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248-.822 0-1.359.54-1.359 1.248 0 .694.521 1.248 1.327 1.248h.016zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016a5.54 5.54 0 0 1 .016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225h2.4z",
    GitHub: "M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z",
  };

  // Icon link to a person's profile, or nothing when the link is empty
  function iconLink(site, url, name) {
    if (!url) return null;
    const a = el("a", { href: url, target: "_blank", rel: "noopener", "aria-label": name + " on " + site, title: site });
    a.innerHTML = '<svg viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="' + ICONS[site] + '"/></svg>';
    return a;
  }

  function repoLink(repo) {
    if (!repo || !repo.link) return null;
    const a = el("a", { class: "repo", href: repo.link, target: "_blank", rel: "noopener" }, repo.label);
    a.insertAdjacentHTML("afterbegin", '<svg viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="' + ICONS.GitHub + '"/></svg>');
    return a;
  }

  const member = (m) =>
    el("article", { class: "member" },
      figure({ src: m.src, alt: m.alt || m.name }, "4 / 5"),
      el("h3", {}, m.name),
      el("p", {}, m.role),
      el("p", {}, m.major),
      el("div", { class: "links" },
        iconLink("LinkedIn", m.linkedin, m.name),
        iconLink("GitHub", m.github, m.name)));

  function timeline(title, steps) {
    return el("section", { class: "timeline" },
      el("h2", {}, title),
      el("ol", {}, steps.map((s) =>
        el("li", {},
          el("p", { class: "date" }, s.date),
          el("h3", {}, s.title),
          el("p", {}, s.text)))));
  }

  function partsTable(title, parts, currency) {
    const money = (cents) => currency + (cents / 100).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const link = (url, label, name) =>
      el("a", { href: url, target: "_blank", rel: "noopener", "aria-label": label + " for " + name }, label);

    let total = 0;
    const rows = parts.map((p) => {
      // Work in cents so the total doesn't pick up rounding errors
      const price = Math.round((Number(p.price) || 0) * 100);
      total += price;
      const docs = /^https?:/.test(p.docs) ? link(p.docs, "Docs", p.name) : p.docs || "—";
      return el("tr", {},
        el("td", {}, p.name),
        el("td", { class: "number" }, String(p.count)),
        el("td", { class: "number" }, money(price)),
        el("td", {}, p.link ? link(p.link, "Product", p.name) : "—"),
        el("td", {}, docs));
    });

    const heads = ["Item", "Quantity", "Total price", "Product link", "Documentation"];
    return el("section", { class: "parts" },
      el("h2", { class: "underlined" }, title),
      el("div", { class: "table-scroll", tabindex: "0", role: "region", "aria-label": title },
        el("table", {},
          el("thead", {}, el("tr", {}, heads.map((h, i) => el("th", { scope: "col", class: i === 1 || i === 2 ? "number" : "" }, h)))),
          el("tbody", {}, rows),
          el("tfoot", {}, el("tr", {},
            el("th", { scope: "row", colspan: "2" }, "Total"),
            el("td", { class: "number" }, money(total)),
            el("td", { colspan: "2" }))))));
  }

  /* ---------- Pages ---------- */

  const box = (title, ...children) =>
    el("section", { class: "box" }, el("h2", { class: "underlined" }, title), ...children);

  const subsystem = (d) => [pageTitle(d.title), banner(d.banner), el("hr"), ...d.sections.map(section)];

  const pages = {
    home() {
      const h = data.home;
      return [
        el("h1", { class: "visually-hidden" }, data.logo),
        banner(h.banner, h.features),
        box(h.statement.title,
          el("div", { class: "statement" }, blocks(h.statement.content)),
          el("div", { class: "goals" }, h.statement.goals.map((g) =>
            el("div", {}, el("h3", {}, g.title), el("ul", {}, g.items.map((i) => el("li", {}, i)))))),
          repoLink(h.repo)),
        box(h.photosTitle,
          slideshow(data.gallery.photos, h.photosSeconds),
          el("a", { class: "more", href: "gallery.html" }, h.photosButton)),
        box(h.teamTitle, el("div", { class: "team" }, h.team.map(member))),
        el("section", { class: "explore" }, el("h2", { class: "underlined" }, h.exploreTitle), tiles(h.tiles)),
      ];
    },
    timeline() {
      const t = data.timeline;
      return [
        pageTitle(t.title),
        el("div", { class: "intro" }, blocks(t.content)),
        timeline(t.timelineTitle, t.timeline),
        ...t.sections.map(section),
      ];
    },
    subsystems() {
      const s = data.subsystems;
      return [
        el("h1", { class: "underlined" }, s.title),
        tiles(s.tiles),
        partsTable(s.partsTitle, s.parts, s.currency),
      ];
    },
    mechanical: () => subsystem(data.mechanical),
    electrical: () => subsystem(data.electrical),
    software: () => subsystem(data.software),
    gallery() {
      const g = data.gallery;
      return [
        pageTitle(g.title),
        el("h2", { class: "underlined" }, g.videosTitle),
        el("div", { class: "gallery videos" }, g.videos.map((v) => figure(v))),
        el("h2", { class: "underlined" }, g.photosTitle),
        photoGrid(g.photos),
      ];
    },
  };

  const current = document.body.dataset.page;
  // The three subsystem pages highlight "Subsystems" in the menu
  const menuPage = ["mechanical", "electrical", "software"].includes(current) ? "subsystems" : current;

  document.getElementById("header").append(
    el("nav", { class: "nav" },
      el("a", { class: "logo", href: "index.html", "aria-label": data.logo + " home" }, data.logo),
      el("ul", {}, data.menu.map((item) => {
        const a = el("a", { href: item.link }, item.label);
        if (item.page === menuPage) a.setAttribute("aria-current", item.page === current ? "page" : "true");
        return el("li", {}, a);
      }))));

  // "#top" is built into browsers: it always goes to the top of the page
  main.append(...pages[current](), el("a", { class: "back-to-top", href: "#top" }, data.backToTop));
})();
