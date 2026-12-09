/**
 * Pure, dependency-free ASCII rendering of the Optic lens (bezel ring, flat
 * biconvex lens with iris rings, dark pupil, and an orbit). Used as the SSR /
 * no-JS / reduced-motion frame for <AsciiLens>, so it matches the live three.js
 * scene closely and reserves the same character grid.
 */

export const ASCII_RAMP = " .:-=+*#%@";

type V3 = [number, number, number];

const norm = (v: V3): V3 => {
  const l = Math.hypot(v[0], v[1], v[2]) || 1;
  return [v[0] / l, v[1] / l, v[2] / l];
};
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

const LIGHT = norm([-0.45, 0.6, 0.75]);
const HALF = norm([LIGHT[0], LIGHT[1], LIGHT[2] + 1]);

export function asciiLensFrame(cols: number, rows: number, ramp = ASCII_RAMP): string {
  // A character cell is 1 unit wide and 2 units tall.
  const k = 4.1 / Math.min(cols, rows * 2);
  const max = ramp.length - 1;
  const out: string[] = [];

  for (let r = 0; r < rows; r++) {
    let line = "";
    for (let c = 0; c < cols; c++) {
      const x = (c + 0.5 - cols / 2) * k;
      const y = (rows / 2 - r - 0.5) * 2 * k;
      const rr = Math.hypot(x, y);
      let b = 0;

      // Lens body: flattened ellipsoid.
      const R = 0.95;
      if (rr < R) {
        const t = rr / R;
        const zz = Math.sqrt(Math.max(0, 1 - t * t)) * 0.45 * R;
        const n = norm([x / (R * R), y / (R * R), zz / (0.45 * R) ** 2]);
        const lambert = Math.max(0, dot(n, LIGHT));
        const spec = Math.max(0, dot(n, HALF)) ** 28;
        const iris = 0.82 + 0.18 * Math.cos(rr * 22);
        b = 0.12 + 0.62 * lambert * iris + 0.9 * spec;
        if (rr < 0.3) b = rr > 0.25 ? 0.38 : 0.04; // pupil with a thin rim
      }

      // Bezel ring (torus seen face-on).
      const Rt = 1.22;
      const rt = 0.14;
      const d = rr - Rt;
      if (Math.abs(d) < rt) {
        const u = d / rt;
        const dirx = rr ? x / rr : 0;
        const diry = rr ? y / rr : 0;
        const n = norm([dirx * u, diry * u, Math.sqrt(Math.max(0, 1 - u * u))]);
        const lambert = Math.max(0, dot(n, LIGHT));
        const spec = Math.max(0, dot(n, HALF)) ** 20;
        b = Math.max(b, 0.25 + 0.65 * lambert + 0.6 * spec);
      }

      // Faint cage circle and a tilted orbit.
      if (b === 0) {
        if (Math.abs(rr - 1.75) < k * 0.55 && (c + r) % 2 === 0) b = 0.22;
        const e = Math.hypot(x / 1.75, y / 0.6) - 1;
        if (Math.abs(e) < (k * 0.6) / 0.6 && rr > Rt + rt) b = Math.max(b, 0.3);
      }

      const idx = Math.max(0, Math.min(max, Math.round(b * max)));
      line += ramp[idx] ?? " ";
    }
    out.push(line.replace(/\s+$/, ""));
  }
  return out.join("\n");
}
