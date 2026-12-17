"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { ArrowRight, Filter, ChevronLeft, ChevronRight, Layers, Cpu } from "lucide-react";
import { projectsData } from "@/data/projects";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EASINGS, DURATIONS, getAccessibleTransition } from "@/lib/motion";

interface ProjectGalleryProps {
  initialLimit?: number;
  showFilters?: boolean;
  title?: string;
  subtitle?: string;
  showHeader?: boolean;
}

export function ProjectGallery({
  initialLimit,
  showFilters = false,
  title = "Selected Projects & Systems",
  subtitle = "Engineered digital products, predictive machine-learning pipelines, and civic technology initiatives.",
  showHeader = true,
}: ProjectGalleryProps) {
  const shouldReduceMotion = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [currentPage, setCurrentPage] = useState<number>(0);

  const categories = [
    "All",
    "Full Stack Web",
    "AI & Machine Learning",
    "Civic Tech",
    "Systems & Algorithms",
  ];

  const filteredProjects = projectsData.filter((project) => {
    if (selectedCategory === "All") return true;
    return project.category === selectedCategory;
  });

  // Calculate carousel slices if initialLimit is set
  const pageSize = initialLimit || 3;
  const totalPages = Math.ceil(filteredProjects.length / pageSize);
  const activePageIndex = Math.min(currentPage, Math.max(0, totalPages - 1));
  const totalArchiveCount = String(projectsData.length).padStart(2, "0");

  const displayedProjects = initialLimit
    ? filteredProjects.slice(activePageIndex * pageSize, (activePageIndex + 1) * pageSize)
    : filteredProjects;

  const handlePrevPage = () => {
    setCurrentPage((prev) => (prev > 0 ? prev - 1 : totalPages - 1));
  };

  const handleNextPage = () => {
    setCurrentPage((prev) => (prev < totalPages - 1 ? prev + 1 : 0));
  };

  return (
    <section id="work" className="py-20 lg:py-28 relative bg-[#0D0E15]/96 border-y border-[rgba(255,255,255,0.06)]">
      <div className="max-w-[1536px] 2xl:max-w-[1720px] mx-auto px-6 sm:px-8 lg:px-12 xl:px-16 relative z-10">
        {showHeader && (
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <SectionHeading
              number="[ 01 ]"
              tag="PROJECT OBSERVATORY // THE LIVING ARCHIVE"
              title={title}
              description={subtitle}
              className="mb-0"
            />

            {initialLimit && (
              <Link
                href="/work"
                className="link-editorial group inline-flex items-center gap-2 font-code text-xs uppercase tracking-widest text-[#A5A0DC] hover:text-[#F0EEF4] shrink-0 pb-1.5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A5A0DC] rounded-xs"
              >
                <span>VIEW COMPLETE ARCHIVE ({totalArchiveCount})</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            )}
          </div>
        )}

        {/* Observatory Telemetry Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 mb-8 rounded-xl bg-[#111218] border border-[rgba(255,255,255,0.06)] text-xs font-code text-[#9A9EB8]">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 text-[#A5A0DC]">
              <Layers className="w-3.5 h-3.5" />
              <span className="uppercase font-semibold tracking-wider">DOMAIN OBSERVATORY</span>
            </span>
            <span className="text-[rgba(255,255,255,0.2)]">|</span>
            <span className="text-[#F0EEF4]">{filteredProjects.length} Verified Systems</span>
          </div>

          <div className="hidden sm:flex items-center gap-3 text-[11px] text-[#A5A9C0]">
            <span className="flex items-center gap-1.5">
              <Cpu className="w-3 h-3 text-[#7CE8FF]" />
              <span>OR-Tools SCIP · FastAPI · SQLite WAL · PEFT</span>
            </span>
          </div>
        </div>

        {/* Category Filters if enabled */}
        {showFilters && (
          <div
            role="group"
            aria-label="Filter projects by domain"
            className="flex flex-wrap items-center gap-2 mb-10 pb-4 border-b border-[rgba(255,255,255,0.08)]"
          >
            <div className="flex items-center gap-1.5 text-xs font-code text-[#8A8CAC] mr-2">
              <Filter className="w-3.5 h-3.5 text-[#A5A0DC]" />
              <span>FILTER:</span>
            </div>
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => {
                    setSelectedCategory(cat);
                    setCurrentPage(0);
                  }}
                  className={`btn-fluid font-code text-xs px-3.5 py-1.5 rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A5A0DC] ${
                    isSelected
                      ? "bg-[#A5A0DC] text-[#101116] font-semibold shadow-md shadow-[#A5A0DC]/20"
                      : "bg-[#171924] text-[#A5A9C0] hover:text-[#F0EEF4] border border-[rgba(255,255,255,0.08)] hover:border-[rgba(165,160,220,0.35)]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        )}

        {/* Projects Layout: Carousel on homepage, Full Stacked List on /work */}
        {initialLimit ? (
          <div>
            <AnimatePresence mode="wait">
              <motion.div
                key={activePageIndex + selectedCategory}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -16 }}
                transition={getAccessibleTransition(
                  { duration: DURATIONS.smallContent, ease: EASINGS.smoothEditorial },
                  shouldReduceMotion
                )}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch"
              >
                {displayedProjects.map((project, idx) => (
                  <ProjectCard
                    key={project.slug}
                    project={project}
                    layout="compact"
                    index={idx}
                  />
                ))}
              </motion.div>
            </AnimatePresence>

            {/* Active Interactive Carousel Navigation */}
            {totalPages > 1 && (
              <div className="pt-10 flex items-center justify-center gap-4 text-xs font-code text-[#8A8CAC]">
                <button
                  type="button"
                  onClick={handlePrevPage}
                  aria-label="Previous Project Page"
                  className="btn-fluid p-2 rounded-full bg-[#171924] hover:bg-[#A5A0DC] hover:text-[#101116] text-[#F0EEF4] border border-[rgba(255,255,255,0.08)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A5A0DC] transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                <div className="flex items-center gap-2">
                  {Array.from({ length: totalPages }).map((_, pIdx) => (
                    <button
                      key={pIdx}
                      type="button"
                      onClick={() => setCurrentPage(pIdx)}
                      aria-label={`Go to page ${pIdx + 1}`}
                      aria-current={activePageIndex === pIdx ? "true" : undefined}
                      className={`h-2 rounded-full transition-[width,background-color,box-shadow] duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A5A0DC] ${
                        activePageIndex === pIdx
                          ? "w-6 bg-[#A5A0DC] shadow-[0_0_8px_rgba(165,160,220,0.6)]"
                          : "w-2 bg-white/20 hover:bg-white/40"
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={handleNextPage}
                  aria-label="Next Project Page"
                  className="btn-fluid p-2 rounded-full bg-[#171924] hover:bg-[#A5A0DC] hover:text-[#101116] text-[#F0EEF4] border border-[rgba(255,255,255,0.08)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A5A0DC] transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCategory}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
              transition={getAccessibleTransition(
                { duration: DURATIONS.nav, ease: EASINGS.smoothEditorial },
                shouldReduceMotion
              )}
              className="space-y-8 sm:space-y-12"
            >
              {displayedProjects.map((project, idx) => (
                <ProjectCard
                  key={project.slug}
                  project={project}
                  layout={project.featured ? "featured" : "compact"}
                  index={idx}
                />
              ))}
            </motion.div>
          </AnimatePresence>
        )}

        {displayedProjects.length === 0 && (
          <div className="text-center py-16 bg-[#171924] rounded-xl border border-[rgba(255,255,255,0.08)]">
            <p className="font-editorial text-2xl text-[#F0EEF4]">
              No projects found in this domain.
            </p>
            <button
              type="button"
              onClick={() => setSelectedCategory("All")}
              className="btn-fluid mt-4 font-code text-xs uppercase tracking-wider px-4 py-2 rounded-full bg-[#111218] text-[#A5A0DC] hover:text-[#F0EEF4] border border-[rgba(165,160,220,0.3)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A5A0DC]"
            >
              Reset filter
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
