"use client";

import React from "react";
import { useReducedMotion } from "motion/react";

export type BotanicalPhase =
  | "DORMANT"            // 0.00 – 3.30s: Zero flowers visible (typography reveal & light reflection)
  | "STEM_GROWTH"        // 3.30 – 3.80s: Woody stems & closed buds grow along natural paths
  | "BLOOM_TOP_PURPLE"   // 3.80 – 4.22s: 1. Upper-center Purple Lily blossoms open
  | "BLOOM_RED_SPIDER"   // 4.22 – 4.62s: 2. Upper-left Red Spider Lily blossoms open
  | "BLOOM_BLUE_SPIDER"  // 4.62 – 5.02s: 3. Upper-right Blue Spider Lily blossoms open
  | "BLOOM_LOW_PURPLE"   // 5.02 – 5.50s: 4. Lower-right Purple Lily blossoms & foreground accents unfurl
  | "FINAL_HERO";        // > 5.50s: Settled living masterpiece matching reference image

interface BotanicalBloomProps {
  layer: "background" | "foreground";
  botanicalPhase: BotanicalPhase;
  isHovered?: boolean;
}

/**
 * BotanicalBloom — Faithful Cinematic Botanical Typography System
 *
 * Visual Source of Truth: User Reference Target (1024x576)
 *
 * Placement & Proportions:
 * - Master Artwork: 1024 x 419
 * - Centered layout: left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2
 * - Coordinate mapping preserves exact proportions between centered typography and botanical artwork
 *
 * Natural Flower Bloom Sequence (User-Specified):
 * 1. Upper-center Purple Lily (475, 113)
 * 2. Upper-left Red Spider Lily (159, 162)
 * 3. Upper-right Blue Spider Lily (917, 139)
 * 4. Lower-right Purple Lily (735, 298)
 *
 * Depth Layers:
 * - Layer A (background, z-0): Ambient depth glow, woody vines, foliage, flower bodies
 * - Layer B (typography, z-10): ARYAN centered over KELKAR. in Bodoni Moda Italic
 * - Layer C (foreground, z-20): Authentic leaves and petal lobes crossing in front of letters,
 *   4-pointed specular diamond star glints, drifting floating petals
 */
export function BotanicalBloom({
  layer,
  botanicalPhase,
  isHovered = false,
}: BotanicalBloomProps) {
  const shouldReduceMotion = useReducedMotion();

  // Dormant during initial typography reveal: render nothing
  if (botanicalPhase === "DORMANT" && !shouldReduceMotion) {
    return null;
  }

  const isSettled = shouldReduceMotion || botanicalPhase === "FINAL_HERO";
  const hasStems = isSettled || botanicalPhase !== "DORMANT";
  const hasTopPurple = isSettled || botanicalPhase === "BLOOM_TOP_PURPLE" || botanicalPhase === "BLOOM_RED_SPIDER" || botanicalPhase === "BLOOM_BLUE_SPIDER" || botanicalPhase === "BLOOM_LOW_PURPLE";
  const hasRedSpider = isSettled || botanicalPhase === "BLOOM_RED_SPIDER" || botanicalPhase === "BLOOM_BLUE_SPIDER" || botanicalPhase === "BLOOM_LOW_PURPLE";
  const hasBlueSpider = isSettled || botanicalPhase === "BLOOM_BLUE_SPIDER" || botanicalPhase === "BLOOM_LOW_PURPLE";
  const hasLowerPurple = isSettled || botanicalPhase === "BLOOM_LOW_PURPLE";

  return (
    <div
      aria-hidden="true"
      className={`absolute inset-0 pointer-events-none select-none overflow-visible ${
        layer === "background" ? "z-0" : "z-20"
      } ${isHovered ? "hero-bloom-shimmer-active" : ""}`}
    >
      <svg
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[154%] h-[172%] overflow-visible pointer-events-none"
        viewBox="0 0 1024 419"
        preserveAspectRatio="none"
      >
        <defs>
          {/* Seamless Edge-Free Ambient Glow Gradients */}
          <radialGradient id="auraTopPurple" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#A855F7" stopOpacity="0.45" />
            <stop offset="55%" stopColor="#7C3AED" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#4C1D95" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="auraRed" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#DC2626" stopOpacity="0.45" />
            <stop offset="50%" stopColor="#991B1B" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#7F1D1D" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="auraBlue" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#00D2FF" stopOpacity="0.45" />
            <stop offset="50%" stopColor="#2563EB" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#1E3A8A" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="auraLowerPurple" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#C084FC" stopOpacity="0.45" />
            <stop offset="55%" stopColor="#9333EA" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#581C87" stopOpacity="0" />
          </radialGradient>

          {/* Radial Bloom Flare Gradients */}
          <radialGradient id="flareGoldBloom" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
            <stop offset="35%" stopColor="#FEF08A" stopOpacity="0.85" />
            <stop offset="70%" stopColor="#E9D5FF" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#C084FC" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="flareRedBloom" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
            <stop offset="35%" stopColor="#FCA5A5" stopOpacity="0.85" />
            <stop offset="70%" stopColor="#EF4444" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#991B1B" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="flareBlueBloom" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
            <stop offset="35%" stopColor="#BAE6FD" stopOpacity="0.85" />
            <stop offset="70%" stopColor="#38BDF8" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#1D4ED8" stopOpacity="0" />
          </radialGradient>

          {/* Layer C: Foreground Intertwining Accents Mask */}
          {/* Exposes only the specific leaf tips and petal lobes that wrap in front of letter strokes */}
          <mask id="heroFgAccentsMask">
            <rect x="0" y="0" width="1024" height="419" fill="black" />
            {/* 1. Leaf curling across left leg of 'A' in ARYAN */}
            <circle cx="215" cy="188" r="25" fill="white" />
            {/* 2. Leaf curling near waist of 'R' in ARYAN */}
            <circle cx="320" cy="168" r="22" fill="white" />
            {/* 3. Leaf tip crossing in front of vertical stem of 'Y' in ARYAN */}
            <circle cx="435" cy="168" r="22" fill="white" />
            {/* 4. Woody vine looping across baseline of 'K' in KELKAR */}
            <ellipse cx="195" cy="305" rx="24" ry="18" fill="white" />
            {/* 5. Leaf curling across right leg of 'A' in KELKAR */}
            <circle cx="615" cy="308" r="24" fill="white" />
            {/* 6. Petal tip of lower purple lily brushing across 'R' in KELKAR */}
            <ellipse cx="718" cy="295" rx="22" ry="26" fill="white" />
          </mask>
        </defs>

        {/* ====================================================================
            LAYER A: BACKGROUND BOTANICAL ELEMENTS (z-0, Behind Typography)
            ==================================================================== */}
        {layer === "background" && (
          <g className="hero-botanical-bg-layer">
            {/* Ambient Depth Glows behind key blooms */}
            <g
              className="hero-botanical-auras transition-opacity duration-1000"
              style={{ opacity: isSettled ? 0.9 : 0.6 }}
            >
              <circle cx="475" cy="113" r="85" fill="url(#auraTopPurple)" />
              <circle cx="159" cy="162" r="75" fill="url(#auraRed)" />
              <circle cx="917" cy="139" r="75" fill="url(#auraBlue)" />
              <circle cx="735" cy="298" r="80" fill="url(#auraLowerPurple)" />
            </g>

            {/* --- SETTLED STATE: 100% Master Asset Pixel Fidelity --- */}
            {isSettled ? (
              <image
                href="/images/botanical/master_botanical_transparent.png"
                x="0"
                y="0"
                width="1024"
                height="419"
                preserveAspectRatio="none"
                opacity={0.99}
              />
            ) : (
              /* --- PROGRESSIVE BLOOM TIMELINE --- */
              <g className="hero-progressive-bloom-group">
                {/* STAGE 3: Woody Vines, Foliage & Buds Emergence */}
                {hasStems && (
                  <g
                    className="hero-vines-emerge-anim"
                    style={{
                      animation: "stemDrawContinuously 0.55s cubic-bezier(0.25, 1, 0.35, 1) both",
                    }}
                  >
                    <image
                      href="/images/botanical/layer_vines_foliage.png"
                      x="0"
                      y="0"
                      width="1024"
                      height="419"
                      preserveAspectRatio="none"
                      opacity={0.98}
                    />
                  </g>
                )}

                {/* STAGE 6.1: 1. Upper-center Purple Lily blooms at (475, 113) */}
                {hasTopPurple && (
                  <g
                    style={{
                      transformOrigin: "475px 113px",
                      animation:
                        botanicalPhase === "BLOOM_TOP_PURPLE"
                          ? "botanicalFlowerBloom 0.75s cubic-bezier(0.34, 1.35, 0.64, 1) both"
                          : "none",
                    }}
                  >
                    <image
                      href="/images/botanical/layer_flower_top_purple.png"
                      x="0"
                      y="0"
                      width="1024"
                      height="419"
                      preserveAspectRatio="none"
                      opacity={0.99}
                    />
                    {botanicalPhase === "BLOOM_TOP_PURPLE" && (
                      <circle
                        cx="475"
                        cy="113"
                        r="55"
                        fill="url(#flareGoldBloom)"
                        className="hero-bloom-flare-anim"
                        style={{ "--flare-delay": "0.15s", "--flare-duration": "0.65s" } as React.CSSProperties}
                      />
                    )}
                  </g>
                )}

                {/* STAGE 6.2: 2. Upper-left Red Spider Lily blooms at (159, 162) */}
                {hasRedSpider && (
                  <g
                    style={{
                      transformOrigin: "159px 162px",
                      animation:
                        botanicalPhase === "BLOOM_RED_SPIDER"
                          ? "botanicalFlowerBloom 0.85s cubic-bezier(0.34, 1.35, 0.64, 1) both"
                          : "none",
                    }}
                  >
                    <image
                      href="/images/botanical/layer_flower_red.png"
                      x="0"
                      y="0"
                      width="1024"
                      height="419"
                      preserveAspectRatio="none"
                      opacity={0.99}
                    />
                    {botanicalPhase === "BLOOM_RED_SPIDER" && (
                      <circle
                        cx="159"
                        cy="162"
                        r="60"
                        fill="url(#flareRedBloom)"
                        className="hero-bloom-flare-anim"
                        style={{ "--flare-delay": "0.1s", "--flare-duration": "0.7s" } as React.CSSProperties}
                      />
                    )}
                  </g>
                )}

                {/* STAGE 6.3: 3. Upper-right Blue Spider Lily blooms at (917, 139) */}
                {hasBlueSpider && (
                  <g
                    style={{
                      transformOrigin: "917px 139px",
                      animation:
                        botanicalPhase === "BLOOM_BLUE_SPIDER"
                          ? "botanicalFlowerBloom 0.85s cubic-bezier(0.34, 1.35, 0.64, 1) both"
                          : "none",
                    }}
                  >
                    <image
                      href="/images/botanical/layer_flower_blue.png"
                      x="0"
                      y="0"
                      width="1024"
                      height="419"
                      preserveAspectRatio="none"
                      opacity={0.99}
                    />
                    {botanicalPhase === "BLOOM_BLUE_SPIDER" && (
                      <circle
                        cx="917"
                        cy="139"
                        r="55"
                        fill="url(#flareBlueBloom)"
                        className="hero-bloom-flare-anim"
                        style={{ "--flare-delay": "0.12s", "--flare-duration": "0.7s" } as React.CSSProperties}
                      />
                    )}
                  </g>
                )}

                {/* STAGE 6.4: 4. Lower-right Purple Lily blooms at (735, 298) */}
                {hasLowerPurple && (
                  <g
                    style={{
                      transformOrigin: "735px 298px",
                      animation:
                        botanicalPhase === "BLOOM_LOW_PURPLE"
                          ? "botanicalFlowerBloom 0.75s cubic-bezier(0.34, 1.35, 0.64, 1) both"
                          : "none",
                    }}
                  >
                    <image
                      href="/images/botanical/layer_flower_lower_purple.png"
                      x="0"
                      y="0"
                      width="1024"
                      height="419"
                      preserveAspectRatio="none"
                      opacity={0.99}
                    />
                    {botanicalPhase === "BLOOM_LOW_PURPLE" && (
                      <circle
                        cx="735"
                        cy="298"
                        r="50"
                        fill="url(#flareGoldBloom)"
                        className="hero-bloom-flare-anim"
                        style={{ "--flare-delay": "0.15s", "--flare-duration": "0.65s" } as React.CSSProperties}
                      />
                    )}
                  </g>
                )}
              </g>
            )}
          </g>
        )}

        {/* ====================================================================
            LAYER C: FOREGROUND INTERTWINING ACCENTS (z-20, In Front of Typography)
            ==================================================================== */}
        {layer === "foreground" && (hasLowerPurple || isSettled) && (
          <g className="hero-botanical-fg-layer">
            {/* Selective authentic leaves/petals crossing IN FRONT of letter strokes */}
            <image
              href="/images/botanical/master_botanical_transparent.png"
              x="0"
              y="0"
              width="1024"
              height="419"
              preserveAspectRatio="none"
              mask="url(#heroFgAccentsMask)"
              opacity={0.99}
            />

            {/* Specular 4-pointed Diamond Star Glints (Reference Target) */}
            {isSettled && (
              <g className="hero-specular-glints">
                {/* Glint 1: Apex of first 'A' */}
                <g transform="translate(245, 115)" className="hero-diamond-glint">
                  <polygon points="0,-7 2.2,0 0,7 -2.2,0" fill="#FFFFFF" style={{ filter: "drop-shadow(0 0 5px #FFFFFF)" }} />
                  <circle cx="0" cy="0" r="1.0" fill="#FFFFFF" />
                </g>

                {/* Glint 2: Intersection of 'K' in KELKAR */}
                <g transform="translate(565, 305)" className="hero-diamond-glint" style={{ animationDelay: "1.2s" }}>
                  <polygon points="0,-6 1.8,0 0,6 -1.8,0" fill="#FFFFFF" style={{ filter: "drop-shadow(0 0 4px #D4BEFF)" }} />
                  <circle cx="0" cy="0" r="0.8" fill="#FFFFFF" />
                </g>

                {/* Glint 3: Near luminous period '.' */}
                <g transform="translate(850, 310)" className="hero-diamond-glint" style={{ animationDelay: "2.4s" }}>
                  <polygon points="0,-7 2.2,0 0,7 -2.2,0" fill="#FFFFFF" style={{ filter: "drop-shadow(0 0 6px #B082F8)" }} />
                  <circle cx="0" cy="0" r="1.0" fill="#FFFFFF" />
                </g>

                {/* Glint 4: Golden stamen tip of Top Purple Lily */}
                <g transform="translate(470, 105)" className="hero-diamond-glint" style={{ animationDelay: "1.8s" }}>
                  <polygon points="0,-5 1.5,0 0,5 -1.5,0" fill="#FFFBEB" style={{ filter: "drop-shadow(0 0 4px #FDE047)" }} />
                  <circle cx="0" cy="0" r="0.7" fill="#FFFFFF" />
                </g>
              </g>
            )}

            {/* Floating drifting petals */}
            {isSettled && (
              <g className="hero-drifting-petals">
                {/* Petal drifting above 'N' */}
                <g className="hero-petal-float-a" transform="translate(895, 78)">
                  <circle cx="0" cy="0" r="2.5" fill="#C084FC" opacity="0.8" style={{ filter: "drop-shadow(0 0 4px #A855F7)" }} />
                </g>
                {/* Petal drifting below 'K' */}
                <g className="hero-petal-float-b" transform="translate(265, 375)">
                  <circle cx="0" cy="0" r="2.0" fill="#C084FC" opacity="0.75" style={{ filter: "drop-shadow(0 0 4px #9333EA)" }} />
                </g>
              </g>
            )}
          </g>
        )}
      </svg>
    </div>
  );
}
