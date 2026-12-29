// Everything that runs in the browser.
import { editTable } from "./edit.ts";
import { hero } from "./hero.ts";
import { sections } from "./sections.ts";
import { settle, still, tween, wait } from "./shapes.ts";

const root = document.documentElement;

// Light and dark. Dark is the default and the choice is remembered. The new
// theme opens out from the switch.
const toggle = document.querySelector<HTMLButtonElement>(".theme")!;
toggle.addEventListener("click", async () => {
  const light = root.dataset.theme !== "light";
  const apply = () => {
    if (light) root.dataset.theme = "light";
    else delete root.dataset.theme;
    toggle.setAttribute("aria-label", light ? "Switch to dark mode" : "Switch to light mode");
  };
  try { localStorage.setItem("theme", light ? "light" : "dark"); } catch { /* private window */ }
  if (still() || !document.startViewTransition) return apply();
  const box = toggle.getBoundingClientRect();
  const at = `${box.x + box.width / 2}px ${box.y + box.height / 2}px`;
  root.classList.add("theming");
  const change = document.startViewTransition(apply);
  await change.ready;
  root.animate(
    { clipPath: [`circle(0 at ${at})`, `circle(${Math.hypot(innerWidth, innerHeight)}px at ${at})`] },
    { duration: 650, easing: "cubic-bezier(.6,0,.2,1)", pseudoElement: "::view-transition-new(root)" },
  );
  await change.finished;
  root.classList.remove("theming");
});

// Headings are uncovered by a bar, numbers count up and gauges fill, once each.
const count = (el: HTMLElement) => {
  const to = Number(el.dataset.count);
  void tween(1300, (t) => { el.firstChild!.textContent = (to * settle(t)).toFixed(1); });
};
const watch = new IntersectionObserver((seen) => {
  for (const { isIntersecting, target } of seen) {
    if (!isIntersecting) continue;
    watch.unobserve(target);
    target.classList.add("in");
    target.querySelectorAll<HTMLElement>("[data-count]").forEach(count);
  }
}, { rootMargin: "0px 0px -12% 0px" });
document.querySelectorAll(".see").forEach((el) => watch.observe(el));
const loop = new IntersectionObserver((seen) => {
  for (const { isIntersecting, target } of seen) target.classList.toggle("run", isIntersecting);
});
document.querySelectorAll(".dia").forEach((el) => loop.observe(el));

// Inner pages: the logo's three pieces rearrange into the page's own figure,
// and go back to being the logo when pointed at.
const glyph = document.querySelector<HTMLElement>(".glyph");
if (glyph) {
  const set = (on: boolean) => glyph.classList.toggle("set", on);
  const arrived = root.classList.contains("arrived");
  void (async () => {
    if (!arrived && !still()) await wait(450);
    set(true);
  })();
  if (!still()) {
    glyph.addEventListener("pointerenter", () => set(false));
    glyph.addEventListener("pointerleave", () => set(true));
  }
}

// Copy buttons.
document.querySelectorAll<HTMLButtonElement>("[data-copy]").forEach((b) => {
  const label = b.textContent;
  b.addEventListener("click", async () => {
    const from = b.dataset.copy!;
    const text = from.startsWith("#") ? document.querySelector(from)!.textContent! : from;
    try {
      await navigator.clipboard.writeText(text);
      b.textContent = "Copied";
    } catch {
      b.textContent = "Select the text to copy it";
    }
    await wait(1800);
    b.textContent = label;
  });
});

// The site has no server, so the form opens a ready-written email instead.
document.querySelector<HTMLFormElement>("#write")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(e.currentTarget as HTMLFormElement);
  const subject = `${f.get("topic")} (from ${f.get("name")})`;
  const body = `${f.get("message")}\n\n${f.get("name")}`;
  location.href = `mailto:mpjoshi2425@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});

hero();
sections();
void editTable();
