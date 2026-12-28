// Every card can always appear. Its step decides when a review is due, and due, low and often
// missed cards are picked more often.
const HOUR = 3600000;
// Wait after reaching step 1 to 6: 10 minutes, 4 hours, then 1, 2, 4 and 7 days.
// Days are 4 hours short, so a card seen in the evening is ready the next afternoon at the latest.
const WAITS = [1 / 6, 4, 20, 44, 92, 164].map(hours => hours * HOUR);
const STEP_WEIGHT = [12, 6, 4, 3, 2, 1.5, 1]; // step 0 to 6
const DUE_WEIGHT = 6;
const MAX_LEARNING = 5; // no new card while this many are still being missed
const MAX_DUE = 10; // or while this many reviews wait
const CONFIRMED_STEP = 3; // known again after a break of at least 4 hours

// entry: { box, due, struggle }, or undefined for a card never seen.
// box is the step, due a time in ms, struggle goes from 0 (always known) to 1 (always missed).
function grade(entry, knew, now) {
  const struggle = (entry?.struggle ?? 0) * 0.7 + (knew ? 0 : 0.3);
  if (!knew) return { box: 0, due: now, struggle };
  // Known before it was due: easier, but no step up, or a card could reach the top in one sitting.
  if (entry && entry.due > now) return { ...entry, struggle };
  const box = Math.min((entry?.box ?? 0) + 1, WAITS.length);
  return { box, due: now + WAITS[box - 1], struggle };
}

function cardWeight(entry, now) {
  return STEP_WEIGHT[entry.box] * (entry.due <= now ? DUE_WEIGHT : 1) * (1 + 3 * entry.struggle);
}

const newSession = () => ({ recent: [], comebacks: [] });

// Notes an answer, so a missed card returns 3 to 6 cards later and no card repeats right away.
function recordTurn(session, key, knew) {
  session.recent = [key, ...session.recent].slice(0, 3);
  session.comebacks = session.comebacks.filter(c => c.key !== key).map(c => ({ ...c, wait: c.wait - 1 }));
  if (!knew) session.comebacks.push({ key, wait: 3 + Math.floor(Math.random() * 4) });
}

// The next key to show. New cards come in the order of keys.
function pickNext(keys, progress, now, session) {
  const back = session.comebacks.find(c => c.wait <= 0 && keys.includes(c.key));
  if (back) return back.key;
  const seen = keys.filter(k => progress[k]);
  const choices = seen.filter(k => !session.recent.includes(k));
  const fresh = keys.find(k => !progress[k]);
  if (fresh) {
    const learning = seen.filter(k => progress[k].box === 0).length;
    const due = seen.filter(k => progress[k].due <= now).length;
    const room = learning < MAX_LEARNING && due < MAX_DUE;
    if (!choices.length || (room && Math.random() < 0.5)) return fresh;
  }
  if (!choices.length) return keys.find(k => k !== session.recent[0]) ?? keys[0];
  const weights = choices.map(k => cardWeight(progress[k], now));
  let point = Math.random() * weights.reduce((a, b) => a + b);
  return choices.find((k, n) => (point -= weights[n]) < 0) ?? choices.at(-1);
}

// Progress saved before 28 December 2026 had steps of 1, 2, 5, 7 and 14 days, with due as a day number.
function upgradeEntry(entry) {
  if (entry.due > 1e6) return entry;
  const midnight = new Date(entry.due * 86400000);
  return {
    box: [0, 2, 4, 5, 6, 6][entry.box],
    due: midnight.getTime() + midnight.getTimezoneOffset() * 60000,
    struggle: 0,
  };
}

const countConfirmed = (keys, progress) => keys.filter(k => progress[k]?.box >= CONFIRMED_STEP).length;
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
