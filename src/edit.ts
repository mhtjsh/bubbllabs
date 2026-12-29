// Research page: the table where a step's value can be changed.
import { load } from "./recording.ts";
import { still } from "./shapes.ts";

export async function editTable(): Promise<void> {
  const table = document.getElementById("edit");
  const outcome = document.getElementById("outcome");
  if (!table || !outcome) return;
  const rows = [...table.querySelectorAll<HTMLTableRowElement>("tbody tr")];
  const d = await load();
  let step = -1;
  let value = -1;

  function draw(): void {
    rows.forEach((row, i) => {
      const edited = i === step && value !== d.values[i];
      const text = edited ? d.edits[i]![value]! : d.steps[i]!;
      const code = edited ? d.codes[i]![value]! : d.trace[i]!;
      row.querySelectorAll<HTMLElement>(".sym span").forEach((cell, k) => {
        const next = String(code[k]);
        const changed = cell.textContent !== next;
        cell.textContent = next;
        cell.classList.toggle("new", code[k] !== d.trace[i]![k]);
        if (changed && !still())
          cell.animate([{ transform: "rotateX(-90deg)" }, { transform: "none" }], {
            duration: 380, delay: k * 28, easing: "cubic-bezier(.2,.8,.2,1)", fill: "backwards",
          });
      });
      row.querySelector("output")!.textContent = String(edited ? value : d.values[i]);
      const out = row.querySelector<HTMLElement>(".out")!;
      const cut = text.match(/^(.*?) = (\d+)\.$/);
      out.textContent = cut ? `${cut[1]}\u00a0=\u00a0` : text;
      if (cut) {
        const b = document.createElement("b");
        b.textContent = cut[2]!;
        out.append(b, ".");
      }
    });
    outcome!.textContent = message();
  }

  function message(): string {
    const n = step + 1;
    if (value === d.values[step]) return `Step ${n} is back to its original value and code.`;
    const wrote = Number(d.edits[step]![value]!.match(/= (\d+)\.$/)?.[1]);
    if (wrote !== value)
      return `Step ${n} was asked for ${value} but did not follow. This happens for 3 of the 69 edits recorded for this answer.`;
    const letter = d.steps[step]!.match(/ as (\w);/)?.[1];
    const reader = d.steps.findIndex((s, i) => i > step && new RegExp(`= [^=]*\\b${letter}\\b`).test(s));
    const rest = reader < 0 ? "" :
      ` Step ${reader + 1} depends on step ${n} but keeps its earlier result, because its own code stores that result.`;
    return `Step ${n} now ends in ${value}. The other steps are unchanged.${rest}`;
  }

  table.addEventListener("click", (e) => {
    const b = (e.target as Element).closest<HTMLButtonElement>("button");
    if (!b) return;
    const i = rows.indexOf(b.closest("tr")!);
    const from = i === step ? value : d.values[i]!;
    step = i;
    value = (from + Number(b.dataset.by) + 23) % 23;
    draw();
  });
}
