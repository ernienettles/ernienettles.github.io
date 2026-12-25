/* Turns a font file into the outlines the tools draw and cut with: 1000 units tall, one shape per character. */
import { parse } from 'opentype.js';
const r = n => Math.round(n * 10) / 10;
export function readFont(buffer) {
  const f = parse(buffer), k = 1000 / f.unitsPerEm, made = {}, pairs = {};
  const glyph = c => { const i = f.charToGlyphIndex(c); if (!i && c !== ' ') return undefined; const g = f.glyphs.get(i); return { a: i ? r(g.advanceWidth * k) : 300, p: i ? g.path.commands.filter(q => q.type !== 'Z').map(q => q.type + ' ' + (q.type === 'C' ? [q.x1, q.y1, q.x2, q.y2, q.x, q.y] : q.type === 'Q' ? [q.x1, q.y1, q.x, q.y] : [q.x, q.y]).map(n => r(n * k)).join(' ')).join(' ') : '' }; };
  /* how much closer or further apart two letters sit, the way whoever drew the font meant them to */
  const kern = (a, b) => { const id = a + b; if (!(id in pairs)) try { pairs[id] = r(f.getKerningValue(f.charToGlyph(a), f.charToGlyph(b)) * k) || 0; } catch { pairs[id] = 0; } return pairs[id]; };
  const name = f.names.fontFamily || f.names.windows?.fontFamily || f.names.macintosh?.fontFamily; return { name: name?.en || Object.values(name || {})[0] || '', font: new Proxy({}, { get: (_, c) => c === 'kern' ? kern : typeof c !== 'string' || [...c].length !== 1 ? undefined : c in made ? made[c] : made[c] = glyph(c) }) };
}
