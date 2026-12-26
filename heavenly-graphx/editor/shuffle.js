/* Shuffle: new colors, letters or a new background with one click, for when she wants to be surprised. Every press is one Undo. */
import { ed, btn, change, again, bar, recolor } from './editor.js';
import { fitText, needArt } from './draw.js';
import { PICKS, fresh } from './patterns.js';
import { SETS } from './extra.js';

/* letters that look good big, and quiet ones that sit well under them */
const BIG = 'great-vibes sacramento dancing-script lobster satisfy allura parisienne kaushan-script yellowtail cookie grand-hotel playball pacifico yesteryear leckerli-one oleo-script-swash-caps berkshire-swash niconne sonsie-one birthstone-bounce style-script caveat-brush gochi-hand fredoka bubblegum-sans chewy lilita-one titan-one cherry-bomb-one dynapuff carter-one rye sancreek bevan alfa-slab-one holtwood-one-sc shrikhand righteous bungee limelight abril-fatface playfair-display cinzel bebas-neue anton'.split(' '),
  SMALL = 'nunito varela-round oswald fjalla-one playfair-display cinzel amatic-sc patrick-hand delius bebas-neue architects-daughter righteous'.split(' ');
const last = {}; let n = 0, busy = 0;
/* never the same one twice in a row */
const pick = (l, k) => { let v; do v = l[Math.random() * l.length | 0]; while (l.length > 1 && v === last[k]); return last[k] = v; };
const typed = d => d.items.filter(i => i.t === 'text' && !i.lock && !i.hide && !i.cutline);
async function letters(key, me) {
  const known = l => l.filter(f => STYLES.has(f)), f = [pick(known(BIG), 'big'), pick(known(SMALL), 'small')]; await Promise.all(f.map(needFont)); if (ed !== me) return;
  change(d => { const t = typed(d), top = Math.max(...t.map(i => i.size)); for (const i of t) { const w = i.w; i.font = i.size > top * .6 ? f[0] : f[1]; fitText(i); if (i.auto && i.w > 10) { const k = Math.min(1.25, w / i.w); if (k < .97 || k > 1.03) { i.size *= k; fitText(i); } } } }, key);
}
const back = key => change(d => { d.bg = fresh(pick(PICKS, 'back')); }, key), hues = key => recolor(pick(SETS, 'hue')[1], key);
async function mix(what) {
  const me = ed, d = me.d, key = 'mix' + ++n, all = what === 'all'; if (busy) return; if (what !== 'back' && !d.items.length && (!d.bg || d.bg === 'none')) return toast('Add something to your design first, then shuffle it.');
  if (what === 'type' && !typed(d).length) return toast('Add some words first, then shuffle the letters.'); busy = 1;
  try {
    if (what === 'back' || all && typeof d.bg === 'string' && d.bg[0] === 'p') { await needArt(); if (ed !== me) return; back(key); }
    if (what === 'type' || all && typed(d).length) await letters(key, me); if (ed !== me) return;
    if (what === 'hue' || all) hues(key); bar(); if (ed.tab !== 'mix') again();
  } catch { toast('That one didn’t load. Try again.'); } finally { busy = 0; }
}
export const MIXPANELS = { mix: () => ['Shuffle', `<p class="pe-hint">Click for a surprise, and keep clicking until you love it. Undo takes you back to the one before.</p><button class="pe-main" data-do="mix" data-v="all">${icon('dice')} Shuffle everything</button>${btn('mix', 'hue', `${icon('brand')} Just the colors`, null, 'pe-line')}${btn('mix', 'type', `${icon('type')} Just the letters`, null, 'pe-line')}${btn('mix', 'back', `${icon('drop')} Just the background`, null, 'pe-line')}<p class="pe-hint">Anything locked stays the way it is.</p>${btn('panel', 'sets', 'Pick a color set myself', null, 'pe-line')}`] };
export const MIX = { mix: el => mix(el.dataset.v || 'all') };
