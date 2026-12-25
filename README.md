# Happy Holidays! Christmas 2026

Open `index.html` to play or `review.html` to search the 50 jokes and 50 riddles in `deck.js`. The game runs locally. Share still links to [the original greeting](https://gingerbread-gifts.cl-yl.chatgpt.site/2026/).

## Build and verify

Run from the repository root with Node.js (tested on 24.24.0). No packages are required.

- `node pack.cjs` writes the standalone `2026-Christmas.html` and the three public files under `dist/`. Open the standalone file directly. The root redirect in `dist/index.html` assumes a server with `dist/` at its root.
- `node check.cjs` runs the original deck, toy, deal and layout checks.
- `node verify.cjs` runs those checks, rebuilds, compares all exports with the deck and checks the public files against the version 32 SHA-256 hashes. Intentional edits may break this historical comparison.

The three files under `exports/` are original snapshots. The JSON and searchable HTML include all 100 pairs. The picker includes all 50 riddles. Building leaves these files unchanged.

## Provenance

The 11 original files at the root come from [cl-yl/interactive-greetings, 2026-Christmas](https://github.com/cl-yl/interactive-greetings/tree/4dda107fa850172fd5764f9edc7c7f2f47fcfb37/2026-Christmas). The published reference is Happy Holidays! Sites version 32, commit `e65a139d13fb14ca71beebe4b9e5a1f396a5e712`.

The standalone `pack.cjs` resolves paths inside this repository and omits an unused PNG replacement step. Both original PNGs are preserved. Generated files are ignored by Git.
