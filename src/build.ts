// Writes the finished site into the repository root: `npm run build`.
import { build, transform } from "esbuild";
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { NAV, pages } from "./pages.ts";
import { MARK } from "./shapes.ts";

const root = new URL("../", import.meta.url).pathname;
const read = (p: string) => readFileSync(root + p, "utf8");
const css = (await transform(read("src/style.css"), { loader: "css", minify: true, target: "chrome120" })).code.trim();
await build({
  entryPoints: [root + "src/site.ts"], outfile: root + "assets/site.js",
  bundle: true, minify: true, format: "esm", target: "es2022",
});

// The script's address changes with its content, so a page never runs an old cached one.
const version = (file: string) => createHash("sha256").update(readFileSync(root + file)).digest("hex").slice(0, 8);
const script = `assets/site.js?v=${version("assets/site.js")}`;
const share = `assets/share.png?v=${version("assets/share.png")}`;

const wordmark = read("assets/logo.svg").match(/ d="([^"]+)"/)![1]!.replace(MARK.left, "").replace(MARK.bowl, "").replace(MARK.right, "");
const logo = `<svg class="logo" viewBox="0 0 135 48" width="118" height="42" role="img" aria-label="Bubbl Labs" fill="currentColor"><path class="l1" d="${MARK.left}"/><path class="l2" d="${MARK.bowl}"/><path class="l3" d="${MARK.right}"/><path d="${wordmark}"/></svg>`;
if (wordmark.includes("h12v48")) throw new Error("The logo's mark no longer matches src/shapes.ts");

const site = "https://bubbllabs.in/";
for (const p of pages) {
  const url = site + (p.slug === "index" ? "" : `${p.slug}.html`);
  const nav = NAV.map(([s, t]) => `<a href="${s}.html"${s === p.slug ? ' aria-current="page"' : ""}>${t}</a>`).join("\n      ");
  const trail = p.slug === "index" ? [] : [{
    "@type": "BreadcrumbList",
    itemListElement: [["Bubbl Labs", site], [NAV.find(([s]) => s === p.slug)![1], url]].map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })),
  }];
  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${p.title}</title>
<meta name="description" content="${p.about}">
<link rel="canonical" href="${url}">
<meta name="robots" content="max-image-preview:large">
<meta property="og:site_name" content="Bubbl Labs">
<meta property="og:title" content="${p.title}">
<meta property="og:description" content="${p.about}">
<meta property="og:type" content="website">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${site}${share}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Bubbl Labs. First the idea, then the words.">
<meta name="twitter:card" content="summary_large_image">
<script>(r=>{r.classList.add("js");try{if(localStorage.getItem("theme")==="light")r.dataset.theme="light"}catch(e){}addEventListener("pagereveal",e=>{if(e.viewTransition){r.classList.add("arrived");document.querySelector(".glyph")?.classList.add("set")}})})(document.documentElement)</script>
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="assets/icon-192.png" type="image/png" sizes="192x192">
<link rel="icon" href="assets/favicon.svg" type="image/svg+xml" sizes="any">
<link rel="apple-touch-icon" href="assets/apple-touch-icon.png">
<link rel="preload" href="assets/metropolis-600.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="assets/metropolis-400.woff2" as="font" type="font/woff2" crossorigin>
<style>${css}</style>
<script type="module" src="${script}"></script>
<script type="speculationrules">{"prerender":[{"where":{"href_matches":"/*"},"eagerness":"moderate"}]}</script>
<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": [...p.data, ...trail] })}</script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="top">
  <div class="wrap">
    <a class="home" href="./" aria-label="Bubbl Labs home">${logo}</a>
    <nav aria-label="Main">
      ${nav}
    </nav>
    <button class="theme" type="button" aria-label="Switch between light and dark mode"><svg viewBox="0 0 26 26" fill="currentColor" aria-hidden="true"><path d="M11.8 1a12 12 0 0 0 0 24z"/><path d="M14.2 1a12 12 0 0 1 0 24z" opacity=".32"/></svg></button>
  </div>
</header>
<main id="main">
${p.body.trim()}
</main>
<footer class="foot">
  <div class="wrap">
    <a class="home" href="./" aria-label="Bubbl Labs home">${logo}</a>
    <ul>
      ${NAV.map(([s, t]) => `<li><a href="${s}.html">${t}</a></li>`).join("\n      ")}
      <li><a href="https://github.com/mhtjsh">GitHub</a></li>
      <li><a href="https://huggingface.co/tbhmohit">Hugging Face</a></li>
    </ul>
    <p>&copy; 2026 Bubbl Labs, a machine learning research lab in India</p>
  </div>
</footer>
</body>
</html>
`;
  writeFileSync(`${root}${p.slug}.html`, html);
}

writeFileSync(root + "404.html", `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Page not found | Bubbl Labs</title><meta name="robots" content="noindex">
<style>@font-face{font-family:Metropolis;src:url(/assets/metropolis-600.woff2) format("woff2");font-weight:600}body{margin:0;min-height:100vh;display:grid;align-content:center;padding:8vw;background:#0a0a0f;color:#fff;font:1.1rem/1.6 system-ui,sans-serif}svg{height:120px;margin-bottom:48px}h1{font:600 clamp(2.4rem,6vw,4.6rem)/1 Metropolis,sans-serif;letter-spacing:-.05em;margin:0 0 .5em}a{color:#fff}</style></head>
<body><main><svg viewBox="0 0 51 48" fill="currentColor" aria-hidden="true"><path d="${MARK.left}${MARK.bowl}${MARK.right}"/></svg><h1>This page doesn&rsquo;t exist</h1><p>Try the <a href="${site}">home page</a> or our <a href="${site}publications.html">publications</a>.</p></main></body></html>
`);
writeFileSync(root + "robots.txt", `User-agent: *\nAllow: /\nSitemap: ${site}sitemap.xml\n`);
writeFileSync(root + "sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((p) => `  <url><loc>${site}${p.slug === "index" ? "" : `${p.slug}.html`}</loc><lastmod>${p.updated}</lastmod></url>`).join("\n")}
</urlset>
`);
console.log(`Built ${pages.length} pages.`);
