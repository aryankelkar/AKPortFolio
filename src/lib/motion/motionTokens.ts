/**
 * AKPORTFOLIO — UNIFIED CINEMATIC MOTION DESIGN SYSTEM
 * Central Motion Design Tokens
 */

import { EASINGS, SPRINGS } from "./easings";
import { DURATIONS, TIMING } from "./durations";
import { VIEWPORT_CONFIG, VIEWPORT_EARLY, STAGGER_INTERVALS, REDUCED_MOTION_QUERY } from "./viewport";
import {
  buttonTransition,
  iconTransition,
  navTransition,
  navSpringTransition,
  headingTransition,
  contentTransition,
  imageTransition,
  cinematicTransition,
  cardHoverTransition,
  DEFAULT_TRANSITION,
  getAccessibleTransition,
} from "./transitions";
import {
  fadeUpVariants,
  fadeDownVariants,
  fadeInScaleVariants,
  textLineVariants,
  imageMaskVariants,
  imageHorizontalMaskVariants,
  staggerContainerVariants,
  sectionEntranceVariants,
  pageTransitionVariants,
  cardHoverVariants,
  getReducedMotionVariants,
} from "./variants";

export const MOTION_TOKENS = {
  easings: EASINGS,
  durations: DURATIONS,
  timing: TIMING,
  springs: SPRINGS,
  viewport: VIEWPORT_CONFIG,
  viewportEarly: VIEWPORT_EARLY,
  stagger: STAGGER_INTERVALS,
  mediaQuery: {
    reducedMotion: REDUCED_MOTION_QUERY,
  },
  helpers: {
    getAccessibleTransition,
    getReducedMotionVariants,
  },
  transitions: {
    button: buttonTransition,
    icon: iconTransition,
    nav: navTransition,
    navSpring: navSpringTransition,
    heading: headingTransition,
    content: contentTransition,
    image: imageTransition,
    cinematic: cinematicTransition,
    cardHover: cardHoverTransition,
    default: DEFAULT_TRANSITION,
  },
  variants: {
    fadeUp: fadeUpVariants,
    fadeDown: fadeDownVariants,
    fadeInScale: fadeInScaleVariants,
    textLine: textLineVariants,
    imageMask: imageMaskVariants,
    imageHorizontalMask: imageHorizontalMaskVariants,
    staggerContainer: staggerContainerVariants,
    sectionEntrance: sectionEntranceVariants,
    pageTransition: pageTransitionVariants,
    cardHover: cardHoverVariants,
  },
} as const;

export default MOTION_TOKENS;

