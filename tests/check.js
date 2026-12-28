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

const HOUR = 3600000;
let entry, now = 1e12;
const waits = [];
for (let n = 0; n < 7; n++) {
  entry = grade(entry, true, now);
  waits.push(Math.round((entry.due - now) / HOUR * 10) / 10);
  now = entry.due;
}
assert.deepStrictEqual(waits, [0.2, 4, 20, 44, 92, 164, 164]);
// Known before it is due: no step up. Missed: back to the start, and counted as harder.
const early = grade(entry, true, now - 1);
assert.deepStrictEqual([early.box, early.due], [entry.box, entry.due]);
const missed = grade(entry, false, now - 1);
assert.deepStrictEqual([missed.box, missed.due, missed.struggle], [0, now - 1, 0.3]);

const keys = Array.from({ length: 30 }, (_, n) => `k${n}`);
const session = get('newSession')();
assert.strictEqual(pickNext(keys, {}, now, session), 'k0');
// A missed card returns after 3 to 6 others, and no card shows twice in a row.
const progress = {};
let last, missedAt;
for (let turn = 0; turn < 40; turn++) {
  const key = pickNext(keys, progress, now, session);
  assert.notStrictEqual(key, last);
  if (key === 'k0' && missedAt === undefined && turn) missedAt = turn;
  const knew = turn > 0;
  progress[key] = grade(progress[key], knew, now);
  recordTurn(session, key, knew);
  last = key;
}
assert(missedAt >= 4 && missedAt <= 7, `came back at ${missedAt}`);

// Everything known and not due: hard cards show more, easy ones never disappear.
const all = Object.fromEntries(keys.map((k, n) => [k, { box: n < 5 ? 1 : 6, due: now * 2, struggle: n < 5 ? 0.6 : 0 }]));
const shown = Object.fromEntries(keys.map(k => [k, 0]));
const long = get('newSession')();
for (let turn = 0; turn < 6000; turn++) {
  const key = pickNext(keys, all, now, long);
  shown[key]++;
  recordTurn(long, key, true);
}
const counts = Object.values(shown);
assert(Math.min(...counts) > 0);
assert(Math.min(...counts.slice(0, 5)) > 2 * Math.max(...counts.slice(5)), counts.join());
// Even a single card keeps going.
assert.strictEqual(pickNext(['a'], { a: all.k0 }, now, { recent: ['a'], comebacks: [] }), 'a');

// Old progress, saved in days, keeps its place.
const old = upgradeEntry({ box: 2, due: 20000 });
assert.deepStrictEqual([old.box, new Date(old.due).getHours()], [4, 0]);
assert.strictEqual(upgradeEntry(entry), entry);

for (const set of ['hiragana', 'katakana']) {
  assert.deepStrictEqual([1, 2, 3].map(n => get(set).filter(c => c.level === n).length), [46, 25, 33]);
  assert.strictEqual(new Set(get(set).map(c => c.kana)).size, 104);
}
assert(get('hiragana').every(c => /^\p{Script=Hiragana}+$/u.test(c.kana)));
assert(get('katakana').every(c => /^\p{Script=Katakana}+$/u.test(c.kana)));
// Progress is saved under the kana, so two words can't share one.
assert.strictEqual(new Set(get('words').map(w => w.kana)).size, get('words').length);
assert.strictEqual(get('countConfirmed')(['a', 'b', 'c'], { a: { box: 2 }, b: { box: 3 } }), 1);
assert.strictEqual(get('neededToUnlock')(46), 42);
assert.deepStrictEqual(shuffle(keys).sort(), [...keys].sort());
console.log('ok');
