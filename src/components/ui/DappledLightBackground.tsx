"use client";

import React, { useEffect, useId, useRef } from "react";
import { useReducedMotion } from "motion/react";

export interface DappledLightBackgroundProps {
  /** Overall light intensity multiplier (default 0.90) */
  intensity?: number;
  /** Disable animation loop when true */
  paused?: boolean;
  /** Optional custom class names on root container */
  className?: string;
}

/**
 * 28-deg angled architectural 4-pane window rectangle in 1440 x 900 coordinate space.
 * Centerline sweeps diagonally toward the right-hand portrait frame without leaking
 * bright glare into the top-left navbar corner.
 */
const WINDOW_POLYGON_POINTS = "-60,-195 1060,375 845,770 -265,180";

/**
 * DappledLightBackground
 *
 * Clean architectural four-pane window light projection aimed at a 28-deg diagonal
 * toward the right-hand portrait on pure #0A0A0A obsidian, with subtle cloud brightness
 * modulation, scoped film grain, and a dark top-left navbar anchor.
 * Renders zero foliage, leaf, twig, or wing elements.
 */
export function DappledLightBackground({
  intensity = 0.9,
  paused = false,
  className = "",
}: DappledLightBackgroundProps) {
  const shouldReduceMotion = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const uid = useId().replace(/:/g, "");
  const beamGradId = `dappled-beam-${uid}`;
  const paneHighlightId = `dappled-pane-hi-${uid}`;

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    const syncVisibility = () => {
      if (document.hidden || paused || shouldReduceMotion) {
        el.classList.add("dappled-paused");
      } else {
        el.classList.remove("dappled-paused");
      }
    };

    syncVisibility();
    document.addEventListener("visibilitychange", syncVisibility);
    return () => {
      document.removeEventListener("visibilitychange", syncVisibility);
    };
  }, [paused, shouldReduceMotion]);

  const clampedIntensity = Math.min(1.2, Math.max(0.4, intensity));

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className={`fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#0A0A0A] ${className}`}
    >
      {/* 1. Ambient Dark Wall Wash — quiet obsidian near top-left, soft violet diffusion mid-left */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          opacity: clampedIntensity,
          backgroundImage:
            "radial-gradient(ellipse 64% 58% at 28% 28%, rgba(143, 125, 255, 0.14) 0%, rgba(181, 176, 209, 0.05) 46%, #0A0A0A 100%)",
        }}
      />

      {/* 2. Top-Left 28° Angled 4-Pane Window Projection Aimed Cleanly Toward Portrait */}
      <div
        className="absolute -top-[4vh] -left-[8vw] sm:-top-[2vh] sm:-left-[3vw] md:top-0 md:left-0 w-[148vw] sm:w-[110vw] md:w-[94vw] max-w-[1680px] aspect-[1440/900] pointer-events-none"
        style={{
          opacity: clampedIntensity,
        }}
      >
        {/* 2a. Soft Bloom Halo */}
        <div className="absolute inset-0 blur-[40px] opacity-[0.54]">
          <svg viewBox="0 0 1440 900" fill="none" className="w-full h-full">
            <defs>
              <linearGradient id={`${beamGradId}-halo`} x1="6%" y1="8%" x2="78%" y2="76%">
                <stop offset="0%" stopColor="#9A8CFF" stopOpacity="0.48" />
                <stop offset="20%" stopColor="#B8ABFF" stopOpacity="0.86" />
                <stop offset="52%" stopColor="#8F7DFF" stopOpacity="0.76" />
                <stop offset="100%" stopColor="#7561EC" stopOpacity="0.42" />
              </linearGradient>
            </defs>
            <polygon points={WINDOW_POLYGON_POINTS} fill={`url(#${beamGradId}-halo)`} />
          </svg>
        </div>

        {/* 2b. Core Luminous 4-Pane Projection */}
        <div className="absolute inset-0 dappled-cloud-modulation">
          <div className="w-full h-full blur-[13px] md:blur-[16px] opacity-[0.84]">
            <svg viewBox="0 0 1440 900" fill="none" className="w-full h-full">
              <defs>
                <linearGradient id={beamGradId} x1="6%" y1="10%" x2="80%" y2="74%">
                  <stop offset="0%" stopColor="#988BFF" stopOpacity="0.42" />
                  <stop offset="18%" stopColor="#C8BEFF" stopOpacity="0.88" />
                  <stop offset="38%" stopColor="#9E8FFF" stopOpacity="0.88" />
                  <stop offset="72%" stopColor="#8F7DFF" stopOpacity="0.82" />
                  <stop offset="100%" stopColor="#7761EA" stopOpacity="0.64" />
                </linearGradient>
                <radialGradient id={paneHighlightId} cx="48%" cy="40%" r="54%">
                  <stop offset="0%" stopColor="#CEC4FF" stopOpacity="0.34" />
                  <stop offset="56%" stopColor="#8F7DFF" stopOpacity="0.16" />
                  <stop offset="100%" stopColor="#8F7DFF" stopOpacity="0" />
                </radialGradient>
              </defs>

              <polygon
                points={WINDOW_POLYGON_POINTS}
                fill={`url(#${beamGradId})`}
                stroke="#A597FF"
                strokeOpacity="0.26"
                strokeWidth="14"
                strokeLinejoin="round"
              />
              <polygon points={WINDOW_POLYGON_POINTS} fill={`url(#${paneHighlightId})`} />

              {/* Four-pane mullions */}
              <line
                x1="-162"
                y1="-8"
                x2="960"
                y2="580"
                stroke="#09070F"
                strokeWidth="26"
                strokeLinecap="butt"
              />
              <line
                x1="445"
                y1="40"
                x2="195"
                y2="495"
                stroke="#09070F"
                strokeWidth="22"
                strokeLinecap="butt"
              />
            </svg>
          </div>
        </div>

        {/* 2c. Fine Film Grain Scoped Specifically to the Lit Window Region */}
        <div
          className="absolute inset-0 pointer-events-none bg-grain opacity-[0.14] mix-blend-soft-light"
          style={{
            clipPath: "polygon(-4.2% -21.7%, 73.6% 41.7%, 58.7% 85.6%, -18.4% 20%)",
            maskImage:
              "radial-gradient(ellipse 70% 62% at 40% 38%, rgba(0,0,0,1) 20%, rgba(0,0,0,0.45) 68%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 70% 62% at 40% 38%, rgba(0,0,0,1) 20%, rgba(0,0,0,0.45) 68%, transparent 100%)",
          }}
        />
      </div>

      {/* 3. Subtle Contrast Cushion under Left Hero Display Column */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 28% 32% at 19% 30%, rgba(10, 10, 10, 0.20) 0%, rgba(10, 10, 10, 0.06) 58%, transparent 88%)",
        }}
      />

      {/* 4. Top-Left Navbar Leak Guard + Lower-Edge Obsidian Grounding (#0A0A0A) */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: [
            "radial-gradient(ellipse 30% 18% at 8% 4%, rgba(10, 10, 10, 0.86) 0%, rgba(10, 10, 10, 0.44) 55%, transparent 100%)",
            "linear-gradient(to bottom, rgba(10, 10, 10, 0.72) 0%, rgba(10, 10, 10, 0.22) 8%, transparent 18%, transparent 78%, #0A0A0A 100%)",
          ].join(", "),
        }}
      />
    </div>
  );
}
