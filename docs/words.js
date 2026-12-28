// kanji: only when the word has one. hint: context shown under the English.
// say: only when speech should read something other than the kana.
const words = [
  { romaji: 'wa', kana: 'は', say: 'わ', en: 'topic particle' },
  { romaji: 'go', kana: 'ご', kanji: '語', en: 'language', hint: 'suffix' },
  { romaji: 'jin', kana: 'じん', kanji: '人', en: 'person / people', hint: 'suffix' },
  { romaji: 'watashi', kana: 'わたし', kanji: '私', en: 'I / me' },
  { romaji: 'pasuta', kana: 'パスタ', en: 'pasta', hint: 'food' },
  { romaji: 'eigo', kana: 'えいご', kanji: '英語', en: 'English', hint: 'language' },
  { romaji: 'igirisu', kana: 'イギリス', en: 'England / UK', hint: 'country' },
  { romaji: 'yoroshiku onegai shimasu', kana: 'よろしくおねがいします', kanji: 'よろしくお願いします', en: 'Please treat me well', hint: 'formal: first meeting, new job or project' },
  { romaji: 'yoroshiku', kana: 'よろしく', en: 'Nice to meet you', hint: 'informal' },
  { romaji: 'desu', kana: 'です', en: 'is / am / are', hint: 'polite' },
  { romaji: 'kyou', kana: 'きょう', kanji: '今日', en: 'today' },
  { romaji: 'konnichiwa', kana: 'こんにちは', en: 'hello / good afternoon' },
  { romaji: 'hajimemashite', kana: 'はじめまして', kanji: '初めまして', en: 'Nice to meet you', hint: 'formal: first time only' },
  { romaji: 'kawaii', kana: 'かわいい', kanji: '可愛い', en: 'cute / adorable' },
  { romaji: 'oishii', kana: 'おいしい', kanji: '美味しい', en: 'delicious / tasty' },
  { romaji: 'nihon', kana: 'にほん', kanji: '日本', en: 'Japan' },
  { romaji: 'sensei', kana: 'せんせい', kanji: '先生', en: 'teacher / doctor / master', hint: 'title' },
];
