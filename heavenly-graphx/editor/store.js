/* Where her designs and pictures live: in this browser, in its own storage that has room for big files. */
import { pics, sheet, forget } from './draw.js';
export const BIG = 3400, MOST = 10e6;
const say = (m, plain) => Object.assign(Error(m), { plain: plain || m }), blobOf = (c, type, q) => new Promise((ok, no) => c.toBlob(b => b ? ok(b) : no(say('blob', 'That picture is too big for this browser.')), type, q));
const isAlpha = c => { const k = Math.min(1, 160 / Math.max(c.width, c.height)), s = sheet(c.width * k, c.height * k), x = s.getContext('2d'); x.drawImage(c, 0, 0, s.width, s.height); const d = x.getImageData(0, 0, s.width, s.height).data; for (let i = 3; i < d.length; i += 4) if (d[i] < 250) return true; return false; };
const thumbOf = c => { const k = Math.min(1, 260 / Math.max(c.width, c.height)), s = sheet(c.width * k, c.height * k), x = s.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(c, 0, 0, s.width, s.height); return s.toDataURL('image/webp', .8); };
async function decode(blob) { try { return await createImageBitmap(blob, { imageOrientation: 'from-image' }); } catch { const u = URL.createObjectURL(blob), im = new Image(); try { im.src = u; await im.decode(); if (!im.naturalWidth) throw 0; return im; } finally { setTimeout(() => URL.revokeObjectURL(u), 2000); } } }
/* a file she picked, dropped or pasted. Turns it the right way up and keeps it to a size any computer can handle. */
export async function takeIn(file, name = file.name || 'Picture') {
  const type = file.type || '', ext = (name.match(/\.(\w+)$/)?.[1] || '').toLowerCase(); if (!file.size) throw say('empty', `${name} is empty. Try saving it again.`); if (type === 'application/pdf' || ext === 'pdf') throw say('pdf', 'That’s a PDF. Save it as a picture first (a screenshot works), then add it.'); if (/^(psd|ai|eps|studio3?|cdr|zip)$/.test(ext)) throw say('kind', `This can’t open .${ext} files. Save it as a PNG or SVG first, then add it.`); if (file.size > 150e6) throw say('huge', 'That file is over 150 MB. Save a smaller copy and try again.');
  let im; try { if (type === 'image/svg+xml' || ext === 'svg') { let t = await file.text(); const doc = new DOMParser().parseFromString(t, 'image/svg+xml'), s = doc.documentElement; if (s.nodeName !== 'svg') throw 0; const v = (s.getAttribute('viewBox') || '').split(/[\s,]+/).map(Number), w = parseFloat(s.getAttribute('width')) || v[2] || 1000, h = parseFloat(s.getAttribute('height')) || v[3] || 1000, k = 2000 / Math.max(w, h); if (v.length < 4) s.setAttribute('viewBox', `0 0 ${w} ${h}`); s.setAttribute('width', w * k); s.setAttribute('height', h * k); t = new XMLSerializer().serializeToString(doc); const u = URL.createObjectURL(new Blob([t], { type: 'image/svg+xml' })), q = new Image(); q.src = u; await q.decode(); im = sheet(w * k, h * k); im.getContext('2d').drawImage(q, 0, 0, im.width, im.height); URL.revokeObjectURL(u); } else im = await decode(file); }
  catch { throw say('open', /hei[cf]/.test(type + ext) ? 'This browser can’t open iPhone HEIC photos. On the iPhone, go to Settings, Camera, Formats and pick “Most Compatible”, or text the photo to yourself first.' : `${name} wouldn’t open. It may not be a picture, or it may be damaged. JPG and PNG work best.`); }
  const W = im.naturalWidth || im.width, H = im.naturalHeight || im.height; if (W < 2 || H < 2) throw say('tiny', 'That picture is too small to use.'); const k = Math.min(1, BIG / Math.max(W, H), Math.sqrt(MOST / (W * H))), c = sheet(W * k, H * k), x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(im, 0, 0, c.width, c.height); try { x.getImageData(0, 0, 1, 1); } catch { throw say('read', 'This browser wouldn’t let the picture load. Save a copy and add that.'); }
  const keepIt = k === 1 && /^image\/(png|webp)$/.test(type) && file.size < 8e6; return keepPic(c, { name: name.replace(/\.\w+$/, '').slice(0, 60) || 'Picture', small: k < 1, blob: keepIt ? file : null });
}
export async function keepPic(c, { name = 'Picture', from, small, blob } = {}) {
  const a = isAlpha(c); blob ||= await blobOf(c, a ? 'image/png' : 'image/jpeg', .93); const p = { id: 'pic-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), name, blob, w: c.width, h: c.height, at: Date.now(), thumb: thumbOf(c), from: from || '', cut: from ? 1 : 0 }; await put('pictures', p); pics.set(p.id, { bmp: c, w: c.width, h: c.height, from: p.from }); return { ...p, small };
}
async function put(box, v) { try { await vault.put(box, v); } catch (e) { throw say('full', /quota/i.test(e?.name + e?.message) ? 'This browser is out of room. Remove some old pictures or designs, then try again.' : 'This browser won’t let the editor save. If you’re in a private window, open the site in a regular one.'); } }
const waits = new Map();
/* open a picture by its number, or 'site:img/…' for one that comes with the shop */
export function need(id) {
  if (!id || pics.has(id)) return Promise.resolve(pics.get(id)); if (waits.has(id)) return waits.get(id);
  const p = (async () => { let bmp, from = ''; if (id.startsWith('site:')) { const im = new Image(); im.src = id.slice(5); await im.decode(); bmp = sheet(im.naturalWidth, im.naturalHeight); bmp.getContext('2d').drawImage(im, 0, 0); } else { const r = await vault.get('pictures', id); if (!r) throw Error('gone'); const im = await decode(r.blob); bmp = sheet(r.w, r.h); bmp.getContext('2d').drawImage(im, 0, 0, r.w, r.h); from = r.from; } const v = { bmp, w: bmp.width, h: bmp.height, from }; pics.set(id, v); return v; })().finally(() => waits.delete(id)); waits.set(id, p); return p;
}
export const usedIn = d => [...new Set([d.bg?.src, ...d.items.map(i => i.src)].filter(Boolean))];
export const needAll = d => Promise.all([...usedIn(d).map(id => need(id).catch(() => null)), needFonts(d.items.filter(i => i.t === 'text'))]);
/* let go of pictures nobody is looking at, so a long afternoon of designing doesn't fill the computer's memory */
export const tidy = keep => { for (const id of pics.keys()) if (!keep.has(id)) { pics.delete(id); forget(id); } };

/* ---- designs ---- */
const SAFE = 'heavenly-graphx-editor'; /* a second copy of the newest change, for when the tab is closed mid-save */
export const jot = d => { try { localStorage.setItem(SAFE, JSON.stringify(d)); } catch { try { localStorage.removeItem(SAFE); } catch { } } };
export const saveDesign = async (d, thumb) => { await put('projects', { ...d, kind: 'design', thumb }); };
export async function openDesign(id) { let d = await vault.get('projects', id); try { const j = JSON.parse(localStorage.getItem(SAFE)); if (j?.id === id && (!d || j.at > d.at)) d = { ...d, ...j }; } catch { } return d ? mend(d) : null; }
export const designs = async () => (await vault.all('projects')).filter(d => d.kind === 'design').sort((a, b) => b.at - a.at);
/* a damaged or half-saved design still opens: anything that makes no sense is fixed or left out */
export function mend(d) {
  const n = (v, a, lo = -1e5, hi = 1e5) => Number.isFinite(+v) && v !== null && v !== '' ? Math.min(hi, Math.max(lo, +v)) : a, seen = new Set(); d.w = n(d.w, 1080, 40, 9000); d.h = n(d.h, 1080, 40, 9000); d.dpi = n(d.dpi, 96, 30, 1200); d.name = String(d.name || 'My design').slice(0, 60); d.items = (Array.isArray(d.items) ? d.items : []).filter(i => i && ['pic', 'text', 'shape', 'draw'].includes(i.t)).slice(0, 400);
  for (const i of d.items) { if (!i.id || seen.has(i.id)) i.id = 'i' + Math.random().toString(36).slice(2, 9); seen.add(i.id); i.x = n(i.x, d.w / 2); i.y = n(i.y, d.h / 2); i.w = n(i.w, 100, 1, 30000); i.h = n(i.h, 100, 1, 30000); i.r = n(i.r, 0); if (i.t === 'text') { i.text = String(i.text ?? ''); i.size = n(i.size, 60, 2, 6000); if (!STYLES.has(i.font)) i.font = 'brush'; } if (i.crop) { const c = i.crop; c.w = n(c.w, 1, .005, 1); c.h = n(c.h, 1, .005, 1); c.x = n(c.x, 0, 0, 1 - c.w); c.y = n(c.y, 0, 0, 1 - c.h); } if (i.t === 'draw' && !i.d) i.d = 'M0 0'; } return d;
}
