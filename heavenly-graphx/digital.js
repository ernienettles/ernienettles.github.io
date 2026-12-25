'use strict';
/* Selling designs as files people download. Loads after names.js.
   A listing keeps the designs themselves (words and shapes, never photos), and the PNG and SVG are made fresh when somebody downloads them. */

const FILE_TERMS = 'You can use these files for yourself, and for finished things you make and sell, like signs, shirts and tags.\n\nPlease don’t sell, share or give away the files themselves, even if you’ve changed them a little.';
const fileTerms = () => S.settings.fileTerms || FILE_TERMS, fileInches = d => `${+(d.w / d.dpi).toFixed(1)} × ${+(d.h / d.dpi).toFixed(1)} inches`, soldFiles = () => S.products.filter(p => p.files?.length);
const slimFile = d => { const small = v => typeof v === 'number' ? Math.round(v * 1000) / 1000 : Array.isArray(v) ? v.map(small) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).filter(([, q]) => q !== undefined).map(([k, q]) => [k, small(q)])) : v; const { w, h, dpi = 300, bg = 'none', bgk, items, name } = d; return small({ name: String(name || 'Design').slice(0, 60), w, h, dpi, bg, ...(bgk ? { bgk } : {}), items: items.filter(i => !i.hide).map(({ id, g, lock, ...i }, n) => ({ id: 'f' + n, ...i })) }); };
/* what's wrong with a design, in plain words, or nothing if it can be sold */
const fileNo = d => !d?.items?.length ? 'There’s nothing on that design yet.' : d.items.some(i => i.t === 'pic' && !i.hide) || (d.bg && typeof d.bg === 'object') ? 'That design has a photo or picture in it. Files you sell need to be all words and shapes, so take the picture out first.' : '';
/* true if everything still fits in this browser with the change made */
function roomFor() { try { localStorage.setItem(KEY, JSON.stringify(S)); return true; } catch { return false; } }
async function fileTools(files) { const [m, D] = await Promise.all([load3d(), import('./editor/draw.js')]); GLYPHS = m.fonts; D.setKit(m); await needFonts(files); return D; }

/* the picture shoppers see: the design on a soft background, marked so the picture isn't the file */
async function filePeek(files) {
  const D = await fileTools(files), N = 1000, c = newCanvas(N, N), x = c.getContext('2d'), show = files.slice(0, 9), cols = Math.ceil(Math.sqrt(show.length)), rows = Math.ceil(show.length / cols), gap = 40, W = (N - gap * (cols + 1)) / cols, H = (N - gap * (rows + 1)) / rows; x.fillStyle = '#F3EDE6'; x.fillRect(0, 0, N, N); x.imageSmoothingQuality = 'high';
  show.forEach((d, i) => { const r = i / cols | 0, last = r === rows - 1 ? show.length - r * cols : cols, k = Math.min(W / d.w, H / d.h) * (show.length > 1 ? 1 : .94), q = D.render(d, k), left = (N - last * W - (last - 1) * gap) / 2; x.drawImage(q, left + i % cols * (W + gap) + (W - q.width) / 2, gap + r * (H + gap) + (H - q.height) / 2); });
  x.save(); x.translate(N / 2, N / 2); x.rotate(-.46); x.textAlign = 'center'; x.font = '700 34px Mulish, sans-serif'; x.fillStyle = 'rgba(255,255,255,.5)'; x.strokeStyle = 'rgba(70,60,50,.2)'; x.lineWidth = 1.5; for (let r = -4; r <= 4; r++) for (let q = -3; q <= 3; q++) { const X = q * 290 + (r % 2 ? 145 : 0), Y = r * 165; x.fillText('Preview', X, Y); x.strokeText('Preview', X, Y); } x.restore();
  const u = c.toDataURL('image/webp', .84); return u.startsWith('data:image/webp') ? u : c.toDataURL('image/jpeg', .84);
}

/* hand over one design or a pack from the editor. Gives back true if it's ready to finish. */
async function sellFiles({ name = '', designs = [] } = {}) {
  if (!designs.length) { toast('Pick a design first.'); return false; } if (designs.length > 30) { toast('A pack can have up to 30 designs. Make it two packs.'); return false; }
  const no = designs.map(fileNo).find(Boolean); if (no) { toast(no); return false; }
  const files = designs.map(slimFile), was = S.fileDraft; let img; try { img = await filePeek(files); } catch (e) { console.error(e); toast('The preview couldn’t be made. Check your connection and try again.'); return false; }
  S.fileDraft = { name: String(name || files[0].name).slice(0, 60), files, img }; if (!roomFor()) { S.fileDraft = was; toast('This browser is out of room for that many. Try a smaller pack, or remove a few photos from your shop.'); return false; }
  if (location.hash === '#/owner/files') render(); else go('owner/files'); return true;
}

/* ---------- her screen ---------- */
const whatsIn = f => `${f.length === 1 ? 'One design' : `${f.length} designs`}, each as two files: a PNG picture${f.every(d => !d.bg || d.bg === 'none') ? ' with a blank background' : ''}, and an SVG for a laser or cutting machine. The lettering is already turned into shapes, so no fonts are needed.`;
const fileForm = (x, id = '') => { const own = fontsIn(x.files).filter(k => STYLES.get(k)?.own); return `<form data-form="own-files" data-id="${id}" class="dig-form"><div class="dig-peek"><img src="${x.img}" alt="How it looks in your shop" width="1000" height="1000"><p>This is the picture shoppers see. It says “Preview” so nobody can just copy it.</p></div><div>
  ${big('What is it called?', 'name', x.name, 'required maxlength="60"')}${cash('How much is it?', 'price', x.price ?? '')}<div class="own-field"><span>What people get</span><p>${whatsIn(x.files)}</p>${x.files.length > 1 ? `<details class="dig-names"><summary>See all ${x.files.length}</summary><ul>${x.files.map(d => `<li>${esc(d.name)}</li>`).join('')}</ul></details>` : ''}</div>
  ${bigText('Tell people about it (optional)', 'desc', x.desc || '', 3, 'What would somebody make with it?', 'maxlength="600"')}${bigText('How they can use it', 'terms', x.terms || fileTerms(), 7, `This goes in the download too. Change anything you want${id ? '.' : ', and it’ll be here next time.'}`, 'required maxlength="1500"')}${own.length ? `<p class="own-tip">This uses a font you added yourself (${esc(own.map(fontName).join(', '))}). Check that its license lets you sell files made with it.</p>` : ''}
  <div class="own-savebar"><button class="btn">${id ? 'Save my changes' : 'Put it in my shop'}</button></div></div></form>`; };
OWN_VIEWS.files = id => {
  const p = id && prod(id); if (p?.files) return shell(esc(p.name), fileForm(p, p.id) + `<button class="link danger" data-act="own-remove" data-id="${p.id}">Take it out of my shop for good</button>`);
  const d = S.fileDraft, mine = soldFiles();
  return shell('My design files', `${d ? `<h2>Finish this one</h2>${fileForm(d)}<button class="link danger" data-act="dig-toss">Don’t sell this one</button><hr>` : ''}<h2>Files in my shop</h2>${mine.length ? `<ul class="own-items">${mine.map(p => `<li><img src="${p.img}" alt="" width="96" height="96"><span><b>${esc(p.name)}</b>${money(p.price)}, ${plural(p.files.length, 'design')}${p.hidden ? ', hidden' : ''}</span><a class="btn btn-line" href="#/owner/files/${p.id}" aria-label="Change ${esc(p.name)}">Change</a></li>`).join('')}</ul>` : '<p>Nothing yet. Open a design in the picture editor, press “Put it on my site”, and pick the choice to sell it as a file.</p>'}<p><a class="btn btn-line" href="#/owner/pictures">${icon('plus')} Make a design to sell</a></p>`, 'People pay, download the design, and make it on their own machine. There’s nothing for you to make or mail.');
};
ACT['dig-toss'] = async () => { if (!await ask('Don’t sell this one?', 'Your design stays in the picture editor. It just won’t be listed.', 'Take it off this page', 'Keep it here')) return; dirty = false; S.fileDraft = null; save(); render(true); };
FORM['own-files'] = f => {
  const v = Object.fromEntries(new FormData(f)), before = copy(S), old = prod(f.dataset.id), d = S.fileDraft, set = { name: v.name.trim(), price: num(v.price), desc: v.desc.trim(), terms: v.terms.trim() }; if (!set.name) return toast('Give it a name first.'); let p = old;
  if (old) { Object.assign(old, set, { alt: set.name }); if (old.price !== before.products.find(q => q.id === old.id).price) old.tbd = 0; } else { if (!d) return; p = { id: uid('file'), cat: S.categories.some(c => c.id === 'laser-files') ? 'laser-files' : S.categories[0].id, digital: 1, featured: 1, stock: 1, img: d.img, alt: set.name, files: d.files, ...set }; S.products.unshift(p); S.fileDraft = null; if (set.terms !== FILE_TERMS) S.settings.fileTerms = set.terms; else delete S.settings.fileTerms; }
  if (!roomFor()) { S = before; return toast('This browser is out of room. Remove a few photos from your shop, then try again.'); } keep(before, old ? `${p.name} is saved` : `${p.name} is for sale`, p.hidden ? '' : 'product/' + p.id);
};
HOWTO.files = ['Make a design in the picture editor, or open one from the ready-made ones.', 'Press “Put it on my site” and choose to sell it as a file.', 'Give it a name and a price here, then press “Put it in my shop”.', 'When somebody buys it, they download the PNG and SVG themselves.'];
MORE_WORDS.files = 'digital download svg png sell laser cut file pack bundle license';

/* ---------- what shoppers see ---------- */
PAGES.product = (was => id => {
  const p = prod(id), h = was(id); if (!p?.files || p.hidden) return h; const n = p.files.length, sizes = [...new Set(p.files.map(fileInches))];
  return h.replace('The file is for your own projects.', 'It’s one zip file with everything in it.').replace('<div class="accs">', () => `<div class="accs">${acc('What’s in it', `<p>${whatsIn(p.files)}</p><p>${sizes.length > 2 ? 'They come in a few sizes, and you can make them bigger or smaller.' : `${n > 1 ? 'They’re' : 'It’s'} ${sizes.join(' and ')}, and you can make ${n > 1 ? 'them' : 'it'} bigger or smaller.`}</p>${n > 1 ? `<ul class="dig-list">${p.files.map(d => `<li>${esc(d.name)}</li>`).join('')}</ul>` : ''}<p>The picture says “Preview”. Your files won’t.</p>`, 1)}${acc('How you can use it', paras(p.terms || fileTerms()))}`);
})(PAGES.product);

/* orders remember what was bought. A small copy goes along, so it can be downloaded even after it leaves the shop. */
const filesOf = i => i.files || prod(i.id)?.files, fileItems = o => (o?.items || []).filter(i => filesOf(i));
FORM.order = (was => f => {
  const top = S.orders[0]?.no; was(f); const o = S.orders[0]; if (!o || o.no === top) return; const l = o.items.filter(i => prod(i.id)?.files); if (!l.length) return;
  for (const i of l) { const p = prod(i.id); i.note ||= 'Download, nothing to make'; if (JSON.stringify(p.files).length < 20000) { i.files = copy(p.files); i.terms = p.terms; } } if (!roomFor()) { l.forEach(i => { delete i.files; delete i.terms; }); save(); }
})(FORM.order);
PAGES.thanks = (was => no => { const o = S.orders.find(q => q.no === +no), h = was(no); return fileItems(o).length ? h.replace('<div class="row">', () => `<div class="dig-get"><h2>Your files are ready</h2><p>This was a practice order, so nothing was charged. On the real shop the link comes by email too. You can try the download right here.</p><button class="btn" data-act="dig-get" data-no="${o.no}">${icon('down')} Download your files</button></div><div class="row">`) : h; })(PAGES.thanks);
PAGES.account = (was => a => { let h = was(a); for (const o of S.orders) { const l = fileItems(o), at = h.indexOf(`<li><b>Order ${o.no}</b>`); if (!l.length || at < 0) continue; const end = h.indexOf('</li>', at); let li = h.slice(at, end); if (l.length === o.items.length) li = li.replace('<span>Being made</span>', '<span>Ready</span>'); h = `${h.slice(0, at)}${li}<button class="link dig-again" data-act="dig-get" data-no="${o.no}">Download files</button>${h.slice(end)}`; } return h; })(PAGES.account);
ACT['dig-get'] = async el => {
  const o = S.orders.find(q => q.no === +el.dataset.no), l = fileItems(o); if (!l.length) return toast('Those files aren’t in the shop anymore. Send a message and we’ll get them to you.'); const say = el.innerHTML; el.disabled = true;
  try { const n = l.reduce((a, i) => a + filesOf(i).length, 0); let at = 0; el.textContent = 'Getting your files ready…'; for (const i of l) saveFile(await fileZip({ name: i.name, files: filesOf(i), terms: i.terms || prod(i.id)?.terms || fileTerms() }, () => { el.textContent = `Getting ${++at} of ${n} ready…`; }), `${slugOf(i.name)}.zip`); toast('Saved to your downloads.'); } catch (e) { console.error(e); toast('The files couldn’t be made. Check your connection and try again.'); } el.disabled = false; el.innerHTML = say;
};

/* ---------- one zip with everything in it ---------- */
async function fileZip({ name, files, terms }, tick) {
  await fileTools(files); const { designFiles } = await import('./editor/svg.js'), out = [], used = {}, enc = new TextEncoder();
  for (const d of files) { tick?.(); const base = slugOf(d.name) || 'design', k = used[base] = (used[base] || 0) + 1, n = k > 1 ? `${base}-${k}` : base, f = await designFiles(d); out.push([`${n}.png`, new Uint8Array(await f.png.arrayBuffer())], [`${n}.svg`, enc.encode(f.svg)]); await new Promise(r => setTimeout(r)); }
  out.push(['How you can use these.txt', enc.encode(`${name}\r\nFrom Heavenly GraphX\r\n\r\n${terms.replace(/\r?\n/g, '\r\n')}\r\n\r\nThe PNG is the picture. The SVG is for a laser or cutting machine.\r\n`)]); return zipUp(out);
}
/* the plainest kind of zip: files one after another, not squeezed (PNGs already are) */
function zipUp(files) {
  const T = zipUp.t ||= Uint32Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xEDB88320 ^ n >>> 1 : n >>> 1; return n >>> 0; }), now = new Date(), time = now.getHours() << 11 | now.getMinutes() << 5 | now.getSeconds() >> 1, day = now.getFullYear() - 1980 << 9 | now.getMonth() + 1 << 5 | now.getDate(), parts = [], end = []; let at = 0, dir = 0;
  for (const [name, b] of files) { let c = -1; for (const v of b) c = T[(c ^ v) & 255] ^ c >>> 8; c = ~c >>> 0; const n = new TextEncoder().encode(name), make = (len, sig, o) => { const h = new Uint8Array(len + n.length), v = new DataView(h.buffer); v.setUint32(0, sig, true); let p = 4; if (o) { v.setUint16(p, 20, true); p += 2; } for (const q of [20, 0x800, 0, time, day]) { v.setUint16(p, q, true); p += 2; } v.setUint32(p, c, true); v.setUint32(p + 4, b.length, true); v.setUint32(p + 8, b.length, true); v.setUint16(p + 12, n.length, true); if (o) v.setUint32(42, at, true); h.set(n, len); return h; };
    const a = make(30, 0x04034b50), z = make(46, 0x02014b50, 1); parts.push(a, b); end.push(z); dir += z.length; at += a.length + b.length; }
  const e = new DataView(new ArrayBuffer(22)); e.setUint32(0, 0x06054b50, true); e.setUint16(8, files.length, true); e.setUint16(10, files.length, true); e.setUint32(12, dir, true); e.setUint32(16, at, true); return new Blob([...parts, ...end, e.buffer], { type: 'application/zip' });
}
