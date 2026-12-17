"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, GraduationCap, Compass, BookOpen, Sparkles, Calendar } from "lucide-react";
import { profileData } from "@/data/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CINEMATIC_EASING, VIEWPORT_CONFIG } from "@/lib/motion";

export function AboutSection() {
  const shouldReduceMotion = useReducedMotion();
  const docPhoto = profileData.photos.documentaryPhoto;

  return (
    <section id="about" className="py-20 lg:py-28 relative bg-[#0E1017]/95 border-y border-[rgba(255,255,255,0.06)]">
      <div className="max-w-[1536px] 2xl:max-w-[1720px] mx-auto px-6 sm:px-8 lg:px-12 xl:px-16 relative z-10">
        <SectionHeading
          number="[ 03 ]"
          tag="ENGINEERING FIELD JOURNAL // BIOGRAPHICAL DISPATCH"
          title="Curious by nature. A builder by choice."
          description="A personal perspective on engineering philosophy, systems curiosity, and the motivation driving my work."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 xl:gap-20 items-start">
          {/* Left Column: Personal Narrative & Field Logbook */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.65, ease: CINEMATIC_EASING }}
            className="lg:col-span-6 space-y-6"
          >
            {/* Field Journal Annotation Tag */}
            <div className="flex items-center gap-2 font-code text-xs text-[#8387C3] uppercase tracking-wider pb-2 border-b border-[rgba(255,255,255,0.06)]">
              <Calendar className="w-3.5 h-3.5" />
              <span>FIELD ENTRY // VOL. 01 — SYSTEMS &amp; HUMAN DESIGN</span>
            </div>

            <div className="space-y-4 text-base sm:text-lg text-[#A5A9C0] leading-relaxed font-light">
              <p>
                {profileData.bio.full[0]}
              </p>
              <p className="text-sm sm:text-base text-[#9A9EB8]">
                {profileData.bio.full[1]}
              </p>
            </div>

            {/* Read Full Biography Action */}
            <div className="pt-1 flex flex-wrap items-center gap-4">
              <Link
                href="/about"
                className="btn-fluid group inline-flex items-center gap-2 font-code text-xs uppercase tracking-widest text-[#101116] bg-[#F0EEF4] hover:bg-[#8387C3] font-semibold px-6 py-3 rounded-full shadow-lg transition-all"
              >
                <span>READ FULL BIOGRAPHY</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
            </div>

            {/* Core Engineering Philosophy Card (Editorial Monograph) */}
            <div className="p-6 rounded-2xl bg-[#171924]/90 border border-[rgba(255,255,255,0.08)] border-l-4 border-l-[#8387C3] space-y-3 shadow-xl">
              <div className="flex items-center gap-2 text-[#8387C3]">
                <Compass className="w-4 h-4" />
                <span className="font-code text-xs uppercase tracking-wider font-semibold">
                  Engineering Philosophy
                </span>
              </div>
              <blockquote className="font-serif italic text-base sm:text-lg text-[#F0EEF4] leading-relaxed">
                &ldquo;{profileData.bio.philosophy}&rdquo;
              </blockquote>
            </div>

            {/* Intellectual Currents (Field Log Streams) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-[#171924]/80 border border-[rgba(255,255,255,0.08)] space-y-2 card-interactive">
                <div className="flex items-center gap-2 text-[#8387C3]">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span className="font-code text-[11px] uppercase tracking-wider font-semibold">
                    CURRENT INQUIRY
                  </span>
                </div>
                <p className="text-xs text-[#959BB5] font-light">
                  {profileData.currentReading[0]}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#171924]/80 border border-[rgba(255,255,255,0.08)] space-y-2 card-interactive">
                <div className="flex items-center gap-2 text-[#8387C3]">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span className="font-code text-[11px] uppercase tracking-wider font-semibold">
                    EXPLORING
                  </span>
                </div>
                <p className="text-xs text-[#959BB5] font-light">
                  {profileData.currentLearning[0]}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Layered Documentary Photography & Academic Registry */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.75, delay: 0.15, ease: CINEMATIC_EASING }}
            className="lg:col-span-6 space-y-6"
          >
            {/* Enhanced High-Definition Documentary Frame with Mask Reveal */}
            <div className="relative rounded-2xl overflow-hidden bg-[#171924] border border-[rgba(255,255,255,0.12)] shadow-2xl group">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src={docPhoto.src}
                  alt={docPhoto.alt}
                  fill
                  quality={96}
                  decoding="async"
                  sizes="(max-width: 1024px) 100vw, 800px"
                  className="object-cover object-center group-hover:scale-[1.02] transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#101116] via-[#101116]/20 to-transparent opacity-85 pointer-events-none" />

                {/* Archival Catalog Annotation Stamp */}
                <div className="absolute top-4 right-4 bg-[#101116]/85 backdrop-blur-xs border border-[rgba(255,255,255,0.10)] px-2.5 py-1 rounded text-[10px] font-code text-[#8387C3]">
                  PLATE 02 // FIELD STUDY
                </div>

                {/* Bottom Quote Overlay */}
                <div className="absolute bottom-5 left-5 right-5 pointer-events-none max-w-md">
                  <p className="font-editorial italic text-lg sm:text-xl text-[#F0EEF4] leading-snug drop-shadow-md">
                    Engineering is shaped by the world outside the terminal.
                  </p>
                  <span className="font-code text-[10px] text-[#A5A9C0] block mt-1">
                    Mumbai &amp; Western Ghats Field Inquiries
                  </span>
                </div>
              </div>
            </div>

            {/* Academic Credentials Card (Archival Registry) */}
            <div className="rounded-xl bg-[#171924]/90 border border-[rgba(255,255,255,0.08)] p-5 space-y-3 shadow-lg">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-[#1E2030] text-[#8387C3] border border-[rgba(255,255,255,0.10)]">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-editorial text-lg text-[#F0EEF4] font-medium leading-tight">
                    {profileData.education.degree} — {profileData.education.field}
                  </h4>
                  <p className="font-code text-xs text-[#8387C3] mt-0.5">
                    {profileData.education.institution} • Class of {profileData.education.expectedGraduation}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
