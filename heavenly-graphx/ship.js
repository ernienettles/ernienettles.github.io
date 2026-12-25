'use strict';
/* Shipping: weigh the box, then print the label and the packing slip together.
   This preview has no postage account, so the label it prints is marked as a sample. Loads after owner.js. */
const BOXES = [['mailer', 'Padded envelope', 'Clips, earrings, tags'], ['small', 'Small box', 'Wax melts, a few clips'], ['big', 'Big box', 'Signs and boards']];
const orderNo = no => S.orders.find(o => o.no === +no);
const slipWords = () => S.settings.slipReview || `I’d love to see your order in its new home! Scan the code to share a picture. ${reviewPerk().on ? `Leave an honest review and I’ll email you ${reviewPerk().off}% off your next order.` : 'I’d love to hear what you think, too.'}`;
const slipReview = () => partOff('pg:reviews') || S.settings.slipAsk === false ? '' : `<div class="slip-review">${qrNow ? qrSvg(qrNow, siteLink('reviews/write')) : ''}<p>${esc(slipWords())}</p></div>`;
const SLIP_NOTE = 'Thank you for supporting my small business! I made this by hand, and I hope you love it.';
const labelBars = Array.from({ length: 62 }, (_, i) => `<i style="width:${[1, 2, 3, 1, 4, 2, 1, 3][(i * 7 + (i * i) % 5) % 8]}px"></i>`).join('');
const weightSay = o => { const { lb, oz } = o.ship; return [lb && `${lb} lb`, oz && `${oz} oz`].filter(Boolean).join(' ') || '0 oz'; };
const shipLabel = o => `<section class="sheet-label"><header><b>Sample label</b><span>Not real postage</span></header><div class="lab-from"><small>From</small>Heavenly GraphX<br>${esc(S.settings.shipFrom || 'Your street address').replace(/\n/g, '<br>')}</div><div class="lab-to"><small>To</small><b>${esc(o.who?.name || 'Sample Customer')}</b><br>${esc(o.who?.street || '123 Sample Street')}<br>${esc(o.who?.place || 'Macclenny, FL 32063')}</div><div class="lab-bars" aria-hidden="true">${labelBars}</div><footer><span>Order ${o.no}</span><span>${BOXES.find(b => b[0] === o.ship.box)?.[1]}</span><b>${weightSay(o)}</b></footer></section>`;
const packSlip = o => `<section class="sheet-slip"><header><img src="img/logo.png" alt="Heavenly GraphX" width="120" height="80"><div><b>Order ${o.no}</b>${new Date(o.at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}${o.who?.name ? `<br>For ${esc(o.who.name)}` : ''}</div></header><ul>${o.items.map(i => `<li>${i.img ? `<img src="${esc(i.img)}" alt="" width="72" height="72">` : ''}<span><b>${esc(i.name)}</b>${esc(i.note)}</span><b>× ${i.qty}</b></li>`).join('')}</ul>${o.note ? `<p class="slip-ask"><b>Your note:</b> ${esc(o.note)}</p>` : ''}<p class="slip-thanks">${esc(S.settings.slipNote || SLIP_NOTE)}</p><p class="slip-sign">Heavenly GraphX</p>${slipReview()}</section>`;
const sheets = o => `${o.how === 'ship' && o.ship.what !== 'slip' ? shipLabel(o) : ''}${o.how !== 'ship' || o.ship.what !== 'label' ? packSlip(o) : ''}`;
const pickOne = (title, name, list, now) => `<fieldset class="own-choice"><legend>${title}</legend>${list.map(([v, t, s]) => `<label><input type="radio" name="${name}" value="${v}" data-in="own-ship" ${now === v ? 'checked' : ''}><span>${t}${s ? `<small>${s}</small>` : ''}</span></label>`).join('')}</fieldset>`;

OWN_VIEWS.ship = no => {
  const o = orderNo(no); if (!o) return OWN_VIEWS.orders(); const ships = o.how === 'ship'; o.ship ||= { lb: 0, oz: 0, box: 'mailer', what: 'both' };
  return shell(`Print order ${o.no}`, `<div class="ship-page"><form data-form="own-ship" data-no="${o.no}">${ships ? `
    <fieldset class="own-field ship-weigh"><legend>What does it weigh?</legend><small>Pack it up, set it on your scale, and type what it says.</small><div><label><input name="lb" type="number" min="0" max="70" step="1" inputmode="numeric" value="${o.ship.lb || ''}" placeholder="0" data-in="own-ship"> pounds</label><label><input name="oz" type="number" min="0" max="15.9" step="0.1" inputmode="decimal" value="${o.ship.oz || ''}" placeholder="0" data-in="own-ship"> ounces</label></div></fieldset>
    ${pickOne('What is it going in?', 'box', BOXES, o.ship.box)}${pickOne('What do you want to print?', 'what', [['both', 'Both'], ['label', 'Just the label'], ['slip', 'Just the packing slip']], o.ship.what)}` : ''}
    ${pickOne('What’s in your printer?', 'paper', [['letter', 'Regular paper'], ['label', '4 by 6 labels']], S.settings.shipPaper || 'letter')}
    <details class="own-more"><summary>Change what’s printed</summary><div>${bigText('Your return address', 'shipFrom', S.settings.shipFrom || '', 3, 'You only have to type this once. It stays in your own browser.')}${bigText('The thank you note on the packing slip', 'slipNote', S.settings.slipNote || SLIP_NOTE, 3)}${pickOne('Ask them to leave a review?', 'slipAsk', [['1', 'Yes, with a code to scan'], ['', 'No']], S.settings.slipAsk === false ? '' : '1')}${bigText('What to say next to the code', 'slipReview', slipWords(), 3)}</div></details>
    <p class="own-error" id="ship-error" role="alert"></p><div class="own-savebar"><button class="btn">${ships ? 'Print it' : 'Print the packing slip'}</button></div></form>
    <aside class="ship-peek"><h2>What will print</h2><div id="ship-peek">${sheets(o)}</div></aside></div>`, ships ? 'This is a practice label, so you can’t mail anything with it. On your real store, this is where you’d buy the postage.' : 'They’re picking this one up, so it only needs a packing slip.');
};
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
SHEETS.ship = () => { const f = $('[data-form="own-ship"]'); return f && [sheets(readShip(f)), S.settings.shipPaper === 'label']; };
function readShip(f) { const o = orderNo(f.dataset.no), v = Object.fromEntries(new FormData(f)); if (o.how === 'ship') Object.assign(o.ship, { lb: Math.max(0, num(v.lb)), oz: Math.max(0, num(v.oz)), box: v.box, what: v.what }); S.settings.shipPaper = v.paper; S.settings.shipFrom = v.shipFrom.trim(); S.settings.slipNote = v.slipNote.trim(); if (v.slipReview.trim() !== slipWords()) S.settings.slipReview = v.slipReview.trim(); S.settings.slipAsk = v.slipAsk === '1'; return o; }
INPUT['own-ship'] = el => { dropSheet(); $('#ship-peek').innerHTML = sheets(readShip(el.form)); $('#ship-error').textContent = ''; };
FORM['own-ship'] = async f => {
  const o = readShip(f); if (o.how === 'ship' && o.ship.what !== 'slip' && !(o.ship.lb + o.ship.oz)) { $('#ship-error').textContent = 'Type the weight first, so the postage is right.'; f.lb.focus(); return; }
  save(); dirty = false; await loadQr(); await printSheet(sheets(o), S.settings.shipPaper === 'label');
  o.printed = Date.now(); S.printed = true; save(); if (await ask('Did it print okay?', o.how === 'ship' ? 'If it did, stick the label on, put the packing slip in the box, and mark this order as sent.' : 'If it did, put the packing slip with their order.', 'Yes, mark it done', 'Not yet')) { o.done = true; save(); toast(`Order ${o.no} is done. Nice work.`); go('owner/orders'); }
};

/* the code to scan is drawn once its little helper has loaded */
OWN_LATER.push(() => { MOUNT.owner = (was => (el, arg) => { const done = was?.(el, arg); if ($('#ship-peek', el) && !qrNow) loadQr().then(() => { const f = $('[data-form="own-ship"]'); if (f) $('#ship-peek').innerHTML = sheets(orderNo(f.dataset.no)); }); return done; })(MOUNT.owner); });
