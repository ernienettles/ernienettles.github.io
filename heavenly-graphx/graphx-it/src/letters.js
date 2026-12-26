/* Turns a font file into the outlines the tools draw and cut with: 1000 units tall, one shape per character. */
import { parse } from 'opentype.js';
const r = n => Math.round(n * 10) / 10;
/* some computer fonts come several to a file. Lift out the one she picked. */
function single(buf, ps) {
  const v = new DataView(buf); if (v.getUint32(0) !== 0x74746366) return buf; const n = v.getUint32(8); let first;
  for (let i = 0; i < n; i++) { const o = v.getUint32(12 + i * 4), t = v.getUint16(o + 4), rows = []; let size = 12 + t * 16; for (let k = 0; k < t; k++) { const p = o + 12 + k * 16, len = v.getUint32(p + 12); rows.push([p, v.getUint32(p + 8), len, size]); size += len + 3 & ~3; }
    const out = new Uint8Array(size), w = new DataView(out.buffer), src = new Uint8Array(buf); out.set(src.subarray(o, o + 12)); rows.forEach(([p, at, len, to], k) => { out.set(src.subarray(p, p + 16), 12 + k * 16); w.setUint32(12 + k * 16 + 8, to); out.set(src.subarray(at, at + len), to); });
    first ||= out.buffer; if (!ps) return first; try { const q = parse(out.buffer).names, s = q.postScriptName || q.windows?.postScriptName || q.macintosh?.postScriptName; if (s && Object.values(s).includes(ps)) return out.buffer; } catch { } }
  return first;
}
export function readFont(buffer, ps) {
  buffer = single(buffer, ps); const f = parse(buffer), k = 1000 / f.unitsPerEm, made = {}, pairs = {};
  const glyph = c => { const i = f.charToGlyphIndex(c); if (!i && c !== ' ') return undefined; const g = f.glyphs.get(i); return { a: i ? r(g.advanceWidth * k) : 300, p: i ? g.path.commands.filter(q => q.type !== 'Z').map(q => q.type + ' ' + (q.type === 'C' ? [q.x1, q.y1, q.x2, q.y2, q.x, q.y] : q.type === 'Q' ? [q.x1, q.y1, q.x, q.y] : [q.x, q.y]).map(n => r(n * k)).join(' ')).join(' ') : '' }; };
  /* how much closer or further apart two letters sit, the way whoever drew the font meant them to */
  const kern = (a, b) => { const id = a + b; if (!(id in pairs)) try { pairs[id] = r(f.getKerningValue(f.charToGlyph(a), f.charToGlyph(b)) * k) || 0; } catch { pairs[id] = 0; } return pairs[id]; };
  const name = f.names.fontFamily || f.names.windows?.fontFamily || f.names.macintosh?.fontFamily; return { data: buffer, name: name?.en || Object.values(name || {})[0] || '', font: new Proxy({}, { get: (_, c) => c === 'kern' ? kern : typeof c !== 'string' || [...c].length !== 1 ? undefined : c in made ? made[c] : made[c] = glyph(c) }) };
}
