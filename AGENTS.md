# Working on bubbllabs.in

Instructions for any coding agent, or person, changing this repository. It holds the live website of Bubbl Labs and its complete brand kit.

GitHub Pages publishes the root of the `Primary` branch at https://bubbllabs.in. **Anything pushed to `Primary` is public within minutes, and so is every file in this repository.**

## How to make a change

1. Run `git pull`, and `npm install` the first time. You need Node 22.18 or newer.
2. Edit files in `src/`. Never edit the `.html` files in the root, `assets/site.js`, `robots.txt` or `sitemap.xml`: each build overwrites them.
3. Run `npm test`. It checks the types, builds the site, and then checks every link, section, colour and the domain file. Fix whatever it lists.
4. Look at the pages you changed: run `npm run preview` and open http://localhost:8000. Check about 1440 px and 390 px wide, in dark and in light. Nothing should scroll sideways except the section line on the research page on phones.
5. Commit the source and the built files together, saying what changed: `git add -A && git commit -m "Research: clearer wording on editing"`.
6. Push only when Mohit has asked for the change to go live: `git push`.
7. Two minutes later, check the page on https://bubbllabs.in. Browsers keep an old page for up to ten minutes, so refresh before deciding it failed. Several pushes in a row cancel each other's deployment; the last one wins.

To undo a change that is live, run `git revert <commit>`, then `npm test`, then push. Don't force-push.

## Where things are

| To change | Edit |
| --- | --- |
| Words, sections, the menu (`NAV`) or a page | `src/pages.ts` |
| Colours, type, layout and motion | `src/style.css` |
| The home page animation | `src/hero.ts`, and its example sentences in `src/plans.ts` |
| Links to sections, and the address that follows the reader | `src/sections.ts` |
| Light and dark switch, copy buttons, contact form | `src/site.ts` |
| The edit table on the research page | `src/edit.ts`, `src/recording.ts` |
| The logo's shapes and the easing curves | `src/shapes.ts` |
| The page shell: head, header, footer | `src/build.ts` |
| What `npm test` checks | `src/verify.ts` |
| Logo files, colours, type and rules | `brand/` |

## Search

- Each page's `title` is up to 60 characters and includes "Bubbl Labs". Its `about` line is one or two plain sentences of up to about 155 characters.
- Set a page's `updated` date when its content really changes, and not for small fixes. It goes into the sitemap.
- The structured data at the top of `src/pages.ts` must match what the pages show. A new publication goes into `papers` as well.
- Write the name as "Bubbl Labs" everywhere. Google is still learning it, so consistency matters.
- After publishing an important change, open `https://api.indexnow.org/indexnow?url=<page address>&key=c39bcde772ba50700c9d861b580ef7af`.
- Don't buy links, invent reviews, or add pages or hidden text made only for search engines. Google penalises these.
- `_config.yml` keeps this file and the source off the website. Add any new notes or internal file to its list.

## Common jobs

**Add a publication.** Copy an `<article class="work">` block in the `publications` page. Give it its own `id`, the exact title, authors and date from the source, and links that work. Update the `about` line of the page if it should mention the paper, and the "work" section of the home page if it belongs there.

**Add or rename a research section.** Copy a `<section class="band part" id="…">`. Its `id`, its heading and its name in `<nav class="index">` are the same single word. All names must stay on one line at 1024 px wide. Renaming an `id` breaks links people have already shared, so avoid it.

**Add a page.** Add an object to `pages` with a `slug`, `title`, `about` and `body`. Add it to `NAV` only if it belongs in the main menu.

**Change a colour.** Change it in `src/style.css`, `brand/tokens.json`, `brand/tokens.css` and the table in `brand/README.md`. `npm test` fails if the first three disagree.

## Decisions already made

Mohit has settled these. Ask him before changing any of them.

- **The brand is black, white and grey.** No accent colour, anywhere. The logo stays exactly as it is.
- **The home page opens with "First the Idea, Then the Words."** and the logo that unfolds into a plan. It explains the lab's philosophy, not one paper.
- **Research is written for someone with no background in machine learning.** Start with the idea, explain each term the first time, and lead with what we are trying to do, not with what others get wrong.
- **The team page lists only people in the lab.** Co-authors are credited on the publications page.
- **The contact form has free text for research interest** and opens the visitor's own email app. There is no server, and nothing is stored.
- **No shadows, gradients, outlined boxes, all-capital text or fade-in-from-below effects.** The rest of the visual rules are in `brand/README.md`.

## Facts

- Every number and claim must come from a public source: the paper, its project page or a published report. Copy it exactly, and say what it is compared with.
- Call a preprint a preprint and a hypothesis a hypothesis.
- Never name, quote, link to or upload work that is under review or not yet public. Ask first if you are not sure.

## Do not

- Delete or change `CNAME`. It connects the site to bubbllabs.in.
- Change the domain's DNS records without asking. What they should be is in `README.md`.
- Commit passwords, keys, invoices, contracts, private drafts or anyone's personal details. This repository is public, and deleted files stay in its history.
- Add trackers, analytics, cookies, or scripts and fonts from other sites.
- Add a framework or a dependency for something a few lines can do.
