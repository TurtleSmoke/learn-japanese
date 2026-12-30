# Learn Japanese

Personal Japanese vocabulary trainer, used on phone and desktop.
Live: https://turtlesmoke.dev/learn-japanese/
Full idea and roadmap: [docs/APP_IDEA.md](docs/APP_IDEA.md). Update it when a feature ships or a decision changes.

## Decisions

- **Stack:** plain HTML, CSS and JavaScript. No framework, libraries or build step.
- **Hosting:** GitHub Pages, branch `main`, folder `/docs`. A push to `main` updates the live site.
- **Domain:** `turtlesmoke.dev` belongs to the `turtlesmoke.github.io` repo. This project gets its path automatically, so it needs no `CNAME` file or DNS change.
- **Language:** the app shows English and Japanese only. No French.
- **Cards:** English on the front. The back shows each thing once, in columns: the kanji's own meaning, the kanji, its kana, then one romaji under each group of kana, the kanji's reading or a kana-only group (すぐ: sugu, not su gu). A kana-only group can have its own English under it (すぐ: soon), set by `glosses` in `docs/words.js`. Kanji groups keep their kanji meanings.
- **Every new word or sentence must be split too.** A sentence splits into its words, and each of those words is its own vocabulary entry (これ, は, です). A word splits into atomic parts only where the parts help (日本 = 日 sun + 本 origin; これ = こ + れ). Give a group an English gloss only if it is a word or particle used in other words. A chunk with no other use (こんにちは, すみません) stays one block with no gloss, to be learned as a whole. Check the split against the kana, the romaji count and the existing list before adding it.
- **The kanji switch only adds or hides kanji.** Groups keep their romaji and English either way. With kanji hidden, a kanji group shows its kanji meanings (ちか: near). Plain kana sit on the kana row only. The word's English comes last. The owner found repeated kanji and separate meaning lists unclear.
- **When to show kanji:** only if the word is normally written with kanji, or if the kanji help understand it (今日). Otherwise kana only: かわいい and おいしい, whose kanji confuse more than they help.
- **Kanji switch:** the owner can hide all kanji and study the kana version. On by default, saved in the browser.
- **Colors:** a kanji, its meaning, its kana and its romaji share one color and one tinted box. Kanji that share one reading (今日, きょう) share the box. Don't use those colors for anything else on the card. The goal is to understand what each kanji means and how each kana sounds.
- Listen appears only after the answer, so it doesn't give it away.
- **Interaction:** tap the card to show the answer. Then swipe right if you knew it, left if you missed. Arrows ← and → under the card show the direction. Tapping the right half of the revealed card counts as "I knew it", the left half as a miss. The card flies off to the side in the same direction. A quick double tap on one half reveals and answers at once, so a known card takes two taps. On a keyboard, the arrow keys do the same and Space counts as knew.
- **Sets:** Hiragana, Katakana and Vocabulary. Learning the characters is the first step. Kana cards show the character and ask for its sound; word cards show English and ask for the Japanese.
- **Turned down by the owner:** undo button, app install and offline use. More words come later.
- **Little text:** the owner finds counts and explanations useless. No counts and no progress bars. Show the swipe direction as ← and →, and put wording only in `aria-label`.
- **Look:** indigo wave pattern (seigaiha), white card, indigo listen button. The owner found the earlier plain version ugly.
- **Japanese font:** Klee One, a textbook style close to handwriting, so the owner learns the right shapes. No decorative or Mincho fonts. It loads from Google Fonts, the only outside request the page makes.
- **Audio:** browser `speechSynthesis` with `ja-JP`, reading the kana. If the device has voices but none is Japanese, the page says so, because the browser can play silence while the tab shows a sound icon. Plays by itself when the answer shows; the header button mutes that. Pre-generated files only if the voice proves too poor.
- **Scheduling:** six steps with waits of 10 minutes, 4 hours, 1, 2, 4 and 7 days. The owner found 14 days too long. A miss goes back to the start and returns 3 to 6 cards later.
- **Weighted, endless sessions:** no limit and no "done" screen. Any card can appear at any time; due, low-step and often missed ones appear more. Nothing disappears completely. Knowing a card before it is due doesn't move it up a step. New cards pause while 5 are still being missed or 10 reviews wait.
- **Where the numbers come from:** short first waits and the 90% unlock follow WaniKani, minutes before days follows Anki, and gaps of a few days for a one-week goal follow Cepeda et al. 2008. The weights are our own, checked with a simulation.
- **Kana levels:** 1 basic (46), 2 dakuten like が (25), 3 combinations like きゃ (33). A level opens when 90% of the one before is confirmed, meaning step 3: known again after a break of at least 4 hours. Once open it never locks again. Levels are cumulative: level 2 is level 1 plus new characters. Any level can be picked at any time, because the owner wants to jump ahead on a second device. The last picked level is remembered per set on each device. Picking the highest open level again goes back to following new unlocks.
- **Kana map:** a grid button in the header shows every kana of the set, by level, like keybr. The layout follows the dictionary chart: five vowel columns, one row per consonant, with dakuten and combinations as their own charts. Empty cells keep their place. Locked kana are blank dashed tiles. Open kana show their character: thin outline when not started, yellow while learning, green once confirmed, red when missed recently (struggle 0.3 or more).- **Kana order:** random, so the owner learns characters and not rows. Vocabulary keeps its list order.
- **Kana and kanji progress:** a word with kanji has separate progress for its kana and kanji versions.
- **Progress:** stored in the browser for now. Phone and desktop don't sync, and the owner chose to keep it that way for now.
- **Sync, later:** Supabase with Google login is the leading candidate, not a final choice. Row-level security must limit data to its owner.

## Working on it

- The page is `docs/index.html`. Open it directly in a browser, no server needed.
- Design for the phone first: the owner reviews changes there, on the live site. Also check small screens, desktop, light and dark mode, and keyboard use.
- The repo and everything in `/docs` are public. Never commit secrets or personal data.
- The app's words are in `docs/words.js`: romaji, kana, kanji and English only. The comment at the top explains how to split a word. After changing any `.js` file in `docs`, raise its `?v=` number in `docs/index.html`.
- `vocabulary.md` is the owner's original list with personal notes and French. It stays out of the repo. Copy new words from it to `docs/words.js` by hand.
- Stage files by name, not with `git add .`.
- Progress is saved under the kana, so changing a word's `kana` in `docs/words.js` resets its progress. Don't rename the saved keys without migrating them.
- Run `node tests/check.js` after changing the words, the kana or the scheduling.
