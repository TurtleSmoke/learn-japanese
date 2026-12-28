// Blank lines separate the levels: 1 basic, 2 dakuten (が), 3 combinations (きゃ).
const hiragana = `
あ a い i う u え e お o
か ka き ki く ku け ke こ ko
さ sa し shi す su せ se そ so
た ta ち chi つ tsu て te と to
な na に ni ぬ nu ね ne の no
は ha ひ hi ふ fu へ he ほ ho
ま ma み mi む mu め me も mo
や ya ゆ yu よ yo
ら ra り ri る ru れ re ろ ro
わ wa を o ん n

が ga ぎ gi ぐ gu げ ge ご go
ざ za じ ji ず zu ぜ ze ぞ zo
だ da ぢ ji づ zu で de ど do
ば ba び bi ぶ bu べ be ぼ bo
ぱ pa ぴ pi ぷ pu ぺ pe ぽ po

きゃ kya きゅ kyu きょ kyo
しゃ sha しゅ shu しょ sho
ちゃ cha ちゅ chu ちょ cho
にゃ nya にゅ nyu にょ nyo
ひゃ hya ひゅ hyu ひょ hyo
みゃ mya みゅ myu みょ myo
りゃ rya りゅ ryu りょ ryo
ぎゃ gya ぎゅ gyu ぎょ gyo
じゃ ja じゅ ju じょ jo
びゃ bya びゅ byu びょ byo
ぴゃ pya ぴゅ pyu ぴょ pyo
`.trim().split('\n\n').flatMap((level, n) => level.match(/\S+ \S+/g).map(pair => {
  const [kana, romaji] = pair.split(' ');
  return { kana, romaji, level: n + 1 };
}));

// Katakana sit exactly 0x60 after hiragana in Unicode.
const katakana = hiragana.map(({ kana, ...rest }) => ({
  kana: [...kana].map(c => String.fromCodePoint(c.codePointAt(0) + 0x60)).join(''),
  ...rest,
}));
