/**
 * AKPORTFOLIO — UNIFIED CINEMATIC MOTION DESIGN SYSTEM
 * Standard Viewport Observers & Stagger Intervals
 */

export const VIEWPORT_CONFIG = {
  /** Trigger once to ensure zero scroll-back re-trigger jank */
  once: true,
  /** Pre-trigger 60px before entering viewport for instantaneous perception */
  margin: "-60px",
  /** Require at least 15% of element to be visible before staging */
  amount: 0.15,
} as const;

export const VIEWPORT_EARLY = {
  once: true,
  margin: "-20px",
  amount: 0.05,
} as const;

export const STAGGER_INTERVALS = {
  fast: 0.04,
  card: 0.07,
  stately: 0.1,
  cinematic: 0.15,
} as const;

export const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

