// The edit table on the research page. Shows recorded outputs of the released DiSC
// model (demo-data.json): for each step, all 23 values were run in advance.
(async () => {
  const rows = [...document.querySelectorAll("#edit tbody tr")];
  const outcome = document.getElementById("outcome");
  const d = await fetch("assets/demo-data.json").then((r) => r.json());
  let step = null, value = null;

  function draw() {
    rows.forEach((row, i) => {
      const edited = i === step && value !== d.values[i];
      const text = edited ? d.edits[i][value] : d.steps[i];
      const code = edited ? d.codes[i][value] : d.trace[i];
      row.querySelectorAll(".sym span").forEach((cell, k) => {
        cell.textContent = code[k];
        cell.classList.toggle("new", code[k] !== d.trace[i][k]);
      });
      row.querySelector("output").textContent = edited ? value : d.values[i];
      const out = row.querySelector(".out");
      const cut = text.match(/^(.*?) = (\d+)\.$/);
      out.textContent = cut ? `${cut[1]}\u00a0=\u00a0` : text;
      if (cut) {
        const b = document.createElement("b");
        b.textContent = cut[2];
        out.append(b, ".");
      }
    });
    outcome.textContent = message();
  }

  function message() {
    const n = step + 1;
    if (value === d.values[step]) return `Step ${n} is back to its original value and code.`;
    const wrote = Number((d.edits[step][value].match(/= (\d+)\.$/) || [])[1]);
    if (wrote !== value) return `Step ${n} was asked for ${value} but did not follow. This happens for 3 of the 69 edits recorded for this answer.`;
    const letter = (d.steps[step].match(/ as (\w);/) || [])[1];
    const reader = d.steps.findIndex((s, i) => i > step && new RegExp(`= [^=]*\\b${letter}\\b`).test(s));
    return `Step ${n} now ends in ${value}. The other steps are unchanged.` +
      (reader < 0 ? "" : ` Step ${reader + 1} depends on step ${n} but keeps its earlier result, because its own code stores that result.`);
  }

  document.getElementById("edit").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    const i = rows.indexOf(b.closest("tr"));
    const from = i === step ? value : d.values[i];
    step = i;
    value = (from + Number(b.dataset.by) + 23) % 23;
    draw();
  });
})();
