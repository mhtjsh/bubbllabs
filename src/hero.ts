// Home page. The mark opens into the lab's idea. The left bar and the half
// discs become a plan of three decisions. The right bar becomes the writer: it
// sweeps across and leaves a sentence behind. The same plan is said in other
// words, then one decision changes and the words follow.
import { bar, half, mix, settle, still, swing, tween, wait } from "./shapes.ts";
import { EXAMPLES, sentence } from "./plans.ts";

const ROW = 76;
const GAP = 18;
const PLAN = ROW * 3 + GAP * 2;
const SAY = { y: 304, h: 176, end: 600, rest: 12 };
const top = (i: number) => i * (ROW + GAP);

export function hero(): void {
  const found = document.querySelector<HTMLElement>(".stage");
  if (!found) return;
  const stage: HTMLElement = found;
  const all = <T extends Element>(s: string) => [...stage.querySelectorAll<T>(s)];
  const gist = all<SVGPathElement>(".gist")[0]!;
  const codes = all<SVGPathElement>(".code");
  const writer = all<SVGPathElement>(".wipe")[0]!;
  const labels = all<HTMLElement>(".line");
  const presses = all<HTMLButtonElement>(".press");
  const said = all<HTMLElement>(".said")[0]!;
  const step = document.querySelector<HTMLElement>(".step")!;
  const pause = document.querySelector<HTMLButtonElement>(".pause");
  const bulge = [0, 0, 0];
  const picks = [0, 0, 0];
  let e = EXAMPLES[0]!;
  let way = 0;
  let open = 0;
  let busy = false;
  let paused = false;
  let seen = true;
  let quietUntil = 0;
  let asked = false;

  // o = 0 is exactly the logo mark at ten times its size; o = 1 is the plan.
  function shape(o: number): void {
    open = o;
    gist.setAttribute("d", bar(0, 0, mix(120, 62, o), mix(480, PLAN, o)));
    codes.forEach((c, i) =>
      c.setAttribute("d", half(mix(146, 80, o), mix(170, top(i), o), mix(310, ROW, o), mix(60, 8, o) + bulge[i]! * 7)));
  }
  const block = (x0: number, x1: number, y = SAY.y, h = SAY.h) =>
    writer.setAttribute("d", bar(x0, y, Math.max(0, x1 - x0), h));
  const closed = (o: number) => {
    shape(o);
    block(mix(387, 0, o), mix(507, SAY.end, o), mix(0, SAY.y, o), mix(480, SAY.h, o));
  };

  const other = (i: number) => (picks[i] ? 0 : 1);
  function label(i: number): void {
    labels[i]!.textContent = e.decisions[i]![picks[i]!]!;
    presses[i]!.setAttribute("aria-label", `Change "${e.decisions[i]![picks[i]!]}" to "${e.decisions[i]![other(i)]}"`);
  }
  function write(): void {
    said.replaceChildren(...sentence(e, way, picks).map((w) => {
      const el = document.createElement(w.from == null ? "span" : "b");
      if (w.from != null) el.dataset.from = String(w.from);
      el.textContent = w.text;
      return el;
    }));
  }
  // The decision changed last keeps its full strength while the others step back.
  function point(i: number | null): void {
    stage.classList.toggle("edited", i != null);
    [...codes, ...labels].forEach((el, k) => el.classList.toggle("new", k % 3 === i));
    said.querySelectorAll<HTMLElement>("b").forEach((b) => b.classList.toggle("new", b.dataset.from === String(i)));
  }
  const tell = (text: string) => { step.textContent = text; };

  const cover = () => tween(420, (t) => block(mix(SAY.end - SAY.rest, 0, swing(t)), SAY.end));
  const reveal = () => tween(900, (t) => block(mix(0, SAY.end - SAY.rest, settle(t)), SAY.end));
  const slide = (el: HTMLElement, from: string, to: string, ms: number, delay = 0) =>
    still() ? Promise.resolve() :
    el.animate({ clipPath: [from, to] }, { duration: ms, delay, easing: "cubic-bezier(.16,1,.3,1)", fill: "both" }).finished;
  const HIDE = "inset(0 100% 0 0)";
  const SHOW = "inset(0 0 0 0)";

  async function unfold(n: number): Promise<void> {
    busy = true;
    e = EXAMPLES[n % EXAMPLES.length]!;
    way = 0;
    picks.fill(0);
    [0, 1, 2].forEach(label);
    write();
    point(null);
    await tween(1100, (t) => closed(swing(t)));
    tell("First, decide what to say.");
    stage.classList.add("open");
    await Promise.all(labels.map((l, i) => slide(l, HIDE, SHOW, 700, i * 260)));
    if (!still()) await wait(700);
    tell("Then find the words.");
    stage.classList.add("spoken");
    await reveal();
    busy = false;
  }

  async function fold(): Promise<void> {
    busy = true;
    point(null);
    await Promise.all([cover(), ...labels.map((l, i) => slide(l, SHOW, HIDE, 420, i * 60))]);
    stage.classList.remove("open", "spoken");
    tell("\u00a0");
    await tween(1000, (t) => closed(1 - swing(t)));
    busy = false;
  }

  async function rephrase(): Promise<void> {
    if (busy) return;
    busy = true;
    point(null);
    tell("The same plan, in other words.");
    await cover();
    way = (way + 1) % e.ways.length;
    write();
    await reveal();
    busy = false;
  }

  async function change(i: number): Promise<void> {
    if (busy) return;
    busy = true;
    tell("Change one decision, and the words follow.");
    point(i);
    void tween(700, (t) => {
      bulge[i] = Math.sin(Math.PI * t) * 1.6;
      shape(open);
    });
    await Promise.all([cover(), slide(labels[i]!, SHOW, HIDE, 300)]);
    picks[i] = other(i);
    label(i);
    write();
    point(i);
    await Promise.all([slide(labels[i]!, HIDE, SHOW, 600), reveal()]);
    busy = false;
  }

  presses.forEach((b, i) => {
    b.addEventListener("click", () => {
      quietUntil = performance.now() + 14000;
      if (asked) return;
      asked = true;
      void (async () => {
        while (busy) await wait(80);
        asked = false;
        if (stage.classList.contains("spoken")) await change(i);
      })();
    });
    const lean = (to: number) => () => {
      if (busy || still()) return;
      const from = bulge[i]!;
      void tween(260, (t) => {
        bulge[i] = mix(from, to, settle(t));
        shape(open);
      });
    };
    b.addEventListener("pointerenter", lean(1));
    b.addEventListener("pointerleave", lean(0));
  });
  pause?.addEventListener("click", () => {
    paused = !paused;
    pause.textContent = paused ? "Play" : "Pause";
  });
  new IntersectionObserver(([x]) => { seen = Boolean(x?.isIntersecting); }, { threshold: 0.3 }).observe(stage);

  const ready = async (ms: number) => {
    await wait(ms);
    while (paused || !seen || document.hidden || busy || performance.now() < quietUntil) await wait(300);
  };

  void (async () => {
    closed(0);
    if (still()) {
      pause?.remove();
      await unfold(0);
      return;
    }
    await wait(700);
    for (let n = 0; ; n++) {
      await unfold(n);
      await ready(2800);
      await rephrase();
      await ready(2600);
      await rephrase();
      await ready(2600);
      await change(e.change);
      await ready(3600);
      await fold();
      await ready(900);
    }
  })();
}
