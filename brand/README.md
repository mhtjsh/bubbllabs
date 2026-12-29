# Bubbl Labs brand

The complete brand kit. This folder is the master copy: use it from here, and change it here.

| In this folder | What it is |
| --- | --- |
| `bubbl-labs-*.svg`, `bubbl-labs-*.png` | The logo files |
| `tokens.css` | Colours, type, spacing and corners as CSS variables, with the font. Link it and build with it |
| `tokens.json` | The same values for design tools and scripts, each with a note on when to use it |
| `components.css` | Button, tile and gauge, built on `tokens.css` |
| `examples.html` | Everything on one page, in dark and light. Open it in a browser |
| `fonts/` | Metropolis for the web, in two weights, with its licence |

Bubbl Labs is a machine learning research lab in India. The brand is built from its logo: two solid bars and a half disc. Those three shapes make the buttons, the charts, the page figures and the motion. Nothing else is used as decoration.

## The logo

The mark spells **b** and **l**. In our figures the same shapes stand for the idea behind the lab, first the idea and then the words: the bar is the whole idea, each half disc is one decision in the plan, and the bars beside them are the words the writer finds.

| Use | File |
| --- | --- |
| Most places, on white or light | `bubbl-labs-logo-black` |
| Most places, on black or dark | `bubbl-labs-logo-white` |
| Short, wide spaces such as a slide footer | `bubbl-labs-logo-wide-black`, `bubbl-labs-logo-wide-white` |
| Where the name is already written nearby | `bubbl-labs-mark-black`, `bubbl-labs-mark-white` |
| Profile pictures and app icons | `bubbl-labs-icon` |

Use the SVG wherever it is accepted. Use the PNG for slides, documents and social sites. Every PNG has a transparent background except the icon.

- **Clear space:** keep at least the width of one bar of the mark free on every side.
- **Smallest size:** the full logo 24 px or 8 mm high, the mark alone 16 px or 5 mm high.
- **Geometry:** the mark is 50.7 wide and 48 high. The bars are 12 wide, the half disc is 31 high, and the gaps are 2.6.

Please don't:

- colour it. The logo is black (`#0A0A0F`) or white (`#FFFFFF`), never anything else.
- place it on a busy photo, or on a colour where it is hard to read.
- stretch, tilt, outline or shadow it, or change the gaps.
- retype the name in another font.

## Name and voice

Write **Bubbl Labs**, two words, no "e". The web address is bubbllabs.in.

- Start with the idea, in words anyone can follow, and explain a technical term the first time it appears. Lead with what we are trying to do.
- Say what was found, with the number and what it is compared with: "Plans that follow the steps rebuild 47.9% of maths solutions, against 17.2% for plans cut at fixed lengths."
- Say what is not known. A hypothesis is called a hypothesis.
- Headlines are in title case. Buttons, links and labels are in sentence case. Nothing is set in all capitals.
- Make no claim, such as "peer-reviewed", before it is true.

## Colour

The brand is monochrome: one black, white, and greys between them. There is no accent colour, and none should be added. It is equally at home in dark and light.

| Name | Dark | Light | Use |
| --- | --- | --- | --- |
| `bg` | `#0A0A0F` | `#FFFFFF` | Page background |
| `ink` | `#FFFFFF` | `#0A0A0F` | Logo, headings, links, shapes and main buttons |
| `panel` | `#17171C` | `#F2F2F4` | Tiles, figures, fields and quiet buttons |
| `muted` | `#A6A6AE` | `#5A5A63` | Body text |
| `mid` | `#6A6A72` | `#A2A2AA` | Shapes that step back. Never text |
| `soft` | `#8F8F98` | `#74747D` | Large words that step back |
| `rule` | `#303036` | `#D9D9DE` | Thin lines inside tables |

The website's own stylesheet calls `ink` `--text`; every other name is the same.

To point at one thing, keep it in `ink` and set everything around it in `mid`. That is how a changed step, a key result in a chart or a chosen option is shown. Links are `ink` with an underline.

## Type

Metropolis, in two weights. SemiBold 600 is for headings, buttons and labels, and Regular 400 is for text. The font is in the public domain, so it is free to use anywhere. If it is missing, use Helvetica Neue or Arial.

| Style | Size | Line height | Weight | Letter spacing | Use |
| --- | --- | --- | --- | --- | --- |
| display | 88 px | 0.98 | 600 | -0.055em | Home page headline. Scales down to 46px on phones. |
| heading | 46 px | 1.08 | 600 | -0.04em | Section headings. |
| title | 30 px | 1.1 | 600 | -0.04em | Tiles and small headings. |
| figure | 72 px | 1 | 600 | -0.06em | Key numbers. |
| lead | 19 px | 1.62 | 400 | -0.012em | The paragraph under a headline, in muted. |
| body | 17 px | 1.62 | 400 | -0.012em | Running text, in muted. Up to about 66 characters a line. |
| label | 16 px | 1.2 | 600 | -0.02em | Buttons, links in lists, form labels. |
| small | 15 px | 1.5 | 400 | -0.012em | Captions and notes. |

## Shape and layout

- Left edges are square and right edges may be a full half disc. That is the shape of a button, a bar in a chart and the closing panel of a page.
- Things that belong together sit 6 px apart (`gap-pieces`), like the pieces of the mark.
- Other spaces are 16, 28, 56 and 108 px (`space-s` to `space-xl`).
- Sections are divided by a 3 px line in `ink`. There are no shadows, gradients or outlined boxes.
- Align to the left. Leave a lot of empty space.

## Components

**Button.** A button is a half disc: square on the left, round on the right. Use one `ink` button for the main action and a quiet `panel` one beside it, `gap-pieces` apart. On hover it stretches to the right, and a quiet button also turns to `ink`. Labels start with a verb and are in sentence case.

**Tile.** Two tiles side by side repeat the mark: a square one, then one with a rounded right side. Keep them `gap-pieces` apart on `panel`. Leave extra room on the right of the rounded tile so text clears the curve.

**Key number.** A key number with a bar that shows it to scale. The bar runs from 0 to 100% and ends in a half disc. Always say what the number counts, and what it is compared with where that matters.

**Plan figure.** The main figure of the brand: one tall bar for the whole idea, a half disc for each decision, and a bar for the words that follow from it. The changed decision is `ink` and the rest step back to `mid`, which shows that changing one decision rewrites one part only. Keep all gaps equal and all rows the same height.

## Motion

Shapes slide, turn and wipe. They never bounce, float or fade in from below.

| Movement | Where | Timing |
| --- | --- | --- |
| Open: the mark splits into a plan, and a sentence is written from it | Home page | 1.1 s |
| Wipe: a bar crosses a line and leaves the new text behind | Headings, changed values | 0.4 s in, 0.6 s out |
| Rearrange: the three pieces turn into the next page's figure | Between pages | 0.8 s |
| Fill: a bar grows from the left | Charts and numbers | 1.3 s |

Two curves cover everything: `cubic-bezier(.16, 1, .3, 1)` to settle into place and `cubic-bezier(.76, 0, .24, 1)` to cross from one side to the other. When a visitor has asked their device for less motion, everything appears in its final place.

## Figures and icons

There is no icon set. Where a small marker is needed, use a half disc. Build diagrams and page figures from bars and half discs only, and keep them flat.
