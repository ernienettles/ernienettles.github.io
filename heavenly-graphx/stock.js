'use strict';
/* How many claws she has, for each color in each size. S.clawStock is { 'in5.black': 12 }. A color that isn't in there hasn't been counted, so there's no limit on it.
   Orders bring the counts down, and a color stops being offered at zero. */

const clawKey = d => `${lenOf(d)}.${d.claw}`, clawSay = k => { const [len, id] = k.split('.'); return `${(GX.claws[id]?.[0] || 'Old').toLowerCase()} ${GX.lens[len]?.[0] || ''}`; };
/* every claw a list of cart lines or order items uses up */
function clawsUsed(lines) {
  const n = {}; for (const l of lines) { const c = l.custom || l, d = c.clip || c.logo; if (d?.claw) n[clawKey(d)] = (n[clawKey(d)] || 0) + num(l.qty, 1) * (c.logo ? num(d.count, 1) : 1); } return n;
}
/* words to show when there aren't enough, or nothing */
function clawShort(lines) {
  for (const [k, n] of Object.entries(clawsUsed(lines))) { const left = clawLeft(...k.split('.')); if (n > left) return left ? `We only have ${left} ${clawSay(k)} ${left === 1 ? 'claw' : 'claws'} left.` : `We just ran out of ${clawSay(k)} claws. Pick another color.`; } return '';
}
/* placeOrder calls the first one. Canceling an order calls the second. */
function clawsOut(o) { const used = clawsUsed(o.items), all = S.clawStock ||= {}, took = {}; for (const k in used) if (k in all) { took[k] = Math.min(num(all[k]), used[k]); all[k] = num(all[k]) - took[k]; } if (Object.keys(took).length) o.claws = took; }
function clawsBack(o) { for (const k in o?.claws || {}) if (k in (S.clawStock || {})) S.clawStock[k] = num(S.clawStock[k]) + o.claws[k]; if (o) o.claws = undefined; }
const lowClaws = () => Object.entries(S.clawStock || {}).filter(([k, n]) => { const [len, id] = k.split('.'); return num(n) < 3 && GX.lens[len] && on('lens', len) && GX.clawsFor[len].includes(id) && clawOn(len, id); }).map(([k, n]) => ({ name: clawSay(k).replace(/^./, c => c.toUpperCase()) + ' claws', have: num(n) }));

{
  const add = addLine; addLine = l => { const no = clawShort([...S.cart, l]); if (no) { toast(no); return false; } return add(l); };
  const more = ACT.qty; ACT.qty = el => { const l = S.cart.find(x => x.key === el.dataset.k), no = +el.dataset.by > 0 && clawKeyed(l) && clawShort([...S.cart.filter(x => x !== l), { ...l, qty: l.qty + 1 }]); return no ? toast(no) : more(el); };
  const order = FORM.order; FORM.order = f => { const no = clawShort(S.cart); if (no) { toast(no); return openCart(); } order(f); };
  /* pretend orders don't use up real claws */
  const demo = ACT['biz-demo']; if (demo) ACT['biz-demo'] = async (...a) => { await demo(...a); S.orders.filter(o => o.demo).forEach(clawsBack); save(); };
}
function clawKeyed(l) { return !!(l.custom?.clip || l.custom?.logo); }

/* ---------- on her claw colors page ---------- */
FIELD.claws = (f, v, r) => `<ul class="claw-rows" aria-label="Sizes">${Object.entries(GX.lens).map(([k, z]) => { const n = S.clawStock?.[`${k}.${r.id}`]; return `<li data-len="${k}"><label class="on-switch"><input type="checkbox" value="${k}" role="switch" ${(v || []).includes(k) ? 'checked' : ''} aria-label="Sell it in ${z[0]}"><i></i><span></span></label><b>${z[0]}</b><label class="claw-n"><span>How many?</span><input data-n="${n ?? ''}" value="${n ?? ''}" inputmode="numeric" maxlength="4"></label>${n === 0 ? '<em>Sold out</em>' : ''}</li>`; }).join('')}</ul>`;
const clawSizes = () => `<div class="opts claw-pick" role="group" aria-label="Which size to show">${Object.entries(GX.lens).map(([k, z]) => `<button type="button" data-act="claw-show" data-v="${k}" aria-pressed="false">${z[0]}</button>`).join('')}<button type="button" data-act="claw-show" data-v="" aria-pressed="true">All</button></div>`;
let clawTab = null; /* the size she looked at last. It opens on the longest one, one line for each color. */
OWN_VIEWS.list = (list => k => { if (k === 'claws') setTimeout(() => { const b = $(`[data-act="claw-show"][data-v="${clawTab ?? Object.keys(GX.lens)[0]}"]`); if (b) ACT['claw-show'](b); }); return list(k); })(OWN_VIEWS.list);
ACT['claw-show'] = el => { const v = clawTab = el.dataset.v, f = el.closest('form'); f.classList.toggle('one-size', !!v); $$('[data-act="claw-show"]', f).forEach(b => b.setAttribute('aria-pressed', b === el)); for (const li of $$('.own-row', f)) { const fresh = !li.dataset.id; let any = !v || fresh; for (const z of $$('[data-len]', li)) { z.hidden = !!v && !fresh && z.dataset.len !== v; if (z.dataset.len === v && $('[role="switch"]', z).checked) any = true; } li.hidden = !any; } };
/* reads the switches and counts. Only the numbers she changed are kept, so an order that came in meanwhile still counts. */
function clawCounts(f, rows) {
  const set = {}; for (const [i, li] of $$('.own-row', f).entries()) {
    rows[i].sizes = $$('[data-len] [role="switch"]:checked', li).map(b => b.value);
    for (const e of $$('[data-n]', li)) { const v = e.value.trim(); if (v === e.dataset.n) continue; if (v && !/^\d+$/.test(v)) { li.hidden = e.closest('li').hidden = false; rowStop(e, 'Use a whole number, or leave it empty if you’re not counting that one.'); return null; } set[`${e.closest('[data-len]').dataset.len}.${rows[i].id}`] = v; }
  } return set;
}
const lowClawTip = () => { const l = lowClaws(); return `${l.length ? `<div class="own-tip"><b>Claws running low</b><ul>${l.map(s => `<li>${esc(s.name)}, ${s.have ? `${s.have} left` : 'sold out'}</li>`).join('')}</ul></div>` : ''}<p class="own-gap"><a class="btn btn-line" href="#/owner/list/claws">Count my claws</a></p>`; };
