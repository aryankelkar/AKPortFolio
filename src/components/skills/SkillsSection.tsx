"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion, AnimatePresence } from "motion/react";
import {
  Terminal,
  Database,
  Code,
  Globe,
  Cpu,
  Wrench,
  Layers,
  ChevronDown,
  Server,
  Cloud,
  Box,
  Binary,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";
import { skillCategories } from "@/data/skills";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EASINGS, DURATIONS, VIEWPORT_CONFIG } from "@/lib/motion";

interface TechItem {
  name: string;
  category: string;
  icon: React.ElementType;
  highlight: string;
  appliedProjects: Array<{ name: string; slug: string }>;
  contextNote: string;
}

const PRIMARY_TECH_STACK: TechItem[] = [
  {
    name: "Python",
    category: "Core Language",
    icon: Binary,
    highlight: "Systems & ML",
    appliedProjects: [
      { name: "MumbaFlow", slug: "mumbaflow" },
      { name: "EKLAVYA", slug: "eklavya" },
      { name: "AI Sarthi", slug: "ai-sarthi" },
    ],
    contextNote: "Engineered Connection Scan timetable algorithms, 457 FastAPI backend test suites, and 4-bit QLoRA fine-tuning pipelines.",
  },
  {
    name: "TypeScript",
    category: "Type-Safe Web",
    icon: Code,
    highlight: "Full Stack",
    appliedProjects: [
      { name: "MumbaFlow", slug: "mumbaflow" },
      { name: "CampusPlay", slug: "campusplay" },
      { name: "EKLAVYA", slug: "eklavya" },
      { name: "JanAarogya", slug: "janaarogya" },
    ],
    contextNote: "Strict domain modeling for geospatial data cells, Socket.io event schemas, and React Native offline sync contracts.",
  },
  {
    name: "JavaScript",
    category: "Client & Graphics",
    icon: Globe,
    highlight: "Frontend",
    appliedProjects: [
      { name: "3D Maze", slug: "3d-maze" },
      { name: "CampusPlay", slug: "campusplay" },
    ],
    contextNote: "3D procedural maze lattice generation, WebXR session loops, and client-side WebSocket live updates.",
  },
  {
    name: "React",
    category: "UI Library",
    icon: Layers,
    highlight: "Frontend",
    appliedProjects: [
      { name: "CampusPlay", slug: "campusplay" },
      { name: "Cloud Exam System", slug: "cloud-exam-system" },
      { name: "AI Sarthi", slug: "ai-sarthi" },
    ],
    contextNote: "Constructed timed online examination wizards, facility reservation booking modals, and health indicator charts with Recharts.",
  },
  {
    name: "Next.js",
    category: "App Framework",
    icon: Globe,
    highlight: "Full Stack",
    appliedProjects: [
      { name: "MumbaFlow", slug: "mumbaflow" },
      { name: "CampusPlay", slug: "campusplay" },
    ],
    contextNote: "App Router layouts, server components, MapLibre GL geospatial map layers, and optimized client bundle delivery.",
  },
  {
    name: "FastAPI",
    category: "High-Speed API",
    icon: Server,
    highlight: "Backend",
    appliedProjects: [
      { name: "MumbaFlow", slug: "mumbaflow" },
      { name: "EKLAVYA", slug: "eklavya" },
      { name: "AI Sarthi", slug: "ai-sarthi" },
    ],
    contextNote: "High-performance asynchronous Python REST endpoints with Pydantic v2 schemas and automated OpenAPI interactive documentation.",
  },
  {
    name: "Three.js",
    category: "3D Graphics & WebGL",
    icon: Box,
    highlight: "Graphics",
    appliedProjects: [{ name: "3D Maze", slug: "3d-maze" }],
    contextNote: "Procedural Wilson's loop-erased 3D maze rendering with InstancedMesh optimizations, custom compass vectors, and WebXR VR support.",
  },
  {
    name: "PostgreSQL",
    category: "Relational DB",
    icon: Database,
    highlight: "Storage",
    appliedProjects: [
      { name: "EKLAVYA", slug: "eklavya" },
      { name: "MumbaFlow", slug: "mumbaflow" },
    ],
    contextNote: "Structured relational schemas with foreign key integrity, ACID transactions, and Row-Level Security (RLS) policies.",
  },
  {
    name: "Supabase",
    category: "Auth & Realtime DB",
    icon: Database,
    highlight: "Cloud BaaS",
    appliedProjects: [
      { name: "EKLAVYA", slug: "eklavya" },
      { name: "JanAarogya", slug: "janaarogya" },
    ],
    contextNote: "PostgreSQL database triggers, Row Level Security (RLS) policies, and 5-second asynchronous delta synchronization.",
  },
  {
    name: "Google OR-Tools",
    category: "Operations Research",
    icon: Cpu,
    highlight: "Optimization",
    appliedProjects: [{ name: "MumbaFlow", slug: "mumbaflow" }],
    contextNote: "Formulated and solved Mixed-Integer Linear Programming (MILP) with SCIP for budget-constrained transit frequency allocation.",
  },
  {
    name: "BigQuery",
    category: "Data Warehousing",
    icon: Cloud,
    highlight: "GCP Cloud",
    appliedProjects: [{ name: "Cloud Exam System", slug: "cloud-exam-system" }],
    contextNote: "Automated streaming ingestion via Firebase Cloud Functions and analytical SQL aggregations on examination audit logs.",
  },
  {
    name: "Tailwind CSS",
    category: "Design Tokens",
    icon: Layers,
    highlight: "Styling",
    appliedProjects: [
      { name: "MumbaFlow", slug: "mumbaflow" },
      { name: "CampusPlay", slug: "campusplay" },
      { name: "AI Sarthi", slug: "ai-sarthi" },
    ],
    contextNote: "Engineered scalable design token systems, fluid typography clamps, dark mode palettes, and WCAG AA contrast ratios.",
  },
  {
    name: "QLoRA / PEFT",
    category: "Small Language Models",
    icon: Cpu,
    highlight: "Applied AI",
    appliedProjects: [{ name: "AI Sarthi", slug: "ai-sarthi" }],
    contextNote: "Fine-tuned Qwen3-1.7B in 4-bit NF4 double quantization for grounded healthcare data retrieval without GPU memory exhaustion.",
  },
  {
    name: "Socket.io",
    category: "Real-Time Comms",
    icon: Server,
    highlight: "WebSockets",
    appliedProjects: [{ name: "CampusPlay", slug: "campusplay" }],
    contextNote: "Bi-directional real-time event broadcasting synchronizing ground availability and admin booking decisions with zero client polling.",
  },
  {
    name: "Git",
    category: "Version Control",
    icon: Wrench,
    highlight: "Engineering",
    appliedProjects: [
      { name: "All 7 Projects", slug: "mumbaflow" },
    ],
    contextNote: "Trunk-based branching strategies, semantic commit histories, GitHub Actions automation, and code review governance.",
  },
];

export function SkillsSection() {
  const [selectedTech, setSelectedTech] = useState<TechItem>(PRIMARY_TECH_STACK[0]);
  const [showDetailedStack, setShowDetailedStack] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const shouldReduceMotion = useReducedMotion();

  const categories = [
    "All",
    "Programming",
    "Frontend",
    "Backend",
    "Databases",
    "AI & ML",
    "Cloud & Tools",
  ];

  const filteredCategories = skillCategories.filter((group) => {
    if (activeCategory === "All") return true;
    return group.category === activeCategory;
  });

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Programming":
        return <Terminal className="w-4 h-4 text-[#8387C3]" />;
      case "Frontend":
        return <Globe className="w-4 h-4 text-[#8387C3]" />;
      case "Backend":
        return <Code className="w-4 h-4 text-[#8387C3]" />;
      case "Databases":
        return <Database className="w-4 h-4 text-[#8387C3]" />;
      case "AI & ML":
        return <Cpu className="w-4 h-4 text-[#8387C3]" />;
      case "Cloud & Tools":
        return <Wrench className="w-4 h-4 text-[#8387C3]" />;
      default:
        return <Code className="w-4 h-4 text-[#8387C3]" />;
    }
  };

  return (
    <section id="skills" className="py-20 lg:py-28 relative bg-[#0B0C11]/88 backdrop-blur-[2px] border-y border-[rgba(255,255,255,0.06)]">
      <div className="max-w-[1536px] 2xl:max-w-[1720px] mx-auto px-6 sm:px-8 lg:px-12 xl:px-16 relative z-10">
        <SectionHeading
          number="[ 04 ]"
          tag="TECHNICAL REPERTOIRE — THE ENGINEERING MAP"
          title="Engineered with intentional tools."
          description="Technologies actively applied across full-stack web architectures, applied machine learning pipelines, and algorithmic systems. Select any technology to inspect its applied implementation proof."
        />

        {/* 15-Tool Relational Matrix */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: shouldReduceMotion ? 0 : 0.03,
              },
            },
          }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 sm:gap-4 mb-6"
        >
          {PRIMARY_TECH_STACK.map((tech) => {
            const Icon = tech.icon;
            const isSelected = selectedTech.name === tech.name;
            return (
              <motion.button
                key={tech.name}
                type="button"
                onClick={() => setSelectedTech(tech)}
                onMouseEnter={() => setSelectedTech(tech)}
                variants={{
                  hidden: shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: DURATIONS.smallContent, ease: EASINGS.softCinematic },
                  },
                }}
                className={`group p-4 rounded-xl text-left transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8387C3] flex flex-col justify-between shadow-lg relative overflow-hidden ${
                  isSelected
                    ? "bg-[#1C1F2E] border-2 border-[#8387C3] shadow-[0_0_25px_rgba(131,135,195,0.25)]"
                    : "bg-[#171924]/90 border border-[rgba(255,255,255,0.08)] hover:border-[#8387C3]/50 hover:bg-[#1A1D2A]"
                }`}
              >
                <div className="flex items-center justify-between pb-3 w-full">
                  <div
                    className={`p-2 rounded-lg border transition-colors ${
                      isSelected
                        ? "bg-[#8387C3] text-[#101116] border-[#8387C3]"
                        : "bg-[#1E2030] text-[#8387C3] border-[rgba(255,255,255,0.08)] group-hover:border-[#8387C3]/40 group-hover:text-[#F0EEF4]"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <span
                    className={`font-code text-[9px] uppercase tracking-wider font-semibold transition-colors ${
                      isSelected ? "text-[#8387C3]" : "text-[#9A9EB8] group-hover:text-[#8387C3]"
                    }`}
                  >
                    {tech.highlight}
                  </span>
                </div>
                <div>
                  <h4 className="font-editorial text-lg text-[#F0EEF4] font-medium leading-tight">
                    {tech.name}
                  </h4>
                  <p className="font-code text-[10px] text-[#A5A9C0] mt-0.5">
                    {tech.category}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </motion.div>

        {/* Dynamic Relational Capability Card (The Engineering Map Inspector) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedTech.name}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -10 }}
            transition={{ duration: DURATIONS.nav, ease: EASINGS.smoothEditorial }}
            className="p-6 sm:p-7 rounded-2xl bg-[#151720]/95 border border-[rgba(255,255,255,0.12)] hover:border-[#8387C3]/50 shadow-2xl mb-10 transition-all duration-300"
          >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[rgba(255,255,255,0.08)]">
            <div className="flex items-center gap-3">
              <span className="p-2 rounded-lg bg-[#8387C3]/15 border border-[#8387C3]/30 text-[#8387C3]">
                <selectedTech.icon className="w-5 h-5" />
              </span>
              <div>
                <span className="font-code text-[10px] uppercase tracking-wider text-[#9A9EB8] block">
                  CAPABILITY INSPECTOR // {selectedTech.category}
                </span>
                <h3 className="font-editorial text-2xl text-[#F0EEF4] font-medium">
                  {selectedTech.name}
                </h3>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="font-code text-xs text-[#9A9EB8] mr-1">APPLIED IN:</span>
              {selectedTech.appliedProjects.map((proj) => (
                <Link
                  key={proj.name}
                  href={`/work#${proj.slug}`}
                  className="btn-fluid font-code text-xs px-3 py-1 rounded-full bg-[#171924] hover:bg-[#8387C3] text-[#F0EEF4] hover:text-[#101116] border border-[rgba(255,255,255,0.1)] inline-flex items-center gap-1 transition-all"
                >
                  <span>{proj.name}</span>
                  <ArrowUpRight className="w-3 h-3" />
                </Link>
              ))}
            </div>
          </div>

          <div className="pt-4 flex items-start gap-3">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <p className="text-sm text-[#A5A9C0] font-light leading-relaxed">
              <strong className="text-[#F0EEF4] font-medium">Production Context: </strong>
              {selectedTech.contextNote}
            </p>
          </div>
        </motion.div>
        </AnimatePresence>

        {/* View Detailed Stack Button matching reference design */}
        <div className="flex justify-center pt-2 pb-6">
          <button
            type="button"
            onClick={() => setShowDetailedStack(!showDetailedStack)}
            className="btn-fluid group inline-flex items-center gap-2 font-code text-xs uppercase tracking-widest bg-[#171924]/90 hover:bg-[#8387C3] hover:text-[#101116] text-[#F0EEF4] px-6 py-3 rounded-full border border-[rgba(255,255,255,0.12)] shadow-md transition-all"
          >
            <span>{showDetailedStack ? "COLLAPSE ARCHIVE VIEW" : "EXPLORE DOMAIN BREAKDOWN"}</span>
            <ChevronDown
              className={`w-3.5 h-3.5 transition-transform duration-300 ${
                showDetailedStack ? "rotate-180" : ""
              }`}
            />
          </button>
        </div>

        {/* Expandable Domain Categorization & Project Verification */}
        <AnimatePresence>
          {showDetailedStack && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: DURATIONS.smallContent, ease: EASINGS.softCinematic }}
              className="overflow-hidden space-y-8 pt-4 border-t border-[rgba(255,255,255,0.08)]"
            >
              {/* Domain Category Filters */}
              <div className="flex flex-wrap items-center gap-2 pb-2">
                <span className="font-code text-xs text-[#9A9EB8] mr-2">DOMAIN:</span>
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`btn-fluid font-code text-xs px-3.5 py-1.5 rounded-full transition-all ${
                      activeCategory === cat
                        ? "bg-[#8387C3] text-[#101116] font-semibold"
                        : "bg-[#171924] text-[#A5A9C0] hover:text-[#F0EEF4] border border-[rgba(255,255,255,0.08)]"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredCategories.map((categoryGroup) => (
                  <div
                    key={categoryGroup.category}
                    className="rounded-xl bg-[#171924]/90 border border-[rgba(255,255,255,0.08)] p-6 flex flex-col justify-between shadow-xl"
                  >
                    <div>
                      <div className="flex items-center gap-3 pb-4 border-b border-[rgba(255,255,255,0.08)]">
                        <div className="p-2.5 rounded-lg bg-[#1E2030] border border-[rgba(255,255,255,0.08)]">
                          {getCategoryIcon(categoryGroup.category)}
                        </div>
                        <div>
                          <h3 className="font-editorial text-2xl text-[#F0EEF4] font-normal tracking-wide">
                            {categoryGroup.title}
                          </h3>
                        </div>
                      </div>

                      <p className="text-xs text-[#A5A9C0] mt-3 mb-5 font-light leading-relaxed">
                        {categoryGroup.description}
                      </p>

                      <div className="space-y-2.5">
                        {categoryGroup.skills.map((skill) => (
                          <div
                            key={skill.name}
                            className="p-3 rounded-lg bg-[#111218] border border-[rgba(255,255,255,0.06)] hover:border-[#8387C3]/40 transition-colors"
                          >
                            <div className="flex items-baseline justify-between gap-2">
                              <span className="font-code text-xs font-medium text-[#F0EEF4]">
                                {skill.name}
                              </span>
                              {skill.demonstratedIn && skill.demonstratedIn.length > 0 && (
                                <span className="font-code text-[10px] text-[#8387C3] truncate max-w-[150px]">
                                  {skill.demonstratedIn.join(", ")}
                                </span>
                              )}
                            </div>
                            {skill.description && (
                              <p className="text-[11px] text-[#A5A9C0] mt-1 font-light leading-snug">
                                {skill.description}
                              </p>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
