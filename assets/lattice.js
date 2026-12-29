// Home page lattice: several candidate plans cross the grid and one is chosen.
(() => {
  const svg = document.querySelector(".lattice");
  if (!svg) return;
  const NS = "http://www.w3.org/2000/svg", N = 7, STEP = 70, PAD = 30;
  const still = matchMedia("(prefers-reduced-motion:reduce)").matches;
  const at = (c, r) => [PAD + c * STEP, PAD + r * STEP];
  const add = (parent, tag, attrs) => {
    const el = document.createElementNS(NS, tag);
    for (const k in attrs) el.setAttribute(k, attrs[k]);
    parent.append(el);
    return el;
  };
  const layer = svg.querySelector(".live");

  function route() {
    let r = 1 + Math.floor(Math.random() * (N - 2));
    return Array.from({ length: N }, (_, c) => {
      if (c) r = Math.max(0, Math.min(N - 1, r + Math.floor(Math.random() * 3) - 1));
      return at(c, r);
    });
  }
  const d = (pts) => "M" + pts.map((p) => p.join(" ")).join("L");

  function show() {
    layer.replaceChildren();
    for (let i = 0; i < 3; i++) add(layer, "path", { class: "alt", d: d(route()) });
    const pts = route();
    const line = add(layer, "path", { class: "plan", d: d(pts) });
    const nodes = pts.flatMap(([cx, cy], i) => [
      ...(i % 2 ? [] : [add(layer, "circle", { class: "halo", cx, cy, r: 12 })]),
      add(layer, "circle", { class: "on", cx, cy, r: 5 }),
    ]);
    const len = line.getTotalLength();
    line.animate([{ strokeDasharray: `0 ${len}` }, { strokeDasharray: `${len} 0` }], { duration: 1600, easing: "ease-in-out", fill: "both" });
    nodes.forEach((n) => {
      const delay = ((n.getAttribute("cx") - PAD) / (STEP * (N - 1))) * 1500;
      n.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 250, delay, fill: "both" });
    });
  }
  if (!still) {
    show();
    setInterval(() => {
      if (document.hidden) return;
      layer.animate([{ opacity: 1 }, { opacity: 0 }], 500).onfinish = show;
    }, 5200);
  }
})();
