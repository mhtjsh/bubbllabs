// Checks the built site before it is published: `npm test`.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { NAV, pages } from "./pages.ts";

const root = new URL("../", import.meta.url).pathname;
const read = (p: string) => readFileSync(root + p, "utf8");
const wrong: string[] = [];
const expect = (ok: boolean, message: string) => { if (!ok) wrong.push(message); };

// The domain, and the files the pages load from scripts.
expect(existsSync(root + "CNAME") && read("CNAME").trim() === "bubbllabs.in", "CNAME must contain only bubbllabs.in, or the site leaves its domain");
for (const f of ["assets/demo-data.json", "assets/share.png", "favicon.ico", "assets/icon-192.png", "assets/apple-touch-icon.png", "_config.yml", "robots.txt", "sitemap.xml", "404.html", ".gitignore"])
  expect(existsSync(root + f), `${f} is missing`);

// Every page has what it needs, and every link inside the site leads somewhere.
const html = new Map(pages.map((p) => [`${p.slug}.html`, read(`${p.slug}.html`)]));
html.set("brand/examples.html", read("brand/examples.html"));
const ids = (page: string) => [...html.get(page)!.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]!);
for (const [s] of NAV) expect(html.has(`${s}.html`), `the menu links to ${s}.html, which does not exist`);
for (const [name, text] of html) {
  const seen = ids(name);
  for (const id of new Set(seen)) expect(seen.filter((x) => x === id).length === 1, `${name}: id "${id}" is used more than once`);
  if (!name.startsWith("brand/")) {
    expect((text.match(/<h1[ >]/g) ?? []).length === 1, `${name}: needs exactly one h1`);
    const { length } = text.match(/<title>([^<]*)/)?.[1] ?? "";
    expect(length <= 60, `${name}: the title is ${length} characters, and search results cut it after about 60`);
    expect(text.includes("Bubbl Labs</title>") || text.includes("<title>Bubbl Labs"), `${name}: the title must start or end with Bubbl Labs`);
    expect(/<title>[^<]+<\/title>/.test(text) && /<meta name="description" content="[^"]+"/.test(text), `${name}: needs a title and a description`);
  }
  for (const [, link] of text.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    if (/^(?:[a-z]+:|\/\/)/.test(link!)) continue;
    const { pathname, hash } = new URL(link!, `https://site/${name}`);
    const file = pathname === "/" ? "index.html" : decodeURIComponent(pathname.slice(1));
    if (!existsSync(root + file)) wrong.push(`${name}: "${link}" leads to a file that does not exist`);
    else if (hash && html.has(file)) expect(ids(file).includes(hash.slice(1)), `${name}: "${link}" leads to a section that does not exist`);
  }
}

// One set of colours, all of them black, white or the brand's greys.
interface Token { name: string; value: { dark: string; light: string } }
const colours = (JSON.parse(read("brand/tokens.json")) as { color: { tokens: Token[] } }).color.tokens;
const long = (hex: string) => (hex.length === 4 ? "#" + [...hex.slice(1)].map((c) => c + c).join("") : hex).toLowerCase();
const allowed = new Set(colours.flatMap((t) => [t.value.dark, t.value.light]));
const painted = ["404.html", ...["src", "brand", "assets"].flatMap((d) => readdirSync(root + d).filter((f) => /\.(css|ts|svg|html)$/.test(f)).map((f) => `${d}/${f}`))];
for (const f of painted) for (const [hex] of read(f).matchAll(/(?<!href="|&)#(?:[0-9a-f]{6}|[0-9a-f]{3})\b(?!-)/gi))
  expect(allowed.has(long(hex)), `${f}: ${hex} is not a brand colour`);
for (const f of ["src/style.css", "brand/tokens.css"]) {
  const css = read(f);
  for (const { name, value } of colours) {
    const own = f === "src/style.css" && name === "ink" ? "text" : name;
    const found = [...css.matchAll(new RegExp(`--${own}:\\s*(#[0-9a-f]+)`, "gi"))].map((m) => long(m[1]!));
    expect(found.length === 2 && found[0] === value.dark && found[1] === value.light, `${f}: --${own} does not match brand/tokens.json`);
  }
}

if (wrong.length) {
  console.error(`${wrong.length} thing${wrong.length > 1 ? "s" : ""} to fix:\n` + wrong.map((w) => `- ${w}`).join("\n"));
  process.exit(1);
}
console.log(`Checked ${html.size} pages: links, sections, colours and domain are right.`);
