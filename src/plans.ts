// The examples behind the home page figure. A plan has three decisions, and
// each decision has two options. The sentences are written by us, by hand, to
// show the idea: one plan can be said in several ways.
export interface Example {
  /** What each half disc says, for either option. */
  decisions: [string, string][];
  /** The words each decision puts into a sentence. */
  words: [string, string][];
  /** Ways to say it. {0}, {1} and {2} are the decisions. */
  ways: string[];
  /** Which decision the figure changes by itself. */
  change: number;
}

export const EXAMPLES: Example[] = [
  {
    decisions: [["Mira", "Ravi"], ["missed the last train", "missed the last bus"], ["walked home", "took a taxi"]],
    words: [["Mira", "Ravi"], ["the last train", "the last bus"], ["walked home", "took a taxi"]],
    ways: ["{0} missed {1} and {2}.", "{1} had already gone, so {0} {2}.", "{0} {2}, because {1} had left."],
    change: 2,
  },
  {
    decisions: [["A study", "A survey"], ["of 400 people", "of 2,000 people"], ["found no change", "found a small change"]],
    words: [["the study", "the survey"], ["400 people", "2,000 people"], ["no change", "a small change"]],
    ways: ["{0} followed {1} and found {2}.", "Among {1}, {0} found {2}.", "{0} found {2} in {1}."],
    change: 1,
  },
  {
    decisions: [["The ferry", "The coach"], ["left at nine", "left at noon"], ["held up by fog", "held up by snow"]],
    words: [["the ferry", "the coach"], ["nine", "noon"], ["fog", "snow"]],
    ways: ["Held up by {2}, {0} left at {1}.", "{0} left at {1}, late because of {2}.", "{2} kept {0} waiting until {1}."],
    change: 2,
  },
];

export interface Word { text: string; from: number | null }

/** Splits a sentence into the words the plan decided and the words the writer chose. */
export function sentence(e: Example, way: number, picks: number[]): Word[] {
  const parts = e.ways[way]!.split(/(\{\d\})/).filter(Boolean);
  return parts.map((p, i) => {
    const slot = p.match(/^\{(\d)\}$/);
    const from = slot ? Number(slot[1]) : null;
    const text = from == null ? p : e.words[from]![picks[from]!]!;
    return { text: i === 0 ? text[0]!.toUpperCase() + text.slice(1) : text, from };
  });
}
