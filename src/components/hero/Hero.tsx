"use client";

import React, { useId, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { ArrowDownRight, ArrowUpRight, CornerDownRight, Activity } from "lucide-react";
import { profileData } from "@/data/profile";
import { HeroName } from "@/components/hero/HeroName";
import {
  EASINGS,
  DURATIONS,
  TIMING,
  getAccessibleTransition,
} from "@/lib/motion";

export function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const uid = useId().replace(/:/g, "");
  const mainMaskId = `hero-main-portrait-mask-${uid}`;
  const mainFilterId = `hero-main-portrait-edge-${uid}`;
  const mainGradId = `hero-main-portrait-grad-${uid}`;
  const floatMaskId = `hero-float-portrait-mask-${uid}`;
  const floatFilterId = `hero-float-portrait-edge-${uid}`;
  const floatGradId = `hero-float-portrait-grad-${uid}`;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const photoY = useTransform(scrollYProgress, [0, 1], [0, shouldReduceMotion ? 0 : 28]);
  const floatingPhotoY = useTransform(scrollYProgress, [0, 1], [0, shouldReduceMotion ? 0 : -22]);

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative min-h-[92vh] flex flex-col justify-between pt-24 sm:pt-28 pb-8 sm:pb-10 border-b border-[rgba(255,255,255,0.08)] bg-transparent"
    >
      {/* Inline SVG defs for organic feathered portrait masks (perimeter only; image stays crisp) */}
      <svg
        width="0"
        height="0"
        aria-hidden="true"
        focusable="false"
        className="absolute w-0 h-0 overflow-hidden pointer-events-none"
      >
        <defs>
          <filter
            id={mainFilterId}
            filterUnits="objectBoundingBox"
            primitiveUnits="objectBoundingBox"
            x="-10%"
            y="-10%"
            width="120%"
            height="120%"
            colorInterpolationFilters="sRGB"
          >
            <feTurbulence
              type="fractalNoise"
              baseFrequency="3.8 3.2"
              numOctaves="4"
              seed="14"
              result="mainNoise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="mainNoise"
              scale="0.068"
              xChannelSelector="R"
              yChannelSelector="G"
              result="mainOrganic"
            />
            <feGaussianBlur in="mainOrganic" stdDeviation="0.022 0.026" />
          </filter>

          <radialGradient id={mainGradId} cx="52%" cy="46%" r="68%" fx="52%" fy="44%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
            <stop offset="70%" stopColor="#ffffff" stopOpacity="1" />
            <stop offset="86%" stopColor="#cfcfcf" stopOpacity="0.82" />
            <stop offset="96%" stopColor="#525252" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>

          <mask
            id={mainMaskId}
            maskUnits="objectBoundingBox"
            maskContentUnits="objectBoundingBox"
          >
            <g filter={`url(#${mainFilterId})`}>
              <rect
                x="0.06"
                y="0.05"
                width="0.88"
                height="0.89"
                rx="0.13"
                ry="0.11"
                fill={`url(#${mainGradId})`}
              />
            </g>
          </mask>

          <filter
            id={floatFilterId}
            filterUnits="objectBoundingBox"
            primitiveUnits="objectBoundingBox"
            x="-10%"
            y="-10%"
            width="120%"
            height="120%"
            colorInterpolationFilters="sRGB"
          >
            <feTurbulence
              type="fractalNoise"
              baseFrequency="7.2 6.4"
              numOctaves="3"
              seed="29"
              result="floatNoise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="floatNoise"
              scale="0.032"
              xChannelSelector="R"
              yChannelSelector="G"
              result="floatOrganic"
            />
            <feGaussianBlur in="floatOrganic" stdDeviation="0.020 0.022" />
          </filter>

          <radialGradient id={floatGradId} cx="50%" cy="52%" r="63%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
            <stop offset="66%" stopColor="#ffffff" stopOpacity="1" />
            <stop offset="84%" stopColor="#c8c8c8" stopOpacity="0.76" />
            <stop offset="95%" stopColor="#464646" stopOpacity="0.26" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>

          <mask
            id={floatMaskId}
            maskUnits="objectBoundingBox"
            maskContentUnits="objectBoundingBox"
          >
            <g filter={`url(#${floatFilterId})`}>
              <rect
                x="0.045"
                y="0.045"
                width="0.91"
                height="0.91"
                rx="0.10"
                ry="0.085"
                fill={`url(#${floatGradId})`}
              />
            </g>
          </mask>
        </defs>
      </svg>
      {/* Soft Vignette Overlay strictly behind text to preserve crisp readability */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute top-1/4 -left-1/4 w-[600px] h-[600px] rounded-full bg-[radial-gradient(circle,rgba(5,4,10,0.80)_0%,transparent_70%)]" />
        <div className="absolute bottom-0 inset-x-0 h-28 bg-gradient-to-t from-[#05040A]/60 to-transparent" />
      </div>

      <div className="max-w-[1536px] 2xl:max-w-[1720px] mx-auto px-6 sm:px-8 lg:px-12 xl:px-16 w-full relative z-10 my-auto">
        {/* 1. Top Technical Metadata Bar (Archival Telemetry) */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={getAccessibleTransition(
            { duration: 0.55, delay: 0.05, ease: EASINGS.smoothEditorial },
            shouldReduceMotion
          )}
          className="flex flex-wrap items-center justify-between gap-4 pb-4 mb-6 sm:mb-8 border-b border-[rgba(255,255,255,0.08)] text-[11px] font-code text-[#9A9EB8]"
        >
          <div className="flex items-center gap-2">
            <span className={`w-2 h-2 rounded-full bg-[#A5A0DC] ${shouldReduceMotion ? "" : "animate-pulse"}`} />
            <span className="text-[#F0EEF4] uppercase tracking-widest font-medium">
              {profileData.motto}
            </span>
          </div>

          <div className="hidden sm:flex items-center gap-4 text-[#9A9EB8]">
            <span className="flex items-center gap-1.5 text-[#A5A9C0]">
              <Activity className="w-3.5 h-3.5 text-emerald-400" />
              <span>ACTIVE CORRIDOR: MUMBAI [INFT]</span>
            </span>
            <span className="text-[rgba(255,255,255,0.2)]">|</span>
            <div className="flex items-center gap-3.5">
              <a
                href="#work"
                className="link-editorial hover:text-[#BAB5EB] transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-[#A5A0DC] rounded-xs"
              >
                [OBSERVATORY]
              </a>
              <a
                href="#laboratory"
                className="link-editorial hover:text-[#BAB5EB] transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-[#A5A0DC] rounded-xs"
              >
                [DECISION LAB]
              </a>
              <a
                href="#about"
                className="link-editorial hover:text-[#BAB5EB] transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-[#A5A0DC] rounded-xs"
              >
                [FIELD JOURNAL]
              </a>
            </div>
          </div>
        </motion.div>

        {/* Main Grid: Left Typography & Right Photographic Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-14 items-center">
          {/* Left Column: Expressive Editorial Typography (Expanded Prominence) */}
          <div className="lg:col-span-7 xl:col-span-7 space-y-6 sm:space-y-8">
            {/* 2. Signature Cinematic Editorial Headline */}
            <div className="pb-4 sm:pb-6 lg:pb-10">
              <HeroName />
            </div>

            {/* 3. Supporting Statement */}
            <motion.p
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={getAccessibleTransition(
                { duration: DURATIONS.heading, delay: 0.28, ease: EASINGS.smoothEditorial },
                shouldReduceMotion
              )}
              className="font-serif italic text-lg sm:text-xl md:text-2xl text-[#A5A9C0] max-w-2xl xl:max-w-3xl leading-relaxed"
            >
              &ldquo;{profileData.headline}&rdquo;
            </motion.p>

            {/* 4. Three Disciplines — Staggered micro-reveals */}
            <div className="space-y-2.5 pt-2 max-w-2xl xl:max-w-3xl border-t border-[rgba(255,255,255,0.08)]">
              {profileData.disciplines.map((d, idx) => (
                <motion.div
                  key={d.name}
                  initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={getAccessibleTransition(
                    { duration: 0.5, delay: 0.42 + idx * 0.08, ease: EASINGS.smoothEditorial },
                    shouldReduceMotion
                  )}
                  className="group flex flex-col sm:flex-row sm:items-baseline justify-between py-2 border-b border-[rgba(255,255,255,0.06)] hover:border-[rgba(165,160,220,0.4)] transition-colors"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="font-code text-[10px] text-[#A5A0DC] font-bold">
                      0{idx + 1}
                    </span>
                    <span className="font-code text-xs uppercase tracking-wider text-[#F0EEF4] group-hover:text-[#BAB5EB] transition-colors">
                      {d.name}
                    </span>
                  </div>
                  <span className="text-xs text-[#A5A9C0] font-light mt-1 sm:mt-0 sm:text-right sm:max-w-[340px]">
                    {d.description}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* 5. Actions */}
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={getAccessibleTransition(
                { duration: 0.55, delay: 0.68, ease: EASINGS.smoothEditorial },
                shouldReduceMotion
              )}
              className="flex flex-wrap items-center gap-5 pt-3"
            >
              <Link
                href="/work"
                className="btn-fluid group relative inline-flex items-center gap-2.5 font-code text-xs uppercase tracking-widest bg-[#F0EEF4] hover:bg-[#A5A0DC] text-[#101116] font-semibold px-7 py-3.5 rounded-full shadow-xl shadow-black/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A5A0DC]"
              >
                <span>EXPLORE SELECTED WORK</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>

              <Link
                href="/about"
                className="btn-fluid group inline-flex items-center gap-2 font-code text-xs uppercase tracking-widest text-[#F0EEF4] hover:text-[#BAB5EB] py-3.5 px-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A5A0DC] rounded-sm"
              >
                <span>A LITTLE ABOUT ME</span>
                <ArrowDownRight className="w-4 h-4 text-[#A5A0DC] group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform" />
              </Link>
            </motion.div>
          </div>

          {/* 6. Right Column: THE PHOTOGRAPHIC HERO COMPOSITION (Preserved Grand Diptych) */}
          <div className="lg:col-span-5 xl:col-span-5 relative flex justify-center lg:justify-end">
            {/* Composition Framing Container */}
            <div className="relative pt-2 pb-10 pl-4 sm:pl-6 pr-2 w-full max-w-[420px] sm:max-w-[460px] md:max-w-[500px] lg:max-w-[520px] xl:max-w-[560px]">

              {/* PRIMARY PORTRAIT COMPOSITION (Seamless Feathered Photographic Blend) */}
              <motion.div
                style={{ y: photoY }}
                className="relative"
              >
                <motion.div
                  initial={
                    shouldReduceMotion
                      ? { opacity: 1, y: 0, scale: 1 }
                      : { opacity: 0, y: 20, scale: 1.03 }
                  }
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={getAccessibleTransition(
                    { duration: TIMING.imageReveal, delay: 0.18, ease: EASINGS.smoothEditorial },
                    shouldReduceMotion
                  )}
                  className="relative aspect-[3/4] group"
                >
                  {/* Dual-layer mask: SVG organic boundary turbulence nested inside CSS directional fade */}
                  <div className="relative w-full h-full hero-portrait-feather">
                    <div
                      className="relative w-full h-full hero-portrait-svg-mask"
                      style={{
                        maskImage: `url(#${mainMaskId})`,
                        WebkitMaskImage: `url(#${mainMaskId})`,
                      }}
                    >
                      {/* Upward reveal curtain inside the feathered silhouette */}
                      <motion.div
                        initial={shouldReduceMotion ? { scaleY: 0 } : { scaleY: 1 }}
                        animate={{ scaleY: 0 }}
                        transition={getAccessibleTransition(
                          { duration: 1.05, delay: 0.22, ease: EASINGS.smoothEditorial },
                          shouldReduceMotion
                        )}
                        className="absolute inset-0 bg-[#0A0A0A] origin-top pointer-events-none z-30"
                      />

                      {/* Cinematic Image Layer — sharp central portrait with gentle breath */}
                      <div className={`relative w-full h-full ${shouldReduceMotion ? "" : "portrait-cinematic-breath"}`}>
                        <Image
                          src={profileData.photos.heroPortrait.src}
                          alt={profileData.photos.heroPortrait.alt}
                          fill
                          priority
                          decoding="async"
                          quality={82}
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 70vw, 750px"
                          className="object-cover object-top filter grayscale contrast-105 group-hover:grayscale-0 hover:grayscale-0 group-hover:contrast-100 group-hover:brightness-105 group-hover:scale-[1.02] transition-all duration-700 ease-out"
                        />
                      </div>

                      {/* Subtle top/bottom vignette lets sides/top dissolve natively into environment */}
                      <div
                        className="absolute inset-0 pointer-events-none z-10 transition-opacity duration-700 opacity-95 group-hover:opacity-75"
                        style={{
                          background:
                            "linear-gradient(to bottom, rgba(10,10,10,0.42) 0%, transparent 15%), linear-gradient(to top, rgba(10,10,10,0.90) 0%, rgba(10,10,10,0.34) 24%, transparent 48%)",
                        }}
                      />
                    </div>
                  </div>

                  {/* Bottom-Right Signature Watermark — stays crisp above dissolved base */}
                  <div className="absolute bottom-4 right-3 sm:bottom-5 sm:right-5 text-right pointer-events-none z-20 max-w-[160px] sm:max-w-[240px]">
                    <p className="font-editorial italic text-xl sm:text-3xl text-[#F0EEF4] font-medium leading-none drop-shadow-[0_2px_12px_rgba(5,4,10,0.95)] tracking-wide">
                      Aryan Kelkar
                    </p>
                    <p className="font-code text-[9.5px] sm:text-[11px] text-[#959BB5] mt-1.5 tracking-wider uppercase drop-shadow-[0_2px_8px_rgba(5,4,10,0.9)]">
                      Information Technology Student &amp; Builder
                    </p>
                  </div>
                </motion.div>
              </motion.div>

              {/* SECONDARY FLOATING ACCENT PORTRAIT (Restrained Feathered Edge Separation) */}
              <motion.div
                style={{ y: floatingPhotoY }}
                initial={
                  shouldReduceMotion
                    ? { opacity: 1, y: 0, rotate: -3, scale: 1 }
                    : { opacity: 0, y: 22, rotate: -5.5, scale: 0.95 }
                }
                animate={{ opacity: 1, y: 0, rotate: -3, scale: 1 }}
                transition={getAccessibleTransition(
                  { duration: 0.95, delay: 0.45, ease: EASINGS.smoothEditorial },
                  shouldReduceMotion
                )}
                className="absolute -bottom-5 -left-3 sm:-bottom-7 sm:-left-7 md:-left-8 w-40 sm:w-52 md:w-56 lg:w-60 xl:w-64 aspect-[4/5] z-20 group"
              >
                <div
                  className={`relative w-full h-full group-hover:rotate-0 group-hover:scale-[1.025] transition-transform duration-500 ease-out ${shouldReduceMotion ? "" : "floating-photo-drift"
                    }`}
                >
                  {/* Soft borderless ambient shadow strictly inside ellipse radii (<50%) for zero box seams */}
                  <div
                    aria-hidden="true"
                    className="absolute -inset-6 pointer-events-none -z-10 transition-opacity duration-500"
                    style={{
                      background:
                        "radial-gradient(ellipse 46% 47% at 50% 52%, rgba(5,4,10,0.88) 38%, rgba(5,4,10,0.48) 68%, transparent 96%)",
                    }}
                  />
                  {/* Subtle hover ambient depth tint matching lavender palette */}
                  <div
                    aria-hidden="true"
                    className="absolute -inset-6 pointer-events-none -z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{
                      background:
                        "radial-gradient(ellipse 46% 47% at 50% 52%, rgba(165,160,220,0.18) 32%, rgba(165,160,220,0.06) 66%, transparent 94%)",
                    }}
                  />

                  <div className="relative w-full h-full hero-floating-portrait-feather">
                    <div
                      className="relative w-full h-full hero-portrait-svg-mask"
                      style={{
                        maskImage: `url(#${floatMaskId})`,
                        WebkitMaskImage: `url(#${floatMaskId})`,
                      }}
                    >
                      <Image
                        src={profileData.photos.floatingPortrait.src}
                        alt={profileData.photos.floatingPortrait.alt}
                        fill
                        priority
                        loading="eager"
                        decoding="async"
                        quality={80}
                        sizes="(max-width: 640px) 200px, 300px"
                        className="object-cover object-center filter grayscale contrast-110 group-hover:grayscale-0 hover:grayscale-0 group-hover:contrast-105 group-hover:brightness-105 group-hover:scale-[1.02] transition-all duration-700 ease-out"
                      />
                      <div
                        className="absolute inset-0 pointer-events-none z-10 transition-opacity duration-700 opacity-70 group-hover:opacity-40"
                        style={{
                          background:
                            "linear-gradient(to top, rgba(10,10,10,0.74) 0%, transparent 42%)",
                        }}
                      />
                    </div>
                  </div>
                </div>
              </motion.div>

            </div>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Indicator Bar */}
      <div className="max-w-[1536px] 2xl:max-w-[1720px] mx-auto px-6 sm:px-8 lg:px-12 xl:px-16 w-full pt-6 sm:pt-8 flex items-center justify-between text-xs font-code text-[#8A8CAC]">
        <a
          href="#work"
          className="group inline-flex items-center gap-2 hover:text-[#F0EEF4] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A5A0DC] rounded px-1 py-0.5"
        >
          <CornerDownRight className="w-3.5 h-3.5 text-[#A5A0DC] group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform" />
          <span>SCROLL TO EXPLORE ARCHIVE</span>
        </a>
      </div>
    </section>
  );
}
