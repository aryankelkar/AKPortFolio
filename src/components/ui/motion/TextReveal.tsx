"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { EASINGS, DURATIONS, VIEWPORT_CONFIG } from "@/lib/motion";

interface TextRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "span" | "div";
}

export function TextReveal({
  children,
  className = "",
  delay = 0,
  as = "div",
}: TextRevealProps) {
  const shouldReduceMotion = useReducedMotion();
  const Component = as;

  if (shouldReduceMotion) {
    return <Component className={className}>{children}</Component>;
  }

  return (
    <div className="overflow-hidden inline-block leading-normal pb-1 -mb-1">
      <motion.div
        initial={{ y: "108%", opacity: 0 }}
        whileInView={{ y: "0%", opacity: 1 }}
        viewport={VIEWPORT_CONFIG}
        transition={{
          duration: DURATIONS.heading,
          delay,
          ease: EASINGS.smoothEditorial,
        }}
        className={className}
      >
        {children}
      </motion.div>
    </div>
  );
}

