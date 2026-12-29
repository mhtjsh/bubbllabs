// Home page demo. Shows recorded outputs of the released DiSC model (demo-data.json):
// for each step, all 23 possible values were encoded and decoded in advance.
(async () => {
  const list = document.getElementById("steps");
  const outcome = document.getElementById("outcome");
  const d = await fetch("assets/demo-data.json").then((r) => r.json());
  let step = null, value = null;

  function draw() {
    [...list.children].forEach((li, i) => {
      const edited = i === step && value !== d.values[i];
      const text = edited ? d.edits[i][value] : d.steps[i];
      const code = edited ? d.codes[i][value] : d.trace[i];
      li.querySelectorAll(".code i").forEach((dot, k) => {
        dot.style.setProperty("--v", (code[k] / 999).toFixed(3));
        dot.classList.toggle("new", code[k] !== d.trace[i][k]);
      });
      li.querySelector("output").textContent = edited ? value : d.values[i];
      const cut = text.match(/^(.*?)(\d+)\.$/);
      const span = li.querySelector(".written span");
      span.textContent = cut ? cut[1].replace(/ = $/, "\u00a0=\u00a0") : text;
      if (cut) {
        const b = document.createElement("b");
        b.textContent = cut[2];
        span.append(b, ".");
      }
    });
    outcome.textContent = message();
  }

  function message() {
    const n = step + 1;
    if (value === d.values[step]) return `Step ${n} is back to its original value, so nothing has changed.`;
    const wrote = Number((d.edits[step][value].match(/= (\d+)\.$/) || [])[1]);
    if (wrote !== value) return `Step ${n} was asked for ${value} and did not follow. This is one of the few edits the model gets wrong.`;
    const letter = (d.steps[step].match(/ as (\w);/) || [])[1];
    const reader = d.steps.findIndex((s, i) => i > step && new RegExp(`= [^=]*\\b${letter}\\b`).test(s));
    return `Step ${n} now ends in ${value}, and the other two steps are untouched.` +
      (reader < 0 ? "" : ` Step ${reader + 1} uses step ${n}, yet keeps its old result, because its own code stores that result.`);
  }

  list.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    const i = [...list.children].indexOf(b.closest("li"));
    const from = i === step ? value : d.values[i];
    step = i;
    value = (from + Number(b.dataset.by) + 23) % 23;
    draw();
  });
})();
