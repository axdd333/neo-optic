/**
 * Optic Motion Tokens — synced with globals.css.
 * CSS uses milliseconds; `motion` uses seconds.
 */
export const MOTION_DURATION_MS = {
  instant: 100,
  fast: 160,
  standard: 240,
  slow: 420,
  editorial: 700,
} as const;

export const MOTION_DURATION_S = {
  instant: 0.1,
  fast: 0.16,
  standard: 0.24,
  slow: 0.42,
  editorial: 0.7,
} as const;

export const MOTION_EASE = {
  standard: [0.2, 0.7, 0.2, 1] as const,
  enter: [0.16, 1, 0.3, 1] as const,
  exit: [0.4, 0, 1, 1] as const,
  mechanical: [0.22, 0.61, 0.36, 1] as const,
} as const;

export const MOTION_SPRING = {
  /** Damped mechanical detent for lens tabs & optical dividers (zero bounce). */
  detent: {
    type: "spring" as const,
    stiffness: 420,
    damping: 38,
    mass: 0.9,
  },
  /** Smooth drawer/panel transition. */
  panel: {
    type: "spring" as const,
    stiffness: 320,
    damping: 34,
    mass: 1,
  },
} as const;
