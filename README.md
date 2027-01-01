# Bubbl Labs

The website at [bubbllabs.in](https://bubbllabs.in) and the Bubbl Labs brand kit. This repository is the master copy of both.

**Working with an AI agent?** Point it at this repository and ask it to read [`AGENTS.md`](AGENTS.md) first. That file has the steps, the checks and the decisions it must respect.

| Folder | What it holds |
| --- | --- |
| `src/` | The website's source: words, styles and animation, in TypeScript and CSS |
| `brand/` | The brand kit: logo files, colours, type, components and rules. Start with [`brand/README.md`](brand/README.md) |
| `assets/` | Fonts, images and data the website uses |
| `*.html` in the root | The finished pages. Each build overwrites them, so don't edit them by hand |

## Start on a new computer

You need [Git](https://git-scm.com) and [Node](https://nodejs.org) 22.18 or newer.

```sh
git clone https://github.com/mhtjsh/bubbllabs.git
cd bubbllabs
npm install
```

To push, Git has to be signed in to GitHub. The simplest way is the [GitHub CLI](https://cli.github.com): run `gh auth login` once.

## Change something

```sh
git pull             # start from the latest version
                     # edit the files in src/
npm test             # check the types, build the site, check the result
npm run preview      # look at it on http://localhost:8000
git add -A
git commit -m "Say what changed"
git push             # live in a minute or two
```

`npm test` stops with a list if a link or section is broken, a colour is not a brand colour, or the domain file has changed.

For a small change without a computer, edit `src/pages.ts` on GitHub, then ask an agent to build and publish it. The site changes only after a build.

## How the site is hosted

GitHub Pages serves the root of the `Primary` branch. There is no server and nothing to pay for hosting. The domain is registered at GoDaddy, and these DNS records should stay as they are:

| Type | Name | Value | Why |
| --- | --- | --- | --- |
| A | `@` | `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` | GitHub Pages |
| CNAME | `www` | `mhtjsh.github.io` | Sends www to the site |
| TXT | `_github-pages-challenge-mhtjsh` | A code from GitHub | Stops anyone else using the domain on GitHub Pages |
| TXT | `@` | `google-site-verification=-CwTMboHJGhmt88UEYhgh6tc8NM8YZUU0eCHUWJ4l0Q` | Proves to Google Search Console that the domain is ours |
| CAA | `@` | `0 issue "letsencrypt.org"` | Only Let's Encrypt, which GitHub uses, may issue certificates |
| CAA | `@` | `0 issuewild ";"` | Nobody may issue a wildcard certificate |
| TXT | `@` | `v=spf1 -all` | No server may send email from this domain |
| TXT | `_dmarc` | `v=DMARC1; p=reject; sp=reject; adkim=s; aspf=s;` | Fake email is rejected |
| TXT | `*._domainkey` | `v=DKIM1; p=` | No email signature is valid |

DNSSEC is on. The last three records block all email from bubbllabs.in, so change them first if the lab ever starts using an address on its own domain. Don't connect the domain to GoDaddy's website builder: it replaces these records and takes the site down.

## Search engines

- **Google:** [Search Console](https://search.google.com/search-console) shows which pages are in Google, the searches that led to them, and any problems. Use "URL inspection", then "Request indexing", after an important change.
- **Bing and others:** tell them a page changed by opening `https://api.indexnow.org/indexnow?url=https://bubbllabs.in/&key=c39bcde772ba50700c9d861b580ef7af` with that page's address. The file `c39bcde772ba50700c9d861b580ef7af.txt` proves the site is ours, so leave it in place.
- **What the site says about itself** is at the top of `src/pages.ts`: the lab, its founder and its papers, in the format search engines read.

## If something goes wrong

| What you see | What to do |
| --- | --- |
| The old version after a push | Wait two minutes and refresh. Then look for a failed run in the repository's Actions tab |
| The site doesn't open at all | Compare the DNS records with the table above, and check that `CNAME` contains `bubbllabs.in` |
| A certificate or "not secure" warning | In Settings, Pages, check that the custom domain is bubbllabs.in and Enforce HTTPS is on |
| A change made things worse | `git revert <commit>`, `npm test`, `git push` |

## Credits

The demos use outputs recorded for [Plans, Not Positions](https://mhtjsh.github.io/plans-not-positions/). The font is Metropolis, which is in the public domain; its licence is in `assets/font-licenses.txt`.
