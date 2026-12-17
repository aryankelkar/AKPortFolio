"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { Mail, FileText, ArrowUpRight } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";
import { profileData } from "@/data/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactForm } from "@/components/contact/ContactForm";
import { CINEMATIC_EASING, VIEWPORT_CONFIG } from "@/lib/motion";

interface ContactSectionProps {
  showHeader?: boolean;
}

export function ContactSection({ showHeader = true }: ContactSectionProps) {
  const shouldReduceMotion = useReducedMotion();
  const photo = profileData.photos.signaturePortrait;

  return (
    <section id="contact" className="py-20 lg:py-28 relative bg-[#0B0C11]/96 border-t border-[rgba(255,255,255,0.08)]">
      <div className="max-w-[1536px] 2xl:max-w-[1720px] mx-auto px-6 sm:px-8 lg:px-12 xl:px-16 relative z-10">
        {showHeader && (
          <SectionHeading
            number="[ 08 ]"
            tag="COMMUNICATION &amp; DISPATCH // ARCHIVE TRANSMISSION"
            title="Have something worth building?"
            description="Open to technical inquiries, architectural collaborations, and meaningful engineering challenges."
          />
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Signature Portrait & Direct Channels */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.7, ease: CINEMATIC_EASING }}
            className="lg:col-span-5 space-y-6"
          >
            {/* SIGNATURE PORTRAIT */}
            <div className="relative rounded-2xl overflow-hidden bg-[#171924] border border-[rgba(255,255,255,0.12)] shadow-2xl group">
              <div className="relative aspect-[4/5] w-full">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  quality={92}
                  sizes="(max-width: 768px) 100vw, 500px"
                  className="object-cover object-top filter grayscale contrast-110 group-hover:grayscale-0 transition-all duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#101116] via-[#101116]/25 to-transparent opacity-90" />

                <div className="absolute bottom-5 left-5 right-5">
                  <p className="font-editorial text-2xl text-[#F0EEF4] font-medium leading-tight">
                    Aryan Kelkar
                  </p>
                  <p className="font-code text-[11px] text-[#A5A9C0] mt-1">
                    Information Technology Undergraduate &bull; Mumbai, India
                  </p>
                </div>
              </div>
            </div>

            {/* Channels Card */}
            <div className="rounded-2xl bg-[#171924] border border-[rgba(255,255,255,0.08)] p-6 space-y-3 shadow-xl">
              <div className="flex items-center justify-between pb-3 border-b border-[rgba(255,255,255,0.08)]">
                <span className="font-code text-xs uppercase text-[#8387C3] font-semibold tracking-wider">
                  DIRECT TRANSMISSION CHANNELS
                </span>
                <span className="font-code text-[10px] text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 rounded-full flex items-center gap-1.5 font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span>ACTIVE &amp; RECEPTIVE</span>
                </span>
              </div>

              <a
                href={`mailto:${profileData.email}`}
                className="btn-fluid flex items-center justify-between p-3.5 rounded-xl bg-[#111218] border border-[rgba(255,255,255,0.08)] hover:border-[rgba(131,135,195,0.5)] transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-[#1E2030] text-[#8387C3]">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-code text-[10px] uppercase text-[#9A9EB8] block">
                      Electronic Mail
                    </span>
                    <span className="text-xs sm:text-sm text-[#F0EEF4] font-medium">
                      {profileData.email}
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#9A9EB8] group-hover:text-[#F0EEF4] transition-colors" />
              </a>

              <a
                href={profileData.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-fluid flex items-center justify-between p-3.5 rounded-xl bg-[#111218] border border-[rgba(255,255,255,0.08)] hover:border-[rgba(131,135,195,0.5)] transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-[#1E2030] text-[#8387C3]">
                    <GithubIcon className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-code text-[10px] uppercase text-[#9A9EB8] block">
                      GitHub Workspace
                    </span>
                    <span className="text-xs sm:text-sm text-[#F0EEF4] font-medium">
                      github.com/aryankelkar
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#8A8CAC] group-hover:text-[#F0EEF4] transition-colors" />
              </a>

              <a
                href={profileData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-fluid flex items-center justify-between p-3.5 rounded-xl bg-[#111218] border border-[rgba(255,255,255,0.08)] hover:border-[rgba(131,135,195,0.5)] transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-[#1E2030] text-[#8387C3]">
                    <LinkedinIcon className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-code text-[10px] uppercase text-[#8A8CAC] block">
                      LinkedIn Network
                    </span>
                    <span className="text-xs sm:text-sm text-[#F0EEF4] font-medium">
                      linkedin.com/in/aryankelkar
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#8A8CAC] group-hover:text-[#F0EEF4] transition-colors" />
              </a>

              <a
                href={profileData.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-fluid flex items-center justify-between p-3.5 rounded-xl bg-[#1E2030] border border-[rgba(131,135,195,0.35)] hover:bg-[#25283C] transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-[#111218] text-[#8387C3]">
                    <FileText className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-code text-[10px] uppercase text-[#8387C3] font-semibold block">
                      Curriculum Vitae
                    </span>
                    <span className="text-xs sm:text-sm text-[#F0EEF4] font-medium">
                      Download Verified Resume (PDF)
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#8387C3] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Encrypted Contact Form */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.7, delay: 0.15, ease: CINEMATIC_EASING }}
            className="lg:col-span-7"
          >
            <ContactForm />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
