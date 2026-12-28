// Leitner boxes. Knowing a card moves it up a box, missing it sends it back to the start.
const INTERVALS = [1, 2, 5, 7, 14]; // days to wait in box 1 to 5

// Local calendar day as a number, so reviews come due at midnight.
function dayNumber(date = new Date()) {
  return Math.floor((date.getTime() - date.getTimezoneOffset() * 60000) / 86400000);
}

// entry: { box, due }, or undefined for a card never seen. due is a day number.
function grade(entry, knew, day) {
  if (!knew) return { box: 0, due: day };
  // Extra practice before the due day changes nothing, or a card could reach the last box in one sitting.
  if (entry && entry.due > day) return entry;
  const box = Math.min((entry?.box ?? 0) + 1, INTERVALS.length);
  return { box, due: day + INTERVALS[box - 1] };
}

// Keys to study, never empty: due cards first, oldest first, then new ones.
// When none are left, one more round of everything, weakest cards first.
function pickCards(keys, progress, day) {
  const due = keys.filter(k => progress[k]?.due <= day).sort((a, b) => progress[a].due - progress[b].due);
  const queue = [...due, ...keys.filter(k => !progress[k])];
  if (queue.length) return queue;
  const order = new Map(keys.map(k => [k, progress[k].box + Math.random()]));
  return [...keys].sort((a, b) => order.get(a) - order.get(b));
}

// A card is confirmed in box 2: known, then known again on a later day.
const countConfirmed = (keys, progress) => keys.filter(k => progress[k]?.box >= 2).length;
// 90% of a level unlocks the next one, so a few stubborn cards don't block it.
const neededToUnlock = size => Math.ceil(size * 0.9);

function shuffle(list) {
  const result = [...list];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
