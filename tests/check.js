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
assert.deepStrictEqual(entry, { box: 0, due: day, first: 100 });
assert.strictEqual(grade(entry, true, day).due, day + 1);

const keys = Array.from({ length: 30 }, (_, n) => `k${n}`);
assert.strictEqual(pickCards(keys, {}, 5).length, 10);
const progress = Object.fromEntries(keys.slice(0, 10).map(k => [k, grade(undefined, true, 5)]));
assert.deepStrictEqual(pickCards(keys, progress, 5), []);
assert.strictEqual(pickCards(keys, progress, 5, 10).length, 10);
assert.strictEqual(pickCards(keys, progress, 6).length, 20);
assert.strictEqual(pickCards(keys, progress, 6)[0], 'k0');
assert.strictEqual(daysUntilNext(keys, progress, 5), 1);
assert.strictEqual(daysUntilNext(['a'], { a: { box: 3, due: 10, first: 1 } }, 5), 5);
// The day changes at local midnight.
assert.strictEqual(dayNumber(new Date(2026, 0, 2, 0, 1)) - dayNumber(new Date(2026, 0, 1, 23, 59)), 1);

for (const set of ['hiragana', 'katakana']) {
  assert.strictEqual(get(set).length, 104);
  assert.strictEqual(new Set(get(set).map(c => c.kana)).size, 104);
}
assert(get('hiragana').every(c => /^\p{Script=Hiragana}+$/u.test(c.kana)));
assert(get('katakana').every(c => /^\p{Script=Katakana}+$/u.test(c.kana)));
// Progress is saved under the kana, so two words can't share one.
assert.strictEqual(new Set(get('words').map(w => w.kana)).size, get('words').length);
console.log('ok');
