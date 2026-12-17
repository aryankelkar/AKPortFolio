"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { EASINGS, DURATIONS, VIEWPORT_CONFIG } from "@/lib/motion";

interface ImageRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: "vertical" | "horizontal";
}

export function ImageReveal({
  children,
  className = "",
  delay = 0,
  direction = "vertical",
}: ImageRevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  const initialClip =
    direction === "vertical"
      ? "inset(100% 0% 0% 0%)"
      : "inset(0% 100% 0% 0%)";

  return (
    <div className={`overflow-hidden relative ${className}`}>
      <motion.div
        initial={{
          clipPath: initialClip,
          scale: 1.08,
          opacity: 0.4,
        }}
        whileInView={{
          clipPath: "inset(0% 0% 0% 0%)",
          scale: 1,
          opacity: 1,
        }}
        viewport={VIEWPORT_CONFIG}
        transition={{
          duration: DURATIONS.image,
          delay,
          ease: EASINGS.softCinematic,
        }}
        className="w-full h-full"
      >
        {children}
      </motion.div>
    </div>
  );
}

