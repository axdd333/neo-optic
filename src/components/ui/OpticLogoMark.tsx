/**
 * Optic halftone mark: a disc of dots that swell toward the centre and fade
 * toward the edge — the same "lens" the hero draws. Pure geometry, no state,
 * so it renders on the server.
 */
const STEP = 2.2;
const R = 11.4;

const DOTS = (() => {
  const dots: Array<{ cx: number; cy: number; r: number; o: number }> = [];
  const n = Math.floor(R / STEP);
  for (let iy = -n; iy <= n; iy++) {
    for (let ix = -n; ix <= n; ix++) {
      const gx = ix * STEP;
      const gy = iy * STEP;
      const d = Math.hypot(gx, gy) / R;
      if (d > 1) continue;
      const k = 1 - d;
      const r = 0.18 + 0.92 * Math.pow(k, 0.85);
      dots.push({
        cx: Number((12 + gx).toFixed(2)),
        cy: Number((12 + gy).toFixed(2)),
        r: Number(r.toFixed(2)),
        o: Number((0.45 + 0.55 * k).toFixed(2)),
      });
    }
  }
  return dots;
})();

export function OpticLogoMark({ size = 24, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      {DOTS.map((d, i) => (
        <circle key={i} cx={d.cx} cy={d.cy} r={d.r} fill="#F7F6F2" fillOpacity={d.o} />
      ))}
    </svg>
  );
}
