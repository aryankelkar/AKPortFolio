/**
 * AKPORTFOLIO — UNIFIED CINEMATIC MOTION DESIGN SYSTEM
 * Calibrated Duration Scales (in seconds)
 */

export const DURATIONS = {
  /** 120ms–200ms: Buttons, interactive chips, toggles, micro-switches */
  button: 0.18,

  /** 150ms–250ms: Icon spins, chevron arrows, badge highlights */
  icon: 0.2,

  /** 200ms–350ms: Navigation indicator pill, mobile menu transitions, tab switching */
  nav: 0.28,

  /** 280ms: Tactile card lift & interactive surface response */
  cardHover: 0.28,

  /** 350ms–550ms: Small content reveals, tags, metadata, sub-labels */
  smallContent: 0.45,

  /** 500ms–800ms: Section headings, editorial typography lines, case study summaries */
  heading: 0.65,

  /** 650ms–1000ms: Image curtain reveals, clip-path masks, project exhibit entries */
  image: 0.85,

  /** 1000ms–2000ms: Major cinematic sequences, hero sweeps, documentary breaks */
  cinematic: 1.4,
} as const;

// Backward-compatible timing scale
export const TIMING = {
  micro: 0.2,
  button: DURATIONS.nav,
  cardHover: 0.32,
  contentReveal: DURATIONS.heading,
  sectionEntrance: DURATIONS.image,
  imageReveal: 1.05,
} as const;

