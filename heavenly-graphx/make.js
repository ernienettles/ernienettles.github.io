/* What to make: everything still open, grouped the way she works, by what it's cut from and how big it is. */
const inchSize = mm => `${+(Math.round(mm / 25.4 * 4) / 4)} inch`;
const pourSays = d => boxPours(d).letters.map(([c, l]) => `<b>${esc(c.replace(/^./, x => x.toUpperCase()))} letters:</b> ${l.map(([k, n]) => esc(k) + (n > 1 ? ` (${n})` : '')).join(', ')}`).join('<br>');
const makeKind = i => {
  if (i.clip) return ['Hair claw clips', num(clipWide(i.clip)), `${lenSay(i.clip)}`, 'Wood'];
  if (i.logo) return ['Hair claw clips', num(clipWide(i.logo)), `${lenSay(i.logo)}`, 'Wood'];
  if (i.pay) { const s = PAY_SHAPES[i.pay.shape]; return ['Scan to pay signs', s?.w || 0, s ? inchSize(s.w) : '', i.pay.mat === 'acrylic' ? 'Acrylic' : 'Wood']; }
  if (i.wax?.box) return ['Wax melt gift boxes', 0, '', '']; if (i.wax) return ['Wax melts', 0, '', '']; const b = GX.blanks[i.board?.blank];
  if (b) { const mm = i.board.mm || b.mm; return [i.board.kit ? `${b.n} kits` : b.n + (/s$/.test(b.n) ? '' : 's'), mm, inchSize(mm), i.board.kit ? 'Wood, only cut' : 'Wood']; }
  return ['Everything else', -1, '', ''];
};
const makeRows = () => toMake().filter(o => o.how !== 'email' && stageOf(o) !== 'ready').flatMap(o => o.items.map((i, k) => ({ o, i, k, g: makeKind(i) })).filter(r => !S.products.find(p => p.id === r.i.id)?.digital));
const leftToMake = () => makeRows().filter(r => !r.i.made).reduce((n, r) => n + r.i.qty, 0);
let makeWhen = 'all';
const makeGroups = () => { const G = new Map(), soon = r => r.o.due && daysTo(r.o.due) <= 3; for (const r of makeRows()) { if (makeWhen === 'soon' && !soon(r)) continue; const id = r.g.join('|'); if (!G.has(id)) G.set(id, { g: r.g, l: [] }); G.get(id).l.push(r); }
  for (const q of G.values()) q.l.sort((a, b) => !!a.i.made - !!b.i.made || (a.o.due || '9').localeCompare(b.o.due || '9') || a.o.at - b.o.at); return [...G.values()].sort((a, b) => b.g[3].localeCompare(a.g[3]) || b.g[1] - a.g[1]); };
const canSheet = r => !r.i.made && (r.i.clip || r.i.board && !r.i.board.kit);
const makeTitle = g => [g[2], g[2] ? g[0].toLowerCase() : g[0]].filter(Boolean).join(' ');
OWN_VIEWS.make = () => {
  const G = makeGroups(), rows = G.flatMap(q => q.l), sheet = rows.filter(canSheet), many = sheet.reduce((n, r) => n + r.i.qty, 0), any = makeRows().length;
  return shell('What to make', `${flowBar('make')}${any ? `<div class="biz-tabs" role="group" aria-label="Which ones">${[['all', 'Everything'], ['soon', 'Due in 3 days']].map(([v, t]) => `<button data-act="make-when" data-v="${v}" aria-pressed="${makeWhen === v}">${t}</button>`).join('')}</div>` : ''}
  ${many > 1 ? `<section class="biz-card make-all"><h2>Put ${many} pieces on as few sheets as possible</h2><p>All the clips and signs with a print and a cut file, laid out together. Print each picture, then cut it with the matching lines.</p><div class="own-files">${fileButtons('data-act="make-all" data-v="print"', 'data-act="make-all" data-v="cut"')}</div></section>` : ''}
  ${G.map(({ g, l }) => { const n = l.filter(r => !r.i.made).reduce((a, r) => a + r.i.qty, 0); return `<section class="make-group"><h2>${esc(makeTitle(g))} <span>${n ? `${n} to make` : 'All made'}</span></h2>${g[3] ? `<p>${g[3]}</p>` : ''}<ul>${l.map(({ o, i, k }) => `<li class="${i.made ? 'made' : ''}"><label><input type="checkbox" data-in="make-done" data-no="${o.no}" data-i="${k}" ${i.made ? 'checked' : ''}><span class="sr">Made</span></label>${i.img ? `<img src="${esc(i.img)}" alt="" width="72" height="72">` : ''}<div><b>${i.qty} × ${esc(i.name)}</b>${i.note ? `<p>${esc(i.note)}</p>` : ''}${i.wax?.box ? `<p class="make-pour">${pourSays(i.wax.box)}</p>` : ''}${hasGift(o, k) ? '<p>Plus the little clip and card that go with it.</p>' : ''}<p class="make-for"><a class="link" href="#/owner/order/${o.no}">Order ${o.no}, ${esc(whoOf(o))}</a> ${dueSay(o)}</p></div>${i.made || !(i.clip || i.board || i.logo || i.pay) ? '' : `<div class="own-files">${i.board?.kit ? `<button class="btn btn-line btn-small" data-act="own-cut" data-no="${o.no}" data-i="${k}">${icon('down')} Get the cut lines</button>` : fileButtons('data-act="own-print"', 'data-act="own-cut"', `data-no="${o.no}" data-i="${k}"`)}</div>`}</li>`).join('')}</ul></section>`; }).join('') || none(any ? 'Nothing due in the next 3 days' : 'Nothing to make right now', any ? 'Press “Everything” to see the rest.' : 'When an order comes in, what to make shows up here.')}
  <div class="row">${rows.length ? '<button class="btn btn-line" data-act="make-print">Print this list</button>' : ''}</div>${readyBar()}`, 'Every open order, sorted by what you’re making and how big it is. Check things off as you go.');
};
HOWTO.make = ['Pick a group, like 4 inch hair claw clips, and make them all at once.', 'Get the picture and the cut lines right here, one at a time or all together.', 'Check it off. When everything in an order is made, the order moves to “Pack and mail” with its label ready.'];
Object.assign(ACT, {
  'make-when': el => { makeWhen = el.dataset.v; render(true); $(`[data-act="make-when"][data-v="${makeWhen}"]`)?.focus({ preventScroll: true }); },
  'make-print': () => printSheet(`<section class="sheet-list"><h1>What to make</h1><p>${dayLong(isoDay())}</p>${makeGroups().map(({ g, l }) => { const q = l.filter(r => !r.i.made); return q.length ? `<h2>${esc(makeTitle(g))}${g[3] ? `, ${g[3].toLowerCase()}` : ''}: ${q.reduce((a, r) => a + r.i.qty, 0)}</h2><table>${q.map(({ o, i, k }) => `<tr><td class="box"></td><td>${i.qty} × ${esc(i.name)}${i.note ? `<br><small>${esc(i.note)}</small>` : ''}${i.wax?.box ? `<br><small>${pourSays(i.wax.box)}</small>` : ''}${hasGift(o, k) ? '<br><small>Plus the little clip and card</small>' : ''}</td><td>${o.no}<br>${esc(whoOf(o))}</td><td>${o.due ? dayShort(o.due) : ''}</td></tr>`).join('')}</table>` : ''; }).join('')}</section>`),
  'make-all': async el => { el.disabled = true; try { const l = makeGroups().flatMap(q => q.l).filter(canSheet), m = await load3d(); GLYPHS = m.fonts; await needFonts(l.map(r => r.i.clip || r.i.board)); await saveSheets(m.manySheets(l.map(({ o, i }) => ({ no: o.no, qty: i.qty, ...(i.clip ? { clip: i.clip, mm: clipWide(i.clip) } : { board: i.board }) })), LIB(), GX), el.dataset.v, `heavenly-graphx-to-make-${isoDay()}`); } catch (e) { console.error(e); toast('Those couldn’t be laid out together. Get them one at a time instead.'); } finally { el.disabled = false; } }
});
let justMade = 0;
/* stays at the bottom of the screen, so the label is one press away the minute something is finished */
const readyBar = () => { const l = [...toMail(), ...toPickUp()].filter(o => !o.printed && !o.told?.ready), o = l.find(x => x.no === justMade); return l.length ? `<div class="ready-bar"><p role="status"><b>${o ? `Order ${o.no} is all made.` : `${plural(l.length, 'order')} ready to pack.`}</b> ${o ? o.how !== 'ship' ? 'Let them know it’s ready.' : labelNeeds(o).length ? 'One quick thing and its label can print.' : 'Its label is ready.' : ''}</p><a class="btn" href="#/owner/${o && l.length === 1 ? 'order/' + o.no : 'pack'}">Pack ${l.length === 1 ? 'it' : 'them'} up</a></div>` : ''; };
INPUT['make-done'] = el => {
  const o = orderNo(el.dataset.no), i = o.items[el.dataset.i]; dirty = false; i.made = el.checked ? 1 : 0; const all = o.items.every(q => q.made || onlyFiles(q)), some = o.items.some(q => q.made);
  o.stage = all ? 'ready' : some ? 'making' : 'new'; if (all) justMade = o.no; stay(all ? readyToast(o) : i.made ? 'Checked off.' : 'Back on the list.'); if (all && ROUTE.arg.startsWith('order/')) scrollTo({ top: 0, behavior: 'smooth' });
};
