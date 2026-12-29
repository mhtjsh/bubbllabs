// The logo's geometry, in the units of its own 48-high box. Everything visual
// on the site is made from these three pieces: bar, half disc, bar.

/** A half disc: a flat left edge, `l` of straight side, then a semicircle. */
export const half = (x: number, y: number, h: number, l: number): string =>
  `M${x} ${y}h${l}a${h / 2} ${h / 2} 0 0 1 0 ${h}h${-l}z`;

export const bar = (x: number, y: number, w: number, h: number): string => `M${x} ${y}h${w}v${h}h${-w}z`;

/** The mark is 50.7 wide and 48 high. The gaps are 2.6. */
export const MARK = {
  left: bar(0, 0, 12, 48),
  bowl: half(14.6, 17, 31, 6),
  right: bar(38.7, 0, 12, 48),
} as const;

export const mix = (a: number, b: number, t: number): number => a + (b - a) * t;
export const clamp = (v: number, lo = 0, hi = 1): number => Math.min(hi, Math.max(lo, v));
/** Fast start, long settle. The one easing curve used across the site. */
export const settle = (t: number): number => 1 - (1 - t) ** 4;
export const swing = (t: number): number => (t < 0.5 ? 8 * t ** 4 : 1 - (-2 * t + 2) ** 4 / 2);

export const still = (): boolean => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Runs `draw` from 0 to 1 over `ms`. Resolves early, at 1, if motion is off. */
export function tween(ms: number, draw: (t: number) => void, delay = 0): Promise<void> {
  if (still() || document.hidden) {
    draw(1);
    return Promise.resolve();
  }
  return new Promise((done) => {
    const start = performance.now() + delay;
    const frame = (now: number) => {
      const t = clamp((now - start) / ms);
      if (now >= start) draw(t);
      if (t < 1) requestAnimationFrame(frame);
      else done();
    };
    requestAnimationFrame(frame);
  });
}

export const wait = (ms: number): Promise<void> => new Promise((r) => setTimeout(r, ms));
