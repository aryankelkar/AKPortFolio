/**
 * AKPORTFOLIO — UNIFIED CINEMATIC MOTION DESIGN SYSTEM
 * Standard Transition Configurations
 */

import type { Transition } from "motion/react";
import { EASINGS, SPRINGS } from "./easings";
import { DURATIONS } from "./durations";

export const buttonTransition: Transition = {
  duration: DURATIONS.button,
  ease: EASINGS.preciseInterface,
};

export const iconTransition: Transition = {
  duration: DURATIONS.icon,
  ease: EASINGS.preciseInterface,
};

export const navTransition: Transition = {
  duration: DURATIONS.nav,
  ease: EASINGS.softCinematic,
};

export const navSpringTransition: Transition = SPRINGS.snappy;

export const headingTransition: Transition = {
  duration: DURATIONS.heading,
  ease: EASINGS.smoothEditorial,
};

export const contentTransition: Transition = {
  duration: DURATIONS.smallContent,
  ease: EASINGS.smoothEditorial,
};

export const imageTransition: Transition = {
  duration: DURATIONS.image,
  ease: EASINGS.softCinematic,
};

export const cinematicTransition: Transition = {
  duration: DURATIONS.cinematic,
  ease: EASINGS.smoothEditorial,
};

export const cardHoverTransition: Transition = {
  duration: DURATIONS.cardHover,
  ease: EASINGS.softCinematic,
};

export const DEFAULT_TRANSITION: Transition = {
  duration: DURATIONS.heading,
  ease: EASINGS.smoothEditorial,
};

/**
 * Returns an instantaneous zero-duration transition when reduced motion is enabled.
 */
export function getAccessibleTransition(
  transition: Transition,
  shouldReduceMotion: boolean | null
): Transition {
  return shouldReduceMotion ? { duration: 0 } : transition;
}

