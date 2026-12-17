"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { profileData } from "@/data/profile";
import { EASINGS, DURATIONS, VIEWPORT_CONFIG } from "@/lib/motion";

export function DocumentaryBreak() {
  const photo = profileData.photos.documentaryPhoto;
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="py-20 bg-[#101116] relative overflow-hidden border-y border-[rgba(255,255,255,0.08)]">
      <div className="max-w-[1536px] 2xl:max-w-[1720px] mx-auto px-6 sm:px-8 lg:px-12 xl:px-16">
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: DURATIONS.heading, ease: EASINGS.softCinematic }}
          className="rounded-3xl bg-[#171924] border border-[rgba(255,255,255,0.08)] overflow-hidden shadow-2xl grid grid-cols-1 lg:grid-cols-12 items-center"
        >
          {/* Photo Column with Editorial Mask Reveal */}
          <div className="lg:col-span-7 relative aspect-[4/3] sm:aspect-[16/10] w-full bg-[#111218] overflow-hidden group">
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              quality={96}
              sizes="(max-width: 1024px) 100vw, 800px"
              className="object-cover object-center group-hover:scale-[1.02] transition-transform duration-700 ease-out"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#171924]/95 hidden lg:block pointer-events-none" />
          </div>

          {/* Editorial Narrative Column */}
          <div className="lg:col-span-5 p-8 sm:p-12 space-y-6">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#8387C3]" />
              <span className="font-code text-xs uppercase tracking-widest text-[#8387C3]">
                [ PERSPECTIVE // FIELD NOTE ]
              </span>
            </div>

            <h3 className="font-display-editorial text-3xl sm:text-4xl tracking-[-0.02em] text-[#F2F0F8] font-medium leading-[1.15]">
              <span className="bg-gradient-to-b from-[#FFFFFF] via-[#F2F0F8] to-[#CBD0EE] bg-clip-text text-transparent">
                Engineering is shaped by the world outside the
              </span>{" "}
              <span className="italic font-normal text-[#9BA0DC] pr-[0.06em]">
                terminal.
              </span>
            </h3>

            <p className="text-sm sm:text-base text-[#959BB5] leading-relaxed font-light">
              Algorithms and database schemas only matter when they meaningfully interact with real human environments. Moving between technical abstraction and physical reality grounds my approach to problem solving.
            </p>

            <div className="pt-4 border-t border-[rgba(255,255,255,0.08)] flex items-center justify-between font-code text-xs text-[#8A8CAC]">
              <span className="truncate max-w-[260px]">CAPTION: {photo.caption}</span>
              <span className="text-[#8387C3]">ARCHIVE RECORD</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
