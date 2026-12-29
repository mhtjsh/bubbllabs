// Outputs recorded from the released DiSC model for one answer: for each of its
// three steps, all 23 possible values were run in advance.
export interface Recording {
  steps: string[];
  values: number[];
  edits: string[][];
  codes: number[][][];
  trace: number[][];
}

let once: Promise<Recording> | undefined;
export const load = (): Promise<Recording> =>
  (once ??= fetch("assets/demo-data.json").then((r) => r.json() as Promise<Recording>));

/** "… so G = 6." becomes ["… so", "G = 6"], so the result can be set larger. */
export function split(step: string): [lead: string, value: string] {
  const m = step.replaceAll("*", "\u00d7").match(/^(.*? so) (.*)\.$/);
  if (!m) return [step, ""];
  const parts = m[2]!.split(" = ");
  return parts.length > 2
    ? [`${m[1]} ${parts.slice(0, -1).join(" = ")}`, `= ${parts.at(-1)}`]
    : [m[1]!, m[2]!];
}
