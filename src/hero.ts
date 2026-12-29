// Home page. The mark opens into a working picture of Discrete Step Codes:
// the left bar becomes the gist code, the half disc splits into one trace code
// per step, and the right bar splits into the text those codes decode to.
// Pressing a code swaps it for another recorded one, and only its step changes.
import { bar, half, mix, settle, still, swing, tween, wait } from "./shapes.ts";
import type { Recording } from "./recording.ts";
import { load, split } from "./recording.ts";

const ROWS = 3;
const GAP = 26;
const ROW = (480 - GAP * (ROWS - 1)) / ROWS;
const TEXT = 222;
const END = 600;
const REST = 12;
const top = (i: number) => i * (ROW + GAP);

export function hero(): void {
  const stage = document.querySelector<HTMLElement>(".stage");
  if (!stage) return;
  const find = <T extends Element>(s: string) => [...stage.querySelectorAll<T>(s)];
  const gist = find<SVGPathElement>(".gist")[0]!;
  const codes = find<SVGPathElement>(".code");
  const wipes = find<SVGPathElement>(".wipe");
  const texts = find<HTMLElement>(".line");
  const presses = find<HTMLButtonElement>(".press");
  const pause = document.querySelector<HTMLButtonElement>(".pause");
  const bulge = [0, 0, 0];
  let open = 0;
  let busy = false;
  let paused = false;
  let quietUntil = 0;
  let seen = true;
  let data: Recording | undefined;
  const values: (number | null)[] = [null, null, null];

  // o = 0 is exactly the logo mark at ten times its size; o = 1 is the open diagram.
  function shape(o: number): void {
    open = o;
    gist.setAttribute("d", bar(0, 0, mix(120, 84, o), 480));
    codes.forEach((c, i) => {
      const x = mix(146, 110, o);
      c.setAttribute("d", half(x, mix(170, top(i), o), mix(310, ROW, o), mix(60, 12, o) + bulge[i]! * 9));
    });
  }
  const wipe = (i: number, x0: number, x1: number, o = 1) =>
    // The three slices overlap by a unit while closed, so no seam shows in the bar.
    wipes[i]!.setAttribute("d", bar(x0, mix(160 * i, top(i), o), Math.max(0, x1 - x0), mix(i < 2 ? 161 : 160, ROW, o)));
  const mark = () => {
    shape(0);
    wipes.forEach((_, i) => wipe(i, 387, 507, 0));
  };
  const say = (i: number) => {
    if (!data) return;
    const v = values[i];
    const [lead, value] = split(v == null ? data.steps[i]! : data.edits[i]![v]!);
    texts[i]!.querySelector("span")!.textContent = lead;
    texts[i]!.querySelector("b")!.textContent = value;
    presses[i]!.setAttribute("aria-label", `Change the code for step ${i + 1}. It now reads: ${lead} ${value}`);
  };

  // The step changed last keeps its full strength while the others step back.
  const point = (i: number | null) => {
    stage!.classList.toggle("edited", i != null);
    [codes, wipes, texts].forEach((set) => set.forEach((el, k) => el.classList.toggle("new", k === i)));
  };

  async function unfold(): Promise<void> {
    busy = true;
    values.fill(null);
    [0, 1, 2].forEach(say);
    await tween(1100, (t) => {
      const e = swing(t);
      shape(e);
      wipes.forEach((_, i) => wipe(i, mix(387, TEXT, e), mix(507, END, e), e));
    });
    stage!.classList.add("open");
    await Promise.all(wipes.map((_, i) => tween(800, (t) => wipe(i, mix(TEXT, END - REST, settle(t)), END), 130 * i)));
    busy = false;
  }

  async function fold(): Promise<void> {
    busy = true;
    point(null);
    await Promise.all(wipes.map((_, i) => tween(520, (t) => wipe(i, mix(END - REST, TEXT, swing(t)), END), 90 * i)));
    stage!.classList.remove("open");
    await tween(1000, (t) => {
      const e = 1 - swing(t);
      shape(e);
      wipes.forEach((_, i) => wipe(i, mix(387, TEXT, e), mix(507, END, e), e));
    });
    busy = false;
  }

  async function edit(i: number, value: number): Promise<void> {
    if (busy || !data) return;
    busy = true;
    point(i);
    void tween(700, (t) => {
      bulge[i] = Math.sin(Math.PI * t) * 1.6;
      shape(open);
    });
    await tween(380, (t) => wipe(i, mix(END - REST, TEXT, swing(t)), END));
    values[i] = value;
    say(i);
    await tween(620, (t) => wipe(i, mix(TEXT, END - REST, settle(t)), END));
    busy = false;
  }

  const another = (i: number): number => {
    const d = data!;
    const from = values[i] ?? d.values[i]!;
    for (;;) {
      const v = Math.floor(Math.random() * 23);
      if (v !== from && v !== d.values[i] && Number(split(d.edits[i]![v]!)[1].replace(/\D/g, "")) === v) return v;
    }
  };

  presses.forEach((b, i) => {
    b.addEventListener("click", () => {
      quietUntil = performance.now() + 14000;
      if (data && stage!.classList.contains("open")) void edit(i, another(i));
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
  new IntersectionObserver(([e]) => (seen = !!e?.isIntersecting), { threshold: 0.3 }).observe(stage);

  const ready = async (ms: number) => {
    await wait(ms);
    while (paused || !seen || document.hidden || busy || performance.now() < quietUntil) await wait(300);
  };

  void (async () => {
    mark();
    stage!.classList.add("live");
    data = await load();
    [0, 1, 2].forEach(say);
    if (still()) {
      pause?.remove();
      await unfold();
      return;
    }
    await wait(700);
    await unfold();
    for (let turn = 1; ; turn++) {
      for (const i of turn % 2 ? [1, 0, 2] : [2, 1, 0]) {
        await ready(2400);
        await edit(i, another(i));
      }
      await ready(3200);
      await fold();
      await ready(1500);
      await unfold();
    }
  })();
}
