// Light and dark switch. Dark is the default; the choice is remembered.
const root = document.documentElement;
document.querySelector(".theme").addEventListener("click", (e) => {
  const light = root.dataset.theme !== "light";
  if (light) root.dataset.theme = "light"; else delete root.dataset.theme;
  try { localStorage.setItem("theme", light ? "light" : "dark"); } catch {}
  e.currentTarget.setAttribute("aria-label", light ? "Switch to dark mode" : "Switch to light mode");
});

// Copy buttons and the contact form. The site has no server, so the form
// opens a ready-written message in the visitor's own email app.
document.querySelectorAll("[data-copy]").forEach((b) => {
  const label = b.textContent;
  b.addEventListener("click", async () => {
    const text = b.dataset.copy.startsWith("#") ? document.querySelector(b.dataset.copy).textContent : b.dataset.copy;
    try { await navigator.clipboard.writeText(text); b.textContent = "Copied"; }
    catch { b.textContent = "Select the text to copy it"; }
    setTimeout(() => { b.textContent = label; }, 1800);
  });
});
document.getElementById("write")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const subject = `${f.get("topic")} (from ${f.get("name")})`;
  const body = `${f.get("message")}\n\n${f.get("name")}`;
  location.href = `mailto:mpjoshi2425@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});
