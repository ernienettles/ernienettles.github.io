/* Everything she's made, in one file: designs, the pictures in them, and any lettering she added herself.
   It's a short list up front, then the pictures and fonts one after another, so even a big one saves quickly. */
const MARK = 'HGXBOX1\n', enc = new TextEncoder(), dec = new TextDecoder();
const plain = t => Object.assign(Error(t), { plain: t }), okId = id => typeof id === 'string' && /^[\w-]{1,80}$/.test(id), okThumb = t => typeof t === 'string' && /^data:image\/(webp|png|jpeg);base64,[\w+/=]*$/.test(t) ? t : '';

export async function pack(shop) {
  const [D, P, F] = await Promise.all(['projects', 'pictures', 'fonts'].map(b => vault.all(b))), blobs = [], hold = b => { blobs.push(b); return b.size; };
  const pictures = P.filter(p => p.blob).map(({ blob, ...p }) => ({ ...p, type: blob.type, size: hold(blob) })), fonts = F.filter(f => f.data).map(({ data, ...f }) => ({ ...f, size: hold(new Blob([data])) }));
  const head = enc.encode(JSON.stringify({ app: 'heavenly-graphx', at: Date.now(), designs: D, pictures, fonts, ...(shop ? { shop } : {}) })), n = new Uint8Array(4); new DataView(n.buffer).setUint32(0, head.length);
  return { blob: new Blob([MARK, n, head, ...blobs], { type: 'application/octet-stream' }), designs: D.filter(d => d.kind === 'design').length, pictures: pictures.length };
}
/* what's inside, checked before anything is touched. Older copies were plain text with just the shop in them. */
export async function look(file) {
  const no = () => plain('That file isn’t one of your saved copies.'); if (!file?.size) throw no(); let j, at = 0;
  try { if (await file.slice(0, MARK.length).text() === MARK) { const n = new DataView(await file.slice(MARK.length, MARK.length + 4).arrayBuffer()).getUint32(0); at = MARK.length + 4 + n; if (at > file.size) throw 0; j = JSON.parse(dec.decode(await file.slice(MARK.length + 4, at).arrayBuffer())); } else { j = JSON.parse(await file.text()); j = { app: j.app, at: j.at, shop: j.data }; } } catch { throw no(); }
  if (j.app !== 'heavenly-graphx') throw no(); const list = v => (Array.isArray(v) ? v : []).filter(q => q && okId(q.id)), cut = q => { const b = file.slice(at, at += q.size); return b; };
  const pictures = (j.pictures || []).map(({ size, type, ...p }) => ({ ...p, thumb: okThumb(p.thumb), blob: new Blob([cut({ size })], { type }) })), fonts = (j.fonts || []).map(({ size, ...f }) => ({ ...f, blob: cut({ size }) })); if (at > file.size) throw plain('Part of that file is missing. Copy it over again, then try once more.');
  const s = j.shop; return { at: +j.at || Date.now(), designs: list(j.designs).map(d => ({ ...d, thumb: okThumb(d.thumb) })), pictures: list(pictures), fonts: list(fonts), shop: Array.isArray(s?.products) && Array.isArray(s.orders) && s.settings ? s : null };
}
/* adds what isn't here yet. Nothing she already has on this computer is changed or replaced. */
export async function addIn(b) {
  const have = async box => new Map((await vault.all(box)).map(q => [q.id, q])), [D, P, F] = await Promise.all(['projects', 'pictures', 'fonts'].map(have)), swap = {}, out = { added: 0, same: 0, both: 0 };
  try {
    for (const f of b.fonts) { const same = (S.myFonts || []).find(q => q.n === f.n && F.has(q.id)); if (same) { swap[f.id] = same.id; continue; } if (!F.has(f.id)) await vault.put('fonts', { id: f.id, n: f.n, data: await f.blob.arrayBuffer() }); if (!(S.myFonts ||= []).some(q => q.id === f.id)) S.myFonts.unshift({ id: f.id, n: String(f.n || 'My font').slice(0, 40) }); STYLES.set(f.id, { id: f.id, n: f.n, own: 1 }); }
    for (const p of b.pictures) if (!P.has(p.id)) await vault.put('pictures', p);
    for (const d of b.designs) { if (d.kind === 'versions') { for (const v of d.list || []) for (const i of v.items || []) if (swap[i.font]) i.font = swap[i.font]; if (!D.has(d.id)) await vault.put('projects', d); continue; } for (const i of d.items || []) if (swap[i.font]) i.font = swap[i.font]; const mine = D.get(d.id); if (!mine) { await vault.put('projects', d); if (d.kind === 'template') out.temps = (out.temps || 0) + 1; else out.added++; } else if (mine.at === d.at || JSON.stringify(mine.items) === JSON.stringify(d.items)) out.same++; else { const twin = [...D.values()].some(q => q.was === `${d.id}.${d.at}`); if (twin) { out.same++; continue; } await vault.put('projects', { ...d, id: uid('design'), was: `${d.id}.${d.at}`, name: `${d.name || 'My design'} (from the file)`.slice(0, 60) }); out.both++; } }
  } catch (e) { throw plain(/quota/i.test(e?.name + e?.message) ? 'This browser is out of room, so only some of it came over. Remove some old pictures, then open the file again.' : 'This browser won’t let the pictures save. If you’re in a private window, open the site in a regular one.'); } finally { save(); }
  return out;
}
export const told = o => [o.added && `${plural(o.added, 'design')} added.`, o.temps && `${plural(o.temps, 'template')} added.`, o.both && `${plural(o.both, 'design')} had changes in both places, so you have both.`, o.same && !o.added && !o.both && 'You already have everything in that file.'].filter(Boolean).join(' ') || 'There weren’t any designs in that file.';
