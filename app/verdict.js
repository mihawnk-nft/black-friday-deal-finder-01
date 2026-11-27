// The "is it really a deal" signal. The verdict is computed from the two
// prices alone, so it can never disagree with them, and each deal's note in
// data.js carries the evidence behind it.

export function percentOff(d) {
  return Math.round((1 - d.price / d.was) * 100);
}

export function saved(d) {
  return d.was - d.price;
}

export function verdict(d) {
  const pct = percentOff(d);
  if (pct >= 50) return { label: 'True deal', level: 'true', why: 'Half off or more on a current model.' };
  if (pct >= 40) return { label: 'Strong deal', level: 'strong', why: 'A deep cut, well below the usual price.' };
  if (pct >= 25) return { label: 'Good deal', level: 'good', why: 'A solid saving on the usual price.' };
  return { label: 'Modest saving', level: 'modest', why: 'A real cut, but a small one — check the note.' };
}

export function usd(n) {
  return '$' + n.toLocaleString('en-US', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 });
}

export function checkedLabel(iso) {
  return new Date(iso).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'UTC' }) + ' UTC';
}
