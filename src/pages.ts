// The words and markup of every page. Shared pieces are at the top.
import { readFileSync } from "node:fs";
import { bar, half } from "./shapes.ts";
import type { Recording } from "./recording.ts";
import { EXAMPLES, sentence } from "./plans.ts";

export interface Page { slug: string; title: string; about: string; updated: string; body: string; data: object[] }
export const NAV = [["research", "Research"], ["publications", "Publications"], ["team", "Team"], ["contact", "Contact"]] as const;

const d = JSON.parse(readFileSync(new URL("../assets/demo-data.json", import.meta.url), "utf8")) as Recording;
const path = (cls: string, shape: string) => `<path class="${cls}" d="${shape}"/>`;

/** The home page figure. It starts as the mark; hero.ts opens it. */
const stage = () => {
  const e = EXAMPLES[0]!;
  const at = ["l0", "l1x", "l2x"];
  return `<div>
      <div class="stage" role="group" aria-label="A plan of three decisions, and a sentence written from it">
        <svg viewBox="0 0 600 480" aria-hidden="true">${path("gist", bar(0, 0, 120, 480))}${path("code", half(146, 170, 310, 60)).repeat(3)}${path("wipe", bar(387, 0, 120, 480))}</svg>
${e.decisions.map(([now], i) => `        <p class="line ${at[i]}">${now}</p><button class="press ${at[i]}" type="button" aria-label="Change this decision"></button>`).join("\n")}
        <p class="said">${sentence(e, 0, [0, 0, 0]).map((w) => (w.from == null ? `<span>${w.text}</span>` : `<b>${w.text}</b>`)).join("")}</p>
      </div>
      <div class="cap"><div><p class="step">&nbsp;</p><p>Bold words come from the plan. Light words are the writer&rsquo;s choice. Press a half disc to change a decision.</p></div><button class="pause" type="button">Pause</button></div>
    </div>`;
};

/** A heading that can be linked to; sections.ts makes the half disc copy the link. */
const head = (id: string, text: string, cls = "") =>
  `<h2 class="see${cls}"><span class="sweep">${text}</span><a class="ref" href="#${id}" aria-label="Copy a link to this section"></a></h2>`;

/** The mark's three pieces, laid out differently for each inner page in style.css. */
const glyph = (page: string) => `<div class="glyph ${page}" aria-hidden="true"><i></i><i></i><i></i></div>`;

const rows = [0, 1, 2].map((i) => i * 58);
const svg = (w: number, h: number, body: string, cls = "") => `<svg class="dia${cls}" viewBox="0 0 ${w} ${h}" aria-hidden="true">${body}</svg>`;
const gist = (cls: string, x: number) => path(cls, bar(x, 0, 22, 164));
const discs = (cls: string, x: number) => rows.map((y) => path(cls, half(x, y, 48, 6))).join("");
const lines = (cls: string, x: number, w: number[]) => rows.map((y, i) => path(cls, bar(x, y, w[i]!, 48))).join("");

// A question becomes a plan, and a plan becomes every line of the text at once.
const planner = svg(440, 164, path("m in1", bar(0, 58, 230, 48)) + gist("mid1", 252) + discs("mid1", 280));
const writer = svg(440, 164, gist("", 0) + discs("", 28) + lines("out1", 64, [330, 250, 300]));
const encoder = svg(440, 164, lines("m in1", 0, [230, 180, 206]) + gist("mid1", 252) + discs("mid1", 280));

// Three small figures for what a good plan is.
const enough = svg(200, 106, [0, 37, 74].map((y) => path("mid1", half(0, y, 32, 4)) + path("out1", bar(26, y, 174, 32))).join(""), " small");
const free = svg(200, 106, path("", half(0, 0, 106, 4)) + [150, 96, 124].map((w, i) => path(`m way w${i}`, bar(63, i * 37, w - 13, 32))).join(""), " small");
const reach = svg(200, 106, path("m in1", bar(0, 37, 136, 32)) + path("mid1", half(143, 0, 106, 4)), " small");

// One piece at a time, against a plan first and then every line together.
const compare = svg(640, 190,
  Array.from({ length: 12 }, (_, i) => `<g class="tick" style="--i:${i}">${path("m", bar(i * 53.6, 0, 46, 48))}</g>`).join("") +
  path("mid1", bar(0, 84, 22, 106)) + [0, 1, 2].map((i) => path("mid1", half(28, 84 + i * 37, 32, 4)) + path("out1", bar(56, 84 + i * 37, [584, 430, 510][i]!, 32))).join(""), " wide");

/** A plan written out: one bar for the whole, one half disc for each part. */
const plan = (whole: string, parts: string[]) =>
  `<div class="plan"><i></i><p>${whole}</p><ul>${parts.map((p) => `<li>${p}</li>`).join("")}</ul></div>`;

const chart = (title: [string, string], unit: string, k: number, items: [string, number][], key: number) =>
  `<table class="bars see"${k ? ` style="--k:${k}"` : ""}><thead hidden><tr><th scope="col">${title[0]}</th><th scope="col">${title[1]}</th></tr></thead><tbody>${items.map(([n, v], i) => `<tr${i === key ? ' class="key"' : ""}><th scope="row">${n}</th><td><div class="val"><i style="--v:${v}"></i><span>${v}${unit}</span></div></td></tr>`).join("")}</tbody></table>`;
const units = chart(["What each entry of the plan follows", "Solutions rebuilt"], "%", 0, [["The steps of the solution", 47.9], ["Fixed lengths of text", 17.2]], 0);
const twice = chart(["Where the plan comes from", "Problems solved"], "%", 0.62, [["Given the right plan", 73.2], ["Making its own plan", 39.1]], 0);
const sizes = chart(["One entry of the plan for each", "Size of the plan"], "&times;", 3.6, [["Step (ours)", 1], ["Piece of a word (Cola-DLM)", 4.9], ["Fixed length of text (NCM)", 12.7]], 0);

const row = (i: number) => {
  const [, text, value] = d.steps[i]!.match(/^(.*?) = (\d+)\.$/)!;
  return `            <tr><td>${i + 1}</td><td><div class="sym">${d.trace[i]!.map((c) => `<span>${c}</span>`).join("")}</div><div class="out">${text}&nbsp;=&nbsp;<b>${value}</b>.</div></td><td class="set"><button type="button" data-by="-1" aria-label="Lower the value of step ${i + 1}">&minus;</button><output>${d.values[i]}</output><button type="button" data-by="1" aria-label="Raise the value of step ${i + 1}">+</button></td></tr>`;
};

const bib = `@misc{joshi2026plans,
  title         = {Plans, Not Positions: Discrete Step Codes as Compact, Editable Text Latents},
  author        = {Joshi, Mohit and Nag, Soumyadeep and Sharma, Vasu and Sheth, Amit},
  year          = {2026},
  eprint        = {2612.34680},
  archivePrefix = {arXiv},
  primaryClass  = {cs.CL},
  url           = {https://arxiv.org/abs/2612.34680}
}`;

// What the site tells search engines about itself. Everything here must also be
// true and visible on the page.
const SITE = "https://bubbllabs.in/";
const LAB = `${SITE}#lab`;
const FOUNDER = `${SITE}team.html#mohit-joshi`;
const website = {
  "@type": "WebSite", "@id": `${SITE}#website`, name: "Bubbl Labs", alternateName: ["Bubbllabs", "bubbllabs.in"],
  url: SITE, inLanguage: "en", publisher: { "@id": LAB },
};
const lab = {
  "@type": "ResearchOrganization", "@id": LAB, name: "Bubbl Labs", alternateName: ["Bubbllabs", "BubblLabs"], url: SITE,
  logo: `${SITE}brand/bubbl-labs-icon.png`, image: `${SITE}assets/share.png`,
  description: "A machine learning research lab in India. We build language models that plan what to say before they write it.",
  slogan: "First the idea, then the words", email: "mpjoshi2425@gmail.com",
  address: { "@type": "PostalAddress", addressCountry: "IN" },
  founder: { "@id": FOUNDER }, sameAs: ["https://github.com/mhtjsh/bubbllabs"],
  knowsAbout: ["Language models", "Latent concept models", "Planning in language models", "Diffusion language models", "Reinforcement learning"],
};
const founder = {
  "@type": "Person", "@id": FOUNDER, name: "Mohit Joshi", jobTitle: "Founder and researcher", url: "https://mhtjsh.github.io/",
  worksFor: { "@id": LAB },
  sameAs: ["https://mhtjsh.github.io/", "https://github.com/mhtjsh", "https://huggingface.co/tbhmohit", "https://www.linkedin.com/in/mohitjoshi2425/", "https://x.com/mojoshi_"],
};
const person = (name: string) => (name === "Mohit Joshi" ? { "@type": "Person", "@id": FOUNDER, name } : { "@type": "Person", name });
const papers = [
  {
    "@type": "ScholarlyArticle", "@id": `${SITE}publications.html#plans-not-positions`,
    headline: "Plans, Not Positions: Discrete Step Codes as Compact, Editable Text Latents",
    author: ["Mohit Joshi", "Soumyadeep Nag", "Vasu Sharma", "Amit Sheth"].map(person),
    datePublished: "2026-12-21", url: "https://arxiv.org/abs/2612.34680", sameAs: "https://mhtjsh.github.io/plans-not-positions/",
  },
  {
    "@type": "Report", "@id": `${SITE}publications.html#implicit-rewards`,
    headline: "Domain-Agnostic Implicit Rewards in Generative Models", author: [person("Mohit Joshi")],
    datePublished: "2026-05-30", url: "https://mhtjsh.github.io/implicit-rewards/",
  },
];

export const pages: Page[] = [
{
  slug: "index",
  updated: "2027-01-01",
  title: "Bubbl Labs | Machine Learning Research Lab in India",
  about: "Bubbl Labs is a machine learning research lab in India. We build language models that decide what to say first, as a plan, and then find the words.",
  data: [website, lab, founder],
  body: `
<section class="hero">
  <div class="wrap">
    <div>
      <h1>First the Idea,<br>Then the Words.</h1>
      <p class="sum">Before you speak, you settle what you mean. Then you choose how to say it. Bubbl Labs builds language models that work the same way: the model makes a plan, and the words follow from it.</p>
      <p class="row"><a class="btn" href="research.html">See how it works</a><a class="btn quiet" href="publications.html">Read our papers</a></p>
    </div>
    ${stage()}
  </div>
</section>
<section class="band" id="how-it-works">
  <div class="wrap">
    ${head("how-it-works", "How It Works", " name")}
    <div class="pair">
      <div class="tile">${planner}<h3>The Planner Decides</h3><p>You ask a question. The planner settles what the answer will say, one decision for each part of it. That is the plan, and it exists before any sentence does.</p></div>
      <div class="tile">${writer}<h3>The Writer Finds the Words</h3><p>The writer turns the plan into text, every part at the same time. One plan can be said in many ways, so the wording is the writer&rsquo;s to choose.</p></div>
    </div>
  </div>
</section>
<section class="band" id="good-plan">
  <div class="wrap">
    ${head("good-plan", "What Makes a Good Plan", " name")}
    <div class="works">
      <div class="work quality">${enough}<div><h3>It holds enough</h3><p class="about">Everything the answer needs is there. Hand the plan to the writer, and a right answer comes back.</p></div></div>
      <div class="work quality">${free}<div><h3>It leaves the wording free</h3><p class="about">It says what, and lets the writer say how. A plan that stored every word would only be a copy of the text, and the model would still have to guess each word.</p></div></div>
      <div class="work quality">${reach}<div><h3>It can be found</h3><p class="about">The model can work it out from the question alone, because the question is all it has when someone asks.</p></div></div>
    </div>
    <p class="big">The three pull against each other. A plan that holds more is safer, and harder to find. Doing all three at once is what this lab works on.</p>
  </div>
</section>
<section class="band" id="why-plan">
  <div class="wrap">
    ${head("why-plan", "What a Plan Gives You", " name")}
    <dl class="gains">
      <div><dt>Read it</dt><dd>See what the model has decided before it writes a single word.</dd></div>
      <div><dt>Change it</dt><dd>Swap one decision and only that part of the text is rewritten. In our first model, a changed maths step took its new value nine times out of ten.</dd></div>
      <div><dt>Check it</dt><dd>Ask two separate questions: was the plan right, and was it written well? Then you know which part to improve.</dd></div>
    </dl>
  </div>
</section>
<section class="band" id="work">
  <div class="wrap">
    ${head("work", "Our Work So Far", " name")}
    <div class="works">
      <article class="work">
        <p class="id"><b>Paper</b>December 2026</p>
        <div>
          <h3>Plans, Not Positions</h3>
          <p class="by">Mohit Joshi, Soumyadeep Nag, Vasu Sharma, Amit Sheth</p>
          <p class="about">Our first model that plans before it writes. It keeps one code for the whole answer and a small code for each step, so any step can be changed by itself. We tested it on maths solutions, short stories and news summaries.</p>
        </div>
        <a class="go" href="https://arxiv.org/abs/2612.34680">Read paper</a>
      </article>
      <article class="work">
        <p class="id"><b>Technical report</b>May 2026</p>
        <div>
          <h3>Domain-Agnostic Implicit Rewards in Generative Models</h3>
          <p class="by">Mohit Joshi</p>
          <p class="about">Can a model learn from good reasoning without being told the right answer? A proposal, and the experiments that would test it.</p>
        </div>
        <a class="go" href="https://mhtjsh.github.io/implicit-rewards/">Read report</a>
      </article>
    </div>
  </div>
</section>
<section class="join" id="join">
  <h2>Work with us.<br>Push the frontier.</h2>
  <div>
    <p>We are a small research group. If you care about how machines decide what to say, whatever your field, we would like to talk.</p>
    <a class="btn" href="contact.html">Get in touch</a>
  </div>
</section>`,
},
{
  slug: "research",
  updated: "2027-01-01",
  title: "Research: Language Models That Plan | Bubbl Labs",
  about: "How Bubbl Labs teaches language models to plan: what a plan is, what makes a good one, how we test it, and what we are building next. Written for anyone.",
  data: [lab, founder],
  body: `
<section class="sub">
  <div class="wrap">
    <div>
      <h1>Teaching Models to Plan.</h1>
      <p class="sum">What a plan is, what makes a good one, and what we have learned so far. You don&rsquo;t need a background in machine learning to read this page.</p>
    </div>
    ${glyph("research")}
  </div>
</section>
<nav class="index" aria-label="On this page"><div class="wrap"><a href="#idea">Idea</a><a href="#architecture">Architecture</a><a href="#principles">Principles</a><a href="#structure">Structure</a><a href="#editing">Editing</a><a href="#evaluation">Evaluation</a><a href="#compression">Compression</a><a href="#directions">Directions</a><a href="#rewards">Rewards</a><a href="#glossary">Glossary</a></div></nav>
<section class="band part" id="idea">
  <div class="wrap"><div class="area">
    <div>${head("idea", "Idea")}<p class="tag">Meaning first, then the sentence.</p></div>
    <div class="prose">
      <p>When someone asks you a question, you settle what you mean before you pick the words. You could say the same thing five ways, and it would still be the same answer.</p>
      <p>Most language models work in one stream. They write a small piece of a word, then the next, and each piece has to follow from the ones before it. What to say and how to say it are decided together.</p>
      <p>We study models that take the two apart. They decide the content first, as a plan, and then write every part of the text from it. Researchers call them <a href="#glossary">concept models</a>.</p>
      <figure class="fig">${compare}<figcaption>Top: one piece at a time. Bottom: a plan first, then every line together.</figcaption></figure>
    </div>
  </div></div>
</section>
<section class="band part" id="architecture">
  <div class="wrap"><div class="area">
    <div>${head("architecture", "Architecture")}<p class="tag">Three parts, each with one job.</p></div>
    <div class="prose">
      <div class="parts">
        <div>${planner}<h3>Planner</h3><p>Reads the question and makes the plan.</p></div>
        <div>${writer}<h3>Writer</h3><p>Reads the plan and writes the text, all parts at once.</p></div>
        <div>${encoder}<h3>Encoder</h3><p>Works only while the model is learning. It reads a finished answer and finds the plan behind it, so the planner has something to aim for.</p></div>
      </div>
      <p>The plan is the part that matters most. When it is right, the writer&rsquo;s job is easy. When it is wrong, good writing cannot save the answer.</p>
    </div>
  </div></div>
</section>
<section class="band part" id="principles">
  <div class="wrap"><div class="area">
    <div>${head("principles", "Principles")}<p class="tag">What a good plan has to do.</p></div>
    <div class="prose">
      <p>A plan should hold what the answer needs and leave the wording to the writer. Here is the difference between a plan and a copy.</p>
      <figure class="fig versus">
        <div><p class="ft">A plan keeps the decisions</p>${plan("How Mira got home", ["Mira", "missed the last train", "walked home"])}<p class="then">So the writer can say it many ways:</p><ul class="says"><li>Mira missed the last train and walked home.</li><li>The last train had already gone, so Mira walked home.</li><li>Mira walked home, because the last train had left.</li></ul></div>
        <div><p class="ft">A copy keeps the exact words</p><p class="copy">Mira missed the last train and walked home.</p><p class="then">So only one sentence can come back, and the model has to guess every word of it in advance.</p></div>
        <figcaption>An example we wrote to show the idea.</figcaption>
      </figure>
      <p><b>Enough.</b> Give the writer the plan, and a right answer comes back, though maybe in other words. What counts as enough depends on the task. A maths solution needs every number. A news summary needs the facts and none of the phrasing.</p>
      <p><b>Free.</b> The wording stays with the writer, who can see the whole plan while choosing it. This is also what makes a plan easy to change: a decision can move without dragging a sentence along.</p>
      <p><b>Possible to find.</b> The planner has only the question. A perfect plan is no use if nothing in the question leads to it.</p>
      <p>These pull against each other. Keep every word, and the plan is safe but hard to find. Keep too little, and the answer breaks. We believe a good balance exists, and that wording gets easier to choose once the content is settled. That second part is still a bet, and testing it is a large part of our work.</p>
    </div>
  </div></div>
</section>
<section class="band part" id="structure">
  <div class="wrap"><div class="area">
    <div>${head("structure", "Structure")}<p class="tag">A plan that follows the meaning.</p></div>
    <div class="prose">
      <p>Think of how you remember yesterday. You keep the gist of the day and a few details for each event. You don&rsquo;t keep a recording cut into ten-minute blocks.</p>
      <figure class="fig">${plan("Yesterday: a long day that ended well", ["Morning meetings, and one ran over", "Lunch on the steps in the sun", "Dinner with an old friend"])}<figcaption>The gist, and one trace for each event. This picture shaped our design. It is not evidence for it.</figcaption></figure>
      <p>Our first model, DiSC, stores an answer the same way: one code for the whole, and one small code for each step. To see whether that matters, we built the same model twice. In one, each code follows a step of a maths solution. In the other, each code covers a fixed length of text, wherever that falls. Then we asked both to rebuild the solutions from their codes.</p>
      <figure class="fig">
        <p class="ft">Maths solutions rebuilt correctly</p>
        ${units}
        <figcaption>384 school-level problems, same model and same plan size, one training run each. Part of the gain comes from pieces having the right lengths: with the steps&rsquo; lengths in shuffled order, the model rebuilt 41.9%. On short stories, the two ways came out about level.</figcaption>
      </figure>
    </div>
  </div></div>
</section>
<section class="band part" id="editing">
  <div class="wrap"><div class="area">
    <div>${head("editing", "Editing")}<p class="tag">Change one decision in a real answer.</p></div>
    <div class="prose">
      <p>Here is a maths solution with three steps. Under each step is its code, eight numbers that hold what the step says. Change a value, and see which numbers and which words move.</p>
      <figure class="fig">
        <div class="scroll"><table class="data edit" id="edit">
          <thead><tr><th scope="col">Step</th><th scope="col">Its code, and the text written from it</th><th scope="col">Value</th></tr></thead>
          <tbody>
${[0, 1, 2].map(row).join("\n")}
          </tbody>
        </table></div>
        <p class="outcome" id="outcome" aria-live="polite">Use the plus and minus buttons to change a value.</p>
        <figcaption>Recorded from our released model. The problems count like a clock with 23 hours, so 14 &times; 6 = 84 comes round to 15.</figcaption>
      </figure>
      <p>The other steps cannot change, because each step is written from its own code. That is by design. What we measured is whether the edited step takes its new value, and it did in 90.5% of 306 edits.</p>
      <p>There is a limit you can see above. If a later step depends on the one you changed, it keeps its old result. Carrying a change through is something our planner still has to learn.</p>
    </div>
  </div></div>
</section>
<section class="band part" id="evaluation">
  <div class="wrap"><div class="area">
    <div>${head("evaluation", "Evaluation")}<p class="tag">Is the plan good? Can the model find it?</p></div>
    <div class="prose">
      <p>Models like these are usually judged by the final text. One score for both parts can&rsquo;t say which part to fix. So we test twice: once with the right plan handed to the writer, and once with the plan the model makes for itself.</p>
      <figure class="fig">
        <p class="ft">Maths problems solved by DiSC</p>
        ${twice}
        <figcaption>384 problems. The first score is the ceiling the plan allows; it was 64.6% in a second training run. The second is what the whole model manages today, the same in both runs.</figcaption>
      </figure>
      <p>The gap tells us where to work. The writer does well with a good plan, and the planner is the part to improve. When we replaced the plan for one wrong step with the right one, that step came out right 82.3% of the time.</p>
      <p>For scale, a standard model trained on the same problems, writing one piece at a time, solves about 96% of them. It takes 112 rounds of work, one after another, where ours takes 28. Matching that quality is the goal.</p>
    </div>
  </div></div>
</section>
<section class="band part" id="compression">
  <div class="wrap"><div class="area">
    <div>${head("compression", "Compression")}<p class="tag">As small as it can be, and no smaller.</p></div>
    <div class="prose">
      <p>Every bit of a plan is something the planner has to get right. If two plans do the same job, the smaller one is the easier one to find. So we measured how much each kind of plan has to store before the writer does equally well.</p>
      <figure class="fig">
        <p class="ft">Size of the plan for the same score on maths</p>
        ${sizes}
        <figcaption>Other groups cut the plan in other places. Cola-DLM keeps an entry for every piece of a word. NCM keeps entries for fixed lengths of text. A third, SONAR, keeps one for each sentence and never reached the score here. On stories the two need 2.7&times; and 4.2&times; our size, and on news summaries 1.0&times; and 1.89&times;. We ran all of them ourselves, two of them on text they were not trained for.</figcaption>
      </figure>
      <p>Ours isn&rsquo;t the smallest possible. A version trained to be small, also with one entry for each step, needed 0.58 times our size on maths. Small plans cut at the steps are the direction we believe in.</p>
    </div>
  </div></div>
</section>
<section class="band part" id="directions">
  <div class="wrap"><div class="area">
    <div>${head("directions", "Directions")}<p class="tag">Better planners, smaller plans.</p></div>
    <div class="prose">
      <p><b>Planners that work things out.</b> Planning a maths solution means solving it. Our planner writes its plan in a few quick rounds, which leaves little room to think. We want one that can reason its way to each decision.</p>
      <p><b>Plans trained to be small.</b> Our first attempt squeezed out the numbers the answer needed. The next one has to protect them.</p>
      <p><b>Plans of any shape.</b> A sum and a story don&rsquo;t need plans of the same size. We would like the model to decide how much planning an answer deserves.</p>
      <p><b>Larger models and more kinds of text.</b> Everything so far is at 45 to 90 million parameters, which is small, and on three tasks. Whether it holds at scale is an open question.</p>
    </div>
  </div></div>
</section>
<section class="band part" id="rewards">
  <div class="wrap"><div class="area">
    <div>${head("rewards", "Rewards")}<p class="tag">Can good reasoning be its own reward?</p></div>
    <div class="prose">
      <p>Models are often trained by checking whether the final answer was right. Many real questions have no answer key. We ask whether the reasoning itself can be a signal: trying a new path, organising the evidence, or noticing a mistake and correcting it.</p>
      <p>This is an early idea with no results yet. <a href="https://mhtjsh.github.io/implicit-rewards/">The technical report</a> sets out the experiments that would confirm it or rule it out.</p>
    </div>
  </div></div>
</section>
<section class="band part" id="glossary">
  <div class="wrap"><div class="area">
    <div>${head("glossary", "Glossary")}<p class="tag">The terms used in our papers.</p></div>
    <div class="prose">
      <dl class="facts terms">
        <dt>Concept model</dt><dd>A model that makes a plan first and then writes the text from it.</dd>
        <dt>Latent</dt><dd>The papers&rsquo; word for the plan, as numbers inside the model.</dd>
        <dt>Gist code</dt><dd>The part of a DiSC plan that describes the whole answer.</dd>
        <dt>Trace code</dt><dd>The part that describes one step.</dd>
        <dt>DiSC</dt><dd>Discrete Step Codes, our first concept model.</dd>
        <dt>Derivation</dt><dd>A maths solution written out step by step.</dd>
        <dt>Token</dt><dd>A small piece of text, often part of a word.</dd>
        <dt>Bits</dt><dd>How we measure the size of a plan.</dd>
      </dl>
      <p>To go further, the <a href="https://mhtjsh.github.io/plans-not-positions/#afterword">afterword</a> explains why we built DiSC, and the <a href="https://arxiv.org/abs/2612.34680">paper</a> has every number and its method.</p>
    </div>
  </div></div>
</section>
<section class="join" id="join">
  <h2>Thinking about the same questions?</h2>
  <div>
    <p>We would like to hear from you, whether you agree with us or not.</p>
    <a class="btn" href="contact.html">Get in touch</a>
  </div>
</section>`,
},
{
  slug: "publications",
  updated: "2027-01-01",
  title: "Publications and Papers | Bubbl Labs",
  about: "Papers and technical reports from Bubbl Labs, including Plans, Not Positions: Discrete Step Codes as Compact, Editable Text Latents.",
  data: [lab, founder, ...papers],
  body: `
<section class="sub">
  <div class="wrap">
    <div>
      <h1>Our Work, in Print.</h1>
      <p class="sum">Preprints and technical reports from the lab. All are free to read.</p>
    </div>
    ${glyph("publications")}
  </div>
</section>
<section class="band part">
  <div class="wrap">
    <div class="works">
      <article class="work" id="plans-not-positions">
        <p class="id"><b>arXiv:2612.34680</b>Preprint, cs.CL<br>21 December 2026</p>
        <div>
          <h3>Plans, Not Positions: Discrete Step Codes as Compact, Editable Text Latents</h3>
          <p class="by">Mohit Joshi, Soumyadeep Nag, Vasu Sharma, Amit Sheth</p>
          <p class="about">A model that plans before it writes, with one code for the whole answer and a small code for each step. Plans that follow the steps of a maths solution rebuild 47.9% of solutions, against 17.2% for plans cut at fixed lengths of text, and changing one code rewrites only its own step. Making a good plan from the question alone is still the hard part. <a href="research.html#idea">The idea in plain words</a> is on our research page.</p>
          <ul class="links">
            <li><a class="go" href="https://arxiv.org/abs/2612.34680">arXiv</a></li>
            <li><a class="go" href="https://arxiv.org/pdf/2612.34680">PDF</a></li>
            <li><a class="go" href="https://mhtjsh.github.io/plans-not-positions/">Project page</a></li>
            <li><a class="go" href="https://huggingface.co/tbhmohit">Models</a></li>
          </ul>
          <details>
            <summary>BibTeX</summary>
            <pre id="bib">${bib}</pre>
            <button class="btn quiet small" type="button" data-copy="#bib">Copy BibTeX</button>
          </details>
        </div>
      </article>
      <article class="work" id="implicit-rewards">
        <p class="id"><b>Technical report</b>30 May 2026</p>
        <div>
          <h3>Domain-Agnostic Implicit Rewards in Generative Models</h3>
          <p class="by">Mohit Joshi</p>
          <p class="about">Can good reasoning be a reward by itself, without an answer key? The report proposes a way to measure exploring, organising and self-correcting, and sets out the experiments that would confirm or reject the idea. It is a hypothesis and a plan, with no completed results.</p>
          <ul class="links"><li><a class="go" href="https://mhtjsh.github.io/implicit-rewards/">Read the report</a></li></ul>
        </div>
      </article>
    </div>
  </div>
</section>`,
},
{
  slug: "team",
  updated: "2027-01-01",
  title: "Team: Mohit Joshi, Founder | Bubbl Labs",
  about: "Bubbl Labs is a machine learning research lab in India, founded by Mohit Joshi. Who we are, what we study, and the people behind the work.",
  data: [lab, founder],
  body: `
<section class="sub">
  <div class="wrap">
    <div>
      <h1>The People Behind the Work.</h1>
      <p class="sum">A small, focused research group. We follow hard problems wherever they lead.</p>
    </div>
    ${glyph("team")}
  </div>
</section>
<section class="band part" id="about">
  <div class="wrap"><div class="area">
    <div>${head("about", "About the Lab")}<p class="tag">What Bubbl Labs is</p></div>
    <div class="prose">
      <p>Bubbl Labs is a machine learning research lab in India, founded by Mohit Joshi. We study language models that decide what to say, as a plan, before they write it.</p>
      <p>The name is two words, and Bubbl has no &ldquo;e&rdquo;. You may also see it written as one word, Bubbllabs, as in our address, bubbllabs.in.</p>
    </div>
  </div></div>
</section>
<section class="band part" id="mohit-joshi">
  <div class="wrap"><div class="area">
    <div>${head("mohit-joshi", "Mohit Joshi")}<p class="tag">Founder and researcher</p></div>
    <div class="prose">
      <p>Mohit came to machine learning through medicine. He started with medical reasoning in language models, moved to uncertainty in clinical text, and then to segmenting stroke lesions, where he designed the Size Penalty Loss for his undergraduate thesis.</p>
      <p>He now works on language models that plan before they write, on diffusion language models, and on learning without explicit rewards.</p>
      <dl class="facts">
        <dt>Also at</dt><dd>Indian AI Research Organisation (IAIRO), pre-training researcher<br>UCSF Department of Medicine, visiting researcher</dd>
        <dt>Interests</dt><dd><ul class="chips"><li>Latent concept models</li><li>Concept combination</li><li>Diffusion language models</li><li>Non-rewardable RL</li><li>Recursive language models</li><li>AI safety</li></ul></dd>
        <dt>Links</dt><dd><a href="https://mhtjsh.github.io/">Website</a>, <a href="https://github.com/mhtjsh">GitHub</a>, <a href="mailto:mpjoshi2425@gmail.com">email</a></dd>
      </dl>
    </div>
  </div></div>
</section>`,
},
{
  slug: "contact",
  updated: "2027-01-01",
  title: "Contact | Bubbl Labs",
  about: "Get in touch with Bubbl Labs about research collaboration or questions on our papers.",
  data: [lab, founder],
  body: `
<section class="sub">
  <div class="wrap">
    <div>
      <h1>Let&rsquo;s Talk.</h1>
      <p class="sum">We welcome researchers at every career stage, whatever your field. Tell us what you work on and what you have in mind.</p>
    </div>
    ${glyph("contact")}
  </div>
</section>
<section class="band part" id="email">
  <div class="wrap"><div class="area">
    <div>
      ${head("email", "Email")}
      <p class="mail"><a href="mailto:mpjoshi2425@gmail.com">mpjoshi2425@gmail.com</a></p>
      <button class="btn quiet small" type="button" data-copy="mpjoshi2425@gmail.com">Copy address</button>
    </div>
    <form id="write">
      ${head("write", "Send a Message")}
      <label>Name<input name="name" autocomplete="name" required></label>
      <label>Research interest<input name="topic" placeholder="Anything you like" required></label>
      <label>Message<textarea name="message" required></textarea></label>
      <div><button class="btn" type="submit">Continue in email</button></div>
    </form>
  </div></div>
</section>`,
},
];
