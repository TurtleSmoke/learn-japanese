// Leitner boxes. Knowing a card moves it up a box, missing it sends it back to the start.
const INTERVALS = [1, 2, 5, 7, 14]; // days to wait in box 1 to 5
const NEW_PER_DAY = 10; // per set

// Local calendar day as a number, so reviews come due at midnight.
function dayNumber(date = new Date()) {
  return Math.floor((date.getTime() - date.getTimezoneOffset() * 60000) / 86400000);
}

// entry: { box, due, first }, or undefined for a card never seen. due and first are day numbers.
function grade(entry, knew, day) {
  const box = knew ? Math.min((entry?.box ?? 0) + 1, INTERVALS.length) : 0;
  return { box, due: knew ? day + INTERVALS[box - 1] : day, first: entry?.first ?? day };
}

// Keys to study now: due cards first, oldest first, then new ones up to the daily limit.
function pickCards(keys, progress, day, extraNew = 0) {
  const due = keys.filter(k => progress[k]?.due <= day).sort((a, b) => progress[a].due - progress[b].due);
  const startedToday = keys.filter(k => progress[k]?.first === day).length;
  const fresh = keys.filter(k => !progress[k]);
  return [...due, ...fresh.slice(0, Math.max(0, NEW_PER_DAY - startedToday) + extraNew)];
}

// Days until something is available again. New cards unlock tomorrow.
function daysUntilNext(keys, progress, day) {
  return Math.max(1, Math.min(...keys.map(k => progress[k] ? progress[k].due - day : 1)));
}
