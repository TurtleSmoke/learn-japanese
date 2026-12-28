// Run: node tests/check.js
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

console.assert = (ok, message) => assert(ok, message); // words.js checks itself while loading
for (const file of ['kana.js', 'words.js', 'schedule.js']) {
  vm.runInThisContext(fs.readFileSync(path.join(__dirname, '../docs', file), 'utf8'), file);
}
const get = name => vm.runInThisContext(name);

// Knowing a card five times or more: 1, 2, 5, 7, 14, 14 days.
let entry, day = 100;
const waits = [];
for (let n = 0; n < 6; n++) {
  entry = grade(entry, true, day);
  waits.push(entry.due - day);
  day = entry.due;
}
assert.deepStrictEqual(waits, [1, 2, 5, 7, 14, 14]);
// Missing it: due again today, then tomorrow once known.
entry = grade(entry, false, day);
assert.deepStrictEqual(entry, { box: 0, due: day });
assert.strictEqual(grade(entry, true, day).due, day + 1);
// Extra practice before the due day never moves a card up, but a miss still counts.
const early = { box: 3, due: 10 };
assert.deepStrictEqual(grade(early, true, 6), early);
assert.deepStrictEqual(grade(early, false, 6), { box: 0, due: 6 });

// No daily limit, and never empty.
const keys = Array.from({ length: 30 }, (_, n) => `k${n}`);
assert.deepStrictEqual(pickCards(keys, {}, 5), keys);
const progress = Object.fromEntries(keys.map(k => [k, grade(undefined, true, 5)]));
progress.k7 = { box: 2, due: 7 };
delete progress.k20;
assert.deepStrictEqual(pickCards(keys, progress, 5), ['k20']);
assert.strictEqual(pickCards(keys, progress, 6).length, 29);
progress.k20 = progress.k0;
const round = pickCards(keys, progress, 5);
assert.deepStrictEqual([...round].sort(), [...keys].sort());
assert.strictEqual(round.at(-1), 'k7');
// The day changes at local midnight.
assert.strictEqual(dayNumber(new Date(2026, 0, 2, 0, 1)) - dayNumber(new Date(2026, 0, 1, 23, 59)), 1);

for (const set of ['hiragana', 'katakana']) {
  assert.deepStrictEqual([1, 2, 3].map(n => get(set).filter(c => c.level === n).length), [46, 25, 33]);
  assert.strictEqual(new Set(get(set).map(c => c.kana)).size, 104);
}
assert(get('hiragana').every(c => /^\p{Script=Hiragana}+$/u.test(c.kana)));
assert(get('katakana').every(c => /^\p{Script=Katakana}+$/u.test(c.kana)));
// Progress is saved under the kana, so two words can't share one.
assert.strictEqual(new Set(get('words').map(w => w.kana)).size, get('words').length);
assert.strictEqual(get('countConfirmed')(['a', 'b', 'c'], { a: { box: 1 }, b: { box: 2 } }), 1);
assert.strictEqual(get('neededToUnlock')(46), 42);
assert.deepStrictEqual(shuffle(keys).sort(), [...keys].sort());
console.log('ok');
