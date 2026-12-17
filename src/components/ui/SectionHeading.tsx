"use client";

import React from "react";
import { motion, useReducedMotion, type Variants } from "motion/react";
import {
  EASINGS,
  DURATIONS,
  VIEWPORT_EARLY,
  getReducedMotionVariants,
} from "@/lib/motion";

interface SectionHeadingProps {
  number?: string;
  tag?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

const PRIMARY_SPAN_CLASS =
  "bg-gradient-to-b from-[#FFFFFF] via-[#F2F0F8] to-[#D2D0EC] bg-clip-text text-transparent";
const ACCENT_SPAN_CLASS =
  "italic font-normal text-[#A5A0DC] pr-[0.06em]";

const ITEM_VARIANTS = {
  tag: {
    hidden: { opacity: 0, y: -8 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: DURATIONS.smallContent, ease: EASINGS.smoothEditorial },
    },
  },
  title: {
    hidden: { opacity: 0, y: 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: DURATIONS.heading, delay: 0.06, ease: EASINGS.smoothEditorial },
    },
  },
  description: {
    hidden: { opacity: 0, y: 14 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: DURATIONS.heading, delay: 0.14, ease: EASINGS.smoothEditorial },
    },
  },
} satisfies Record<string, Variants>;

/** Splits an editorial title into luminous ivory lead text and an italic lavender accent. */
function renderEditorialTitle(title: string) {
  const trimmed = title.trim();

  // 1. Multi-sentence headings ("Curious by nature. A builder by choice.")
  const sentenceBreak = trimmed.indexOf(". ");
  if (sentenceBreak !== -1 && sentenceBreak + 2 < trimmed.length) {
    const lead = trimmed.slice(0, sentenceBreak + 1);
    const accent = trimmed.slice(sentenceBreak + 2);
    return (
      <>
        <span className={PRIMARY_SPAN_CLASS}>{lead}</span>{" "}
        <span className={ACCENT_SPAN_CLASS}>{accent}</span>
      </>
    );
  }

  // 2. Ampersand headings ("Selected Works & Case Studies")
  const ampersandBreak = trimmed.indexOf(" & ");
  if (ampersandBreak !== -1 && ampersandBreak + 3 < trimmed.length) {
    const lead = trimmed.slice(0, ampersandBreak);
    const accent = trimmed.slice(ampersandBreak + 1);
    return (
      <>
        <span className={PRIMARY_SPAN_CLASS}>{lead}</span>{" "}
        <span className={ACCENT_SPAN_CLASS}>{accent}</span>
      </>
    );
  }

  // 3. Single-clause headings: italicize the closing focal word cleanly
  const lastSpace = trimmed.lastIndexOf(" ");
  if (lastSpace > 0) {
    const lead = trimmed.slice(0, lastSpace);
    const accent = trimmed.slice(lastSpace + 1);
    return (
      <>
        <span className={PRIMARY_SPAN_CLASS}>{lead}</span>{" "}
        <span className={ACCENT_SPAN_CLASS}>{accent}</span>
      </>
    );
  }

  return <span className={PRIMARY_SPAN_CLASS}>{trimmed}</span>;
}

export function SectionHeading({
  number,
  tag,
  title,
  description,
  align = "left",
  className = "",
}: SectionHeadingProps) {
  const isCenter = align === "center";
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? "visible" : "hidden"}
      whileInView="visible"
      viewport={VIEWPORT_EARLY}
      className={`mb-12 md:mb-16 ${isCenter ? "text-center mx-auto max-w-3xl lg:max-w-4xl" : "max-w-4xl xl:max-w-5xl"} ${className}`}
    >
      {/* 1. Archival Index & Tag */}
      {(number || tag) && (
        <motion.div
          variants={getReducedMotionVariants(ITEM_VARIANTS.tag, shouldReduceMotion)}
          className={`flex items-center gap-2.5 sm:gap-3 mb-4 ${isCenter ? "justify-center" : ""}`}
        >
          {number && (
            <span className="shrink-0 whitespace-nowrap font-code text-xs font-semibold text-[#A5A0DC] tracking-[0.2em] uppercase">
              {number}
            </span>
          )}
          {number && tag && (
            <span
              aria-hidden="true"
              className="shrink-0 h-px w-5 sm:w-6 bg-gradient-to-r from-[#A5A0DC]/65 to-transparent"
            />
          )}
          {tag && (
            <span className="font-code text-[11px] sm:text-xs uppercase tracking-[0.18em] sm:tracking-[0.22em] text-[#A5A9C0]">
              {tag}
            </span>
          )}
        </motion.div>
      )}

      {/* 2. High-Contrast Bodoni Editorial Heading */}
      <motion.h2
        variants={getReducedMotionVariants(ITEM_VARIANTS.title, shouldReduceMotion)}
        className="font-display-editorial text-3xl sm:text-4xl md:text-[2.65rem] lg:text-[3.15rem] xl:text-[3.35rem] font-medium tracking-[-0.02em] leading-[1.14] text-[#F0EEF4] drop-shadow-[0_2px_16px_rgba(5,4,10,0.45)]"
      >
        {renderEditorialTitle(title)}
      </motion.h2>

      {/* 3. Analytical Description */}
      {description && (
        <motion.p
          variants={getReducedMotionVariants(ITEM_VARIANTS.description, shouldReduceMotion)}
          className="mt-4 text-[#A5A9C0] text-base sm:text-lg leading-relaxed font-sans font-light"
        >
          {description}
        </motion.p>
      )}
    </motion.div>
  );
}
