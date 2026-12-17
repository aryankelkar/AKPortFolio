"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  Layers,
  Cpu,
  CheckCircle2,
  BarChart2,
} from "lucide-react";
import { GithubIcon } from "@/components/ui/Icons";
import { Project } from "@/data/projects";
import dynamic from "next/dynamic";
import { Badge } from "@/components/ui/Badge";
import { EASINGS, DURATIONS, VIEWPORT_CONFIG } from "@/lib/motion";

const MumbaFlowExhibit = dynamic(() => import("@/components/projects/exhibits/MumbaFlowExhibit").then((m) => m.MumbaFlowExhibit));
const EklavyaExhibit = dynamic(() => import("@/components/projects/exhibits/EklavyaExhibit").then((m) => m.EklavyaExhibit));
const JanAarogyaExhibit = dynamic(() => import("@/components/projects/exhibits/JanAarogyaExhibit").then((m) => m.JanAarogyaExhibit));
const CampusPlayExhibit = dynamic(() => import("@/components/projects/exhibits/CampusPlayExhibit").then((m) => m.CampusPlayExhibit));
const CloudExamExhibit = dynamic(() => import("@/components/projects/exhibits/CloudExamExhibit").then((m) => m.CloudExamExhibit));
const ThreeDMazeExhibit = dynamic(() => import("@/components/projects/exhibits/ThreeDMazeExhibit").then((m) => m.ThreeDMazeExhibit));
const AiSarthiExhibit = dynamic(() => import("@/components/projects/exhibits/AiSarthiExhibit").then((m) => m.AiSarthiExhibit));

interface ProjectCardProps {
  project: Project;
  layout?: "featured" | "compact";
  index?: number;
}

export function ProjectCard({
  project,
  layout = "featured",
  index = 0,
}: ProjectCardProps) {
  const shouldReduceMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<"exhibit" | "architecture" | "metrics">("exhibit");
  const cardRef = useRef<HTMLElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0, isHovered: false });

  const renderProjectVisualIdentity = () => {
    switch (project.slug) {
      case "mumbaflow":
        return <MumbaFlowExhibit />;
      case "eklavya":
        return <EklavyaExhibit />;
      case "janaarogya":
        return <JanAarogyaExhibit />;
      case "campusplay":
        return <CampusPlayExhibit />;
      case "cloud-exam-system":
        return <CloudExamExhibit />;
      case "3d-maze":
        return <ThreeDMazeExhibit />;
      case "ai-sarthi":
        return <AiSarthiExhibit />;
      default:
        return <MumbaFlowExhibit />;
    }
  };

  const projectNumber = String(index + 1).padStart(2, "0");

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!cardRef.current || shouldReduceMotion) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      isHovered: true,
    });
  };

  const handleMouseLeave = () => {
    setMousePos((prev) => ({ ...prev, isHovered: false }));
  };

  if (layout === "featured") {
    return (
      <motion.article
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT_CONFIG}
        transition={{
          duration: DURATIONS.heading,
          delay: Math.min(index * 0.08, 0.28),
          ease: EASINGS.softCinematic,
        }}
        className="group relative rounded-2xl bg-[#151720]/95 border border-[rgba(255,255,255,0.08)] hover:border-[#8387C3]/40 p-7 sm:p-9 lg:p-10 mb-12 last:mb-0 transition-all duration-500 shadow-2xl overflow-hidden"
      >
        {/* Subtle Interactive Mouse Spotlight */}
        {mousePos.isHovered && !shouldReduceMotion && (
          <div
            className="pointer-events-none absolute -inset-px rounded-2xl opacity-100 transition-opacity duration-300"
            style={{
              background: `radial-gradient(600px circle at ${mousePos.x}px ${mousePos.y}px, rgba(131, 135, 195, 0.12), transparent 40%)`,
            }}
          />
        )}

        {/* Top Specular Rim */}
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[rgba(255,255,255,0.2)] to-transparent pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-16 items-start relative z-10">
          {/* Left Column: Editorial Information & Architectural Breakdown */}
          <div className="lg:col-span-7 space-y-6">
            {/* Header Metadata */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[rgba(255,255,255,0.08)]">
              <div className="flex items-center gap-3">
                <span className="font-code text-xs font-semibold text-[#8387C3] tracking-widest uppercase">
                  [ SPEC // {projectNumber} ] {project.category}
                </span>
                <span className="text-[rgba(255,255,255,0.2)]">|</span>
                <span className="font-code text-[11px] text-[#9A9EB8]">
                  {project.timeline}
                </span>
              </div>
              <Badge variant="status">{project.status}</Badge>
            </div>

            {/* Title & Tagline */}
            <div>
              <h3 className="font-editorial text-3xl sm:text-4xl text-[#F0EEF4] font-medium leading-tight group-hover:text-[#8387C3] transition-colors">
                <Link
                  href={`/work/${project.slug}`}
                  className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8387C3] rounded inline-flex items-center gap-2"
                >
                  <span>{project.title}</span>
                  <ArrowUpRight className="w-5 h-5 text-[#8387C3] opacity-0 -translate-x-1 translate-y-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all" />
                </Link>
              </h3>
              <p className="font-serif italic text-base sm:text-lg text-[#8387C3] mt-1">
                {project.subtitle}
              </p>
            </div>

            {/* Core Summary */}
            <p className="text-sm sm:text-base text-[#A5A9C0] leading-relaxed font-light">
              {project.summary}
            </p>

            {/* Interactive Section Switcher Tabs */}
            <div className="flex items-center gap-2 pt-2 border-t border-[rgba(255,255,255,0.06)]">
              {[
                { id: "exhibit", label: "SYSTEM EXHIBIT", icon: Cpu },
                { id: "architecture", label: "ARCHITECTURE SPEC", icon: Layers },
                { id: "metrics", label: "VERIFIED METRICS", icon: BarChart2 },
              ].map((tab) => {
                const Icon = tab.icon;
                const isSelected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id as "exhibit" | "architecture" | "metrics")}
                    className={`btn-fluid font-code text-[11px] uppercase tracking-wider px-3.5 py-1.5 rounded-full flex items-center gap-1.5 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8387C3] ${
                      isSelected
                        ? "bg-[#8387C3] text-[#101116] font-bold shadow-md shadow-[#8387C3]/20"
                        : "bg-[#171924] text-[#9A9EB8] hover:text-[#F0EEF4] border border-[rgba(255,255,255,0.08)]"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Tabbed Content Panel */}
            <div className="rounded-xl bg-[#111218] border border-[rgba(255,255,255,0.06)] p-4 sm:p-5">
              {activeTab === "exhibit" && (
                <div className="space-y-3">
                  <div className="text-xs font-code text-[#8387C3] flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>ENGINEERING OBJECTIVE:</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#A5A9C0] leading-relaxed font-light">
                    {project.caseStudy.objectives[0]}
                  </p>
                  <div className="pt-2 border-t border-[rgba(255,255,255,0.06)] flex flex-wrap items-center gap-4 text-xs font-code text-[#9A9EB8]">
                    <span>Role: {project.role}</span>
                    <span>•</span>
                    <span>Team: {project.teamSize}</span>
                  </div>
                </div>
              )}

              {activeTab === "architecture" && (
                <div className="space-y-2.5 text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <div className="p-2.5 rounded bg-[#171924] border border-[rgba(255,255,255,0.06)]">
                      <span className="font-code text-[10px] text-[#8387C3] block mb-0.5">FRONTEND</span>
                      <span className="text-[#A5A9C0] font-light">{project.caseStudy.architecture.frontend}</span>
                    </div>
                    <div className="p-2.5 rounded bg-[#171924] border border-[rgba(255,255,255,0.06)]">
                      <span className="font-code text-[10px] text-[#8387C3] block mb-0.5">BACKEND / API</span>
                      <span className="text-[#A5A9C0] font-light">{project.caseStudy.architecture.backend}</span>
                    </div>
                  </div>
                  <div className="p-2.5 rounded bg-[#171924] border border-[rgba(255,255,255,0.06)]">
                    <span className="font-code text-[10px] text-[#8387C3] block mb-0.5">DATA STORE &amp; REPOSITORY</span>
                    <span className="text-[#A5A9C0] font-light">{project.caseStudy.architecture.database}</span>
                  </div>
                </div>
              )}

              {activeTab === "metrics" && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {project.caseStudy.resultsAndMetrics.map((m) => (
                    <div key={m.metric} className="p-2.5 rounded bg-[#171924] border border-[rgba(255,255,255,0.06)] text-center">
                      <div className="font-code text-[10px] text-[#9A9EB8] uppercase truncate">{m.metric}</div>
                      <div className="font-editorial text-lg text-[#8387C3] font-bold my-0.5">{m.value}</div>
                      <div className="font-code text-[9px] text-[#A5A9C0] truncate">{m.context}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Technologies */}
            <div className="flex flex-wrap gap-2 pt-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="font-code text-xs text-[#A5A9C0] bg-[#111218] px-3 py-1 rounded-full border border-[rgba(255,255,255,0.08)] hover:border-[#8387C3]/50 transition-colors"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Actions */}
            <div className="flex flex-wrap items-center gap-4 pt-3 border-t border-[rgba(255,255,255,0.08)]">
              <Link
                href={`/work/${project.slug}`}
                className="btn-fluid group/btn inline-flex items-center gap-2 font-code text-xs uppercase tracking-widest text-[#101116] bg-[#F0EEF4] hover:bg-[#8387C3] font-semibold px-6 py-3 rounded-full shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8387C3] transition-all"
              >
                <span>READ ARCHITECTURAL SPECIFICATION</span>
                <ArrowUpRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
              </Link>

              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-fluid inline-flex items-center gap-2 font-code text-xs uppercase tracking-widest text-[#A5A9C0] hover:text-[#F0EEF4] px-4 py-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8387C3] rounded-full transition-colors"
                >
                  <GithubIcon className="w-4 h-4 text-[#8387C3]" />
                  <span>SOURCE CODE</span>
                </a>
              )}
            </div>
          </div>

          {/* Right Column: Visual Architectural Interactive Exhibit */}
          <div className="lg:col-span-5 w-full relative">
            {renderProjectVisualIdentity()}
          </div>
        </div>
      </motion.article>
    );
  }

  // Compact Layout for subpages and archive
  return (
    <motion.article
      initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_CONFIG}
      transition={{
        duration: DURATIONS.smallContent,
        delay: Math.min(index * 0.06, 0.2),
        ease: EASINGS.softCinematic,
      }}
      className="group relative rounded-xl bg-[#171924] border border-[rgba(255,255,255,0.08)] hover:border-[#8387C3]/40 p-6 flex flex-col justify-between shadow-lg transition-all duration-300"
    >
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="font-code text-[11px] font-semibold text-[#8387C3] tracking-wider">
            [ SPEC // {projectNumber} ] {project.category.toUpperCase()}
          </span>
          <span
            className={`font-code text-[9px] uppercase px-2 py-0.5 rounded-full font-bold tracking-wider ${
              project.slug === "campusplay"
                ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30"
                : project.slug === "mumbaflow"
                ? "bg-cyan-500/15 text-cyan-300 border border-cyan-500/30"
                : project.slug === "eklavya"
                ? "bg-amber-500/15 text-amber-300 border border-amber-500/30"
                : "bg-[#8387C3]/15 text-[#8387C3] border border-[#8387C3]/30"
            }`}
          >
            {project.slug === "campusplay" ? "LIVE ON RENDER" : project.slug === "mumbaflow" ? "DIGITAL TWIN" : project.slug === "eklavya" ? "SIH FINALIST" : "ENGINEERING PROTOTYPE"}
          </span>
        </div>

        <div>
          <h3 className="font-editorial text-2xl font-medium text-[#F0EEF4] group-hover:text-[#8387C3] transition-colors">
            <Link
              href={`/work/${project.slug}`}
              className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8387C3] rounded inline-block transition-transform duration-200 group-hover:translate-x-1"
            >
              {project.title}
            </Link>
          </h3>
          <p className="font-serif italic text-sm text-[#8387C3] mt-0.5">
            {project.subtitle}
          </p>
        </div>

        <p className="text-xs text-[#A5A9C0] leading-relaxed line-clamp-3 font-light">
          {project.summary}
        </p>

        {/* Mini Technical Exhibit on Compact Layout */}
        <div className="pt-1">
          {renderProjectVisualIdentity()}
        </div>

        <div className="flex flex-wrap gap-1.5 pt-2">
          {project.technologies.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="font-code text-[10px] text-[#A5A9C0] bg-[#12131A] px-2 py-0.5 rounded border border-[rgba(255,255,255,0.06)]"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 4 && (
            <span className="font-code text-[10px] text-[#9A9EB8] px-1 py-0.5">
              +{project.technologies.length - 4} more
            </span>
          )}
        </div>
      </div>

      <div className="pt-6 mt-6 border-t border-[rgba(255,255,255,0.06)] flex items-center justify-between">
        <Link
          href={`/work/${project.slug}`}
          className="group/link inline-flex items-center gap-1 font-code text-xs text-[#8387C3] group-hover:text-[#F0EEF4] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8387C3] rounded"
        >
          <span>READ CASE STUDY</span>
          <ArrowUpRight className="w-3.5 h-3.5 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
        </Link>

        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#9A9EB8] hover:text-[#F0EEF4] transition-colors p-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8387C3] rounded"
            aria-label={`${project.title} GitHub repository`}
          >
            <GithubIcon className="w-4 h-4" />
          </a>
        )}
      </div>
    </motion.article>
  );
}
