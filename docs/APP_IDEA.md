# App idea

A personal Japanese vocabulary trainer that schedules reviews for me.

## Core idea

- Learning method: **spaced repetition** (the term you were thinking of). Words come back at growing intervals: every day, then every 2 days, 5 days, a week, and so on.
- Reviews happen once or twice a day.
- Each session shows only the words that need attention:
  - words I'm currently learning (new or recently added),
  - words I keep forgetting or struggle with.
- Words I know well appear less often, and their interval grows.
- Each card: the prompt side shows English, and I write or recall the Japanese (kana or kanji). Then I reveal the answer and rate how well I remembered it.

## Menu (choose what to study)

- Vocabulary (the list in `docs/words.js`)
- Hiragana
- Katakana
- Kanji only
- Other sets added later (e.g. sentences)
- Each set has its own spaced-repetition progress.

## Prompt direction

- Every card shows English, answer is Japanese: what each kanji means, the kanji, its kana, and romaji under each kana.
- Reverse (Japanese → English) possible as a setting.
- No French in the app.

## App type

- Responsive web app, opened in the browser on desktop and phone.
- Installable to the phone home screen as a PWA, so it feels like an app without a native build.
- Native mobile app not planned.

## Status

- Live: https://turtlesmoke.dev/learn-japanese/ (source: `docs/index.html`).
- Works: tap to show answer, tap again for next word, listen, kanji on/off switch, position saved in the browser, light and dark mode.
- Has the 17 vocabulary words. The example sentences are not in the app yet.
- Next: Leitner scheduling, with a way to mark a word as not known.
- Not built yet: menu, PWA install and offline use, sync.

## Tech

- Plain HTML, CSS, JavaScript. No framework, no build step.

## Scheduling options

- **Leitner boxes** (simple): words sit in boxes 1 to 5. Correct answer moves a word up a box (longer wait). Wrong answer moves it back to box 1. Box N = review every interval N.
- **SM-2 / FSRS** (later, smarter): computes a next-review date from a per-word ease factor. Only if the Leitner version feels too coarse.

Start with Leitner. It's enough for the goal.

## Data

- Source: `docs/words.js`, copied from a personal `vocabulary.md` kept out of the repo (for now, may move to CSV/JSON later).
- Per word: romaji, kana, kanji, English, notes, current box, next review date, last result.

## Hosting and progress storage

- Hosted on GitHub Pages from the public repo `TurtleSmoke/learn-japanese`, branch `main`, folder `/docs`. Everything pushed there is public.
- Phone + desktop sharing progress needs a backend. Options:
  - **Local only:** browser storage, one device, no server. Free, but phone and desktop stay separate.
  - **Hosted backend-as-a-service:** Supabase or Firebase, free tier is often enough for one user. Check current limits before relying on it.
  - **Own server:** only if the above feel limiting. Costs money monthly, more maintenance.
- Decision: start local, add a free backend when sync matters. Supabase with Google login is the leading candidate.
- Check current free-tier limits and pricing before committing, they change.

## Open questions

- Which backend to use when sync is needed (decide later).

## Audio (spoken Japanese)

I can't generate audio files myself. Options:

- **Browser speech (Web Speech API, `speechSynthesis`):** free, no server, works on desktop and phone. Uses the device's Japanese voice (`ja-JP`). Quality depends on the device. Start here.
- **Pre-generated audio files:** call a text-to-speech service once per word, save the mp3 in the project, play it offline. Good voice quality. Services with Japanese voices: Google Cloud TTS, Amazon Polly, Azure, ElevenLabs, OpenAI TTS. Most have a small free tier or pay per character, so one-time generation for ~few hundred words costs little.
- Recommendation: start with browser speech. If the voice sounds poor on your phone, generate mp3 files for the vocabulary set once.
- Pronounce kana/kanji by reading the kana; the audio uses the word's reading, so store the kana form for speech.
