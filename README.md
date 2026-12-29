# bubbllabs.in

The website of Bubbl Labs. Plain HTML, CSS and JavaScript, with nothing to install or build. GitHub Pages serves it straight from the default branch.

## Files

| File | What it is |
| --- | --- |
| `index.html` | Home page |
| `research.html`, `publications.html`, `team.html`, `contact.html` | The other pages |
| `404.html` | Shown for a wrong address |
| `assets/style.css` | All colours, type and layout |
| `assets/demo.js`, `assets/demo-data.json` | The editable figure on the research page and its recorded model outputs |
| `assets/page.js` | Copy buttons and the contact form |

The menu and footer are repeated in each page, so change them in all five.

## Edit and publish

```sh
python3 -m http.server 8000      # preview at http://localhost:8000
git add -A
git commit -m "Say what changed"
git push                         # live in a minute or two
```

## Credits

The editable figure uses outputs recorded for [Plans, Not Positions](https://mhtjsh.github.io/plans-not-positions/). The fonts are Source Serif 4 and Source Sans 3; their licences are in `assets/font-licenses.txt`.
