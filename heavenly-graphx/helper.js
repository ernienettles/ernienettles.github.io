'use strict';
/* The "Need help?" button, and the dashboard page where she writes the answers. It only ever says what's written here:
   if there's no answer yet, it says so and sends the question to her. Loads after parts.js. */

const HELP_TO = [['', 'No button'], ['graphx-it', 'GraphX It'], ['graphx-it/drawing', 'Drawings into signs'], ['graphx-it/nursery', 'Nursery signs'], ['wax-melt-bar', 'Wax Melt Bar'], ['shop', 'My shop'], ['files', 'Digital downloads'], ['shipping', 'Shipping and pickup'], ['returns', 'Returns'], ['care', 'How to take care of it'], ['contact', 'My Contact page']];
/* Blank answers are waiting for her. Don't fill them in with guesses. w is other words people might use. */
const HELP_START = [
  { id: 'custom', q: 'Can I customize it?', a: 'Yes. In GraphX It you type a name and pick the pattern, the lettering and the colors, and you see it before you order. You can also start from scratch with your own design.', to: 'graphx-it', w: 'customizable custom personalized personalize design change name letters pattern make own font special' },
  { id: 'claw', q: 'Can I change the color of the claw?', a: 'Yes. When you design a name clip in GraphX It, you pick the claw color along with everything else, and the picture changes so you can see it. The 2 and 4 inch come in thirteen colors, counting clear, and the 5 inch comes in five.', to: 'graphx-it', w: 'clip color colour back plastic tortoise black clear different glued' },
  { id: 'size', q: 'What size are the clips?', a: 'They come in 5 inch, 4 inch and 2 inch. You pick the size when you design one.', to: '', w: 'big long wide inches dimensions measurements small large height length tall tiny' },
  { id: 'wood', q: 'Is it real wood?', a: 'Yes. The front is real basswood.', to: '', w: 'material made basswood plywood mdf plastic acrylic genuine fake' },
  { id: 'strong', q: 'Will it fall apart?', a: 'The letters are attached with Gorilla Glue, and the owner has never had one fall off.', to: '', w: 'durable last strong glue glued sturdy quality off peel hold' },
  { id: 'hair', q: 'Will it work with my hair?', a: 'They work best when your hair is past your shoulders.', to: '', w: 'thick thin fine short long curly hold type' },
  { id: 'wet', q: 'Can it get wet?', a: '', to: '', w: 'water waterproof rain swim pool shower beach' },
  { id: 'broke', q: 'What if mine breaks?', a: '', to: '', w: 'break broke broken fix replace replacement repair warranty guarantee damaged' },
  { id: 'kids', q: 'Can children wear them?', a: 'Our clips are made for teens and adults.', page: 0, to: '', w: 'child kid toddler baby daughter granddaughter girl little age old safe safety school' },
  { id: 'price', q: 'How much does it cost?', a: 'The price is next to everything in the shop. When you design your own, the price is next to the Add to cart button.', to: 'shop', w: 'price prices cost charge money expensive much total' },
  { id: 'drawing', q: 'Can you make something from my kid’s drawing?', a: 'Yes. Take a picture of the drawing or handwriting and upload it. You pick what it goes on, like a sign or a keychain, and you see it before you order.', to: 'graphx-it/drawing', w: 'handwriting draw drew picture photo upload recipe signature artwork art image turn' },
  { id: 'logo', q: 'Can you put my business logo on something?', a: 'Yes. Upload your logo and you’ll see it on a hair claw clip. If you want something else with your logo, send a message.', to: 'graphx-it/logo', w: 'company brand crew staff employees work bulk team business' },
  { id: 'order', q: 'How do I order something I designed?', a: 'Press Add to cart when you like how it looks, then check out like you would for anything else. Your design goes along with the order, so you don’t have to send it.', to: 'graphx-it', w: 'buy purchase checkout check out cart pay place works work use website site' },
  { id: 'time', q: 'How long will my order take?', a: '', to: '', w: 'when arrive ready ship shipping fast soon delivery days weeks long wait rush get' },
  { id: 'pickup', q: 'Do you ship, or can I pick it up?', a: 'Both. You pick one when you check out, and the shipping page has the details.', to: 'shipping', w: 'shipping deliver delivery mail local pickup macclenny postage usps where located' },
  { id: 'look', q: 'Will my clip look exactly like the picture?', a: 'It will be very close. We use the same colors, lettering and layout you chose. Real wood has its own grain, so expect small differences.', to: '', w: 'exact same preview screen match photo real life different' },
  { id: 'signs', q: 'Do you make signs for businesses?', a: 'Yes. Counter signs, scan to pay signs, welcome gifts and more. Send a message and tell us what you need.', to: 'contact', w: 'sign shop store counter menu booth salon restaurant custom' },
  { id: 'gift', q: 'How do gift cards work?', a: 'The code comes by email. Type it in at checkout and it comes off the total.', to: '', w: 'giftcard certificate code balance redeem card' }
];
/* questions added after somebody already saved theirs. Happens once. */
if (S.settings.answers && !S.got.includes('more-answers')) { const l = S.settings.answers; l.push(...HELP_START.filter(x => ['look', 'signs', 'gift'].includes(x.id) && !l.some(y => y.id === x.id)).map(copy)); const k = l.find(x => x.id === 'kids'); if (k) k.page ??= 0; } if (!S.got.includes('more-answers')) S.got.push('more-answers');
const helpList = () => S.settings.answers || HELP_START, helpOn = () => !partOff('pg:helper'), blanks = () => helpList().filter(x => !x.a.trim()).length;
const helpFor = to => to && (HELP_TO.find(([k]) => k === to)?.[1] || (to === 'graphx-it/logo' ? 'Business logo clips' : '')), helpSay = to => ({ shop: 'Go to the shop', contact: 'Send a message', shipping: 'Read about shipping', returns: 'Read about returns', care: 'Read how', files: 'See the downloads', 'graphx-it/logo': 'Try your logo' })[to] || `Open ${helpFor(to)}`;

/* ---------- finding the answer ---------- */
const HELP_SKIP = new Set('a an the is it its i im me my you your u do does did can could would will to of in on for and or if be are am this that these those with what whats how there they them have has get got any some please hi hello hey thanks one ones thing things so at from want need like about just really we us was were'.split(' '));
const stem = w => w.length > 4 ? w.replace(/(ies)$/, 'y').replace(/(ing|ers?|ed|es|s|able)$/, '') : w.length > 3 ? w.replace(/s$/, '') : w;
const wordsOf = t => [...new Set(String(t).toLowerCase().replace(/[’']/g, '').split(/[^a-z0-9]+/).filter((w, i) => w.length > 1 && !HELP_SKIP.has(w) && (w !== 'where' || !i)).map(w => w === 'where' ? w : stem(w)))];
const oneOff = (a, b) => { if (a === b) return true; if (Math.min(a.length, b.length) < 5 || Math.abs(a.length - b.length) > 1) return false; let i = 0; while (a[i] === b[i] && i < a.length) i++; const x = a.slice(i), y = b.slice(i); return x.slice(1) === y || x === y.slice(1) || x.slice(1) === y.slice(1) || (x[0] === y[1] && x[1] === y[0] && x.slice(2) === y.slice(2)); };
function findHelp(text) {
  const l = helpList().map(x => ({ x, q: wordsOf(x.q), w: wordsOf(x.w || '') })), seen = wordsOf(text); if (!seen.length) return [];
  const rare = t => 1 / Math.max(1, l.filter(e => [...e.q, ...e.w].some(k => oneOff(k, t))).length);
  const got = l.map(e => ({ x: e.x, n: seen.reduce((n, t) => n + (e.q.some(k => oneOff(k, t)) ? 1.3 : e.w.some(k => oneOff(k, t)) ? 1 : 0) * rare(t), 0) })).filter(e => e.n >= .3).sort((a, b) => b.n - a.n);
  return got.filter(e => e.n >= got[0].n * .6).slice(0, 3).map(e => e.x);
}

/* ---------- the button and the panel ---------- */
let helpLog = [];
const helpBtn = () => {
  $('#help-open')?.remove(); const page = ROUTE.page || ''; if (!helpOn() || ['owner', 'gift', 'checkout', 'label'].includes(page)) return;
  const b = document.createElement('button'), head = $('.tool-head'); b.id = 'help-open'; b.type = 'button'; b.dataset.act = 'help-open'; b.setAttribute('aria-label', 'Need help?'); b.innerHTML = `${icon('help')}<span class="long">Need help?</span><span class="short">Help</span>`;
  if (head) { b.className = 'help-in'; head.append(b); } else if (PHONE.matches && $('.wish-link')) { b.className = 'btn btn-line help-by'; $('.wish-link').after(b); } else { b.className = 'help-out' + ($('.stick') ? ' up' : ''); document.body.append(b); }
};
const helpAnswer = x => x.a.trim() ? `<p>${esc(x.a).replace(/\n+/g, '</p><p>')}</p>${x.to ? `<a class="btn btn-small" href="#/${esc(x.to)}" data-act="help-shut">${esc(helpSay(x.to))}</a>` : ''}` : `<p>I don’t have an answer for that one yet, and I don’t want to guess.</p><button class="btn btn-small" data-act="help-ask" data-q="${esc(x.q)}">Ask the owner</button>`;
const helpPicks = l => `<ul class="help-picks">${l.map(x => `<li><button type="button" data-act="help-pick" data-id="${esc(x.id)}">${esc(x.q)}</button></li>`).join('')}</ul>`;
function drawHelp(more) {
  const d = $('#help'), used = new Set(helpLog.map(e => e.id)), rest = helpList().filter(x => !used.has(x.id)), few = !more && rest.length > 6;
  d.innerHTML = `<header><h2 id="help-title">Need help?</h2><button class="icon-btn" data-act="close" aria-label="Close">${icon('close')}</button></header>
  <div class="help-body"><p class="small">This is an automatic helper. If it can’t answer, it can send your question to the owner.</p><div class="help-log" aria-live="polite">${helpLog.map(e => `<p class="help-q">${esc(e.q)}</p><div class="help-a">${e.h}</div>`).join('')}</div>
  ${rest.length ? `<h3>${helpLog.length ? 'Something else?' : 'Questions people ask'}</h3>${helpPicks(few ? rest.slice(0, 6) : rest)}${few ? '<button class="link" data-act="help-more">Show more questions</button>' : ''}` : ''}<p class="help-own"><button class="link" data-act="help-ask" data-q="">Ask the owner instead</button></p></div>
  <form data-form="help"><label class="sr" for="help-in">Type your question</label><input id="help-in" name="q" maxlength="200" autocomplete="off" enterkeyhint="send" placeholder="Type your question"><button class="btn">Ask</button></form>`;
}
const helpAdd = (q, h, id) => { helpLog = [...helpLog, { q, h, id }].slice(-12); drawHelp(); const l = $$('#help .help-q').pop(); $('#help .help-body').scrollTo({ top: l.offsetTop - 12, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'instant' : 'smooth' }); };
Object.assign(ACT, {
  'help-open': () => { drawHelp(); const d = $('#help'); d.showModal(); if (matchMedia('(pointer:fine)').matches) $('#help-in').focus(); else $('h2', d).setAttribute('tabindex', '-1'), $('h2', d).focus(); },
  'help-shut': () => $('#help').close(),
  'help-more': () => { const y = $('#help .help-body').scrollTop; drawHelp(1); $('#help .help-body').scrollTop = y; $$('#help .help-picks button')[6]?.focus({ preventScroll: true }); },
  'help-pick': el => { const x = helpList().find(e => e.id === el.dataset.id); if (x) helpAdd(x.q, helpAnswer(x), x.id); },
  'help-ask': el => { const q = el.dataset.q || ''; $('#help .help-body').innerHTML = `<form data-form="help-send"><h3 tabindex="-1">Ask the owner</h3><label class="field">Your question<textarea name="m" rows="4" maxlength="1000" required>${esc(q)}</textarea></label><label class="field">Your name<input name="n" maxlength="80" autocomplete="name" required></label><label class="field">Your email, so you can get an answer<input name="e" type="email" autocomplete="email" required></label><div class="row"><button class="btn">Send it</button><button type="button" class="btn btn-line" data-act="help-back">Go back</button></div></form>`; $('#help>form').hidden = true; $(q ? '#help [name=n]' : '#help [name=m]').focus(); },
  'help-back': () => { drawHelp(); $('#help-in').focus(); }
});
FORM.help = f => {
  const q = f.elements.q.value.trim(); if (!q) return; const l = findHelp(q);
  if (l.length === 1) return void (helpAdd(q, helpAnswer(l[0]), l[0].id), $('#help-in').focus());
  if (l.length) helpAdd(q, `<p>Is it one of these?</p>${helpPicks(l)}<button class="link" data-act="help-ask" data-q="${esc(q)}">No, ask the owner</button>`);
  else { S.asked = [{ q: q.slice(0, 200), at: Date.now() }, ...(S.asked || []).filter(x => x.q.toLowerCase() !== q.toLowerCase())].slice(0, 30); save(); helpAdd(q, `<p>I don’t have an answer for that one, and I don’t want to guess.</p><button class="btn btn-small" data-act="help-ask" data-q="${esc(q)}">Ask the owner</button>`); }
  $('#help-in').focus();
};
FORM['help-send'] = f => {
  const v = n => f.elements[n].value.trim(); S.inbox.unshift({ id: uid('msg'), at: Date.now(), name: v('n'), email: v('e'), type: 'A question from the help button', text: v('m').slice(0, 1000), state: 'new' }); save();
  $('#help .help-body').innerHTML = '<h3 tabindex="-1">Got it</h3><p>This is a preview, so nobody was emailed. Your question is on the practice dashboard in this browser.</p><button class="btn" data-act="help-back">Ask something else</button>'; $('#help h3').focus();
};

/* ---------- her side ---------- */
const answerCard = (x, open) => `<details class="own-answer${x.a.trim() ? '' : ' is-blank'}" data-id="${esc(x.id)}" data-w="${esc(x.w || '')}" ${open ? 'open' : ''}><summary><b>${esc(x.q || 'New question')}</b><em>${x.a.trim() ? '' : 'Needs your answer'}</em>${icon('back')}</summary>
  ${big('Question', 'q', x.q, 'maxlength="140"')}${bigText('Your answer', 'a', x.a, 4, 'Leave it blank and the button offers to send the question to you.', 'maxlength="800"')}
  <label class="own-field"><span>Button under it</span><select name="to">${(HELP_TO.some(([k]) => k === (x.to || '')) ? HELP_TO : [...HELP_TO, [x.to, helpFor(x.to)]]).map(([k, t]) => `<option value="${k}" ${k === (x.to || '') ? 'selected' : ''}>${t}</option>`).join('')}</select></label>
  <label class="row-check"><input type="checkbox" name="page" ${x.page !== 0 ? 'checked' : ''}> Show it on my Questions and answers page too</label>
  <button type="button" class="link danger" data-act="ans-gone">Take this question off</button></details>`;
OWN_VIEWS.answers = () => {
  const l = [...helpList()].sort((a, b) => !!a.a.trim() - !!b.a.trim()), n = blanks(), miss = S.asked || [];
  return shell('Questions people ask', `<form data-form="own-answers"><div class="own-part is-${helpOn() ? 'on' : 'off'}"><div><b>“Need help?” button</b><span>Shows in the corner of your shop.</span></div><fieldset class="own-switch"><legend class="sr">Need help button</legend>${[['on', 'On'], ['off', 'Off']].map(([v, t]) => `<label><input type="radio" name="on" data-in="own-part" value="${v}" ${(helpOn() ? 'on' : 'off') === v ? 'checked' : ''}><span>${t}</span></label>`).join('')}</fieldset></div>
  ${miss.length ? `<h2>It couldn’t answer these</h2><ul class="own-missed">${miss.map((x, i) => `<li><span>${esc(x.q)}</span><button type="button" class="btn btn-line btn-small" data-act="ans-from" data-i="${i}">Answer it</button><button type="button" class="link" data-act="ans-skip" data-i="${i}">Ignore</button></li>`).join('')}</ul>` : ''}
  <h2>Your answers</h2>${n ? `<p class="ans-left">${n === 1 ? 'One question still needs' : `${n} questions still need`} your answer. They’re at the top.</p>` : ''}<div class="own-answers">${l.map(x => answerCard(x)).join('')}</div>
  <button type="button" class="btn btn-line" data-act="ans-add">${icon('plus')} Add a question</button><div class="own-savebar"><button class="btn">Save</button></div></form>`, 'Customers tap one, or type their own, and get your answer. It never makes anything up.');
};
const addAnswer = q => { const box = $('.own-answers'); box.insertAdjacentHTML('afterbegin', answerCard({ id: uid('ans'), q, a: '', to: '' }, 1)); const d = box.firstElementChild; dirty = true; d.scrollIntoView({ block: 'center' }); $(q ? 'textarea' : 'input', d).focus({ preventScroll: true }); };
Object.assign(ACT, {
  'ans-add': () => addAnswer(''),
  'ans-from': el => { const li = el.closest('li'), q = S.asked[+el.dataset.i].q; li.remove(); addAnswer(q.charAt(0).toUpperCase() + q.slice(1)); },
  'ans-skip': el => { const li = el.closest('li'), q = $('span', li).textContent; S.asked = S.asked.filter(x => x.q !== q); save(); const ul = li.parentElement; li.remove(); if (!ul.children.length) { ul.previousElementSibling.remove(); ul.remove(); } else $$('li', ul).forEach((e, i) => $$('button', e).forEach(b => b.dataset.i = i)); },
  'ans-gone': el => { const d = el.closest('details'), next = d.nextElementSibling || d.previousElementSibling; d.remove(); dirty = true; next && $('summary', next).focus(); toast('Taken off. Press Save to keep it that way.'); }
});
FORM['own-answers'] = f => {
  const before = copy(S), l = $$('.own-answer', f).map(d => ({ id: d.dataset.id, q: $('[name=q]', d).value.trim(), a: $('[name=a]', d).value.trim(), to: $('[name=to]', d).value, w: d.dataset.w, page: $('[name=page]', d).checked ? 1 : 0 })).filter(x => x.q), order = helpList().map(x => x.id), at = x => { const i = order.indexOf(x.id); return i < 0 ? -1 : i; };
  S.settings.answers = l.sort((a, b) => at(a) - at(b)); S.asked = (S.asked || []).filter(x => !l.some(e => e.q.toLowerCase() === x.q.toLowerCase())); setPart('pg:helper', f.elements.on.value); keep(before, 'Your answers are saved', ' ');
};
HOWTO.answers = ['Start with the ones that say “Needs your answer”. Tap one to open it.', 'Type the answer the way you’d say it to a customer.', 'Press Save, then try it with the “Need help?” button in your shop.'];
MORE_WORDS.answers = 'help chat chatbot faq question answer button robot support';
helpBtn();
