/**
 * AKPORTFOLIO — UNIFIED CINEMATIC MOTION DESIGN SYSTEM
 * Mathematical Easing Curves & Springs
 */

export const EASINGS = {
  /**
   * Instantaneous velocity with silky editorial deceleration.
   * Perfect for editorial typography, headings, and clean card entrances.
   */
  smoothEditorial: [0.16, 1, 0.3, 1] as const,

  /**
   * Gentle, soft curve for atmospheric elements, image masks, and section transitions.
   */
  softCinematic: [0.22, 1, 0.36, 1] as const,

  /**
   * Snappy interface curve for buttons, switches, tabs, and interactive chips.
   */
  preciseInterface: [0.4, 0, 0.2, 1] as const,

  /**
   * Natural friction deceleration for modals, flyouts, and drawer reveals.
   */
  naturalDeceleration: [0, 0, 0.2, 1] as const,

  /**
   * High-contrast dramatic reveal curve for cinematic sweeps and uncurtain reveals.
   */
  dramaticReveal: [0.77, 0, 0.175, 1] as const,
} as const;

export const SPRINGS = {
  /**
   * Snappy spring for navigation pills, active tab indicators, and button taps.
   */
  snappy: {
    type: "spring" as const,
    stiffness: 400,
    damping: 30,
  },

  /**
   * Calibrated spring for floating navigation indicator capsules and underlines.
   */
  navPill: {
    type: "spring" as const,
    stiffness: 300,
    damping: 26,
    mass: 0.6,
  },

  /**
   * Smooth natural spring for subtle floating elements and cursor following.
   */
  smooth: {
    type: "spring" as const,
    stiffness: 220,
    damping: 28,
    mass: 0.8,
  },

  /**
   * Gentle, organic spring for larger ambient movements.
   */
  gentle: {
    type: "spring" as const,
    stiffness: 120,
    damping: 20,
  },
} as const;

// Backward-compatible easing aliases
export const CINEMATIC_EASING = EASINGS.smoothEditorial;
export const MASK_EASING = EASINGS.softCinematic;
export const SMOOTH_EASING = [0.25, 0.1, 0.25, 1] as const;

