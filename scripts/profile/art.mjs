// The profile's images: a hero with the name and a turning seal, and one colour card per result and project.
// Without animation (reduced motion, some viewers) every image is already in its finished state.
import { digest, seal } from './seal.mjs';
import { line } from './type.mjs';

const SALMON = '#ffd9c6', WINE = '#3d0a22', VERMILION = '#d92f10', CORAL = '#ff6a45', PALE = '#ffeae0', PLUM = '#6b1531';
const TURN = [200, -150, 115, -85, 60];
const CSS = `.k{stroke-dasharray:1;animation:k 2.4s cubic-bezier(.3,0,.2,1) backwards}@keyframes k{from{stroke-dasharray:0 1}}
.r{animation:r .7s cubic-bezier(.2,.7,.2,1) backwards}@keyframes r{from{opacity:0;transform:translateY(14px)}}
${TURN.map((s, i) => `.s${i}{animation:t ${Math.abs(s)}s linear infinite${s < 0 ? ' reverse' : ''}}`).join('')}@keyframes t{to{transform:rotate(1turn)}}
@media(prefers-reduced-motion:reduce){*{animation:none!important}}`;
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const svg = (w, h, title, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${esc(title)}"><title>${esc(title)}</title><style>${CSS}</style><defs><clipPath id="c"><rect width="${w}" height="${h}" rx="20"/></clipPath></defs><g clip-path="url(#c)">${body}</g></svg>\n`;
const put = (d, fill, delay) => `<path class="r" style="animation-delay:${delay}s" d="${d}" fill="${fill}"/>`;

const CLAIM = { en: ['Every claim comes', 'with its evidence.'], zh: ['每一個主張，', '都附上證據。'] };
export async function hero({ theme, script, L, name, zh = (x) => x }) {
  const [bg, ink, hot] = theme === 'dark' ? [WINE, SALMON, CORAL] : [SALMON, WINE, VERMILION];
  const lines = CLAIM[L].map(zh), claim = lines.join(L === 'en' ? ' ' : ''), size = L === 'en' ? 66 : 102, W = 1200, H = 520;
  let body = `<rect width="${W}" height="${H}" fill="${bg}"/><g transform="translate(1050 262)">${seal(claim, 300, { ink, hot, width: 0.9, spin: true })}`;
  const hex = digest(claim).toString('hex');
  body += '<g class="s0">';
  for (let i = 0; i < 64; i++) body += `<path transform="rotate(${(i / 64) * 360}) translate(0 -326)" d="${(await line(hex[i], -5, 0, 17, { face: 'sans' })).d}" fill="${ink}"/>`;
  body += '</g></g>';
  body += put((await line(name, 64, 104, 38, { face: 'sans', script })).d, ink, 0.1);
  for (const [i, s] of lines.entries()) body += put((await line(s, 60, (L === 'en' ? 330 : 322) + i * size * 1.24, size, { script })).d, ink, 0.25 + i * 0.12);
  return svg(W, H, `${name}. ${claim}`, body);
}

const LOOK = {
  arc: [WINE, SALMON, CORAL], sair: [CORAL, WINE, PALE], 'honest-ci': [PALE, WINE, VERMILION],
  'native-read': [PLUM, SALMON, '#ff8a66'], 'tw-media-lean': [SALMON, WINE, VERMILION], elfcalc: [VERMILION, PALE, WINE],
};
const SEED = { arc: 'ARC Prize 2026 / 152 / 3543', sair: 'SAIR Stage 2 / 14 / 294', 'honest-ci': 'HonestCI', 'native-read': 'NativeRead', 'tw-media-lean': 'tw-media-lean / 561,173', elfcalc: 'elfcalc / 10 ms' };
export async function card({ id, script, kicker, big, foot }) {
  const [bg, ink, hot] = LOOK[id], W = 1200, H = 628;
  const fit = async (text, size, max, opt) => { const { width } = await line(text, 0, 0, size, opt); return width > max ? (size * max) / width : size; };
  const bigSize = await fit(big, /^\d{1,3}$/.test(big) ? 290 : /^\d/.test(big) ? 176 : 124, 650, { script });
  let body = `<rect width="${W}" height="${H}" fill="${bg}"/><g transform="translate(1130 314)">${seal(SEED[id], 400, { ink, hot })}</g>`;
  body += put((await line(kicker, 64, 94, await fit(kicker, 38, 660, { face: 'sans', script }), { face: 'sans', script })).d, ink, 0.1);
  body += put((await line(big, /^\d{1,3}$/.test(big) ? 54 : 60, 418, bigSize, { script })).d, ink, 0.2);
  body += put((await line(foot, 64, 540, await fit(foot, 60, 660, { script }), { script })).d, ink, 0.32);
  return svg(W, H, `${kicker}. ${big}. ${foot}`, body);
}
