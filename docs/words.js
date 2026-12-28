// romaji: one group per kana, separated by spaces, so each kana can show its own sound. きょ counts as one kana.
// parts: only for words written with kanji. [kanji, kana] for kanji, a plain string for kana, null for a line break.
//   Kanji whose reading can't be split stay together, like 今日 (きょう).
// kanji: what each kanji means by itself. Required, except when the word is a single kanji.
// hint: context shown under the English.
// say: only when speech should read something other than the kana.
const words = [
  { romaji: 'wa', kana: 'は', say: 'わ', en: 'topic particle' },
  { romaji: 'go', kana: 'ご', parts: [['語', 'ご']], en: 'language', hint: 'suffix' },
  { romaji: 'ji n', kana: 'じん', parts: [['人', 'じん']], en: 'person / people', hint: 'suffix' },
  { romaji: 'wa ta shi', kana: 'わたし', parts: [['私', 'わたし']], en: 'I / me' },
  { romaji: 'pa su ta', kana: 'パスタ', en: 'pasta', hint: 'food' },
  { romaji: 'e i go', kana: 'えいご', parts: [['英', 'えい'], ['語', 'ご']], kanji: { 英: 'England', 語: 'language' }, en: 'English', hint: 'language' },
  { romaji: 'i gi ri su', kana: 'イギリス', en: 'England / UK', hint: 'country' },
  { romaji: 'yo ro shi ku o ne ga i shi ma su', kana: 'よろしくおねがいします', parts: ['よろしく', null, 'お', ['願', 'ねが'], 'いします'], kanji: { 願: 'wish' }, en: 'Please treat me well', hint: 'formal: first meeting, new job or project' },
  { romaji: 'yo ro shi ku', kana: 'よろしく', en: 'Nice to meet you', hint: 'informal' },
  { romaji: 'de su', kana: 'です', en: 'is / am / are', hint: 'polite' },
  { romaji: 'kyo u', kana: 'きょう', parts: [['今日', 'きょう']], kanji: { 今: 'now', 日: 'day' }, en: 'today' },
  { romaji: 'ko n ni chi wa', kana: 'こんにちは', en: 'hello / good afternoon' },
  { romaji: 'ha ji me ma shi te', kana: 'はじめまして', parts: [['初', 'はじ'], 'めまして'], kanji: { 初: 'first' }, en: 'Nice to meet you', hint: 'formal: first time only' },
  { romaji: 'ka wa i i', kana: 'かわいい', parts: [['可愛', 'かわい'], 'い'], kanji: { 可: 'can', 愛: 'love' }, en: 'cute / adorable' },
  { romaji: 'o i shi i', kana: 'おいしい', parts: [['美味', 'おい'], 'しい'], kanji: { 美: 'beautiful', 味: 'taste' }, en: 'delicious / tasty' },
  { romaji: 'ni ho n', kana: 'にほん', parts: [['日', 'に'], ['本', 'ほん']], kanji: { 日: 'sun', 本: 'origin' }, en: 'Japan' },
  { romaji: 'se n se i', kana: 'せんせい', parts: [['先', 'せん'], ['生', 'せい']], kanji: { 先: 'before', 生: 'born' }, en: 'teacher / doctor / master', hint: 'title' },
];

// Splits kana into sounds: きょう gives きょ, う.
const sounds = kana => kana.match(/.[ゃゅょャュョ]?/gu);

for (const w of words) {
  const parts = (w.parts || []).filter(Boolean);
  const kanji = parts.flatMap(p => Array.isArray(p) ? [...p[0]] : []);
  console.assert(sounds(w.kana).length === w.romaji.split(' ').length, `romaji doesn't match kana: ${w.romaji}`);
  console.assert(!w.parts || parts.map(p => Array.isArray(p) ? p[1] : p).join('') === w.kana, `parts don't match kana: ${w.romaji}`);
  console.assert(kanji.length < 2 && !w.kanji || kanji.every(k => w.kanji?.[k]), `kanji meaning missing: ${w.romaji}`);
}
