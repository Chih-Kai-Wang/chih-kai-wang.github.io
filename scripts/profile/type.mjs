// Text as outlines. Images on a GitHub profile cannot load fonts, so every glyph is drawn as a path.
import subsetFont from 'subset-font';
import * as fontkit from 'fontkit';
import { readFileSync } from 'node:fs';

const nm = (p) => new URL(`../../node_modules/${p}`, import.meta.url);
const LATIN = {
  serif: '@fontsource/young-serif/files/young-serif-latin-400-normal.woff2',
  sans: '@fontsource/instrument-sans/files/instrument-sans-latin-600-normal.woff2',
};
const CJK = {
  tc: { serif: ['@fontsource-variable/chiron-sung-hk', 'index.css', 800], sans: ['@fontsource/chiron-hei-hk', '600.css', null] },
  sc: { serif: ['@fontsource-variable/noto-serif-sc', 'index.css', 800], sans: ['@fontsource-variable/noto-sans-sc', 'index.css', 600] },
};
const isCjk = (ch) => ch.codePointAt(0) > 0x2e7f;
const r = (n) => Math.round(n * 10) / 10;

const maps = new Map();
function chunkOf([pkg, css], cp) {
  if (!maps.has(pkg)) {
    maps.set(pkg, readFileSync(nm(`${pkg}/${css}`), 'utf8').split('@font-face').slice(1).flatMap((block) => {
      const file = block.match(/url\(\.\/files\/([^)]+\.woff2)\)/)?.[1];
      const ranges = block.match(/unicode-range:\s*([^;]+);/)?.[1];
      return file && ranges ? ranges.split(',').map((x) => {
        const [a, b] = x.trim().replace(/^U\+/i, '').split('-').map((h) => parseInt(h, 16));
        return { a, b: b ?? a, file: `${pkg}/files/${file}` };
      }) : [];
    }));
  }
  const hit = maps.get(pkg).find((x) => cp >= x.a && cp <= x.b);
  if (!hit) throw new Error(`No font covers U+${cp.toString(16)}`);
  return hit.file;
}

const fonts = new Map();
async function glyph(ch, face, script) {
  const spec = isCjk(ch) ? CJK[script][face] : null;
  const file = spec ? chunkOf(spec, ch.codePointAt(0)) : LATIN[face];
  const key = `${file}|${spec ? ch : ''}`;
  if (!fonts.has(key)) {
    const axes = spec?.[2] ? { variationAxes: { wght: spec[2] } } : {};
    const data = readFileSync(nm(file));
    fonts.set(key, fontkit.create(spec ? await subsetFont(data, ch, { targetFormat: 'sfnt', ...axes }) : data));
  }
  const font = fonts.get(key);
  const g = font.layout(ch, ['lnum']).glyphs[0];   // figures that share the capitals' height
  if (!g.id) throw new Error(`Missing glyph ${ch} in ${file}`);
  return { path: g.path, advance: g.advanceWidth, em: font.unitsPerEm };
}

/** One line of text as a single path. Returns the path data and the line's width. */
export async function line(text, x, y, size, { face = 'serif', script = 'tc', track = 0 } = {}) {
  let d = '', at = x;
  for (const ch of text) {
    const { path, advance, em } = await glyph(ch, face, script), k = size / em;
    for (const { command, args } of path.commands) {
      const p = args.map((v, i) => r(i % 2 ? y - v * k : at + v * k)).join(' ');
      d += { moveTo: 'M', lineTo: 'L', quadraticCurveTo: 'Q', bezierCurveTo: 'C', closePath: 'Z' }[command] + p;
    }
    at += advance * k + track;
  }
  return { d, width: at - x };
}
