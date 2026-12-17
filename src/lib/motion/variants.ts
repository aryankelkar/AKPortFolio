/**
 * AKPORTFOLIO — UNIFIED CINEMATIC MOTION DESIGN SYSTEM
 * Reusable Motion Variants
 */

import type { Variants } from "motion/react";
import { EASINGS } from "./easings";
import { DURATIONS } from "./durations";

/**
 * 1. Fade Up Reveal (Standard content entrances)
 */
export const fadeUpVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 28,
  },
  visible: (customDelay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: DURATIONS.heading,
      delay: customDelay,
      ease: EASINGS.smoothEditorial,
    },
  }),
};

/**
 * 2. Fade Down Reveal (Header / Archival Metadata)
 */
export const fadeDownVariants: Variants = {
  hidden: {
    opacity: 0,
    y: -20,
  },
  visible: (customDelay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: DURATIONS.heading,
      delay: customDelay,
      ease: EASINGS.smoothEditorial,
    },
  }),
};

/**
 * 3. Fade In with Subtle Scale
 */
export const fadeInScaleVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.96,
  },
  visible: (customDelay = 0) => ({
    opacity: 1,
    scale: 1,
    transition: {
      duration: DURATIONS.smallContent,
      delay: customDelay,
      ease: EASINGS.softCinematic,
    },
  }),
};

/**
 * 4. Masked Typographic Line Reveal (Overflow-hidden slide up)
 * Provides padding offset to prevent clipping descenders ('g', 'y', 'p', 'q', 'j').
 */
export const textLineVariants: Variants = {
  hidden: {
    y: "115%",
    opacity: 0,
  },
  visible: (customDelay = 0) => ({
    y: "0%",
    opacity: 1,
    transition: {
      duration: DURATIONS.heading,
      delay: customDelay,
      ease: EASINGS.smoothEditorial,
    },
  }),
};

/**
 * 5. Cinematic Image Reveal (Clip-path mask vertical uncurtain + scale settle)
 */
export const imageMaskVariants: Variants = {
  hidden: {
    clipPath: "inset(100% 0% 0% 0%)",
    scale: 1.08,
    opacity: 0.3,
  },
  visible: (customDelay = 0) => ({
    clipPath: "inset(0% 0% 0% 0%)",
    scale: 1,
    opacity: 1,
    transition: {
      duration: DURATIONS.image,
      delay: customDelay,
      ease: EASINGS.softCinematic,
    },
  }),
};

/**
 * 6. Horizontal Image Curtain Reveal (Left to Right)
 */
export const imageHorizontalMaskVariants: Variants = {
  hidden: {
    clipPath: "inset(0% 100% 0% 0%)",
    scale: 1.06,
  },
  visible: (customDelay = 0) => ({
    clipPath: "inset(0% 0% 0% 0%)",
    scale: 1,
    transition: {
      duration: DURATIONS.image,
      delay: customDelay,
      ease: EASINGS.softCinematic,
    },
  }),
};

/**
 * 7. Staggered Container for Lists and Grids
 */
export const staggerContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: (staggerDelay = 0.07) => ({
    opacity: 1,
    transition: {
      staggerChildren: staggerDelay,
      delayChildren: 0.04,
    },
  }),
};

/**
 * 8. Section Entrance Wrapper
 */
export const sectionEntranceVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 32,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: DURATIONS.image,
      ease: EASINGS.smoothEditorial,
    },
  },
};

/**
 * 9. Route / Page Transition Variants (For template.tsx)
 */
export const pageTransitionVariants: Variants = {
  initial: {
    opacity: 0,
    y: 12,
  },
  enter: {
    opacity: 1,
    y: 0,
    transition: {
      duration: DURATIONS.nav,
      ease: EASINGS.softCinematic,
    },
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: {
      duration: DURATIONS.button,
      ease: EASINGS.preciseInterface,
    },
  },
};

/**
 * 10. Card Hover Micro-Interaction
 */
export const cardHoverVariants: Variants = {
  rest: {
    y: 0,
    scale: 1,
    transition: {
      duration: DURATIONS.button,
      ease: EASINGS.preciseInterface,
    },
  },
  hover: {
    y: -4,
    scale: 1.008,
    transition: {
      duration: DURATIONS.cardHover,
      ease: EASINGS.softCinematic,
    },
  },
};

/**
 * Reduced-motion-safe wrapper: collapses spatial travel & clips to instant visibility
 * when `prefers-reduced-motion` is active, preserving full component readability.
 */
export function getReducedMotionVariants(
  variants: Variants,
  shouldReduceMotion: boolean | null
): Variants {
  if (!shouldReduceMotion) {
    return variants;
  }

  return {
    initial: { opacity: 1, y: 0, scale: 1 },
    enter: { opacity: 1, y: 0, scale: 1, transition: { duration: 0 } },
    exit: { opacity: 1, y: 0, scale: 1, transition: { duration: 0 } },
    hidden: { opacity: 1, y: 0, scale: 1 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0 } },
    rest: { y: 0, scale: 1, transition: { duration: 0 } },
    hover: { y: 0, scale: 1, transition: { duration: 0 } },
  };
}

