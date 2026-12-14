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

  const paragraphs = (text) => String(text || "").split("\n\n").map((t) => el("p", {}, t));
  const isVideo = (src) => /\.(mp4|webm|ogg|mov)$/i.test(src);
  const captionFor = (item) => (item.caption ? el("figcaption", {}, item.caption) : null);

  // A photo, a video, or a gray placeholder when src is empty
  function media(item, { background = false, lazy = true } = {}) {
    if (!item.src) return null;
    if (isVideo(item.src)) {
      const video = el("video", { class: "media", src: item.src, playsinline: "", "aria-label": item.alt || "" });
      const stillMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (background && !stillMotion) {
        video.muted = true;
        video.loop = true;
        video.autoplay = true;
      } else {
        video.controls = true;
      }
      return video;
    }
    const img = el("img", { class: "media", src: item.src, alt: item.alt || item.caption || "" });
    if (lazy) img.loading = "lazy";
    return img;
  }

  const placeholder = (shape) =>
    el("div", { class: "placeholder", style: "aspect-ratio:" + shape, "aria-hidden": "true" });

  const figure = (item, shape = "4 / 3") =>
    el("figure", {}, media(item) || placeholder(shape), captionFor(item));

  function banner(item, features) {
    const hasText = features && features.length;
    const content = media(item, { background: Boolean(hasText), lazy: false });
    const classes = ["banner-frame", content && "has-media", hasText && "has-text"].filter(Boolean).join(" ");
    return el("figure", { class: "banner" },
      el("div", { class: classes },
        content,
        hasText ? el("ul", { class: "features" }, features.map((f) => el("li", {}, el("h2", {}, f)))) : null),
      captionFor(item));
  }

  // Click a project photo to enlarge it
  function enlargeable(item) {
    const fig = figure(item, item.shape);
    fig.style.width = (item.width || 400) + "px";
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

  function section(s) {
    const images = s.images || [];
    return el("section", { class: "section" },
      el("h2", {}, s.title),
      paragraphs(s.text),
      images.length ? el("div", { class: "section-images" }, images.map((i) => figure(i))) : null);
  }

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
      url ? el("a", { href: url, target: "_blank", rel: "noopener", "aria-label": label + " for " + name }, label) : "—";

    let total = 0;
    const rows = parts.map((p) => {
      // Work in cents so the totals don't pick up rounding errors
      const unit = Math.round((Number(p.unitPrice) || 0) * 100);
      const count = Number(p.count) || 0;
      const line = Math.round(unit * count);
      total += line;
      return el("tr", {},
        el("td", {}, p.name),
        el("td", { class: "number" }, money(unit)),
        el("td", { class: "number" }, String(count)),
        el("td", { class: "number" }, money(line)),
        el("td", {}, link(p.productLink, "Product", p.name)),
        el("td", {}, link(p.docLink, "Docs", p.name)));
    });

    const heads = ["Name", "Unit price", "Count", "Total price", "Product link", "Documentation"];
    return el("section", { class: "section" },
      el("h2", {}, title),
      el("div", { class: "table-scroll", tabindex: "0" },
        el("table", {},
          el("thead", {}, el("tr", {}, heads.map((h, i) => el("th", { scope: "col", class: i >= 1 && i <= 3 ? "number" : "" }, h)))),
          el("tbody", {}, rows),
          el("tfoot", {}, el("tr", {},
            el("th", { scope: "row", colspan: "3" }, "Total"),
            el("td", { class: "number" }, money(total)),
            el("td", { colspan: "2" }))))));
  }

  const pages = {
    home() {
      const h = data.home;
      return [
        banner(h.banner, h.features),
        el("div", { class: "objectives" }, h.objectives.map((o) =>
          el("section", { class: "objective" }, el("h2", {}, o.title), paragraphs(o.text)))),
        el("section", { class: "box" }, el("h2", {}, h.photosTitle),
          el("div", { class: "gallery" }, h.photos.map(enlargeable))),
        el("section", { class: "box" }, el("h2", {}, h.teamTitle),
          el("div", { class: "team" }, h.team.map((m) =>
            el("article", { class: "member" },
              figure({ src: m.src, caption: m.caption, alt: m.alt || m.name }, "4 / 5"),
              el("h3", {}, m.name),
              paragraphs(m.statement))))),
      ];
    },
    process() {
      const p = data.process;
      return [
        section(p.intro),
        timeline(p.timelineTitle, p.timeline),
        ...p.sections.map(section),
        partsTable(p.partsTitle, p.parts, p.currency),
      ];
    },
    design() {
      const d = data.design;
      return [banner(d.banner), section(d.intro), ...d.sections.map(section)];
    },
  };

  const current = document.body.dataset.page;

  document.getElementById("header").append(
    el("nav", { class: "nav" },
      el("a", { class: "logo", href: "index.html" }, data.logo),
      el("ul", {}, data.menu.map((item) => {
        const a = el("a", { href: item.link }, item.label);
        if (item.page === current) a.setAttribute("aria-current", "page");
        return el("li", {}, a);
      }))));

  main.append(...pages[current]());
})();
