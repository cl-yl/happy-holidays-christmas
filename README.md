# Happy Holidays! Christmas 2026 🎁

There’s a whole gingerbread house inside this little red parcel. Play through the surprises, browse the jokes and riddles, or make a version of the card on your own computer.

## From the first tap to the final greeting

| 1. Unwrap the parcel | 2. Explore the house |
| --- | --- |
| ![A red parcel with a green bow in the snow](docs/images/unwrap-gift.png) | ![The gingerbread house with a toy drum in the first opened window](docs/images/first-window.png) |
| Choose **Tap to unwrap** to discover the gingerbread house. | Pick any window, in any order. Tap the cracker or drag one end outwards. Collect a toy, read the joke and try the riddle before choosing **Reveal answer**. |

| 3. Open the extra present | 4. Watch the celebration |
| --- | --- |
| ![The last present and its Open button after the house swings apart](docs/images/extra-present.png) | ![All 24 toys encircle a gingerbread dancer, a Christmas tree and the Happy Holidays greeting](docs/images/final-greeting.png) |
| After the last cracker, choose **Return to the house**. The two halves swing apart like doors. Choose **Open** on the parcel inside. | Watch the tree light up as the toys circle the greeting. Choose **Replay animation** to see it again. |

### What’s inside

You can open all 24 windows in one sitting. Each round includes all 24 toys and draws 24 jokes from a list of 50 and 24 riddles from another 50, without repeats. **My toys** lets you revisit your finds. After the finale, **All jokes & riddles** opens the full collection. Confirming **Re-wrap gifts** clears the shelf and shuffles a fresh round.

Use **Sound** to mute the card. When local storage is available, the browser remembers your round. Return in the same browser at the same address to continue. Clearing that storage removes your progress.

## Get the card onto your computer

You need a modern browser with JavaScript enabled. There’s no app to install, and you can play without Git or Node.js.

### Download a ZIP

1. Choose [Download ZIP](https://github.com/cl-yl/happy-holidays-christmas/archive/refs/heads/main.zip), or use the green **Code** button on GitHub and select **Download ZIP**.
2. Find the download and extract it. Open the folder called `happy-holidays-christmas-main`.
3. Keep the whole folder together. The two pages at the top level load files from the folders beside them.

### Or use Git

If you already have Git, open a terminal where you’d like to keep the project and run these two commands.

```sh
git clone https://github.com/cl-yl/happy-holidays-christmas.git
cd happy-holidays-christmas
```

### Start playing or searching

Double-click **[index.html](index.html)** in your downloaded folder to play. To skip straight to the library, open **[review.html](review.html)**. Pick **50 jokes** or **50 riddles** and type a few words. Search looks through both parts of each entry in the selected list. Try `icicle` to find a riddle by its answer.

If your browser blocks local files and you have Python 3, open a terminal in the folder containing `index.html` and run this optional local server.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [the card](http://127.0.0.1:8000/) or [the library](http://127.0.0.1:8000/review.html) while the server is running. Press **Ctrl+C** in the terminal to stop it.

**Sharing your copy**

The **Share gift** button uses [this fixed greeting link](https://gingerbread-gifts.cl-yl.chatgpt.site/2026/). Your edits and progress stay on your computer. If you host your own copy, change `const url` in [src/game.js](src/game.js) to your address and rebuild any packaged copy.

## Find your way around

```text
happy-holidays-christmas/
├── .gitignore                   Files Git skips, including build output
├── README.md
├── index.html                   Opening message and card layout
├── review.html                  Searchable library
├── artwork/
│   ├── art.js                   Parcel, house, windows and crackers
│   ├── toys.js                  Toy names and illustrations
│   ├── footer.png
│   ├── laugh.png
│   └── wink.png
├── content/
│   └── deck.js                  Shared jokes and riddles
├── docs/images/                 Four screenshots for this walkthrough
├── src/
│   ├── game.js                  Play, progress and sharing
│   ├── finale.js                Final greeting and replay
│   └── style.css                Colours, spacing and animation
├── exports/
│   ├── Christmas-deck.json
│   ├── Christmas-library.html
│   └── Christmas-riddle-picker.html
└── scripts/
    ├── check.cjs
    ├── pack.cjs
    └── verify.cjs
```

## Personalise your copy

You can edit your own local files without a GitHub account. Saving them leaves the public project unchanged. **You need write access to push changes directly to this repository.**

For a different welcome, edit the heading in [index.html](index.html). For the closing wish, look for `class="wish"` in [src/finale.js](src/finale.js). Try [src/style.css](src/style.css) for colours or [artwork/toys.js](artwork/toys.js) for the toy collection. The current layout and tests expect 24 numbered windows and 24 toys with distinct names and drawings. Changing those counts also means updating the game, layout and tests.

### Change a joke or a riddle

1. **Find the shared list.** Use a plain-text editor to open [content/deck.js](content/deck.js). Both pages read this file. Keep a backup if you’d like to undo your changes.
2. **Choose an entry to replace.** Search for `"jokes"` or `"riddles"`. Each entry has two pieces of text between square brackets. The first is the setup or question. The second is the punchline or answer.
3. **Try a swap.** In the jokes list, find the entry about eating clocks. Replace just that pair with this one.

   ```json
   ["The snowman started a podcast.", "He’s still waiting for a warm reception."]
   ```

   In the riddles list, search for `snow globe` and try replacing that pair with this one.

   ```json
   ["I hang from a branch but never grow. In January I go back in a box. What am I?", "A Christmas ornament."]
   ```

4. **Check the punctuation.** Keep the opening `const library = {` exactly as written and preserve the surrounding brackets. Use straight double quotes around each string. Escape a quote inside a string as `\"`. Put commas between pairs and leave the last pair in each list without a trailing comma.
5. **Save and preview.** Reload `review.html` and search for `podcast` under jokes and `ornament` under riddles. Reload `index.html` to play. A random round might skip your new entries, so the library is the quickest way to check both.

The current checks expect **exactly 50 pairs per list**, so replace an entry to keep the count steady. Both parts must contain text. Each setup must be unique among the jokes, and each riddle question must be unique among the riddles. End every riddle question with `?` and leave `<` out of both lists.

### Check your changes and build a single file

These optional commands use Node.js (tested with 24.24.0) and require no extra packages. Run them from the folder containing `index.html`.

1. Run `node scripts/check.cjs` to check the lists, toy names and drawings, window layout and 1,000 random deals. If a check fails after an edit, start with the pair you changed and the commas on either side.
2. Run `node scripts/pack.cjs` to bundle the scripts, stylesheet and footer image. Open the new **`2026-Christmas.html`** to try your single-file card. Repeat this step after each change you want in that file.

Packaging also writes `dist/2026/index.html`, `dist/404.html` and `dist/index.html`. The redirect in `dist/index.html` assumes a web server serving `dist/` at its root. The next build overwrites these files, so make edits in the source.

### What happens to the exports?

The [JSON list](exports/Christmas-deck.json), [standalone library](exports/Christmas-library.html) and [riddle picker](exports/Christmas-riddle-picker.html) are saved snapshots. The picker copies the IDs of your selections. The packager leaves all three snapshots untouched. If you want them to reflect a custom deck, you’ll need to update them separately.

For a fresh download, `node scripts/verify.cjs` runs the checks, rebuilds the card, compares the deck with the snapshots and verifies the SHA-256 hashes of the three site files. A personalised card can pass `check.cjs` and fail this comparison because its contents differ from the saved copies.

## Have an idea for Christmas 2027?

Send your idea through GitHub without editing a file.

1. Sign in to GitHub and open [Issues](https://github.com/cl-yl/happy-holidays-christmas/issues).
2. Choose **New issue**. Use **Joke ideas** or **Riddle ideas** as the title.
3. Mention Christmas 2027 in the description. For a joke, put the punchline below the setup. For a riddle, write the answer below the question.
4. Check that you’re happy for the text to be public, then submit the issue. This posts your suggestion for discussion. It doesn’t change the card.
