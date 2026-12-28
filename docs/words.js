// parts: only for words written with kanji. Each part is [written, kana], split where the reading splits.
//   Kanji whose reading can't be split stay together, like 今日 (きょう).
// kanji: what each kanji means by itself. Required, except when the word is a single kanji.
// hint: context shown under the English.
// say: only when speech should read something other than the kana.
const words = [
  { romaji: 'wa', kana: 'は', say: 'わ', en: 'topic particle' },
  { romaji: 'go', kana: 'ご', parts: [['語', 'ご']], en: 'language', hint: 'suffix' },
  { romaji: 'jin', kana: 'じん', parts: [['人', 'じん']], en: 'person / people', hint: 'suffix' },
  { romaji: 'watashi', kana: 'わたし', parts: [['私', 'わたし']], en: 'I / me' },
  { romaji: 'pasuta', kana: 'パスタ', en: 'pasta', hint: 'food' },
  { romaji: 'eigo', kana: 'えいご', parts: [['英', 'えい'], ['語', 'ご']], kanji: { 英: 'England', 語: 'language' }, en: 'English', hint: 'language' },
  { romaji: 'igirisu', kana: 'イギリス', en: 'England / UK', hint: 'country' },
  { romaji: 'yoroshiku onegai shimasu', kana: 'よろしくおねがいします', parts: [['よろしくお', 'よろしくお'], ['願', 'ねが'], ['いします', 'いします']], kanji: { 願: 'wish' }, en: 'Please treat me well', hint: 'formal: first meeting, new job or project' },
  { romaji: 'yoroshiku', kana: 'よろしく', en: 'Nice to meet you', hint: 'informal' },
  { romaji: 'desu', kana: 'です', en: 'is / am / are', hint: 'polite' },
  { romaji: 'kyou', kana: 'きょう', parts: [['今日', 'きょう']], kanji: { 今: 'now', 日: 'day' }, en: 'today' },
  { romaji: 'konnichiwa', kana: 'こんにちは', en: 'hello / good afternoon' },
  { romaji: 'hajimemashite', kana: 'はじめまして', parts: [['初', 'はじ'], ['めまして', 'めまして']], kanji: { 初: 'first' }, en: 'Nice to meet you', hint: 'formal: first time only' },
  { romaji: 'kawaii', kana: 'かわいい', parts: [['可愛', 'かわい'], ['い', 'い']], kanji: { 可: 'can / able', 愛: 'love' }, en: 'cute / adorable' },
  { romaji: 'oishii', kana: 'おいしい', parts: [['美味', 'おい'], ['しい', 'しい']], kanji: { 美: 'beautiful', 味: 'taste' }, en: 'delicious / tasty' },
  { romaji: 'nihon', kana: 'にほん', parts: [['日', 'に'], ['本', 'ほん']], kanji: { 日: 'sun', 本: 'origin' }, en: 'Japan' },
  { romaji: 'sensei', kana: 'せんせい', parts: [['先', 'せん'], ['生', 'せい']], kanji: { 先: 'before', 生: 'born / life' }, en: 'teacher / doctor / master', hint: 'title' },
];

for (const w of words) {
  console.assert(!w.parts || w.parts.map(p => p[1]).join('') === w.kana, `parts don't match kana: ${w.romaji}`);
  const kanji = (w.parts || []).map(p => p[0]).join('').match(/\p{Script=Han}/gu) || [];
  console.assert(kanji.length < 2 && !w.kanji || kanji.every(k => w.kanji?.[k]), `kanji meaning missing: ${w.romaji}`);
}
