'use strict';
/* The playful side of GraphX It: Surprise me, This or that, the little celebration and the picture to share.
   Everything here changes the same design the rest of the tool uses, so people can always go back and adjust it by hand. */

/* colors that look good on each pattern: [letters, edge], then the claws that suit it */
const PAIRS = {
  leopard: [['pink', 'black'], ['black', 'white'], ['white', 'walnut'], ['teal', 'black']], cow: [['pink', 'black'], ['mustard', 'black'], ['wood', 'black'], ['red', 'white']], eucalyptus: [['white', 'walnut'], ['wood', 'white'], ['olive', 'white']],
  wildflower: [['white', 'walnut'], ['wood', 'white'], ['olive', 'white']], sunflower: [['white', 'black'], ['black', 'white'], ['wood', 'walnut']], camo: [['white', 'black'], ['pink', 'black'], ['mustard', 'black']], engraved: [['white', 'black'], ['pink', 'black'], ['black', 'white']],
  gingham: [['white', 'walnut'], ['pink', 'white'], ['olive', 'white']], buffalo: [['white', 'black'], ['wood', 'black'], ['mustard', 'black']], plaid: [['white', 'black'], ['wood', 'black']], checker: [['pink', 'black'], ['teal', 'white'], ['red', 'white']], stripes: [['red', 'white'], ['olive', 'white'], ['teal', 'white']],
  polka: [['pink', 'black'], ['teal', 'white'], ['red', 'white']], daisies: [['white', 'walnut'], ['red', 'white'], ['teal', 'white']], roses: [['red', 'white'], ['olive', 'white'], ['wood', 'walnut']], ditsy: [['white', 'walnut'], ['blush', 'black'], ['mustard', 'black']], cheetah: [['white', 'black'], ['black', 'white'], ['teal', 'black']],
  zebra: [['pink', 'black'], ['teal', 'black'], ['red', 'white']], pinkcamo: [['white', 'black'], ['black', 'white']], bandana: [['white', 'black'], ['wood', 'black'], ['mustard', 'black']], serape: [['white', 'black'], ['black', 'white'], ['teal', 'white']], westar: [['white', 'walnut'], ['mustard', 'black'], ['red', 'white']],
  love: [['red', 'white'], ['pink', 'black'], ['lavender', 'walnut']], bows: [['pink', 'black'], ['red', 'white'], ['lavender', 'walnut']], snow: [['white', 'black'], ['red', 'white']], barnwood: [['white', 'walnut'], ['teal', 'white'], ['red', 'white']],
  white: [['pink', 'black'], ['olive', 'none'], ['teal', 'none'], ['wood', 'walnut']], blush: [['white', 'walnut'], ['red', 'white'], ['olive', 'white']], sage: [['white', 'walnut'], ['wood', 'white'], ['black', 'white']], wood: [['white', 'walnut'], ['black', 'none'], ['teal', 'white']]
};
const CLAWS = { leopard: ['clear', 'tan', 'black', 'rose', 'hotpink', 'nude', 'tortoise', 'orchid'], cow: ['clear', 'black', 'cream', 'taupe', 'ivory'], eucalyptus: ['sage', 'cream', 'ivory'], wildflower: ['rose', 'sage', 'lavender', 'terracotta', 'blush', 'orchid'], sunflower: ['clear', 'black', 'tan', 'terracotta', 'tortoise'], camo: ['black', 'taupe', 'nude'], engraved: ['clear', 'tan', 'taupe', 'nude', 'tortoise'], gingham: ['sage', 'white', 'ivory', 'cream'], cheetah: ['tan', 'black', 'nude'], zebra: ['clear', 'black', 'white', 'hotpink', 'ivory', 'orchid'], pinkcamo: ['hotpink', 'black', 'blush', 'orchid'], ditsy: ['clear', 'cream', 'blue', 'ivory'], love: ['clear', 'rose', 'white', 'terracotta', 'blush', 'orchid'], bows: ['rose', 'pink', 'cream', 'ivory', 'petal', 'orchid'], daisies: ['blue', 'cream', 'ivory'], roses: ['sage', 'rose', 'terracotta', 'cream'], sage: ['sage', 'cream', 'ivory'], blush: ['rose', 'pink', 'lavender', 'nude', 'petal'], wood: ['tan', 'cream', 'nude', 'tortoise'], barnwood: ['cream', 'slate', 'black'], bandana: ['black', 'slate', 'cream'], serape: ['coral', 'blue', 'terracotta', 'cream'], westar: ['tan', 'coral', 'nude', 'cream'] };
const clawFor = (len, front) => { const all = clawsOf(len), l = (CLAWS[front] || []).filter(k => all.includes(k)); return l.length ? l : all; };
/* which patterns feel alike, so the first question sets the mood and the next ones stay close to it */
const MOODS = { sweet: ['wildflower', 'daisies', 'roses', 'ditsy', 'gingham', 'bows', 'polka', 'love', 'blush', 'eucalyptus', 'sage'], bold: ['leopard', 'cow', 'cheetah', 'zebra', 'sunflower', 'bandana', 'serape', 'westar', 'pinkcamo', 'camo', 'engraved', 'barnwood', 'checker'] };
const LETTERS_FOR = { sweet: ['brush', 'playful', 'classic', 'retro'], bold: ['western', 'brush', 'retro', 'block'] };
const mix = l => { const a = [...l]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const wintry = () => [10, 11, 0].includes(new Date().getMonth());
const choicesOf = (set, l) => { const have = l.filter(k => GX[set][k] && on(set, k)); return have.length ? have : Object.keys(GX[set]).filter(k => on(set, k)); };
const pairsOf = front => { const l = (PAIRS[front] || PAIRS.white).filter(([c, b]) => on('colors', c) && on('backs', b)); return l.length ? l : [[choicesOf('colors', [])[0], choicesOf('backs', [])[0]]]; };
const moodOf = front => MOODS.bold.includes(front) ? 'bold' : 'sweet';
function anyLook(not) {
  const fronts = choicesOf('fronts', Object.keys(GX.fronts).filter(k => wintry() || !['plaid', 'snow'].includes(k))), front = mix(fronts.filter(k => k !== not))[0] || fronts[0], [color, back] = mix(pairsOf(front))[0], extra = choicesOf('extras', ['bow', 'flowers', 'heart']);
  return { front, color, back, font: mix(choicesOf('fonts', LETTERS_FOR[moodOf(front)]))[0], claw: mix(clawFor(DESIGN().len, front))[0], extra: (DESIGN().name || '').length < 7 && Math.random() < .3 ? mix(extra)[0] : on('extras', 'none') ? 'none' : extra[0], size: 1, x: 0, y: 0 };
}
/* change the whole look at once, while the back of the clip is showing */
function wholeLook(d) { gx.twirl = !calm() && !gx.api?.flat; gxSet({ ...DESIGN(), ...d }); gxShow(DESIGN(), true); }
ACT['gx-any'] = () => { if (gx.play) return stopPlay(); sound('sprinkle'); const now = DESIGN(), d = anyLook(now.front); if (burns(now) && plainOn().length) { d.front = mix(plainOn())[0]; [d.color, d.back] = mix(pairsOf(d.front))[0]; } if (now.lines) { const f = mix(choicesOf('fonts', ['brush', 'retro', 'western', 'block', 'classic', 'playful'])); d.lines = now.lines.map(({ t, burn }, i) => ({ t, burn, font: f[i % 2] || f[0] })); } wholeLook(DESIGN().name.trim() ? d : { ...d, name: 'Yaya' }); };

/* ---------- This or that ---------- */
const ROUNDS = [
  g => { const [a] = mix(choicesOf('fronts', MOODS.sweet)), [b] = mix(choicesOf('fronts', MOODS.bold)); return ['Which one catches your eye?', [a, b].map(front => dress(g, front))]; },
  g => ['And now?', [g.d, dress(g, mix(choicesOf('fronts', MOODS[moodOf(g.d.front)]).filter(k => !g.seen.has(k)))[0] || g.d.front)]],
  g => { const p = mix(pairsOf(g.d.front)), f = mix(choicesOf('fonts', LETTERS_FOR[moodOf(g.d.front)])); return ['Which lettering?', [0, 1].map(i => ({ ...g.d, color: p[i % p.length][0], back: p[i % p.length][1], font: f[i % f.length] }))]; },
  g => { const len = g.d.len || 'in4', c = clawFor(len, g.d.front), l = c.length > 1 ? c : [...c, ...clawsOf(len).filter(k => !c.includes(k))]; return ['Which claw?', mix(l).slice(0, 2).map(claw => ({ ...g.d, claw }))]; },
  g => ['One last touch?', [{ ...g.d, extra: 'none' }, { ...g.d, extra: mix(choicesOf('extras', moodOf(g.d.front) === 'bold' ? ['bow', 'heart'] : ['bow', 'flowers']).filter(k => k !== 'none'))[0] || 'none' }]]
];
function dress(g, front) { g.seen.add(front); const [color, back] = pairsOf(front)[0]; return { ...g.d, front, color, back, font: choicesOf('fonts', LETTERS_FOR[moodOf(front)])[0], claw: clawFor(g.d.len || 'in4', front)[0], extra: 'none', size: 1, x: 0, y: 0 }; }
const sayPick = (d, i, n) => n < 2 ? frontName(d.front) : n === 2 ? GX.fonts[d.font] : n === 3 ? GX.claws[d.claw][0] : d.extra === 'none' ? 'Keep it simple' : `Add ${{ bow: 'a clay bow', flowers: 'clay flowers', heart: 'a heart' }[d.extra]}`;
function playView() {
  const g = gx.play, n = g.n; if (g.now?.n !== n) { const [q, two] = ROUNDS[n](g); g.now = { n, q, two }; }
  return `<div class="tot" role="group" aria-labelledby="tot-q"><p class="tot-at" aria-label="Question ${n + 1} of ${ROUNDS.length}">${ROUNDS.map((_, i) => `<i class="${i <= n ? 'on' : ''}"></i>`).join('')}</p><h3 id="tot-q" tabindex="-1">${g.now.q}</h3><div class="tot-two">${g.now.two.map((d, i) => `<button data-act="tot" data-v="${i}">${flatClip(d, GLYPHS)}<span>${sayPick(d, i, n)}</span></button>`).join('')}</div><button class="link" data-act="tot-stop">Stop and design it myself</button></div>`;
}
const doneView = () => `<div class="tot tot-done"><h3 id="tot-q" tabindex="-1">Here’s your “${esc(DESIGN().name.trim())}” clip.</h3><p>Turn it around and take a look. You can still change anything you want.</p><div class="row"><button class="btn btn-line btn-small" data-act="tot-stop">Change something</button><button class="btn btn-line btn-small" data-act="tot-start">Play again</button><button class="btn btn-line btn-small" data-act="gx-show">${icon('share')} Show somebody</button></div></div>`;
const cartedView = () => `<div class="tot tot-done carted"><h3 id="tot-q" tabindex="-1">It’s in your cart.</h3><p>Want one for somebody else? Keep this look and change the name.</p><div class="row"><button class="btn btn-line btn-small" data-act="gx-match">Make a matching one</button><button class="btn btn-line btn-small" data-act="gx-show">${icon('share')} Show somebody</button></div><button class="link" data-act="tot-stop">Back to my design</button></div>`;
function playPanel(html, focus = true) { $('.gx-page .tabs').hidden = true; const p = $('#gx-panel'); p.classList.add('playing'); p.innerHTML = html; if (!focus) return; $('#tot-q', p)?.focus({ preventScroll: true });
  /* on a phone the clip stays on top, so bring the question up to just under it */
  const side = p.closest('.tool-side').getBoundingClientRect(), box = $('.gx-page .tool-stage'), stage = box.getBoundingClientRect(); if (side.left < stage.right - 40) { const by = side.top - (parseFloat(getComputedStyle(box).top) || 0) - stage.height - 10; if (Math.abs(by) > 6) scrollBy({ top: by, behavior: calm() ? 'auto' : 'smooth' }); } }
function stopPlay() { if (!gx) return; gx.play = null; $('.gx-page .tabs').hidden = false; const p = $('#gx-panel'); p.classList.remove('playing'); p.innerHTML = panel(gx.tab); }
Object.assign(ACT, {
  'tot-start'() { if (!GLYPHS) return toast('One second, your clip is still loading.'); const d = DESIGN(); gx.play = { n: 0, seen: new Set(), d: { ...d, name: d.name.trim() || 'Yaya', burn: 0, lines: d.name.trim() ? d.lines?.map(({ t }) => ({ t, burn: 0 })) : null } }; if (!d.name.trim()) gxSet(gx.play.d); sound('tick'); playPanel(playView()); },
  'tot-stop'() { stopPlay(); $('.gx-page .tabs [aria-selected=true]')?.focus({ preventScroll: true }); },
  tot(el) {
    const g = gx.play; if (!g || g.busy) return; g.busy = 1; const last = g.n === ROUNDS.length - 1; g.d = g.now.two[+el.dataset.v]; el.classList.add('won'); sound(last ? 'sprinkle' : 'snap'); navigator.vibrate?.(12);
    gx.twirl = !calm() && !gx.api?.flat && (g.n < 2 || last) && JSON.stringify(sane(g.d)) !== JSON.stringify(DESIGN()); gxSet(g.d); if (g.n === 3) gx.api?.squeeze();
    setTimeout(() => { if (gx?.play !== g) return; g.busy = 0; if (last) { gx.play = null; playPanel(doneView()); cheer($('.gx-stage')); } else { g.n++; playPanel(playView()); } }, calm() ? 60 : 420);
  },
  'gx-match'() { stopPlay(); gx.line = null; if (!DESIGN().lines) gxSet({ ...DESIGN(), name: '' }); if (gx.tab !== 'name') ACT['gx-tab']($('#tab-name')); else $('#gx-panel').innerHTML = panel('name'); $('#gx-name').focus(); $('#gx-name').select(); }
});

/* ---------- a small handful of paper, once, when something is finished ---------- */
function cheer(box) {
  if (calm() || !box) return; const r = box.getBoundingClientRect(), c = document.createElement('canvas'), k = Math.min(devicePixelRatio || 1, 1.5), x = c.getContext('2d'), w = r.width, h = r.height, C = ['#F2C3BB', '#E9B949', '#ACBEB2', '#E58AA6', '#8FA9B8', '#FFFDFB']; c.className = 'cheer'; c.width = w * k; c.height = h * k; x.scale(k, k); box.append(c);
  const bits = Array.from({ length: 64 }, (_, i) => { const s = i % 2 ? 1 : -1, a = -Math.PI / 2 + s * (.25 + Math.random() * .5), v = h * (1.25 + Math.random() * 1.05); return { x: s > 0 ? -4 : w + 4, y: h * .92, vx: Math.cos(a) * v * s * (s > 0 ? 1 : -1) * .62 * (s > 0 ? 1 : 1), vy: Math.sin(a) * v, a: Math.random() * 6, s: (Math.random() - .5) * 11, z: 5 + Math.random() * 5, c: C[i % 6] }; });
  bits.forEach(b => { b.vx = Math.abs(b.vx) * (b.x < 0 ? 1 : -1); }); let last = performance.now(), age = 0;
  const step = t => { const dt = Math.min(.04, (t - last) / 1000); last = t; age += dt; x.clearRect(0, 0, w, h); if (age > 2.4 || !c.isConnected) return c.remove(); x.globalAlpha = Math.min(1, (2.4 - age) * 2);
    for (const b of bits) { b.vx *= 1 - 1.1 * dt; b.vy = b.vy * (1 - .9 * dt) + h * 2.1 * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.a += b.s * dt; x.save(); x.translate(b.x, b.y); x.rotate(b.a); x.scale(1, Math.cos(b.a * 1.7)); x.fillStyle = b.c; x.fillRect(-b.z / 2, -b.z / 3, b.z, b.z * .66); x.restore(); } requestAnimationFrame(step); };
  requestAnimationFrame(step);
}

/* ---------- a picture to show somebody ---------- */
let shot = null;
async function showCard() {
  const W = 1200, H = 1200, c = document.createElement('canvas'), x = c.getContext('2d'); c.width = W; c.height = H; x.fillStyle = '#F3EDE6'; x.fillRect(0, 0, W, H);
  await Promise.all(['400 60px "DM Serif Display"', '600 30px Mulish'].map(f => document.fonts.load(f))).catch(() => {}); x.drawImage(gx.api.snapshot(1200, 960, 'angle', 20), 0, 0); const face = getComputedStyle(document.documentElement);
  x.fillStyle = '#fff'; x.fillRect(0, 960, W, 240); x.fillStyle = '#46502D'; x.textAlign = 'center'; x.font = `400 62px ${face.getPropertyValue('--display') || 'serif'}`; x.fillText('I designed this clip', W / 2, 1068); x.fillStyle = '#6B5F55'; x.font = `600 34px ${face.getPropertyValue('--body') || 'sans-serif'}`; x.fillText('Heavenly GraphX, Macclenny, Florida', W / 2, 1130);
  return new Promise(r => c.toBlob(r, 'image/jpeg', .92));
}
ACT['gx-show'] = el => {
  if (!gx.api || gx.api.flat) return ACT['gx-share'](); if (!DESIGN().name.trim()) return toast('Type a name first.');
  busyBtn(el, async () => {
    try { shot = new File([await showCard()], fileName(DESIGN()) + '.jpg', { type: 'image/jpeg' }); } catch (e) { console.error(e); return toast('The picture couldn’t be made. Refresh the page and try again.'); }
    const d = $('#ask'), url = URL.createObjectURL(shot), can = navigator.canShare?.({ files: [shot] });
    d.innerHTML = `<div class="show"><h2 id="ask-title">Show somebody</h2><img src="${url}" alt="A picture of your clip" width="600" height="600"><div class="row">${can ? `<button class="btn" data-act="gx-send">${icon('share')} Share the picture</button>` : ''}<button class="btn ${can ? 'btn-line' : ''}" data-act="gx-photo">${icon('down')} Save the picture</button><button class="btn btn-line" data-act="gx-share">Copy a link to it</button></div><button class="link center" data-act="close">Close</button></div>`;
    d.addEventListener('close', () => URL.revokeObjectURL(url), { once: true }); d.showModal();
  });
};
ACT['gx-send'] = async () => { try { await navigator.share({ files: [shot], text: 'Look what I designed!' }); $('#ask').close(); } catch (e) { if (e.name !== 'AbortError') toast('That didn’t go through. Try saving the picture instead.'); } };
ACT['gx-photo'] = () => { if (!shot) return; saveFile(shot, shot.name); toast('Picture saved to your downloads.'); };
