"use client";

import React, { useState, useEffect, useRef, useCallback, useId } from "react";
import { useReducedMotion } from "motion/react";
import { Sora, Allura } from "next/font/google";

const soraDisplay = Sora({
  weight: "700",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-hero-display",
});

const alluraSignature = Allura({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-hero-signature",
});

const LINE_1 = ["A", "R", "Y", "A", "N"];
const LINE_2 = ["K", "E", "L", "K", "A", "R", "."];
const SIGNATURE_TEXT = "Kelkar.";
// Proportional horizontal ink advance stops matching connected Allura "Kelkar." glyphs
const SIGNATURE_REVEAL_PCT = [0, 31, 44, 55, 69, 83, 94, 100] as const;

export type HeroAnimPhase =
  | "IDLE"
  | "INTRO"
  | "TYPING_ARYAN"
  | "WORD_PAUSE"
  | "TYPING_KELKAR"
  | "GLITCH_BURST"
  | "COMPLETE";

export const TIMING = {
  INTRO_DELAY: 320,          // ms before typing 'A' begins (Phase 1)
  CHAR_INTERVAL_ARYAN: 95,   // ms per character in "ARYAN" (Phase 2)
  WORD_PAUSE: 300,           // ms pause between ARYAN and KELKAR (Phase 3)
  CHAR_INTERVAL_KELKAR: 95,  // ms per character in "KELKAR." (Phase 4)
  PRE_GLITCH_PAUSE: 220,     // ms pause after typing completes before glitch burst
  GLITCH_DURATION: 600,      // ms duration of enhanced multi-layer glitch burst (Phase 5)
  LIGHT_SWEEP_DURATION: 750, // ms duration of lavender specular sweep
  HOVER_COOLDOWN: 1200,      // ms cooldown between hover interactions
  AMBIENT_INTERVAL: 16000,   // ms interval between occasional subtle ambient micro-glitches (Effect G)
} as const;

interface AnimState {
  phase: HeroAnimPhase;
  chars1: number;
  chars2: number;
  cursorLine: 1 | 2;
  showCursor: boolean;
  isGlitching: boolean;
}

export function HeroName() {
  const shouldReduceMotion = useReducedMotion();
  const uid = useId().replace(/:/g, "");
  const underlineGradId = `hero-underline-${uid}`;
  const sparkGradId = `hero-spark-${uid}`;

  const [animState, setAnimState] = useState<AnimState>(() => ({
    phase: shouldReduceMotion ? "COMPLETE" : "INTRO",
    chars1: shouldReduceMotion ? LINE_1.length : 0,
    chars2: shouldReduceMotion ? LINE_2.length : 0,
    cursorLine: 1,
    showCursor: !shouldReduceMotion,
    isGlitching: false,
  }));

  const [ambientGlitch, setAmbientGlitch] = useState(false);
  const [sweepActive, setSweepActive] = useState(false);
  const cooldownRef = useRef(false);
  const hoverTimersRef = useRef<NodeJS.Timeout[]>([]);

  // Sequential, deterministic typewriter & initial glitch scheduler
  useEffect(() => {
    if (shouldReduceMotion) {
      const t = setTimeout(() => {
        setAnimState({
          phase: "COMPLETE",
          chars1: LINE_1.length,
          chars2: LINE_2.length,
          cursorLine: 2,
          showCursor: false,
          isGlitching: false,
        });
      }, 0);
      return () => clearTimeout(t);
    }

    let isCancelled = false;
    const timers: NodeJS.Timeout[] = [];

    const schedule = (fn: () => void, ms: number) => {
      const t = setTimeout(() => {
        if (!isCancelled) fn();
      }, ms);
      timers.push(t);
      return t;
    };

    let elapsed = TIMING.INTRO_DELAY;

    // PHASE 2: Type "ARYAN" character by character
    for (let i = 1; i <= LINE_1.length; i++) {
      const count = i;
      schedule(() => {
        setAnimState((prev) => ({
          ...prev,
          phase: "TYPING_ARYAN",
          cursorLine: 1,
          showCursor: true,
          chars1: count,
        }));
      }, elapsed);
      elapsed += TIMING.CHAR_INTERVAL_ARYAN;
    }

    // PHASE 3: Noticeable Word Pause (Anticipation)
    schedule(() => {
      setAnimState((prev) => ({
        ...prev,
        phase: "WORD_PAUSE",
        cursorLine: 1,
        showCursor: true,
        chars1: LINE_1.length,
      }));
    }, elapsed);
    elapsed += TIMING.WORD_PAUSE;

    // PHASE 4: Type "KELKAR." character by character
    for (let i = 1; i <= LINE_2.length; i++) {
      const count = i;
      schedule(() => {
        setAnimState((prev) => ({
          ...prev,
          phase: "TYPING_KELKAR",
          cursorLine: 2,
          showCursor: true,
          chars2: count,
        }));
      }, elapsed);
      elapsed += TIMING.CHAR_INTERVAL_KELKAR;
    }

    // Typing Finished: Fade out cursor before glitch
    schedule(() => {
      setAnimState((prev) => ({
        ...prev,
        showCursor: false,
      }));
    }, elapsed);
    elapsed += TIMING.PRE_GLITCH_PAUSE;

    // PHASE 5: Enhanced Multi-Layered Cinematic Glitch Burst (600ms)
    schedule(() => {
      setAnimState((prev) => ({
        ...prev,
        phase: "GLITCH_BURST",
        isGlitching: true,
      }));
    }, elapsed);

    // Specular Lavender Light Sweep
    schedule(() => {
      setSweepActive(true);
    }, elapsed + 220);

    schedule(() => {
      setSweepActive(false);
    }, elapsed + 220 + TIMING.LIGHT_SWEEP_DURATION);

    elapsed += TIMING.GLITCH_DURATION;

    // PHASE 6: Final Settle into crisp, stable typography
    schedule(() => {
      setAnimState((prev) => ({
        ...prev,
        phase: "COMPLETE",
        isGlitching: false,
        showCursor: false,
      }));
    }, elapsed);

    return () => {
      isCancelled = true;
      timers.forEach((t) => clearTimeout(t));
    };
  }, [shouldReduceMotion]);

  // EFFECT G: Occasional subtle ambient micro-glitch after reveal is complete
  useEffect(() => {
    if (shouldReduceMotion || animState.phase !== "COMPLETE") {
      return;
    }

    let ambientTimer: NodeJS.Timeout | null = null;
    let resetTimer: NodeJS.Timeout | null = null;

    const scheduleAmbient = () => {
      ambientTimer = setTimeout(() => {
        if (typeof document !== "undefined" && (document.hidden || cooldownRef.current)) {
          scheduleAmbient();
          return;
        }

        setAmbientGlitch(true);
        resetTimer = setTimeout(() => {
          setAmbientGlitch(false);
          scheduleAmbient();
        }, 180);
      }, TIMING.AMBIENT_INTERVAL);
    };

    scheduleAmbient();

    const handleVisibilityChange = () => {
      if (document.hidden) {
        if (ambientTimer) clearTimeout(ambientTimer);
        if (resetTimer) clearTimeout(resetTimer);
        setAmbientGlitch(false);
      } else {
        scheduleAmbient();
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      if (ambientTimer) clearTimeout(ambientTimer);
      if (resetTimer) clearTimeout(resetTimer);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [shouldReduceMotion, animState.phase]);

  // Clean up hover interaction timers on unmount
  useEffect(() => {
    const timers = hoverTimersRef.current;
    return () => {
      timers.forEach((t) => clearTimeout(t));
    };
  }, []);

  // Restrained interactive response on pointer hover / focus
  const handleInteraction = useCallback(() => {
    if (shouldReduceMotion || animState.phase !== "COMPLETE" || cooldownRef.current) {
      return;
    }

    cooldownRef.current = true;
    setAnimState((prev) => ({ ...prev, isGlitching: true }));
    setSweepActive(true);

    const t1 = setTimeout(() => {
      setAnimState((prev) => ({ ...prev, isGlitching: false }));
    }, 520);

    const t2 = setTimeout(() => {
      setSweepActive(false);
    }, 700);

    const t3 = setTimeout(() => {
      cooldownRef.current = false;
    }, TIMING.HOVER_COOLDOWN);

    hoverTimersRef.current.push(t1, t2, t3);
  }, [shouldReduceMotion, animState.phase]);

  const showCursor = animState.showCursor && !shouldReduceMotion;
  const cursorLine = animState.cursorLine;
  const showPostRevealSheen = animState.phase === "COMPLETE" && !shouldReduceMotion;
  const isSignatureStarted = shouldReduceMotion || animState.chars2 > 0;
  const isSignatureComplete = shouldReduceMotion || animState.chars2 >= LINE_2.length;
  const signatureRevealPct = shouldReduceMotion
    ? 100
    : (SIGNATURE_REVEAL_PCT[Math.min(animState.chars2, LINE_2.length)] ?? 100);

  // Coordinate signature underline, brackets, and star highlights with existing reveal state
  const underlineDashOffset = shouldReduceMotion
    ? 0
    : animState.chars2 <= 2
      ? 380
      : animState.chars2 === 3
        ? 295
        : animState.chars2 === 4
          ? 215
          : animState.chars2 === 5
            ? 135
            : animState.chars2 === 6
              ? 55
              : 0;
  const underlineOpacity = shouldReduceMotion
    ? 0.86
    : animState.chars2 <= 2
      ? 0
      : animState.chars2 < LINE_2.length
        ? 0.62
        : 0.86;

  const showCornerBrackets =
    Boolean(shouldReduceMotion) ||
    animState.phase === "GLITCH_BURST" ||
    animState.phase === "COMPLETE";
  const showSignatureSparkle = Boolean(shouldReduceMotion) || isSignatureComplete;
  const isHighlightSweeping = Boolean(!shouldReduceMotion && sweepActive);

  const isGlitching = (animState.isGlitching || ambientGlitch) && !shouldReduceMotion;
  const glitchModifierClass = animState.isGlitching
    ? "hero-glitch-active"
    : ambientGlitch
      ? "hero-glitch-ambient"
      : "";

  const underlinePathD = "M 14 31 C 122 22, 254 14, 408 28";

  return (
    <h1
      aria-label="Aryan Kelkar."
      onMouseEnter={handleInteraction}
      onFocus={handleInteraction}
      tabIndex={0}
      className={`${soraDisplay.variable} ${alluraSignature.variable} font-display-editorial text-[2.45rem] sm:text-[3.8rem] md:text-[4.65rem] lg:text-[5.5rem] xl:text-[6.25rem] 2xl:text-[6.9rem] font-bold text-[#F4EEE8] leading-[0.9] select-none relative w-fit group cursor-default outline-none focus-visible:ring-1 focus-visible:ring-[#D9B9FF]/45 rounded-sm transition-colors duration-200 ${isGlitching ? glitchModifierClass : ""
        }`}
    >
      {/* Screen-reader only accessible label */}
      <span className="sr-only">Aryan Kelkar.</span>

      {/* Subtle Upper-Left & Lower-Left Corner Framing Brackets framing the full lockup (z-20) */}
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 18 18"
        fill="none"
        className={`pointer-events-none absolute -top-[0.18em] -left-[0.26em] sm:-left-[0.4em] h-[0.24em] w-[0.24em] text-[#C5A6FF] z-20 hero-corner-bracket ${showCornerBrackets ? "hero-corner-bracket--visible" : ""
          }`}
      >
        <path d="M 1 17 V 1 H 17" stroke="currentColor" strokeWidth="1.3" strokeLinecap="square" />
      </svg>
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 18 18"
        fill="none"
        className={`pointer-events-none absolute -bottom-[0.22em] -left-[0.26em] sm:-left-[0.4em] h-[0.24em] w-[0.24em] text-[#C5A6FF] z-20 hero-corner-bracket ${showCornerBrackets ? "hero-corner-bracket--visible" : ""
          }`}
      >
        <path d="M 1 1 V 17 H 17" stroke="currentColor" strokeWidth="1.3" strokeLinecap="square" />
      </svg>

      {/* LAYER 2 (z-10, above orbital line): Typography Stack with Physical Jitter */}
      <span
        aria-hidden="true"
        className={`block relative z-10 transition-opacity duration-300 ${animState.isGlitching && !shouldReduceMotion ? "hero-base-jitter-flash" : ""
          }`}
      >
        {/* Line 1: ARYAN — bold geometric contemporary display (Sora Bold 700) */}
        <span
          className={`hero-glitch-line hero-glitch-line--display ${soraDisplay.className} block w-fit font-bold tracking-[0.044em] leading-[0.88] text-[#F4EEE8] whitespace-nowrap overflow-visible drop-shadow-[0_2px_14px_rgba(5,4,10,0.52)]`}
          data-text="ARYAN"
        >
          {/* Cursor at position 0 before typing begins */}
          {showCursor && cursorLine === 1 && animState.chars1 === 0 && (
            <span className="inline-block w-0 relative align-baseline">
              <span className="absolute left-0 bottom-[0.06em] h-[0.76em] w-[2px] sm:w-[2.5px] lg:w-[3px] bg-[#C5A6FF] shadow-[0_0_8px_rgba(167,122,255,0.65)] hero-cursor-blink pointer-events-none" />
            </span>
          )}

          {LINE_1.map((char, index) => {
            const isRevealed = shouldReduceMotion || index < animState.chars1;
            const hasCursor = showCursor && cursorLine === 1 && animState.chars1 === index + 1;
            return (
              <span key={`l1-${index}`} className="inline-block relative">
                <span
                  className={`inline-block hero-aryan-ink transition-[opacity,transform,filter] duration-135 ease-out ${isRevealed
                    ? "opacity-100 translate-y-0 filter-none"
                    : "opacity-0 translate-y-[3px] blur-[0.75px]"
                    }`}
                >
                  {char}
                </span>
                {showPostRevealSheen && isRevealed && (
                  <span
                    className="hero-spectral-sheen-char"
                    style={{ animationDelay: `${380 + index * 46}ms` }}
                  >
                    {char}
                  </span>
                )}
                {hasCursor && (
                  <span className="absolute left-full bottom-[0.06em] h-[0.76em] w-[2px] sm:w-[2.5px] lg:w-[3px] bg-[#C5A6FF] shadow-[0_0_8px_rgba(167,122,255,0.65)] hero-cursor-blink pointer-events-none" />
                )}
              </span>
            );
          })}
        </span>

        {/* Line 2: Kelkar. — expressive slanted signature with deliberate air gap & shared optical axis */}
        <span className="block relative w-fit mt-[0.08em] sm:mt-[0.11em] -ml-[0.06em] sm:-ml-[0.08em]">
          <span className="inline-block hero-signature-tilt">
            <span
              className={`hero-glitch-line hero-glitch-line--signature hero-signature-ink ${alluraSignature.className} inline-block relative pl-[0.12em] pr-[0.16em] pt-[0.08em] pb-[0.18em] text-[1.18em] sm:text-[1.21em] leading-[0.88] font-normal tracking-[0.022em] whitespace-nowrap overflow-visible drop-shadow-[0_3px_10px_rgba(6,5,12,0.88)] transition-[opacity,clip-path,filter] duration-150 ease-out ${isSignatureStarted ? "opacity-100" : "opacity-0"
                }`}
              style={
                isSignatureComplete
                  ? undefined
                  : {
                    clipPath: `inset(-0.34em ${100 - signatureRevealPct}% -0.34em -0.24em)`,
                  }
              }
              data-text={SIGNATURE_TEXT}
            >
              {SIGNATURE_TEXT}
              {showPostRevealSheen && (
                <span className="hero-spectral-sheen-word" aria-hidden="true">
                  {SIGNATURE_TEXT}
                </span>
              )}
            </span>
          </span>

          {/* Cursor tracking connected pen advance during TYPING_KELKAR */}
          {showCursor && cursorLine === 2 && (
            <span
              className="absolute bottom-[0.34em] h-[0.62em] w-[2px] sm:w-[2.5px] lg:w-[3px] bg-[#D9B9FF] shadow-[0_0_6px_rgba(217,185,255,0.7)] hero-cursor-blink pointer-events-none transition-[left] duration-100 ease-out"
              style={{
                left: `calc(0.12em + (100% - 0.28em) * ${signatureRevealPct / 100})`,
              }}
            />
          )}

          {/* LAYER 3 (z-20): Extended Signature Underline SVG sitting clearly below Kelkar. */}
          <svg
            aria-hidden="true"
            focusable="false"
            viewBox="0 0 420 46"
            fill="none"
            className="pointer-events-none absolute left-[0.04em] top-[78%] sm:top-[80%] h-[0.36em] w-[112%] sm:w-[116%] overflow-visible z-20"
          >
            <defs>
              <linearGradient id={underlineGradId} x1="0%" y1="50%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#9872E8" stopOpacity="0.16" />
                <stop offset="20%" stopColor="#B58AFF" stopOpacity="0.82" />
                <stop offset="56%" stopColor="#FFF9F0" stopOpacity="1" />
                <stop offset="78%" stopColor="#D9B9FF" stopOpacity="0.84" />
                <stop offset="100%" stopColor="#9872E8" stopOpacity="0" />
              </linearGradient>
              <radialGradient id={sparkGradId} cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FFFDFB" stopOpacity="1" />
                <stop offset="40%" stopColor="#D9B9FF" stopOpacity="0.88" />
                <stop offset="100%" stopColor="#9872E8" stopOpacity="0" />
              </radialGradient>
            </defs>
            <path
              d={underlinePathD}
              stroke={`url(#${underlineGradId})`}
              strokeWidth="1.65"
              strokeLinecap="round"
              pathLength={380}
              style={{
                strokeDashoffset: underlineDashOffset,
                opacity: underlineOpacity,
              }}
              className="hero-signature-flourish"
            />
            {!shouldReduceMotion && (
              <path
                d={underlinePathD}
                stroke="#FFFDFB"
                strokeWidth="2"
                strokeLinecap="round"
                pathLength={380}
                className={`hero-underline-gleam ${isHighlightSweeping ? "hero-underline-gleam--active" : ""}`}
              />
            )}
            <circle
              cx="236"
              cy="19.5"
              r="4.2"
              fill={`url(#${sparkGradId})`}
              className={`hero-underline-spark origin-[236px_19.5px] ${showSignatureSparkle ? "hero-underline-spark--visible" : ""
                }`}
            />
          </svg>

          {/* Luminous Elongated Four-Point Star near right end of signature */}
          <svg
            aria-hidden="true"
            focusable="false"
            viewBox="0 0 28 28"
            fill="none"
            className={`pointer-events-none absolute -right-[0.14em] sm:-right-[0.2em] top-[0.34em] h-[0.24em] w-[0.24em] text-[#FFFDFB] drop-shadow-[0_0_8px_rgba(217,185,255,0.82)] z-20 hero-signature-star ${showSignatureSparkle ? "hero-signature-star--visible" : ""
              }`}
          >
            <path
              d="M14 0.8 C14.7 10.6, 17.4 13.3, 27.2 14 C17.4 14.7, 14.7 17.4, 14 27.2 C13.3 17.4, 10.6 14.7, 0.8 14 C10.6 13.3, 13.3 10.6, 14 0.8 Z"
              fill="currentColor"
            />
          </svg>
        </span>
      </span>

      {/* Temporal Echo Ghost Displacement Layer during active Glitch Burst */}
      {animState.isGlitching && !shouldReduceMotion && (
        <span
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none select-none hero-glitch-echo z-10 text-[#A86BFF]/55"
        >
          <span
            className={`${soraDisplay.className} block w-fit font-bold tracking-[0.044em] leading-[0.88] whitespace-nowrap`}
          >
            ARYAN
          </span>
          <span className="block w-fit mt-[0.08em] sm:mt-[0.11em] -ml-[0.06em] sm:-ml-[0.08em]">
            <span className="inline-block hero-signature-tilt">
              <span
                className={`${alluraSignature.className} inline-block pl-[0.12em] pr-[0.16em] pt-[0.08em] pb-[0.18em] text-[1.18em] sm:text-[1.21em] leading-[0.88] font-normal tracking-[0.022em] whitespace-nowrap text-[#22E6FF]/50`}
              >
                {SIGNATURE_TEXT}
              </span>
            </span>
          </span>
        </span>
      )}

      {/* Effect E: Digital Glitch Raster Scanline Overlay */}
      {animState.isGlitching && !shouldReduceMotion && (
        <div
          aria-hidden="true"
          className="absolute -inset-x-2 inset-y-0 pointer-events-none select-none hero-glitch-scanlines z-20 [mask-image:radial-gradient(ellipse_at_center,black_48%,transparent_98%)]"
        />
      )}

      {/* Archival Micro-Scan Line during Glitch */}
      {animState.isGlitching && !shouldReduceMotion && (
        <div
          aria-hidden="true"
          className="absolute inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#7CE8FF]/55 to-transparent pointer-events-none hero-scan-line z-30"
        />
      )}

      {/* Existing Specular Lavender Light Sweep Beam (preserved on glitch & hover) */}
      {sweepActive && !shouldReduceMotion && (
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none overflow-hidden mix-blend-screen z-30 [mask-image:linear-gradient(to_bottom,transparent,black_22%,black_78%,transparent)]"
        >
          <div className="absolute top-0 bottom-0 w-36 sm:w-52 lg:w-64 bg-gradient-to-r from-transparent via-[#A5A0DC]/45 to-transparent hero-light-sweep-beam" />
        </div>
      )}
    </h1>
  );
}
