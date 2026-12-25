/* Two files for every design, to print first and then cut. The picture is exactly as big as the cut lines around it,
   so centering one on the other lines them up. Sizes are in millimeters. */
import CL from 'clipper-lib';
import { front, woodTile } from './textures.js';
import { boardParts } from './board.js';
import { K, clipParts } from './studio.js';

/* how much the color printer reaches in one go */
const BED = [300, 284], GAP = 4, BLEED = .6, f = n => +n.toFixed(2);
const sheet = m => ['metal', 'glitter', 'acrylic'].includes(m.k); /* cut out of its own material, so there's nothing to print */

/* parts: { n: name, f: finish, l: outlines, g: where other pieces get glued, tile: how big the pattern is } */
function lay(parts, k) {
  const groups = new Map(), box = l => { let a = 1e12, b = -1e12, c = 1e12, d = -1e12; for (const p of l) for (const q of p) { a = Math.min(a, q.X); b = Math.max(b, q.X); c = Math.min(c, q.Y); d = Math.max(d, q.Y); } return [a / K, b / K, c / K, d / K]; };
  for (const p of parts) { const o = box(p.l), at = { ...p, o, w: (o[1] - o[0]) * k, h: (o[3] - o[2]) * k }, id = sheet(p.f) ? p.f.n : ''; if (!groups.has(id)) groups.set(id, []); groups.get(id).push(at); }
  const out = []; for (const [mat, list] of groups) {
    const W = Math.max(BED[0], ...list.map(p => p.w)), H = Math.max(BED[1], ...list.map(p => p.h)); let s = null, x = 0, y = 0, row = 0; const open = () => { s = { mat, parts: [], w: 0, h: 0 }; out.push(s); x = y = row = 0; }; open();
    for (const p of list) { if (x && x + p.w > W + .01) { x = 0; y += row + GAP; row = 0; } if (y && y + p.h > H + .01) open(); s.parts.push({ ...p, x, y }); s.w = Math.max(s.w, x + p.w); s.h = Math.max(s.h, y + p.h); x += p.w + GAP; row = Math.max(row, p.h); }
  } return out;
}
const lines = (l, p, k) => l.map(o => 'M' + o.map(q => `${f((q.X / K - p.o[0]) * k + p.x)} ${f((p.o[3] - q.Y / K) * k + p.y)}`).join('L') + 'Z').join('');
const svg = (s, k, glue) => `<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" width="${f(s.w)}mm" height="${f(s.h)}mm" viewBox="0 0 ${f(s.w)} ${f(s.h)}">\n${s.parts.map(p => { const n = p.n.replace(/[&<>"]/g, ''); return `<g id="${n.replace(/[^\w]+/g, '-')}"><title>${n}</title>${glue && p.g?.length ? `<path fill="none" stroke="#0000FF" stroke-width="0.1" d="${lines(p.g, p, k)}"/>` : ''}<path fill="none" stroke="#FF0000" stroke-width="0.1" d="${lines(p.l, p, k)}"/></g>\n`; }).join('')}</svg>\n`;
function picture(s, k) {
  const z = Math.min(300 / 25.4, 9000 / Math.max(s.w, s.h), Math.sqrt(4e7 / (s.w * s.h))), c = document.createElement('canvas'); c.width = Math.round(s.w * z); c.height = Math.round(s.h * z); const x = c.getContext('2d'); let any = false; x.scale(c.width / s.w, c.height / s.h); x.lineJoin = 'round';
  for (const p of s.parts) {
    const F = p.f, plain = F.k === 'wood' && !F.dark; if (!plain) { any = true; let ink = F.c; const pic = F.k === 'pattern' ? front(F.p).color : F.k === 'wood' ? woodTile('walnut') : null;
      if (pic) { const [tx, ty] = p.tile || (F.k === 'wood' ? [6, 3] : [9.7, 3.1]); ink = x.createPattern(pic, 'repeat'); ink.setTransform(new DOMMatrix([tx * k / pic.width, 0, 0, ty * k / pic.height, p.x + (-tx / 2 - p.o[0]) * k, p.y + (p.o[3] - ty / 2) * k])); }
      const d = new Path2D(lines(p.l, p, k)); x.fillStyle = x.strokeStyle = ink; x.lineWidth = BLEED * 2; x.fill(d, 'evenodd'); x.stroke(d); }
    if (p.g?.length) { any = true; x.strokeStyle = '#8A7A6C'; x.lineWidth = .25; x.stroke(new Path2D(lines(p.g, p, k))); } /* covered up once the piece is glued on */
  } return any ? { canvas: c, dpi: c.width / s.w * 25.4 } : null;
}
/* kits are for painting by hand, so they only get cut lines */
const files = (parts, k, kit) => lay(parts, k).map(s => ({ w: f(s.w), h: f(s.h), mat: s.mat, big: !s.mat && !kit && (s.w > BED[0] + 1 || s.h > BED[1] + 1), svg: svg(s, k, kit), print: () => s.mat || kit ? null : picture(s, k) }));
export const boardSheets = (d, lib) => { const { parts, k } = boardParts(d, lib); return files(parts, k, d.kit); };
export const clipSheets = (d, fonts, mm, table) => { const { parts, k } = clipParts(d, fonts, mm, table); return files(parts, k); };
