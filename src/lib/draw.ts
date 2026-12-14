/** Small deterministic drawing helpers for the illustrated placeholders and threads. */

export function rng(seed: number) {
  let s = seed >>> 0 || 1;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/** A line of loopy "handwriting" as an SVG path. */
export function scribble(x: number, y: number, w: number, seed: number, size = 7) {
  const r = rng(seed);
  let d = `M${x.toFixed(1)} ${y.toFixed(1)}`;
  let cx = x;
  while (cx < x + w) {
    const step = size * (0.6 + r() * 0.9);
    const h = size * (0.5 + r() * 1.1) * (r() > 0.85 ? 1.8 : 1);
    const loop = r() > 0.6;
    if (loop) {
      d += ` c${(step * 0.2).toFixed(1)} ${(-h).toFixed(1)} ${(step * 0.9).toFixed(1)} ${(-h).toFixed(1)} ${(step * 0.4).toFixed(1)} 0`;
      d += ` s${(step * 0.4).toFixed(1)} ${(h * 0.2).toFixed(1)} ${(step * 0.6).toFixed(1)} 0`;
    } else {
      d += ` q${(step * 0.5).toFixed(1)} ${(-h).toFixed(1)} ${step.toFixed(1)} 0`;
    }
    cx += step * (loop ? 1 : 1);
    if (r() > 0.88) {
      cx += size * 1.2;
      d += ` m${(size * 1.2).toFixed(1)} 0`;
    }
  }
  return d;
}

/** Smooth path through points (Catmull-Rom → cubic Bézier). */
export function smooth(pts: [number, number][], tension = 0.5) {
  if (pts.length < 2) return '';
  let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    const c1x = p1[0] + ((p2[0] - p0[0]) / 6) * tension * 2;
    const c1y = p1[1] + ((p2[1] - p0[1]) / 6) * tension * 2;
    const c2x = p2[0] - ((p3[0] - p1[0]) / 6) * tension * 2;
    const c2y = p2[1] - ((p3[1] - p1[1]) / 6) * tension * 2;
    d += ` C${c1x.toFixed(1)} ${c1y.toFixed(1)} ${c2x.toFixed(1)} ${c2y.toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return d;
}

/** A small loop knot at (x, y) to splice into a horizontal thread. */
export function knot(x: number, y: number, r = 10) {
  return `C${x - r * 0.2} ${y} ${x + r} ${y - r * 1.6} ${x} ${y - r * 1.6} S${x - r} ${y} ${x + r * 0.4} ${y}`;
}
