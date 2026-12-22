// The engraved seal from the site, as vector paths: each ring's lobes, depth and phase come from SHA-256 bytes.
import { createHash } from 'node:crypto';

const RINGS = [[0.86, 0.12], [0.66, 0.15], [0.46, 0.17], [0.27, 0.15], [0.13, 0.09]];
const CURVES = [18, 16, 13, 10, 7];
const TAU = 6.28319;
export const digest = (text) => createHash('sha256').update(text).digest();

/** Five <g> rings centred on 0,0. `ink` and `hot` are colours; `spin` adds the slow turning classes. */
export function seal(text, R, { ink, hot, width = 1, spin = false }) {
  const b = digest(text), hotRing = (b[31] % 3) + 1;
  return RINGS.map(([rad, amp], i) => {
    const q = (j) => b[(i * 6 + j) % 32];
    const n = 5 + (q(0) % (i < 2 ? 19 : 11)), m = 2 + (q(1) % 6), a = amp * (0.72 + q(2) / 900), w = 0.25 + q(3) / 510, ph = (q(4) / 255) * 6.283;
    const segs = Math.max(48, n * 6 + m * 2), step = TAU / segs, paths = [];
    for (let j = 0; j < CURVES[i]; j++) {
      const at = (th) => {
        const x = R * (rad + a * Math.sin(n * th + (j / CURVES[i]) * TAU + ph) * (1 - w + w * Math.cos(m * th + ph)));
        return [x * Math.cos(th - TAU / 4), x * Math.sin(th - TAU / 4)];
      };
      const slope = (th) => { const [x1, y1] = at(th - 1e-4), [x2, y2] = at(th + 1e-4); return [(x2 - x1) / 2e-4, (y2 - y1) / 2e-4]; };
      const f = (v) => String(Math.round(v)).replace(/^-0$/, '0');
      // coordinates are written at five times the size, as integers, and relative to the previous point
      let [px, py] = at(0).map((v) => Math.round(v * 5)), d = `M${px} ${py}c`;
      for (let s = 0; s < segs; s++) {
        const t0 = s * step, t1 = t0 + step, p0 = at(t0), p1 = at(t1), m0 = slope(t0), m1 = slope(t1);
        const c1 = [p0[0] + (m0[0] * step) / 3, p0[1] + (m0[1] * step) / 3], c2 = [p1[0] - (m1[0] * step) / 3, p1[1] - (m1[1] * step) / 3];
        const nums = [...c1, ...c2, ...p1].map((v, k) => f(v * 5 - (k % 2 ? py : px)));
        d += (s ? ' ' : '') + nums.join(' ').replace(/ -/g, '-');
        px += Number(nums[4]); py += Number(nums[5]);
      }
      paths.push(d);
    }
    return `<g${spin ? ` class="s${i}"` : ''}><path class="k" style="animation-delay:${i * 0.18}s" pathLength="${CURVES[i]}" d="${paths.join('')}" fill="none" stroke="${i === hotRing ? hot : ink}" stroke-width="${width * 5}" transform="scale(.2)"/></g>`;
  }).join('');
}
