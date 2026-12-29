# bubbllabs.in

The website of Bubbl Labs. It is written in TypeScript and CSS, and built into plain files that GitHub Pages serves straight from this branch.

## Change something

Edit the files in `src`, never the `.html` files in the root, which are overwritten by each build.

| File | What it holds |
| --- | --- |
| `src/pages.ts` | The words and markup of every page |
| `src/style.css` | Colours, type, layout and most of the motion |
| `src/hero.ts`, `src/plans.ts` | The logo on the home page that opens into a plan and a sentence, and the example sentences it uses |
| `src/sections.ts` | Links to sections, and the address that follows the reader |
| `src/site.ts` | Light and dark switch, headings, counters, copy buttons and contact form |
| `src/edit.ts`, `src/recording.ts` | The edit table on the research page and its recorded model outputs |
| `src/shapes.ts` | The logo's geometry and easing curves |
| `src/build.ts` | Writes the finished pages |

```sh
npm install          # once
npm run check        # type check
npm run build        # writes the pages and assets/site.js
npm run preview      # look at it on http://localhost:8000
git add -A && git commit -m "Say what changed" && git push
```

The change is live a minute or two after the push. `node_modules` stays out of the repository.

## Brand

`brand/` has the logo as SVG and transparent PNG. The rules for using it are in `brand/README.md`.

## Leave these alone

`CNAME` tells GitHub Pages to use bubbllabs.in. Deleting it takes the site off the domain.

## Credits

The demos use outputs recorded for [Plans, Not Positions](https://mhtjsh.github.io/plans-not-positions/). The font is Metropolis; its licence is in `assets/font-licenses.txt`.
