// The words and markup of every page. Shared pieces are at the top.
import { readFileSync } from "node:fs";
import { bar, half } from "./shapes.ts";
import type { Recording } from "./recording.ts";
import { split } from "./recording.ts";

export interface Page { slug: string; title: string; about: string; body: string; head?: string }
export const NAV = [["research", "Research"], ["publications", "Publications"], ["team", "Team"], ["contact", "Contact"]] as const;

const d = JSON.parse(readFileSync(new URL("../assets/demo-data.json", import.meta.url), "utf8")) as Recording;
const path = (cls: string, shape: string) => `<path class="${cls}" d="${shape}"/>`;

/** The home page figure. It starts as the mark; hero.ts opens it. */
const stage = () => `<div>
      <div class="stage" role="group" aria-label="Three step codes beside the text each one decodes to">
        <svg viewBox="0 0 600 480" aria-hidden="true">${path("gist", bar(0, 0, 120, 480))}${path("code", half(146, 170, 310, 60)).repeat(3)}${[0, 1, 2].map((i) => path("wipe", bar(387, 160 * i, 120, i < 2 ? 161 : 160))).join("")}</svg>
${[0, 1, 2].map((i) => {
  const [lead, value] = split(d.steps[i]!);
  const at = ["l0", "l1x", "l2x"][i];
  return `        <p class="line ${at}"><span>${lead}</span><b>${value}</b></p><button class="press ${at}" type="button" aria-label="Change the code for step ${i + 1}"></button>`;
}).join("\n")}
      </div>
      <div class="cap"><p>One code per step, and the text it decodes to. Press a code to change it. These are recorded outputs on arithmetic modulo 23, where 14 &times; 6 = 15.</p><button class="pause" type="button">Pause</button></div>
    </div>`;

/** The mark's three pieces, laid out differently for each inner page in style.css. */
const glyph = (page: string) => `<div class="glyph ${page}" aria-hidden="true"><i></i><i></i><i></i></div>`;

const rows = [0, 1, 2].map((i) => i * 58);
const latent = `<svg class="dia" viewBox="0 0 440 164" aria-hidden="true">${rows.map((y, i) => path("m in1", bar(0, y, [150, 118, 136][i]!, 48))).join("")}${path("mid1", bar(162, 0, 22, 164))}${rows.map((y) => path("mid1", half(190, y, 48, 6))).join("")}${rows.map((y, i) => path("out1", bar(226, y, [214, 160, 190][i]!, 48))).join("")}</svg>`;
const swap = `<svg class="dia" viewBox="0 0 440 164" aria-hidden="true">${path("m", bar(0, 0, 22, 164))}${rows.map((y, i) => path(i === 1 ? "m old2" : "m", half(28, y, 48, 6)) + path("m", bar(64, y, [330, 270, 300][i]!, 48))).join("")}${path("new2", half(28, 58, 48, 6))}${path("txt2", bar(64, 58, 270, 48))}</svg>`;

const chart = (title: [string, string], unit: string, k: number, items: [string, number][], key: number) =>
  `<table class="bars see"${k ? ` style="--k:${k}"` : ""}><thead hidden><tr><th scope="col">${title[0]}</th><th scope="col">${title[1]}</th></tr></thead><tbody>${items.map(([n, v], i) => `<tr${i === key ? ' class="key"' : ""}><th scope="row">${n}</th><td><div class="val"><i style="--v:${v}"></i><span>${v}${unit}</span></div></td></tr>`).join("")}</tbody></table>`;
const recovered = `<figure class="fig"><p class="ft">Answers recovered, by what each code covers</p>${chart(["What each code covers", "Answers recovered"], "%", 0, [["Steps of the answer", 47.9], ["Random segments", 41.9], ["Overlapping chunks", 26], ["Chunks, told where steps end", 18], ["Fixed chunks of text", 17.2]], 0).replace(">26%", ">26.0%").replace(">18%", ">18.0%")}<figcaption>384 grade-school derivations, decoded from the encoded answer. The model and code size are the same throughout, with one training run per row.</figcaption></figure>`;
const bits = chart(["Task", "Bits relative to DiSC"], "&times;", 3.6, [["DiSC, on every task", 1], ["NCM on derivations", 12.7], ["NCM on stories", 4.2], ["NCM on news summaries", 1.89]], 0);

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

const organization = `
<script type="application/ld+json">${JSON.stringify({
  "@context": "https://schema.org", "@type": "ResearchOrganization", name: "Bubbl Labs", alternateName: "Bubbllabs",
  url: "https://bubbllabs.in/", logo: "https://bubbllabs.in/assets/logo.svg",
  founder: { "@type": "Person", name: "Mohit Joshi", url: "https://mhtjsh.github.io/" },
})}</script>`;

export const pages: Page[] = [
{
  slug: "index",
  title: "Bubbl Labs | Machine learning research",
  about: "Bubbl Labs is a machine learning research lab in India. We study latent concept models: systems that write a compact plan before they write text.",
  head: organization,
  body: `
<section class="hero">
  <div class="wrap">
    <div>
      <h1>What Should a Language Model Plan?</h1>
      <p class="sum">We study latent concept models, systems that write a compact plan before they write text. Our research asks whether the plan is the right unit of meaning, and how to make it editable, measurable and composable.</p>
      <p class="row"><a class="btn" href="research.html">View research</a><a class="btn quiet" href="publications.html">Read publications</a></p>
    </div>
    ${stage()}
  </div>
</section>
<section class="band">
  <div class="wrap">
    <h2 class="name see"><span class="sweep">Research Focus</span></h2>
    <div class="pair">
      <div class="tile">${latent}<h3>Latent Concept Models</h3><p>We study systems that first write a compact plan fixing what an answer will say, then decode it into text. We measure the plan and the generator separately, and ask how many bits a plan truly needs.</p></div>
      <div class="tile">${swap}<h3>Concept Combination &amp; Editability</h3><p>Changing one symbol should rewrite only the concept it describes. We develop Discrete Step Codes (DiSC), with one gist code per answer and one trace code per step, to make edits precise and measurable.</p></div>
    </div>
  </div>
</section>
<section class="band" aria-label="Results from our DiSC paper">
  <dl class="wrap stats see">
    <div><dt><span data-count="47.9">47.9</span>%<i style="--v:47.9"></i></dt><dd>of derivations recovered when codes follow steps, against 17.2% for fixed positions</dd></div>
    <div><dt><span data-count="12.7">12.7</span>&times;<i class="few" style="--v:7.874"></i></dt><dd>the bits NCM needs to match DiSC on derivations</dd></div>
    <div><dt><span data-count="90.5">90.5</span>%<i style="--v:90.5"></i></dt><dd>of edited derivation steps follow their new code</dd></div>
    <div><dt><span data-count="82.3">82.3</span>%<i style="--v:82.3"></i></dt><dd>of wrongly planned steps are fixed by correcting one code</dd></div>
  </dl>
</section>
<section class="band">
  <div class="wrap">
    <h2 class="name see"><span class="sweep">Featured Work</span></h2>
    <div class="works">
      <article class="work">
        <p class="id"><b>arXiv:2612.34680</b>December 2026</p>
        <div>
          <h3>Plans, Not Positions: Discrete Step Codes as Compact, Editable Text Latents</h3>
          <p class="by">Mohit Joshi, Soumyadeep Nag, Vasu Sharma, Amit Sheth</p>
          <p class="about">We measure the latent and the generator apart, and propose DiSC: one discrete gist code per answer and one trace code per step. Editing one trace code rewrites its own step and no other.</p>
        </div>
        <a class="go" href="https://arxiv.org/abs/2612.34680">Read paper</a>
      </article>
      <article class="work">
        <p class="id"><b>Technical report</b>May 2026</p>
        <div>
          <h3>Domain-Agnostic Implicit Rewards in Generative Models</h3>
          <p class="by">Mohit Joshi</p>
          <p class="about">A hypothesis and test plan for finding reward signals inside a model&rsquo;s own reasoning, without labels for the final answer.</p>
        </div>
        <a class="go" href="https://mhtjsh.github.io/implicit-rewards/">Read report</a>
      </article>
    </div>
  </div>
</section>
<section class="join">
  <h2>Work with us.<br>Push the frontier.</h2>
  <div>
    <p>We are a small, focused research group working on latent concept models and concept combination in language. We welcome conversations with anyone whose work intersects ours.</p>
    <a class="btn" href="contact.html">Get in touch</a>
  </div>
</section>`,
},
{
  slug: "research",
  title: "Research | Bubbl Labs",
  about: "Research at Bubbl Labs on latent concept models, Discrete Step Codes, concept combination and editable text latents for language model planning.",
  body: `
<section class="sub">
  <div class="wrap">
    <div>
      <h1>Plans, Not Positions.</h1>
      <p class="sum">Is the plan the right unit of meaning for a language model, and can we make it editable, measurable and composable?</p>
    </div>
    ${glyph("research")}
  </div>
</section>
<section class="band part">
  <div class="wrap"><div class="area">
    <div><h2 class="see"><span class="sweep">Latent Concept Models</span></h2><p class="tag">Separating what a model plans to say from how it says it.</p></div>
    <div class="prose">
      <p>Concept models first write a compact latent that fixes what an answer will say, then decode it into text. They are judged by that text, which hides whether a failure lies in the plan or in the model that predicts it.</p>
      <p>We measure the two apart. We decode the encoded reference answer and count how many bits the plan needs to reach a given score. NCM, whose codes cover fixed runs of text, needs more bits than our method on all three tasks.</p>
      <figure class="fig">
        <p class="ft">Bits NCM needs to match DiSC&rsquo;s score</p>
        ${bits}
      </figure>
    </div>
  </div></div>
</section>
<section class="band part">
  <div class="wrap"><div class="area">
    <div><h2 class="see"><span class="sweep">Discrete Step Codes (DiSC)</span></h2><p class="tag">One gist code per answer. One trace code per step.</p></div>
    <div class="prose">
      <p>A single gist code captures the whole answer, and a small trace code captures each step. One decoder then writes all the steps in parallel.</p>
      <p>What a code is attached to matters. On derivations, codes that follow steps recover far more answers than codes that follow positions. On stories, the two come out about level.</p>
      ${recovered}
    </div>
  </div></div>
</section>
<section class="band part" id="edits">
  <div class="wrap"><div class="area">
    <div><h2 class="see"><span class="sweep">Concept Combination &amp; Editability</span></h2><p class="tag">Change one symbol. Rewrite one concept.</p></div>
    <div class="prose">
      <p>In DiSC, a step is written from its own trace code and never sees the others, so an edit cannot spill into another step. That part is by design. What we measure is whether the edited step follows its new code, and on derivations it does 90.5% of the time.</p>
      <p>Change a value below to see which symbols and which text change.</p>
      <figure class="fig">
        <div class="scroll"><table class="data edit" id="edit">
          <thead><tr><th scope="col">Step</th><th scope="col">Trace code, and the text decoded from it</th><th scope="col">Value</th></tr></thead>
          <tbody>
${[0, 1, 2].map(row).join("\n")}
          </tbody>
        </table></div>
        <p class="outcome" id="outcome" aria-live="polite">Use the plus and minus buttons to change a value.</p>
        <figcaption>Recorded outputs of the released model, on a problem in arithmetic modulo 23, where 14 &times; 6 = 15. <a href="https://mhtjsh.github.io/plans-not-positions/">See more examples</a>.</figcaption>
      </figure>
    </div>
  </div></div>
</section>
<section class="band part">
  <div class="wrap"><div class="area">
    <div><h2 class="see"><span class="sweep">Reasoning Without Labels</span></h2><p class="tag">Can the reasoning itself carry a reward?</p></div>
    <div class="prose">
      <p>Reinforcement learning usually needs to know whether the final answer was right. We ask whether exploring a new path, organising evidence or correcting a mistake can act as a signal instead. This is a working hypothesis, with no results to report yet.</p>
      <p><a href="https://mhtjsh.github.io/implicit-rewards/">Read the technical report</a></p>
    </div>
  </div></div>
</section>
<section class="band part">
  <div class="wrap"><div class="area">
    <div><h2 class="see"><span class="sweep">Open Problems</span></h2><p class="tag">Easy to decode, hard to predict.</p></div>
    <div class="prose">
      <p><b>Predicting the plan.</b> DiSC is close to a masked diffusion model of its size on derivations and behind autoregressive models on all three tasks, because its planners spend several times the bits a token model needs.</p>
      <p><b>Combining concepts.</b> We want to know whether codes from different answers can be composed into a new, coherent one.</p>
    </div>
  </div></div>
</section>
<section class="join">
  <h2>Interested in collaborating?</h2>
  <div>
    <p>If your work touches latent concept models, discrete diffusion or editable representations, we would like to hear from you.</p>
    <a class="btn" href="contact.html">Get in touch</a>
  </div>
</section>`,
},
{
  slug: "publications",
  title: "Publications | Bubbl Labs",
  about: "Papers and technical reports from Bubbl Labs, including Plans, Not Positions: Discrete Step Codes as Compact, Editable Text Latents.",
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
      <article class="work">
        <p class="id"><b>arXiv:2612.34680</b>Preprint, cs.CL<br>21 December 2026</p>
        <div>
          <h3>Plans, Not Positions: Discrete Step Codes as Compact, Editable Text Latents</h3>
          <p class="by">Mohit Joshi, Soumyadeep Nag, Vasu Sharma, Amit Sheth</p>
          <p class="about">Concept models are judged by the text they produce, which hides whether the plan or its prediction failed. This paper measures the two apart and introduces Discrete Step Codes. Codes that follow the steps of a derivation recover 47.9% of answers, against 17.2% for codes that follow positions, and editing one code rewrites its own step only. Generating from a prompt remains the open problem.</p>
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
      <article class="work">
        <p class="id"><b>Technical report</b>30 May 2026</p>
        <div>
          <h3>Domain-Agnostic Implicit Rewards in Generative Models</h3>
          <p class="by">Mohit Joshi</p>
          <p class="about">Can patterns in a model&rsquo;s intermediate reasoning act as rewards, without knowing the final answer? The report proposes epiplexity as a way to measure exploration, structuring and self-correction, and sets out the experiments that would confirm or reject the idea. It is a hypothesis and plan, with no completed results.</p>
          <ul class="links"><li><a class="go" href="https://mhtjsh.github.io/implicit-rewards/">Read the report</a></li></ul>
        </div>
      </article>
    </div>
  </div>
</section>`,
},
{
  slug: "team",
  title: "Team | Bubbl Labs",
  about: "Bubbl Labs was founded by Mohit Joshi, a machine learning researcher working on latent concept models and diffusion language models.",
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
<section class="band part">
  <div class="wrap"><div class="area">
    <div><h2 class="see"><span class="sweep">Mohit Joshi</span></h2><p class="tag">Founder and researcher</p></div>
    <div class="prose">
      <p>Mohit came to machine learning through medicine. He started with medical reasoning in language models, moved to uncertainty in clinical text, and then to segmenting stroke lesions, where he designed the Size Penalty Loss for his undergraduate thesis.</p>
      <p>He now works on latent concept models and concept combination, diffusion language models, and reinforcement learning without explicit rewards.</p>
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
  title: "Contact | Bubbl Labs",
  about: "Get in touch with Bubbl Labs about research collaboration or questions on our papers.",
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
<section class="band part">
  <div class="wrap"><div class="area">
    <div>
      <h2 class="see"><span class="sweep">Email</span></h2>
      <p class="mail"><a href="mailto:mpjoshi2425@gmail.com">mpjoshi2425@gmail.com</a></p>
      <button class="btn quiet small" type="button" data-copy="mpjoshi2425@gmail.com">Copy address</button>
    </div>
    <form id="write">
      <h2 class="see"><span class="sweep">Send a Message</span></h2>
      <label>Name<input name="name" autocomplete="name" required></label>
      <label>Research interest<input name="topic" placeholder="Anything you like" required></label>
      <label>Message<textarea name="message" required></textarea></label>
      <div><button class="btn" type="submit">Open in your email app</button></div>
      <p class="note">This fills in an email for you to check and send. Nothing is stored on this site.</p>
    </form>
  </div></div>
</section>`,
},
];
