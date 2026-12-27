'use strict';
/* All the lettering: loading a style when it's needed, picking one, keeping favorites, and adding fonts the owner has bought.
   Loads after tools.js. The styles themselves are in fonts/more, and the list is graphx-it/fonts.js. */

/* ---------- a drawer in this browser for bigger things: fonts, pictures and projects ---------- */
const vault = (() => {
  let db; const open = () => db ||= new Promise((ok, no) => { const q = indexedDB.open('heavenly-graphx', 1); q.onupgradeneeded = () => ['fonts', 'pictures', 'projects'].forEach(n => q.result.createObjectStore(n, { keyPath: 'id' })); q.onsuccess = () => ok(q.result); q.onerror = () => { db = null; no(q.error); }; });
  const run = async (box, mode, f) => { const d = await open(); return new Promise((ok, no) => { const t = d.transaction(box, mode), q = f(t.objectStore(box)); t.oncomplete = () => ok(q.result); t.onerror = t.onabort = () => no(t.error); }); };
  return { get: (box, id) => run(box, 'readonly', s => s.get(id)), all: box => run(box, 'readonly', s => s.getAll()), put: (box, v) => run(box, 'readwrite', s => s.put(v)), drop: (box, id) => run(box, 'readwrite', s => s.delete(id)) };
})();

/* ---------- finding and loading a style ---------- */
const STYLES = new Map(LETTER_LIST.map(([id, n, g]) => [id, { id, n, g }]));
Object.entries(GX.fonts).forEach(([id, n]) => STYLES.set(id, { id, n, base: 1 }));
(S.myFonts || []).forEach(f => STYLES.set(f.id, { ...f, own: 1 }));
const fontName = id => STYLES.get(id)?.n || 'Brush', fontFamily = id => 'hgx ' + id;
const fontFile = async id => { if (STYLES.get(id)?.own) { const f = await vault.get('fonts', id); if (!f) throw Error('font gone'); return f.data; } const r = await fetch(`fonts/more/${id}.woff`); if (!r.ok) throw Error('font ' + id); return r.arrayBuffer(); };
const fontWait = {};
/* the outlines, for drawing and cutting. The first six styles are always there. */
async function needFont(id) {
  const all = await glyphs(); GLYPHS = all; if (!id || all[id] || !STYLES.has(id)) return;
  await (fontWait[id] ||= Promise.all([import('./graphx-it/letters.js?v=635968'), fontFile(id)]).then(([m, data]) => { all[id] = m.readFont(data).font; }).catch(e => { delete fontWait[id]; throw e; }));
}
/* styles she added to the short row, ready before the tools open. One that's gone is just left out. */
const clipFonts = () => (S.settings.clipFonts || []).filter(id => STYLES.has(id));
async function shopFonts(all) { const l = clipFonts(); if (l.length) { const m = await import('./graphx-it/letters.js?v=635968'); await Promise.all(l.map(async id => { try { all[id] ||= m.readFont(await fontFile(id)).font; } catch (e) { console.warn(e); } })); } return all; }
/* every style a design uses. One that won't load falls back to Brush instead of stopping everything. */
const fontsIn = d => { const got = new Set(), look = v => { if (Array.isArray(v)) v.forEach(look); else if (v && typeof v === 'object') for (const k in v) k === 'font' && typeof v[k] === 'string' ? got.add(v[k]) : k !== 'paths' && look(v[k]); }; look(d); return [...got]; };
const needFonts = (...designs) => Promise.all([...fontsIn(designs).map(id => needFont(id).catch(e => console.warn(e))), location.hash.startsWith('#/owner') && moreLetters().catch(e => console.warn(e))]);
/* commas, accents and the rest for the first six styles. Only her own tools need them, so shoppers never wait on it. */
let extraLetters; const moreLetters = () => extraLetters ||= Promise.all([glyphs(), fetch('graphx-it/glyphs-more.json').then(r => { if (!r.ok) throw Error('letters'); return r.json(); })]).then(([all, more]) => { for (const k in more) for (const c in more[k]) all[k][c] ||= more[k][c]; }).catch(e => { extraLetters = null; throw e; });
/* the font itself, for showing words on a page */
const faces = {}; const showFont = id => faces[id] ||= (PC.has(id) ? Promise.resolve(`local(${JSON.stringify(PC.get(id).pc.postscriptName)}), local(${JSON.stringify(PC.get(id).pc.fullName)})`) : STYLES.get(id)?.own ? fontFile(id) : Promise.resolve(`url("fonts/more/${id}.woff")`)).then(src => new FontFace(fontFamily(id), src).load()).then(f => { document.fonts.add(f); return f; }).catch(e => { delete faces[id]; throw e; });

/* ---------- the short row of styles each tool shows ---------- */
const canFont = id => STYLES.has(id) && (!STYLES.get(id).base || on('fonts', id));
function fontRow(act, now, text, more = '') {
  const base = [...clipFonts().filter(k => GLYPHS?.[k]), ...Object.keys(GX.fonts).filter(k => on('fonts', k))], extra = [now, ...(S.lastFonts || [])].filter((k, i, a) => k && !base.includes(k) && STYLES.has(k) && GLYPHS?.[k] && a.indexOf(k) === i).slice(0, 3);
  return [...extra, ...base].map(k => `<button type="button" data-act="${act}" ${more} data-v="${k}" aria-pressed="${now === k}" aria-label="${esc(fontName(k))}">${GLYPHS ? wordSvg(GLYPHS[k], text || 'Name') : ''}<span>${esc(fontName(k))}</span></button>`).join('') + `<button type="button" class="more-fonts" data-act="more-fonts" data-text="${esc(text || '')}">${icon('words')}<span>See all ${Math.floor(STYLES.size / 100) * 100}+ styles</span></button>`;
}
/* picking one from the big list works just like pressing its button in the row */
ACT['more-fonts'] = async el => {
  const row = el.closest('.fonts'), like = $('button[data-act]:not(.more-fonts)', row), id = await pickFont({ now: $('[aria-pressed="true"]', row)?.dataset.v, text: el.dataset.text }); if (!id || !row.isConnected) return;
  let b = $(`button[data-v="${CSS.escape(id)}"]`, row); if (!b) { b = like.cloneNode(); b.dataset.v = id; b.setAttribute('aria-label', fontName(id)); b.innerHTML = `${wordSvg(GLYPHS[id], el.dataset.text || 'Name')}<span>${esc(fontName(id))}</span>`; const old = $$('button:not(.more-fonts)', row).filter(q => !STYLES.get(q.dataset.v)?.base); if (old.length > 2) old.at(-1).remove(); row.prepend(b); }
  b.click(); b.focus({ preventScroll: true });
};

/* ---------- the big list ---------- */
let fp = null;
const loved = () => S.favFonts || [];
/* the fonts installed on her computer. Chrome and Edge can list them once she says yes. One is copied into this browser when she picks it. */
const PC = new Map(), canPC = () => 'queryLocalFonts' in window && !/Android|iPhone|iPad/.test(navigator.userAgent);
async function listPC() { const l = await window.queryLocalFonts(); PC.clear(); for (const f of l) { const n = f.fullName.replace(/\s+Regular$/i, ''); if (!/^(webdings|wingdings|marlett|symbol|segoe (mdl2|fluent|ui emoji|ui symbol)|hololens)/i.test(n)) PC.set('pc:' + f.postscriptName, { id: 'pc:' + f.postscriptName, n, pc: f }); } return PC.size; }
async function adopt(f) { const had = (S.myFonts || []).find(q => q.n === f.n); if (had) return had.id; const [m, data] = await Promise.all([import('./graphx-it/letters.js?v=635968'), f.pc.blob().then(b => b.arrayBuffer())]), x = m.readFont(data, f.pc.postscriptName); if (!x.font.a && !x.font.A) throw Error('no letters'); return ownFont(f.n, x); }
async function ownFont(n, x) { const id = uid('own'); await vault.put('fonts', { id, n, data: x.data }); (S.myFonts ||= []).unshift({ id, n }); STYLES.set(id, { id, n, own: 1 }); (await glyphs())[id] = x.font; return id; }
function fontList() {
  const q = fp.find.trim().toLowerCase(), all = [...STYLES.values()].filter(f => !f.base), mine = all.filter(f => f.own), by = { love: () => loved().map(k => STYLES.get(k)).filter(Boolean), last: () => (S.lastFonts || []).map(k => STYLES.get(k)).filter(f => f && !f.base), own: () => mine, pc: () => [...PC.values()], all: () => [...mine, ...all.filter(f => !f.own)] };
  return q ? [...all, ...PC.values()].filter(f => f.n.toLowerCase().includes(q) || (LETTER_KINDS[f.g] || (f.pc ? 'my computer' : 'my fonts')).toLowerCase().includes(q)) : (by[fp.kind] || (() => all.filter(f => f.g === fp.kind)))();
}
const fontCard = f => `<li><button type="button" class="font-card" data-act="fp-pick" data-v="${f.id}" aria-pressed="${fp.now === f.id}"><span class="sample" data-font="${f.id}">${esc(fp.text || f.n)}</span><small>${esc(f.n)}</small></button>${f.pc ? '' : `<button type="button" class="ico" data-act="fp-love" data-v="${f.id}" aria-pressed="${loved().includes(f.id)}" aria-label="Keep ${esc(f.n)} in my favorites">${icon('heart')}</button>`}${f.own ? `<button type="button" class="link small" data-act="fp-gone" data-v="${f.id}">Remove</button>` : ''}</li>`;
function fontShow(keep) {
  const d = $('#fonts'), l = fontList(), ul = $('.font-grid', d); fp.eye?.disconnect(); $$('[data-act="fp-kind"]', d).forEach(b => b.setAttribute('aria-pressed', !fp.find && b.dataset.v === fp.kind));
  ul.innerHTML = l.map(fontCard).join(''); $('.font-none', d).hidden = !!l.length; $('.font-none', d).textContent = fp.find ? 'Nothing by that name. Try a word like “script” or “western”.' : { love: 'Press the heart next to a style and it stays here.', last: 'Styles you use show up here.', own: 'Fonts you add show up here.' }[fp.kind] || ''; if (!keep) ul.scrollTop = 0;
  /* a style only loads when it scrolls into view */
  fp.eye = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; fp.eye.unobserve(e.target); const el = e.target, id = el.dataset.font; showFont(id).then(() => { el.style.fontFamily = `"${fontFamily(id)}"`; el.classList.add('on'); }).catch(() => el.classList.add('on')); }), { root: ul, rootMargin: '250px' }); $$('.sample', ul).forEach(s => fp.eye.observe(s));
}
function pickFont({ now = '', text = '' } = {}) {
  let d = $('#fonts'); if (!d) { d = document.createElement('dialog'); d.id = 'fonts'; d.className = 'font-box'; d.setAttribute('aria-labelledby', 'fonts-title'); document.body.append(d); }
  fp = { now, text, find: '', kind: 'all', won: null };
  d.innerHTML = `<header><h2 id="fonts-title">Pick your lettering</h2><button class="ico" data-act="close" aria-label="Close">${icon('close')}</button></header><div class="font-top"><label class="field">Try it with<input data-in="fp-text" maxlength="24" value="${esc(text)}" placeholder="Type a name" autocomplete="off" spellcheck="false"></label><label class="field">Find one<input type="search" data-in="fp-find" placeholder="Script, western, Lobster…" autocomplete="off" spellcheck="false"></label></div>
    <div class="chips tight font-kinds" role="group" aria-label="Kinds of lettering">${[['all', 'All'], ['love', 'Favorites'], ['last', 'Used lately'], ...((S.myFonts || []).length ? [['own', 'My fonts']] : []), ...Object.entries(LETTER_KINDS)].map(([k, n]) => `<button type="button" class="chip" data-act="fp-kind" data-v="${k}">${n}</button>`).join('')}</div>
    <ul class="font-grid" tabindex="-1"></ul><p class="font-none" hidden></p>${S.maker ? `<footer><p>The styles that come with the site are fine to use on things you sell.</p><span class="font-mine">${canPC() ? `<button type="button" class="btn btn-line btn-small" data-act="fp-pc">Use my computer’s fonts</button>` : ''}<label class="btn btn-line btn-small">${icon('plus')} Add font files<input class="sr" type="file" multiple accept=".ttf,.otf,.ttc,.woff,.zip,font/ttf,font/otf,font/woff,application/zip" data-in="fp-add"></label></span></footer>` : ''}`;
  d.showModal(); fontShow(); if (S.maker && canPC()) { if (PC.size) pcChip(); else navigator.permissions?.query({ name: 'local-fonts' }).then(async p => { if (p.state === 'granted' && await listPC()) pcChip(); }).catch(() => {}); } return new Promise(done => { d.onclose = () => { fp.eye?.disconnect(); clearTimeout(fp.t); done(fp.won); }; });
}
const pcChip = () => { if (!$('[data-act="fp-kind"][data-v="pc"]')) $('[data-act="fp-kind"][data-v="last"]')?.insertAdjacentHTML('afterend', '<button type="button" class="chip" data-act="fp-kind" data-v="pc">My computer</button>'); };
Object.assign(ACT, {
  'fp-pc': async el => { el.classList.add('busy'); let n = 0, no; try { n = await listPC(); } catch (e) { no = e; } el.classList.remove('busy'); if (!n) return toast(no?.name === 'SecurityError' ? 'Your browser stopped that. Use “Add font files” instead.' : 'Your browser didn’t share any fonts. Click the little icon at the left of the web address, turn on Fonts, then try again.'); pcChip(); fp.kind = 'pc'; fp.find = ''; $('[data-in="fp-find"]').value = ''; fontShow(); $('[data-act="fp-kind"][data-v="pc"]').scrollIntoView({ block: 'nearest', inline: 'center' }); toast(`Found ${plural(n, 'font')}. Pick any one and it’s kept in this browser.`); },
  'fp-kind': el => { fp.kind = el.dataset.v; fp.find = ''; $('[data-in="fp-find"]').value = ''; fontShow(); },
  'fp-love': el => { const id = el.dataset.v, yes = !loved().includes(id); S.favFonts = yes ? [id, ...loved()] : loved().filter(k => k !== id); save(); el.setAttribute('aria-pressed', yes); if (fp.kind === 'love' && !fp.find) fontShow(1); },
  'fp-pick': async el => { let id = el.dataset.v; el.classList.add('busy'); try { if (PC.has(id)) id = await adopt(PC.get(id)); await needFont(id); } catch (e) { console.warn(e); if (PC.has(id)) { el.classList.remove('busy'); return toast('That font won’t open here. Try another one.'); } el.classList.remove('busy'); return toast('That one didn’t load. Check your connection and try again.'); } S.lastFonts = [id, ...(S.lastFonts || []).filter(k => k !== id)].slice(0, 12); save(); fp.won = id; $('#fonts').close(); },
  'fp-gone': async el => { const f = STYLES.get(el.dataset.v); if (!await ask(`Remove ${f.n}?`, 'Anything you made with it switches to the Brush style.', 'Yes, remove it', 'No, keep it')) return; S.myFonts = S.myFonts.filter(x => x.id !== f.id); S.favFonts = loved().filter(k => k !== f.id); S.lastFonts = (S.lastFonts || []).filter(k => k !== f.id); STYLES.delete(f.id); if (GLYPHS) delete GLYPHS[f.id]; await vault.drop('fonts', f.id).catch(() => {}); save(); fontShow(1); }
});
INPUT['fp-text'] = el => { fp.text = el.value; $$('.font-grid .sample').forEach(s => s.textContent = el.value || fontName(s.dataset.font)); };
INPUT['fp-find'] = el => { clearTimeout(fp.t); fp.t = setTimeout(() => { fp.find = el.value; fontShow(); }, 120); };

/* ---------- fonts she bought or downloaded, as they come: a font file, or the zip it was in ---------- */
async function unzip(buf, want = /\.(ttf|otf|ttc|woff)$/i) {
  const v = new DataView(buf), b = new Uint8Array(buf), out = []; let e = b.length - 22; while (e >= 0 && v.getUint32(e, true) !== 0x06054b50) e--; if (e < 0) return out;
  let n = v.getUint16(e + 10, true), p = v.getUint32(e + 16, true); for (; n > 0; n--) { if (v.getUint32(p, true) !== 0x02014b50) break; const way = v.getUint16(p + 10, true), size = v.getUint32(p + 20, true), nl = v.getUint16(p + 28, true), name = new TextDecoder().decode(b.subarray(p + 46, p + 46 + nl)), at = v.getUint32(p + 42, true); p += 46 + nl + v.getUint16(p + 30, true) + v.getUint16(p + 32, true);
    if (!want.test(name) || /__MACOSX|\/\._/.test(name)) continue; const s = at + 30 + v.getUint16(at + 26, true) + v.getUint16(at + 28, true), raw = b.slice(s, s + size); out.push({ name: name.split('/').pop(), data: way === 8 ? await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer() : raw.buffer }); }
  return out;
}
INPUT['fp-add'] = async el => {
  const files = []; let bad = 0, got = 0, have = 0; for (const f of el.files) { const buf = await f.arrayBuffer(); if (/\.zip$/i.test(f.name)) files.push(...await unzip(buf).catch(() => [])); else files.push({ name: f.name, data: buf }); }
  el.value = ''; const m = await import('./graphx-it/letters.js?v=635968').catch(() => null); if (!m) return toast('That didn’t load. Check your connection and try again.');
  for (const f of files) try {
    /* the same font often comes twice, once as TTF and once as OTF */
    const x = m.readFont(f.data), n = f.name.replace(/\.\w+$/, '').replace(/[-_]+/g, ' ').replace(/([a-z])([A-Z])/g, '$1 $2').replace(/\s+regular$/i, '').trim().slice(0, 40) || x.name; if (!x.font.a && !x.font.A) throw Error('no letters'); if ((S.myFonts || []).some(q => q.n === n)) { have++; continue; }
    await ownFont(n, x); got++;
  } catch (e) { console.warn(e); bad++; }
  save(); if (got) { if (!$('[data-act="fp-kind"][data-v="own"]')) $('[data-act="fp-kind"][data-v="last"]').insertAdjacentHTML('afterend', '<button type="button" class="chip" data-act="fp-kind" data-v="own">My fonts</button>'); fp.kind = 'own'; fp.find = ''; fontShow(); }
  toast(got ? `${plural(got, 'font')} added. ${got > 1 ? 'They’re' : 'It’s'} under My fonts.` : have ? 'You already have that one.' : files.length ? 'That file wouldn’t open. Pick the one that ends in .ttf or .otf.' : 'There’s no font in there. Pick a file that ends in .ttf, .otf or .zip.');
};
