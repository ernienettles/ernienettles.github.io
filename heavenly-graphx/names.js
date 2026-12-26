'use strict';
/* Names with a border: type it, pick the letters, and get one connected piece to print and cut.
   The shapes are worked out in graphx-it/src/names.js. Loads after mail.js. */

const NAME_STARTS = {
  script: ['Script name', { text: 'Charlotte', font: 'dancing-script', ink: 'white', edge: 'blush', b1: 6, mm: 304.8 }],
  bold: ['Big and bold', { text: 'MASON', font: 'fredoka', ink: 'navy', edge: 'white', edge2: 'sky', b1: 4, b2: 4, mm: 304.8 }],
  keychain: ['Keychain', { text: 'Emma', font: 'chewy', ink: 'white', edge: 'hotpink', b1: 3, mm: 76.2, extra: 'ring', flat: 1 }],
  cake: ['Cake topper', { text: 'Lily', line: 'is one', font: 'great-vibes', ink: 'ggold', edge: 'white', b1: 4, mm: 152.4, extra: 'cake' }],
  leopard: ['Leopard print', { text: 'mama', font: 'brush', ink: 'black', edge: 'white', edge2: 'p-leopard', b1: 3, b2: 6, mm: 254 }],
  family: ['Family name', { text: 'The Harpers', font: 'great-vibes', ink: 'walnut', edge: 'wood', b1: 9, mm: 508, extra: 'hang' }],
  team: ['Team name', { text: 'WILDCATS', font: 'graduate', ink: 'white', edge: 'red', edge2: 'black', b1: 4, b2: 4, mm: 304.8 }],
  sticker: ['Little tag', { text: 'Rosie', font: 'pacifico', ink: 'forest', edge: 'cream', b1: 3, mm: 101.6, flat: 1 }]
};
const NAME_NEW = { text: '', line: '', font: 'dancing-script', ink: 'white', edge: 'blush', edge2: 'none', b1: 6, b2: 4, mm: 304.8, space: 0, extra: 'none', flat: 0 };
const NAMED = () => { const d = { ...NAME_NEW, ...NAME_STARTS.script[1], ...S.nameSign }; if (!canFont(d.font)) d.font = 'brush'; d.mm = Math.max(25, Math.min(1500, num(d.mm, 305))); if (d.flat) for (const k of ['ink', 'edge', 'edge2']) if (['glitter', 'metal', 'acrylic'].includes(finOf(d[k]).k) && d[k] !== 'none') d[k] = finOf(d[k]).c; return d; };
const nameOpts = d => ({ ...d, lines: [{ text: d.text, font: d.font }, ...(d.line.trim() ? [{ text: d.line, font: d.font, s: .55 }] : [])] });
const inchSay = mm => { const n = mm / 25.4, w = Math.floor(n + .01), q = Math.round((n - w) * 4); return `${q === 4 ? w + 1 : w || ''}${['', '¼', '½', '¾', ''][q] || (w ? '' : '0')}`; }, borderSay = mm => mm < 3 ? 'Thin' : mm < 8 ? 'Medium' : mm < 13 ? 'Wide' : 'Extra wide';
let nm = null, namePart = 'edge';
/* a flat drawing with real patterns and a little shadow under each layer */
function nameSvg(v, flat, id = 'nm') {
  const defs = new Map(), ink = f => { if (f.k === 'pattern') { const k = `${id}-${f.p}`; defs.set(k, `<pattern id="${k}" patternUnits="userSpaceOnUse" width="150" height="96"><image href="${frontTile(f.p)}" width="150" height="96" preserveAspectRatio="${GX.fronts[f.p]?.[2] ? 'xMidYMid slice' : 'none'}"/></pattern>`); return `url(#${k})`; } if (f.k === 'wood') { const k = `${id}-${f.c.slice(1)}`; defs.set(k, `<linearGradient id="${k}" x1="0" x2=".15" y2="1"><stop offset="0" stop-color="${f.c}"/><stop offset=".5" stop-color="${f.c}" stop-opacity=".86"/><stop offset="1" stop-color="${f.c}"/></linearGradient>`); return `url(#${k})`; } return f.c; };
  const big = Math.max(v.w, v.h), body = v.layers.map((l, i) => `<path d="${l.d}" fill="${ink(l.f)}" fill-rule="evenodd" ${flat && i ? '' : `style="filter:drop-shadow(${big / 500}px ${big / 220}px ${big / 260}px rgba(60,38,24,.38))"`}/>`).join(''), p = big * .03;
  return `<svg viewBox="${-p} ${-p} ${v.w + p * 2} ${v.h + p * 2}" role="img" aria-label="Picture of the name"><defs>${[...defs.values()].join('')}</defs>${body}</svg>`;
}
const nameFins = (k, now) => finishes('nm-' + k, now, k === 'edge2');
const NAME_SIZES = [3, 4, 6, 8, 12, 16, 20, 24].map(n => n * 25.4);
OWN_VIEWS.names = () => { const d = NAMED(); return `<div class="own-wrap nm-page"><a class="own-back" href="#/owner">${icon('back')} Back to my dashboard</a><h1>Name with a border</h1><p class="own-sub">Type a name and the border follows the letters. It always comes out as one piece.</p>
  <div class="nm-grid"><section class="nm-stage"><div id="nm-view" aria-live="off"><p>Loading…</p></div><p id="nm-say" role="status"></p><div class="stage-bar"><button type="button" class="tool-btn" data-act="nm-undo">${icon('undo')}<span>Undo</span></button><button type="button" class="tool-btn" data-act="nm-keep">${icon('heart')}<span>Keep this one</span></button></div></section>
  <section class="nm-side"><h2>Start with one of these</h2><div class="nm-starts" id="nm-starts"></div>
    <label class="own-field"><span>The name</span><input data-in="nm-text" data-k="text" maxlength="24" value="${esc(d.text)}" autocomplete="off" spellcheck="false"></label><label class="own-field"><span>A second line (optional)</span><input data-in="nm-text" data-k="line" maxlength="24" value="${esc(d.line)}" autocomplete="off" spellcheck="false"></label>
    <h2>Lettering</h2><div class="fonts" id="nm-fonts" role="group" aria-label="Lettering"></div><div class="slides"><label>Space between letters<input type="range" data-in="nm-num" data-k="space" min="-.1" max=".3" step=".01" value="${d.space}"></label></div>
    <h2>Border</h2><div class="slides"><label><span>How wide: <b id="nm-b1">${borderSay(d.b1)}</b></span><input type="range" data-in="nm-num" data-k="b1" min="1.5" max="20" step=".5" value="${d.b1}"></label></div>
    <h2>Colors</h2><div id="nm-colors">${nameColors(d)}</div>
    <h2>How wide should it be?</h2><div class="sizes" id="nm-sizes">${nameSizes(d)}</div><label class="own-field nm-inch"><span>Or type the inches</span><input inputmode="decimal" data-in="nm-inch" value="${inchDec(d.mm)}"></label>
    <h2>How will you make it?</h2><div class="nm-ways" id="nm-flat">${nameWays(d)}</div><h2>Add something?</h2><div class="nm-ways" id="nm-extra">${nameExtras(d)}</div></section></div>
  <section class="nm-get"><h2>Get your files</h2><p id="nm-files">${FILE_HELP}</p><div class="own-files">${fileButtons('data-act="nm-file" data-v="print"', 'data-act="nm-file" data-v="cut"')}<button class="btn btn-line btn-small" data-act="nm-png">${icon('down')} Picture with a blank background</button></div></section>
  <section class="nm-many"><h2>Need more than one?</h2><p>Paste a class list or a whole team and get every name laid out on one sheet.</p><button class="btn btn-line" data-act="gal-list">${icon('words')} Make a list of names</button></section>
  <section id="nm-kept">${nameKept()}</section></div>`; };
const inchDec = mm => +(mm / 25.4).toFixed(2);
const nameColors = d => `<div class="seg wide" role="group" aria-label="What to color">${[['ink', 'Letters'], ['edge', 'Border'], ['edge2', 'Second border']].map(([k, t]) => `<button type="button" data-act="nm-part" data-v="${k}" aria-pressed="${namePart === k}">${t}</button>`).join('')}</div>${nameFins(namePart, d[namePart])}${namePart !== 'edge2' || d.edge2 === 'none' ? '' : `<div class="slides"><label><span>Second border: <b id="nm-b2">${borderSay(d.b2)}</b></span><input type="range" data-in="nm-num" data-k="b2" min="1.5" max="20" step=".5" value="${d.b2}"></label></div>`}`;
const nameSizes = d => NAME_SIZES.map(mm => `<button type="button" data-act="nm-set" data-k="mm" data-v="${mm}" aria-pressed="${Math.abs(d.mm - mm) < 1}"><b>${inchSay(mm)} inches</b></button>`).join('');
const nameWays = d => [['', 'Stacked layers', 'Letters and borders cut apart, then glued'], ['1', 'One flat piece', 'Print it all, then cut around the outside']].map(([v, t, s]) => `<button type="button" data-act="nm-set" data-k="flat" data-v="${v}" aria-pressed="${!!d.flat === !!v}"><b>${t}</b>${s}</button>`).join('');
const nameExtras = d => [['none', 'Nothing', ''], ['ring', 'Keychain hole', ''], ['hang', 'Holes to hang it', ''], ['cake', 'Cake topper sticks', '']].map(([v, t]) => `<button type="button" data-act="nm-set" data-k="extra" data-v="${v}" aria-pressed="${d.extra === v}"><b>${t}</b></button>`).join('');
const nameKept = () => S.names.length ? `<h2>Ones I kept</h2><ul class="nm-keeps">${S.names.map(n => `<li><button type="button" data-act="nm-open" data-id="${n.id}"><span class="nm-thumb" data-id="${n.id}"></span><b>${esc(n.d.text)}</b></button><button class="link danger" data-act="nm-gone" data-id="${n.id}">Remove</button></li>`).join('')}</ul>` : '';
const nameFontRow = () => { const d = NAMED(), l = [...new Set([d.font, 'dancing-script', 'great-vibes', 'pacifico', 'fredoka', 'chewy', 'graduate', 'brush', 'sacramento'])].filter(k => GLYPHS?.[k]).slice(0, 9); return l.map(k => `<button type="button" data-act="nm-set" data-k="font" data-v="${k}" aria-pressed="${d.font === k}" aria-label="${esc(fontName(k))}">${wordSvg(GLYPHS[k], d.text || 'Name')}<span>${esc(fontName(k))}</span></button>`).join('') + `<button type="button" class="more-fonts" data-act="more-fonts" data-text="${esc(d.text)}">${icon('words')}<span>See all 400+ styles</span></button>`; };
async function nameDraw() {
  if (!nm) return; const me = nm, d = NAMED(), box = $('#nm-view'); if (!d.text.trim()) { box.innerHTML = '<p>Type a name to see it here.</p>'; $('#nm-say').textContent = ''; return; }
  try { const m = me.m ||= await load3d(); GLYPHS = m.fonts; await needFonts(d); if (nm !== me || JSON.stringify(d) !== JSON.stringify(NAMED())) return; const from = performance.now(), v = m.nameView(nameOpts(d), LIB()); me.took = performance.now() - from; if (!v) { box.innerHTML = '<p>Those letters aren’t in this style. Try a different one.</p>'; $('#nm-say').textContent = ''; return; } me.v = v; box.innerHTML = nameSvg(v, d.flat); $('#nm-say').textContent = `${inchSay(v.w)} by ${inchSay(v.h)} inches. ${v.pieces === 1 ? 'All one piece.' : 'These letters are too far apart to connect. Try a wider border.'}`; }
  catch (e) { console.error(e); box.innerHTML = '<p>It couldn’t be drawn. Refresh the page and try again.</p>'; }
}
function nameSet(o, quiet) {
  const was = NAMED(); if (!quiet || nm.last !== quiet) { nm.past.push(copy(was)); if (nm.past.length > 60) nm.past.shift(); } nm.last = quiet || ''; S.nameSign = { ...was, ...o }; clearTimeout(nm.t); nm.t = setTimeout(save, 300); dirty = false; clearTimeout(nm.q); nm.q = setTimeout(nameDraw, nm.took > 90 ? 160 : 0);
  const d = NAMED(); if ($('#nm-b1')) $('#nm-b1').textContent = borderSay(d.b1); if ($('#nm-b2')) $('#nm-b2').textContent = borderSay(d.b2); if ('font' in o || 'extra' in o || 'flat' in o) $$('.nm-side [data-act="nm-set"]').forEach(b => b.dataset.k in o && b.setAttribute('aria-pressed', b.dataset.k === 'flat' ? !!b.dataset.v === !!d.flat : b.dataset.v === String(d[b.dataset.k])));
  if ('mm' in o) { $('#nm-sizes').innerHTML = nameSizes(d); if (document.activeElement !== $('[data-in="nm-inch"]')) $('[data-in="nm-inch"]').value = inchDec(d.mm); } if (['ink', 'edge', 'edge2', 'flat'].some(k => k in o)) $('#nm-colors').innerHTML = nameColors(d);
}
const nameAll = o => { S.nameSign = o; save(); const y = scrollY; const past = nm.past; render(true); nm.past = past; scrollTo(0, y); };
MOUNT.owner = (was => (el, arg) => { const done = was?.(el, arg); if (!$('.nm-page', el)) return done; const me = nm = { past: [], t: 0 };
  load3d().then(async m => { me.m = m; GLYPHS = m.fonts; await needFonts(NAMED(), ...Object.values(NAME_STARTS).map(s => s[1]), ...S.names.map(n => n.d), { font: 'sacramento' }).catch(() => {}); if (nm !== me) return; $('#nm-fonts').innerHTML = nameFontRow(); await nameDraw(); const pic = (d, id) => { const v = m.nameView(nameOpts({ ...NAME_NEW, ...d }), LIB()); return v ? nameSvg(v, d.flat, id) : ''; };
    if (nm !== me) return; $('#nm-starts').innerHTML = Object.entries(NAME_STARTS).map(([k, [n, d]]) => `<button type="button" data-act="nm-start" data-v="${k}">${pic(d, 's' + k)}<span>${n}</span></button>`).join(''); $$('.nm-thumb').forEach(t => { t.innerHTML = pic(S.names.find(n => n.id === t.dataset.id).d, t.dataset.id); }); }).catch(e => { console.error(e); if ($('#nm-view')) $('#nm-view').innerHTML = '<p>This needs a newer browser or a better connection. Refresh to try again.</p>'; });
  return () => { clearTimeout(me.t); save(); nm = null; done?.(); }; })(MOUNT.owner);
INPUT['nm-text'] = el => { nameSet({ [el.dataset.k]: el.value }, el.dataset.k); clearTimeout(nm.f); nm.f = setTimeout(() => { if (nm && $('#nm-fonts')) $('#nm-fonts').innerHTML = nameFontRow(); }, 350); };
INPUT['nm-num'] = el => nameSet({ [el.dataset.k]: +el.value }, el.dataset.k);
INPUT['nm-inch'] = el => { const n = num(el.value) * 25.4; if (n >= 25 && n <= 1500) nameSet({ mm: Math.round(n * 10) / 10 }, 'inch'); else { dirty = false; $('#nm-say').textContent = 'Pick a size from 1 to 59 inches.'; } };
for (const k of ['ink', 'edge', 'edge2']) { ACT['nm-' + k] = el => nameSet({ [k]: el.dataset.v }); INPUT[`nm-${k}-any`] = el => { clearTimeout(nm.c); nm.c = setTimeout(() => nameSet({ [k]: el.value }, k), 60); }; }
Object.assign(ACT, {
  'nm-set': el => { const { k, v } = el.dataset; sound('tick'); nameSet({ [k]: k === 'mm' ? +v : k === 'flat' ? +!!v : v }); },
  'nm-part': el => { namePart = el.dataset.v; $('#nm-colors').innerHTML = nameColors(NAMED()); $(`[data-act="nm-part"][data-v="${namePart}"]`).focus({ preventScroll: true }); },
  'nm-start': el => { nm.past.push(NAMED()); sound('sprinkle'); nameAll({ ...NAME_NEW, ...copy(NAME_STARTS[el.dataset.v][1]) }); },
  'nm-undo': () => { const d = nm.past.pop(); if (!d) return toast('Nothing to undo.'); nameAll(d); },
  'nm-keep': () => { const d = NAMED(); if (!d.text.trim()) return toast('Type a name first.'); S.names.unshift({ id: uid('name'), d }); if (!save()) { S.names.shift(); return; } nameAll(S.nameSign || d); toast('Kept. It’s at the bottom of this page.'); },
  'nm-open': el => { nm.past.push(NAMED()); nameAll(copy(S.names.find(n => n.id === el.dataset.id).d)); scrollTo({ top: 0, behavior: 'smooth' }); },
  'nm-gone': async el => { if (!await askGone('this name')) return; S.names = S.names.filter(n => n.id !== el.dataset.id); nameAll(NAMED()); },
  'nm-file': async el => { const d = NAMED(); if (!d.text.trim()) return toast('Type a name first.'); try { const m = await load3d(); await needFonts(d); await saveSheets(m.nameSheets(nameOpts(d), LIB()), el.dataset.v, 'name-' + slugOf(d.text)); } catch (e) { console.error(e); toast('The file couldn’t be made. Refresh the page and try again.'); } },
  'nm-png': async () => { const d = NAMED(); if (!d.text.trim()) return toast('Type a name first.'); try { const m = await load3d(); await needFonts(d); const c = namePng(m, d); saveFile(await sizedPng(c, c.width / (d.mm / 25.4)), `name-${slugOf(d.text)}-blank-background.png`); toast('Saved to your downloads.'); } catch (e) { console.error(e); toast('The picture couldn’t be made. Refresh the page and try again.'); } }
});
function namePng(m, d, max = 3600) { const v = m.nameView(nameOpts(d), LIB()), k = Math.min(max / Math.max(v.w, v.h), 300 / 25.4 * 2), c = document.createElement('canvas'), x = c.getContext('2d'); c.width = Math.ceil(v.w * k); c.height = Math.ceil(v.h * k); x.scale(k, k); for (const l of v.layers) { let ink = l.f.c; if (l.f.k === 'pattern' || l.f.k === 'wood') { const pic = l.f.k === 'pattern' ? m.front(l.f.p, 1).color : m.woodTile(l.f.n === 'Walnut' ? 'walnut' : 'light'); ink = x.createPattern(pic, 'repeat'); ink.setTransform(new DOMMatrix([150 / pic.width, 0, 0, (l.f.k === 'pattern' ? 96 : 75) / pic.height, 0, 0])); } x.fillStyle = ink; x.fill(new Path2D(l.d), 'evenodd'); } return c; }
HOWTO.names = ['Pick one to start from, then type your own name.', 'Change the letters, border, colors and size. The picture shows how it’ll look.', 'Press “Get the picture to print”, then “Get the cut lines”. Both are at the bottom.'];
MORE_WORDS.names = 'word outline offset sticker keychain cake topper svg png generator monogram';
