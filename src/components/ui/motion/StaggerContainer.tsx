"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { staggerContainerVariants, VIEWPORT_CONFIG } from "@/lib/motion";

interface StaggerContainerProps {
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
  delayChildren?: number;
}

export function StaggerContainer({
  children,
  className = "",
  staggerDelay = 0.08,
}: StaggerContainerProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_CONFIG}
      variants={staggerContainerVariants}
      custom={staggerDelay}
      className={className}
    >
      {children}
    </motion.div>
  );
}

