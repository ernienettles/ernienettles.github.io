'use strict';
/* Shipping: picks the box and the weight, then prints the label and the packing slip together.
   This preview has no postage account, so the label it prints is marked as a sample. Loads after owner.js. */
const orderNo = no => S.orders.find(o => o.no === +no);
const upper = t => t.replace(/^./, c => c.toUpperCase());

/* ---------- the box and the weight, picked for her ---------- */
/* She weighs something once. After that the same thing in the same box is already filled in, and anything close is figured a little heavy, never light, so a label isn't short on postage. */
const START_BOXES = [{ id: 'mailer', name: 'Padded envelope', say: 'Clips, earrings, tags' }, { id: 'small', name: 'Small box', say: 'Wax melts, a few clips' }, { id: 'big', name: 'Big box', say: 'Signs and boards' }];
const ownBoxes = () => S.settings.shipBoxes || START_BOXES;
const boxList = () => [...ownBoxes(), ...Object.entries(BOX_SIZES).map(([id, z]) => ({ id: 'melt-' + id, name: `${upper(z.name)} for wax melts`, l: z.wide, w: z.deep, melt: 1 }))];
const boxNamed = id => boxList().find(b => b.id === id) || ownBoxes()[0];
/* what goes in the mail: [what it is, how many, how to say it, the box it usually goes in] */
function mailKey(i) {
  const n = num(i.qty, 1), p = i.id && prod(i.id); if (p?.digital) return null;
  if (i.clip || i.logo) { const d = i.clip || i.logo; return ['clip-' + lenOf(d), n * num(i.logo?.count, 1), `${lenSay(d)} hair claw clip`, 'mailer']; }
  if (i.pay) { const w = PAY_SHAPES[i.pay.shape]?.w || 200; return [`pay-${i.pay.shape}-${i.pay.mat}`, n, 'scan to pay sign', w > 150 ? 'big' : 'mailer']; }
  if (i.wax?.box) { const z = boxSize(i.wax.box); return ['melts-' + z, n * Math.max(1, meltCount(i.wax.box)), `wax melt${i.wax.box.melter ? ' with a melter' : ''}`, n > 1 ? 'big' : 'melt-' + z]; }
  if (i.wax) return ['wax-six', n, 'box of six wax melts', 'small'];
  if (i.board) { const b = GX.blanks[i.board.blank], mm = i.board.mm || b?.mm || 200; return [`${i.board.kit ? 'kit-' : ''}${i.board.blank}-${mm}`, n, `${inchSize(mm)} ${(b?.n || 'sign').toLowerCase()}${i.board.kit ? ' kit' : ''}`, mm > 150 ? 'big' : 'mailer']; }
  if (p) return ['p:' + p.id, n, p.name, ['hair-clips', 'earrings'].includes(p.cat) ? 'mailer' : ['candles', 'wax-melts', 'soaps'].includes(p.cat) ? 'small' : 'big'];
  return ['', n, i.name, 'small'];
}
const mailKeys = o => { const all = {}; o.items.map(mailKey).filter(Boolean).forEach(([k, n, say, box], x) => { const id = k || '?' + x; all[id] ? all[id].n += n : all[id] = { k, n, say, box }; }); return Object.values(all); };
const mailSig = o => { const l = mailKeys(o); return l.every(x => x.k) ? l.map(x => `${x.k}*${x.n}`).sort().join('+') : ''; };
function boxFor(o) {
  const sig = mailSig(o), known = o.pack?.box || S.settings.boxFor?.[sig]; if (known && boxList().some(b => b.id === known)) return known;
  const l = mailKeys(o), rank = ['mailer', 'small', 'big'], want = l.map(x => x.box); if (l.length === 1 && l[0].box.startsWith('melt-')) return l[0].box;
  const top = Math.max(0, ...want.map(b => b.startsWith('melt-') ? 2 : rank.indexOf(b))), many = l.reduce((n, x) => n + x.n, 0); return boxNamed(rank[top || (many > 5 ? 1 : 0)]).id;
}
const weighed = () => S.settings.weighed || [];
/* in ounces, or null when she hasn't weighed anything like it yet */
function orderOz(o) {
  if (o.pack?.oz) return o.pack.oz; const box = boxFor(o), sig = mailSig(o), l = mailKeys(o), same = sig && weighed().find(w => w.box === box && w.sig === sig); if (same) return same.oz;
  if (!sig || !l.some(x => x.box === box) && !weighed().some(w => w.box === box && w.key === l[0]?.k)) return null; let sum = 0;
  for (const x of l) { const seen = weighed().filter(w => w.key === x.k && (w.box === box || w.box === x.box)).map(w => Math.ceil(x.n / w.n) * w.oz); if (!seen.length) return null; sum += Math.min(...seen); }
  return Math.ceil(sum - .05);
}
function learnWeight(o, oz) {
  o.pack = { ...o.pack, oz }; const l = mailKeys(o), sig = mailSig(o), box = boxFor(o); if (!sig) return; const one = l.length === 1 ? { key: l[0].k, n: l[0].n } : {};
  const say = l.map(x => `${x.n} × ${x.say}`).join(', '); S.settings.weighed = [{ box, sig, oz, say, ...one, ...(o.demo ? { demo: 1 } : {}) }, ...weighed().filter(w => w.box !== box || w.sig !== sig)];
}
const ozSay = z => { const lb = Math.floor(z / 16), oz = Math.round((z - lb * 16) * 10) / 10; return [lb && `${lb} lb`, (oz || !lb) && `${oz} oz`].filter(Boolean).join(' '); };
const addressOk = o => !!o.who?.name && !!o.who.street?.trim() && /[A-Za-z].*,?\s+[A-Za-z]{2}\.?\s+\d{5}(-\d{4})?\s*$/.test(o.who.place || '');
/* what's still missing before the label can print */
const labelNeeds = o => o.how !== 'ship' ? [] : [!addressOk(o) && 'address', !orderOz(o) && 'weight'].filter(Boolean);

/* ---------- the label and the packing slip ---------- */
const slipWords = () => S.settings.slipReview || `I’d love to see your order in its new home! Scan the code to share a picture. ${reviewPerk().on ? `Leave an honest review and I’ll email you ${reviewPerk().off}% off your next order.` : 'I’d love to hear what you think, too.'}`;
const slipReview = () => partOff('pg:reviews') || S.settings.slipAsk === false ? '' : `<div class="slip-review">${qrNow ? qrSvg(qrNow, siteLink('reviews/write')) : ''}<p>${esc(slipWords())}</p></div>`;
const SLIP_NOTE = 'Thank you for supporting my small business! I made this by hand, and I hope you love it.';
const labelBars = Array.from({ length: 62 }, (_, i) => `<i style="width:${[1, 2, 3, 1, 4, 2, 1, 3][(i * 7 + (i * i) % 5) % 8]}px"></i>`).join('');
const shipLabel = o => `<section class="sheet-label"><header><b>Sample label</b><span>Not real postage</span></header><div class="lab-from"><small>From</small>Heavenly GraphX<br>${esc(S.settings.shipFrom || 'Your return address').replace(/\n/g, '<br>')}</div><div class="lab-to"><small>To</small><b>${esc(o.who?.name || 'Name')}</b><br>${esc(o.who?.street || 'Street address')}<br>${esc(o.who?.place || 'City, state and ZIP')}</div><div class="lab-bars" aria-hidden="true">${labelBars}</div><footer><span>Order ${o.no}</span><span>${esc(boxNamed(boxFor(o)).name)}</span><b>${orderOz(o) ? ozSay(orderOz(o)) : 'Not weighed'}</b></footer></section>`;
const smallPaper = () => S.settings.shipPaper === 'label';
/* a long order runs onto a second slip instead of getting cut off */
function packSlip(o, small = smallPaper()) {
  const pages = [], per = small ? 4 : 9, last = small ? (o.note || '').length > 80 ? 1 : 2 : 6, l = [...o.items]; while (l.length > last) pages.push(l.splice(0, Math.min(per, l.length - last))); pages.push(l);
  return pages.map((items, n) => `<section class="sheet-slip"><header><img src="img/logo.png" alt="Heavenly GraphX" width="120" height="80"><div><b>Order ${o.no}</b>${new Date(o.at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}${o.who?.name ? `<br>For ${esc(o.who.name)}` : ''}${pages.length > 1 ? `<br>Page ${n + 1} of ${pages.length}` : ''}</div></header>${items.length ? `<ul>${items.map(i => `<li>${i.img ? `<img src="${esc(i.img)}" alt="" width="72" height="72">` : ''}<span><b>${esc(i.name)}</b>${esc(i.note)}</span><b>× ${i.qty}</b></li>`).join('')}</ul>` : ''}${n < pages.length - 1 ? '' : `${o.note ? `<p class="slip-ask"><b>Your note:</b> ${esc(o.note)}</p>` : ''}<p class="slip-thanks">${esc(S.settings.slipNote || SLIP_NOTE)}</p><p class="slip-sign">Heavenly GraphX</p>${slipReview()}`}</section>`).join('');
}
const sheets = (o, what = 'both') => `${o.how === 'ship' && what !== 'slip' ? shipLabel(o) : ''}${what !== 'label' ? packSlip(o) : ''}`;
const pickOne = (title, name, list, now, act = '') => `<fieldset class="own-choice"><legend>${title}</legend>${list.map(([v, t, s]) => `<label><input type="radio" name="${name}" value="${v}" ${act ? `data-in="${act}"` : ''} ${now === v ? 'checked' : ''}><span>${t}${s ? `<small>${s}</small>` : ''}</span></label>`).join('')}</fieldset>`;
/* the one place every label and slip gets printed from */
async function printOrders(list, what = 'both') {
  await loadQr(); await printSheet(list.map(o => sheets(o, what)).join(''), smallPaper()); S.printed = true; save();
  const many = list.length > 1; if (!await ask(many ? 'Did they all print okay?' : 'Did it print okay?', 'If it did, all that’s left is to pack it up. If not, nothing changes and you can print again.', 'Yes, it printed', 'No, not yet')) return false;
  if (what !== 'label') list.forEach(o => o.slip = Date.now()); if (what !== 'slip') list.forEach(o => o.printed = Date.now()); save(); return true;
}

OWN_VIEWS.ship = no => {
  const o = orderNo(no); if (!o) return OWN_VIEWS.orders(); const oz = orderOz(o), box = boxFor(o), kinds = mailKeys(o).some(x => x.box.startsWith('melt-')), known = oz && !o.pack?.oz;
  if (o.how !== 'ship') return shell(`Order ${o.no} packing slip`, `<div class="ship-page"><div><p>They’re picking this one up, so there’s no label.</p><button class="btn" data-act="ship-print" data-no="${o.no}" data-v="slip">Print the packing slip</button></div><aside class="ship-peek"><h2>What will print</h2><div id="ship-peek">${sheets(o)}</div></aside></div>`, '', ['pack', 'Back to pack and mail']);
  return shell(`Order ${o.no} label`, `<div class="ship-page"><form data-form="own-ship" data-no="${o.no}">
    <fieldset class="own-field ship-weigh"><legend>What does it weigh?</legend><small>${known ? 'Filled in from what you’ve weighed before. If your scale says something else, change it.' : 'Pack it up, set it on your scale and type what it says. Next time you send the same thing, it’s filled in for you.'}</small><div><label><input name="lb" type="number" min="0" max="70" step="1" inputmode="numeric" value="${oz ? Math.floor(oz / 16) || '' : ''}" placeholder="0" data-in="own-ship"> pounds</label><label><input name="oz" type="number" min="0" max="1120" step="0.1" inputmode="decimal" value="${oz ? Math.round(oz % 16 * 10) / 10 || '' : ''}" placeholder="0" data-in="own-ship"> ounces</label></div><p class="own-error" id="ship-error" role="alert"></p></fieldset>
    ${pickOne('What is it going in?', 'box', boxList().filter(b => !b.melt || kinds || b.id === box).map(b => [b.id, esc(b.name), esc(b.say || '')]), box, 'own-ship')}
    <div class="row"><button class="btn">Print the label and packing slip</button><button type="submit" name="what" value="keep" class="btn btn-line">Just save it</button></div><p class="ship-one">Only need one? <button type="submit" name="what" value="label" class="link">Print the label</button> or <button type="submit" name="what" value="slip" class="link" formnovalidate>the packing slip</button></p>
    <p class="own-tip">Your return address, paper size and thank you note are under <a href="#/owner/packing">Boxes, labels and slips</a>.</p></form>
    <aside class="ship-peek"><h2>What will print</h2><div id="ship-peek">${sheets(o)}</div></aside></div>`, 'This is a practice label, so you can’t mail anything with it. On your real store, the postage gets bought right here.', ['pack', 'Back to pack and mail']);
};
/* ---------- the settings that go with it ---------- */
OWN_VIEWS.packing = () => shell('Boxes, labels and slips', `<form data-form="own-packing">${bigText('Your return address', 'shipFrom', S.settings.shipFrom || '', 3, 'It goes on every label. A P.O. box keeps your home address private. For now it only stays in this browser.')}
  ${pickOne('What’s in your printer?', 'paper', [['letter', 'Regular paper'], ['label', '4 by 6 labels']], S.settings.shipPaper || 'letter')}
  ${big('How many days do you give yourself to finish an order?', 'days', makeDays(), 'type="number" min="1" max="90" required', 'Every website order gets a “due” day from this. Only you see it, and you can change it on any order.')}
  <h2>What you mail things in</h2><p>The size is the outside of the box in inches. Your real store needs it to figure postage, so measure these when you get a minute.</p><ul class="pack-boxes">${ownBoxes().map(boxRow).join('')}</ul><button type="button" class="btn btn-line" data-act="box-more">${icon('plus')} Add another box</button><p class="small">Your wax melt boxes come from <a href="#/owner/list/boxes">Box sizes</a>.</p>
  <h2>The packing slip</h2>${bigText('Your thank you note', 'slipNote', S.settings.slipNote || SLIP_NOTE, 3)}${pickOne('Ask them to leave a review?', 'slipAsk', [['1', 'Yes, with a code to scan'], ['', 'No']], S.settings.slipAsk === false ? '' : '1')}${bigText('What to say next to the code', 'slipReview', slipWords(), 3)}
  ${weighed().length ? `<h2>What you’ve weighed</h2><p>These fill in by themselves. Fix one if it’s wrong, or clear the box to weigh it again.</p><ul class="pack-weights">${weighed().map((w, i) => `<li><span><b>${esc(w.say)}</b>${esc(boxNamed(w.box).name)}</span><label><input name="w${i}" type="number" min="0" max="1120" step="0.1" inputmode="decimal" value="${w.oz}" aria-label="Ounces for ${esc(w.say)}"> ounces</label></li>`).join('')}</ul>` : ''}
  <div class="own-savebar"><button class="btn">Save</button></div></form>`, 'Set these once and your labels come out ready.');
const boxRow = b => `<li data-id="${esc(b.id)}"><label class="pack-name">Name<input data-b="name" value="${esc(b.name)}" maxlength="30" required></label>${[['l', 'Long'], ['w', 'Wide'], ['h', 'Tall']].map(([k, t]) => `<label>${t}<input data-b="${k}" type="number" min="0" max="108" step="0.25" inputmode="decimal" value="${esc(b[k] || '')}"></label>`).join('')}<button type="button" class="link danger" data-act="box-less">Remove</button></li>`;
ACT['box-more'] = () => { const l = $('.pack-boxes'); l.insertAdjacentHTML('beforeend', boxRow({ id: uid('box'), name: '' })); $('input', l.lastElementChild).focus(); dirty = true; };
ACT['box-less'] = el => { if ($$('.pack-boxes li').length < 2) return toast('Keep at least one.'); el.closest('li').remove(); dirty = true; };
FORM['own-packing'] = f => {
  const v = Object.fromEntries(new FormData(f)), before = copy(S), T = S.settings, was = ownBoxes(), kept = weighed().map((w, i) => ({ ...w, oz: num(v['w' + i]) })).filter(w => w.oz);
  T.shipFrom = v.shipFrom.trim(); T.shipPaper = v.paper; T.makeDays = Math.max(1, num(v.days, 7)); T.slipNote = v.slipNote.trim(); T.slipAsk = v.slipAsk === '1'; if (v.slipReview.trim() !== slipWords()) T.slipReview = v.slipReview.trim();
  T.shipBoxes = $$('.pack-boxes li', f).map(li => { const b = { ...was.find(x => x.id === li.dataset.id), id: li.dataset.id }; $$('[data-b]', li).forEach(i => b[i.dataset.b] = i.type === 'number' ? num(i.value) || '' : i.value.trim()); return b; }); T.weighed = kept.filter(w => boxList().some(b => b.id === w.box));
  keep(before, 'Your labels and boxes are set', 'owner/pack');
};
OWN_LATER.push(() => HOWTO.packing = ['Type your return address and pick your paper. You only do this once.', 'Measure your boxes so your real store can figure the postage.', 'Press Save. Every label uses it from then on.']);
const makeDays = () => num(S.settings.makeDays, 7);
/* Print just this, and nothing else on the page. Phones and Safari don't wait for the printer, so the sheet stays (hidden) until she goes somewhere else. */
const SHEETS = {}; /* what the browser's own Print button should print on each screen */
let sheetHeld = false;
function setSheet(html, small) {
  dropSheet(); const box = document.createElement('div'); box.id = 'printing'; box.className = small ? 'on-label' : 'on-letter';
  box.innerHTML = `<style>@page{size:${small ? '4in 6in' : 'letter'};margin:${small ? '0' : '.5in'}}</style>${html}`; document.body.append(box); document.documentElement.classList.add('has-sheet'); return box;
}
function dropSheet() { $('#printing')?.remove(); document.documentElement.classList.remove('has-sheet'); sheetHeld = false; }
async function printSheet(html, small) {
  const box = setSheet(html, small); sheetHeld = true;
  await Promise.all([document.fonts.ready, ...$$('img', box).map(i => i.decode().catch(() => {}))]);
  if (!window.print) return toast('This browser can’t print. Open the page in Safari or Chrome.'); window.print();
}
addEventListener('hashchange', dropSheet);
addEventListener('beforeprint', () => { if (sheetHeld) return; const f = ROUTE.page === 'owner' && SHEETS[ROUTE.arg.split('/')[0]], got = f && f(); if (got) setSheet(...got); else dropSheet(); });
SHEETS.ship = () => { const f = $('[data-form="own-ship"]'), o = orderNo(ROUTE.arg.split('/')[1]); return o && [sheets(f ? readShip(f) : o), smallPaper()]; };
SHEETS.pack = () => { const l = labelsReady(); return l.length ? [l.map(o => sheets(o)).join(''), smallPaper()] : null; };
/* a copy with what's typed so far, so looking at the picture of it doesn't change the order */
function readShip(f) { const o = copy(orderNo(f.dataset.no)), v = new FormData(f), oz = num(v.get('lb')) * 16 + num(v.get('oz')); o.pack = { box: v.get('box'), oz: Math.round(oz * 10) / 10 }; return o; }
INPUT['own-ship'] = el => { dropSheet(); const f = el.form; if (el.name === 'box') { const o = orderNo(f.dataset.no), oz = orderOz({ ...o, pack: { box: el.value } }); f.lb.value = oz ? Math.floor(oz / 16) || '' : ''; f.oz.value = oz ? Math.round(oz % 16 * 10) / 10 || '' : ''; } $('#ship-peek').innerHTML = sheets(readShip(f)); $('#ship-error').textContent = ''; };
FORM['own-ship'] = async (f, e) => {
  const o = orderNo(f.dataset.no), t = readShip(f), what = e?.submitter?.value || 'both'; if (what !== 'slip' && !t.pack.oz) { $('#ship-error').textContent = 'Type the weight first, so the postage is right.'; f.oz.focus(); return; }
  if (t.pack.box !== boxFor(o)) { o.pack = { box: t.pack.box }; const sig = mailSig(o); if (sig) (S.settings.boxFor ||= {})[sig] = t.pack.box; } if (t.pack.oz && t.pack.oz !== orderOz(o)) learnWeight(o, t.pack.oz);
  save(); dirty = false; if (what === 'keep') { toast('Saved. The label is ready.'); return go('owner/pack'); }
  if (what !== 'slip' && !addressOk(o)) { toast('This one needs a full address first.'); return go('owner/editorder/' + o.no); } if (await printOrders([o], what)) go('owner/pack'); else render(true);
};
ACT['ship-print'] = async el => { if (await printOrders([orderNo(el.dataset.no)], el.dataset.v)) go('owner/pack'); };

/* the code to scan is drawn once its little helper has loaded */
OWN_LATER.push(() => { MOUNT.owner = (was => (el, arg) => { const done = was?.(el, arg); if ($('#ship-peek', el) && !qrNow) loadQr().then(() => { const o = orderNo(ROUTE.arg.split('/')[1]); if (o && $('#ship-peek')) $('#ship-peek').innerHTML = sheets(o); }); return done; })(MOUNT.owner); });
