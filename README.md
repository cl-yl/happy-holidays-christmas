# Happy Holidays! Christmas 2026

Open [index.html](index.html) in a browser to unwrap the gift, or [review.html](review.html) to search 50 jokes and 50 riddles. Keep the folders beside both pages. No build is required. The **Share gift** button links to the [original greeting](https://gingerbread-gifts.cl-yl.chatgpt.site/2026/).

## Where things live

| Folder | Contents |
| --- | --- |
| [artwork/](artwork/) | Scene and cracker illustrations in `art.js`, 24 toy drawings in `toys.js`, the footer image and the original wink and laugh PNGs |
| [content/](content/) | [deck.js](content/deck.js), the shared question and answer pairs for both pages |
| [src/](src/) | Game logic, finale and stylesheet |
| [exports/](exports/) | Standalone [searchable library](exports/Christmas-library.html), [riddle picker](exports/Christmas-riddle-picker.html) and [JSON deck](exports/Christmas-deck.json) |
| [scripts/](scripts/) | Packaging and verification tools |

The exports are snapshots. Editing the deck updates both root pages. Building leaves the exports unchanged.

## Build and verify

Run from the repository root with Node.js (tested on 24.24.0). No packages are required.

- `node scripts/pack.cjs` creates the self-contained `2026-Christmas.html` and three pages in `dist/`. Open the standalone file directly. The redirect in `dist/index.html` assumes a server with `dist/` at its root.
- `node scripts/check.cjs` checks the deck, toy collection, 24 doors and 1,000 randomized deals.
- `node scripts/verify.cjs` runs the checks, rebuilds, compares the snapshots with the deck and verifies all three pages against the version 32 SHA-256 hashes. Intentional content changes may break this historical comparison.

## Provenance

The greeting originated in [cl-yl/interactive-greetings, 2026-Christmas](https://github.com/cl-yl/interactive-greetings/tree/4dda107fa850172fd5764f9edc7c7f2f47fcfb37/2026-Christmas). The published reference is Happy Holidays! Sites version 32, commit `e65a139d13fb14ca71beebe4b9e5a1f396a5e712`. The packager embeds the footer PNG, stylesheet and scripts so the reorganized source reproduces that greeting byte for byte.
