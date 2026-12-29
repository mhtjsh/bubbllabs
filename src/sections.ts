// Every section can be linked to. The address follows the section being read,
// and the half disc beside a heading copies a link to it.
export function sections(): void {
  const marks = [...document.querySelectorAll<HTMLElement>("main :is(section, article)[id]")];
  if (!marks.length) return;
  const index = [...document.querySelectorAll<HTMLAnchorElement>(".index a")];

  const show = (id: string) => index.forEach((a) =>
    a.hash === `#${id}` ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"));

  let settled = 0;
  let current = location.hash.slice(1);
  // After a link is followed, its address stays until the reader scrolls on.
  let held: number | null = current ? -1 : null;
  addEventListener("hashchange", () => {
    current = location.hash.slice(1);
    held = -1;
    show(current);
  });

  function read(): void {
    if (held !== null) {
      if (held < 0) { held = scrollY; return; }
      if (Math.abs(scrollY - held) < 40) return;
      held = null;
    }
    const line = innerHeight * 0.35;
    const atEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
    const passed = marks.filter((s) => s.getBoundingClientRect().top <= line);
    const id = (atEnd ? marks.at(-1) : passed.at(-1))?.id ?? "";
    if (id === current) return;
    current = id;
    show(id);
    history.replaceState(history.state, "", id ? `#${id}` : location.pathname + location.search);
  }
  addEventListener("scroll", () => {
    clearTimeout(settled);
    settled = window.setTimeout(read, 120);
  }, { passive: true });
  show(current);

  document.querySelectorAll<HTMLAnchorElement>("a.ref").forEach((a) =>
    a.addEventListener("click", () => {
      void navigator.clipboard?.writeText(a.href).then(() => {
        a.classList.add("copied");
        setTimeout(() => a.classList.remove("copied"), 1600);
      }).catch(() => { /* the address bar still has the link */ });
    }));
}
