'use strict';
/* What the shop is taking orders for: turning items on and off, order dates, limits, and the message people see when something is full. */

const FIRST_BLANKS = copy(GX.blanks);
/* how something starts out, until she changes it: acrylic waits until she has tried the new machine */
const RULE_START = { 'pay-acrylic': { st: 'full', msg: 'soon' } };
const rule = k => (S.settings.items || {})[k] || RULE_START[k] || {};
/* her own names, sizes and extra items go on top of the ones the shop starts with */
function syncItems() {
  for (const k in GX.blanks) if (!FIRST_BLANKS[k]) delete GX.blanks[k];
  for (const k in FIRST_BLANKS) GX.blanks[k] = { ...FIRST_BLANKS[k], ...(rule(k).n ? { n: rule(k).n } : {}) };
  for (const o of S.settings.mine || []) GX.blanks[o.id] = { g: 'gift', bases: [], fill: 'wood', ...o, ...(rule(o.id).n ? { n: rule(o.id).n } : {}), mine: 1 };
}
syncItems();
const TOOLS_FOR_SALE = { 'name-clip': 'GraphX It name clip', 'logo-clip': 'Business logo hair claw clip', 'pay-wood': 'Scan to pay sign in wood', 'pay-acrylic': 'Scan to pay sign in acrylic', 'hanger-kit': 'Door hanger kit, their own design', 'wax-bar': 'Wax Melt Bar box', 'melt-box': 'Wax melt box that spells it out', drawing: 'Drawings and handwriting' };
/* starting prices for the newer ones. They are placeholders until she sets them. */
const TOOL_PRICE = { 'logo-clip': 14, 'pay-wood': 30, 'pay-acrylic': 35, 'hanger-kit': 25 }, toolPrice = k => num((S.settings.toolPrices || {})[k], TOOL_PRICE[k]);
const showItem = k => rule(k).st !== 'hide' && !GX.blanks[k]?.gone, blanksShown = () => Object.keys(GX.blanks).filter(showItem);

/* ---------- dates ---------- */
const startOf = d => new Date(d + 'T00:00'), endOf = d => new Date(d + 'T23:59:59');
const sayDay = d => d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', ...(d.getFullYear() !== new Date().getFullYear() ? { year: 'numeric' } : {}) });
const isDay = d => /^\d{4}-\d\d-\d\d$/.test(d || '');
/* is the shop open for custom orders right now, and when does that change? */
function shopWindow(now = new Date()) {
  const w = S.settings.open || {}; if (w.mode === 'closed') return { ok: false, opens: isDay(w.back) && startOf(w.back) > now ? startOf(w.back) : null }; if (w.mode !== 'dates') return { ok: true };
  const from = isDay(w.from) ? startOf(w.from) : null, to = isDay(w.to) ? endOf(w.to) : null; if (from && now < from) return { ok: false, opens: from }; if (to && now > to) return { ok: false, opens: null }; return { ok: true, closes: to };
}
/* which item a cart line or an order is for */
const kindOfBoard = b => b.kit && b.blank === 'hanger' ? 'hanger-kit' : b.blank;
const kindsOf = l => l.logo || l.custom?.logo ? ['logo-clip'] : l.pay || l.custom?.pay ? ['pay-' + (l.pay || l.custom.pay).mat] : l.board || l.custom?.board ? [kindOfBoard(l.board || l.custom.board), ...((l.board || l.custom.board).pieces.some(p => p.type === 'trace') ? ['drawing'] : [])] : l.clip || l.custom?.clip ? ['name-clip'] : l.wax || l.custom?.wax ? [(l.wax || l.custom.wax).box ? 'melt-box' : 'wax-bar'] : l.id ? ['p:' + l.id] : [];
const working = k => S.orders.filter(o => !o.done).flatMap(o => o.items).filter(i => kindsOf(i).includes(k)).reduce((n, i) => n + num(i.qty, 1) * num(i.logo?.count, 1), 0);
/* can people order this right now? */
function taking(k) {
  const r = rule(k), w = shopWindow(), now = new Date(), all = !k.startsWith('p:') || S.settings.open?.all && !prod(k.slice(2))?.digital;
  if (r.st === 'full' || r.st === 'hide') return { ok: false, msg: r.msg, opens: isDay(r.back) && startOf(r.back) > now ? startOf(r.back) : null };
  if (isDay(r.to) && now > endOf(r.to)) return { ok: false, msg: r.msg };
  if (all && !w.ok) return { ok: false, msg: S.settings.open.msg || 'window', opens: w.opens, shop: 1 };
  if (num(r.max) && working(k) >= num(r.max)) return { ok: false, msg: r.msg, limit: 1 };
  const ends = [isDay(r.to) ? endOf(r.to) : null, all ? w.closes : null].filter(Boolean).sort((a, b) => a - b)[0]; return { ok: true, closes: ends };
}
const lineTaking = l => kindsOf(l).map(k => [k, taking(k)]).find(([, t]) => !t.ok);

/* ---------- what people see ---------- */
const itemName = k => GX.blanks[k]?.n || rule(k).n || TOOLS_FOR_SALE[k] || (k.startsWith('p:') ? prod(k.slice(2))?.name : '') || 'custom orders';
const many = n => /s$/i.test(n) ? n : /(sh|ch|x)$/i.test(n) ? n + 'es' : n + 's';
const saysItem = (k, t) => t?.shop || k === 'shop' ? 'custom orders' : k.startsWith('p:') ? `the ${itemName(k)}` : k === 'name-clip' ? 'name clips' : k === 'logo-clip' ? 'logo clips' : k === 'pay-wood' ? 'wood scan to pay signs' : k === 'pay-acrylic' ? 'acrylic scan to pay signs' : k === 'hanger-kit' ? 'door hanger kits' : k === 'wax-bar' ? 'wax melt boxes' : k === 'melt-box' ? 'wax melt gift boxes' : k === 'drawing' ? 'drawings' : many(itemName(k).toLowerCase());
const note = id => (S.settings.messages || []).find(m => m.id === id) || (S.settings.messages || [])[0] || START.settings.messages[0];
const fillIn = (text, k, t) => text.replace(/\[item\]/gi, saysItem(k, t));
const noteCard = (m, k, t, form) => `<h2 id="ask-title">${esc(fillIn(m.title, k, t)).replace('♡', '<span class="love" aria-hidden="true">♡</span>')}</h2>${paras(fillIn(m.body, k, t))}${t?.opens ? `<p class="note-when">Orders open again on <b>${sayDay(t.opens)}</b>.</p>` : ''}${form ? `<form class="notify" data-form="notify" data-k="${esc(t?.shop ? 'shop' : k)}"><label class="field">Your email<input name="email" type="email" autocomplete="email" required placeholder="you@example.com"></label><button class="btn btn-wide">${esc(m.button || 'Notify me when orders reopen')}</button></form>` : ''}`;
function closedNote(k, t = taking(k), keep) {
  const d = $('#ask'); d.innerHTML = `<div class="note">${noteCard(note(t.msg), k, t, 1)}${keep ? `<button class="btn btn-line btn-wide" data-act="${keep}">Save my design for later</button>` : ''}<button class="link center" data-act="close">Keep looking around</button></div>`; d.onclose = null; if (!d.open) d.showModal();
}
FORM.notify = f => {
  const email = f.email.value.trim(), k = f.dataset.k; S.waitlist ||= []; if (!S.waitlist.some(w => w.k === k && w.email.toLowerCase() === email.toLowerCase())) S.waitlist.push({ k, email, at: Date.now() }); save();
  const box = f.closest('.note') || f.parentElement; f.outerHTML = `<p class="note-ok" role="status">${icon('check')} <span><b>You’re on the list.</b> We’ll email you when orders open. (This is a preview, so nothing gets sent yet.)</span></p>`; $('button', box)?.focus();
};
ACT['closed-note'] = el => closedNote(el.dataset.k || 'shop', el.dataset.k ? taking(el.dataset.k) : { ok: false, shop: 1, msg: S.settings.open?.msg || 'window', opens: shopWindow().opens });

/* the strip across the top while an order window is running */
const left = ms => { const m = Math.max(0, Math.ceil(ms / 6e4)), d = Math.floor(m / 1440), h = Math.floor(m % 1440 / 60); return d ? `${plural(d, 'day')}${h ? ` and ${plural(h, 'hour')}` : ''}` : h ? `${plural(h, 'hour')}${m % 60 ? ` and ${plural(m % 60, 'minute')}` : ''}` : plural(m, 'minute'); };
function openBar() {
  const el = $('#openbar'), w = shopWindow(), mode = S.settings.open?.mode, what = S.settings.open?.all ? 'orders' : 'custom orders', off = ['owner', 'gift', 'checkout'].includes(ROUTE.page); el.hidden = off || !mode || mode === 'always' || w.ok && !w.closes; if (el.hidden) return;
  const now = Date.now(), html = w.ok ? `<span>We’re taking ${what} until <b>${sayDay(w.closes)}</b>.</span><em>${left(w.closes - now)} left</em><a href="#/graphx-it/scratch">Design something</a>` : w.opens ? `<span>${what[0].toUpperCase() + what.slice(1)} open on <b>${sayDay(w.opens)}</b>.</span><em>${left(w.opens - now)} to go</em><button data-act="closed-note">Notify me</button>` : `<span>We’re not taking ${what} right now.</span><button data-act="closed-note">Notify me when we open</button>`;
  if (el.dataset.now !== html) { el.dataset.now = html; el.innerHTML = `<div class="wrap">${html}</div>`; }
}
setInterval(() => { if (!document.hidden && ROUTE.page !== null) openBar(); }, 30000);

/* the main button on each tool */
const isSoon = k => rule(k).msg === 'soon' && rule(k).st === 'full';
const orderWords = k => taking(k).ok ? 'Add to cart' : 'Notify me';
const orderNote = k => { const t = taking(k), r = rule(k), spots = num(r.max) ? num(r.max) - working(k) : 0; return !t.ok ? `<p class="order-note">${t.opens ? `Orders open again on ${sayDay(t.opens)}.` : isSoon(k) ? k.startsWith('p:') ? 'Coming soon.' : `${esc(saysItem(k, t).replace(/^./, c => c.toUpperCase()))} are coming soon.` : `We’re full on ${esc(saysItem(k, t))} right now.`} You can still design one${TOOL_PRICE[k] && k !== 'hanger-kit' ? '' : ' and save it'}.</p>` : spots > 0 && spots <= 5 ? `<p class="order-note">${spots === 1 ? 'Only 1 spot' : `Only ${spots} spots`} left for ${esc(saysItem(k))}.</p>` : t.closes && t.closes - Date.now() < 12096e5 ? `<p class="order-note">Order by ${sayDay(t.closes)}.</p>` : ''; };
const fullFlag = k => taking(k).ok ? '' : `<em class="full">${isSoon(k) ? 'Coming soon' : 'Full right now'}</em>`;
/* nothing gets into the cart, or out of it, unless she is taking orders for it */
const plainAdd = addLine; addLine = l => { const no = lineTaking(l); if (no) { closedNote(...no); return false; } return plainAdd(l); };
const plainOrder = FORM.order; FORM.order = f => { const no = S.cart.map(lineTaking).find(Boolean); if (no) return closedNote(...no); plainOrder(f); };
