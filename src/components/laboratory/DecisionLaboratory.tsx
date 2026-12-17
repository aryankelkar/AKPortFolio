"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import {
  Scale,
  Cpu,
  WifiOff,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Database,
  GitBranch,
  Terminal,
  Activity,
} from "lucide-react";
import { CINEMATIC_EASING } from "@/lib/motion";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface DecisionDilemma {
  id: string;
  projectSlug: string;
  projectName: string;
  domain: string;
  title: string;
  problemStatement: string;
  constraints: {
    label: string;
    value: string;
    icon: React.ElementType;
  }[];
  alternatives: {
    name: string;
    isChosen: boolean;
    description: string;
    pros: string[];
    cons: string[];
  }[];
  architectureFlow: {
    step: string;
    detail: string;
  }[];
  gained: string;
  sacrificed: string;
  outcome: string;
  limitation: string;
  caseStudyUrl: string;
}

const DILEMMAS: DecisionDilemma[] = [
  {
    id: "mumbaflow-csa",
    projectSlug: "mumbaflow",
    projectName: "MumbaFlow",
    domain: "Transit Graph Systems",
    title: "Connection Scan Algorithm (CSA) vs. Multi-Criteria Dijkstra",
    problemStatement:
      "Evaluating optimal multi-modal routes across 114,070 elementary transit connections (suburban rail, metro, mono, and BEST buses) with strict dynamic 120s platform transfer buffers on resource-constrained client devices.",
    constraints: [
      { label: "Hardware", value: "Client-side low-power CPU", icon: Cpu },
      { label: "Latency", value: "< 50ms query budget", icon: Activity },
      { label: "Memory", value: "Strict < 40MB heap footprint", icon: Database },
      { label: "Schedule Data", value: "114,070 sorted connections", icon: GitBranch },
    ],
    alternatives: [
      {
        name: "Connection Scan Algorithm (Chosen)",
        isChosen: true,
        description: "Linear array scan over pre-sorted elementary transit connections with dynamic stop arrival lookup arrays.",
        pros: [
          "Sub-45ms execution time for complex multi-modal itineraries",
          "Zero priority-queue heap overhead and predictable linear memory access",
          "Naturally models time-dependent timetables and platform transfer minimums",
        ],
        cons: [
          "Requires strict chronological preprocessing of connections upfront",
          "Dynamic mid-journey graph edits require complete interval rescan",
        ],
      },
      {
        name: "Time-Expanded Multi-Criteria Dijkstra",
        isChosen: false,
        description: "Standard node-based priority queue traversal tracking Pareto-optimal arrival and fare frontiers.",
        pros: [
          "Directly supports arbitrary non-linear cost heuristics (fare, comfort, crowd)",
          "Well-understood mathematical formulation with flexible graph weights",
        ],
        cons: [
          "Severe priority queue memory pressure exceeding 150MB heap",
          "Query latency ballooned past 380ms over 114,070 transit edges",
        ],
      },
    ],
    architectureFlow: [
      { step: "01. Timetable Ingestion", detail: "Compile GTFS schedules into flat, memory-contiguous elementary connection arrays." },
      { step: "02. Topology Sort", detail: "Sort 114,070 connections chronologically by departure timestamp." },
      { step: "03. Earliest Arrival Array", detail: "Initialize O(1) stop lookup array; seed starting origin with departure time." },
      { step: "04. Linear Scan", detail: "Single sequential pass updating target station arrival times with 120s transfer guards." },
    ],
    gained: "Sub-45ms deterministic query performance and an ultra-lean client-side memory footprint operating smoothly in offline PWA mode.",
    sacrificed: "Inflexible to instantaneous ad-hoc schedule mutations; mid-day timetable adjustments require reprocessing the sorted connection tables.",
    outcome: "114,070 real transit connections queried in ~42ms in browser environment.",
    limitation: "Timetable-driven; does not incorporate real-time unannounced suburban rail blockades without internet connectivity.",
    caseStudyUrl: "/work/mumbaflow",
  },
  {
    id: "janaarogya-wal",
    projectSlug: "janaarogya",
    projectName: "JanAarogya",
    domain: "Rural Healthcare Resilience",
    title: "SQLite WAL + Transactional Outbox vs. Cloud Firestore",
    problemStatement:
      "Capturing vital patient clinical records in rural Primary Health Centres (PHCs) across Maharashtra enduring recurring 4G blackouts and electrical power brownouts without data corruption or record loss.",
    constraints: [
      { label: "Connectivity", value: "Intermittent / Zero 4G access", icon: WifiOff },
      { label: "Data Integrity", value: "Zero clinical loss guarantee", icon: ShieldCheck },
      { label: "Storage", value: "Android low-cost tablet devices", icon: Database },
      { label: "Sync Semantics", value: "Idempotent transactional outbox", icon: GitBranch },
    ],
    alternatives: [
      {
        name: "SQLite WAL + Local Outbox Sync (Chosen)",
        isChosen: true,
        description: "Local-first embedded SQLite database with Write-Ahead Logging (WAL) paired with an idempotent queue for state dispatch.",
        pros: [
          "Guaranteed atomic transactions even during unexpected tablet shutdown",
          "Sub-millisecond local write latency; 100% operational offline continuity",
          "Complete regulatory compliance with zero third-party cloud data exposure",
        ],
        cons: [
          "Custom multi-device conflict resolution algorithms must be maintained",
          "Manual sync state coordination and migration scripts across app versions",
        ],
      },
      {
        name: "Managed Cloud Firestore Offline Cache",
        isChosen: false,
        description: "Standard cloud document store with proprietary mobile client SDK cache.",
        pros: [
          "Turnkey cloud replication and automatic real-time WebSocket reconnects",
          "Zero backend database maintenance or sync schema engineering required",
        ],
        cons: [
          "Document cache corruption observed under abrupt Android OS background kills",
          "Uncontrolled cloud read/write billing spikes when reconnecting large batches",
        ],
      },
    ],
    architectureFlow: [
      { step: "01. Atomic Patient Entry", detail: "Record clinical vitals inside a single SQLite transaction with WAL checkpointing." },
      { step: "02. Outbox Enqueue", detail: "Write mutation envelope to local outbox table within the same transaction scope." },
      { step: "03. Network Sentry", detail: "Background worker monitors network carrier connectivity using exponential backoff." },
      { step: "04. Idempotent Dispatch", detail: "Flush outbox payloads with deterministic UUID idempotency tokens upon reconnection." },
    ],
    gained: "Rock-solid ACID reliability, zero clinical data loss across power cycles, and instantaneous UI response for frontline health workers.",
    sacrificed: "Higher frontend architectural complexity requiring bespoke conflict resolution rules instead of managed cloud synchronization.",
    outcome: "100% offline continuity verified under simulated multi-hour connection cutoffs.",
    limitation: "Concurrent tablet write conflicts on the same patient file must be flagged for manual clinician review.",
    caseStudyUrl: "/work/janaarogya",
  },
  {
    id: "eklavya-pytest",
    projectSlug: "eklavya",
    projectName: "EKLAVYA",
    domain: "Academic Policy Automation",
    title: "4-Tier Rule Validation & 457 Pytests vs. Manual Verification",
    problemStatement:
      "Administering complex National Education Policy (NEP 2020) curricular guidelines, credit structures, and multi-departmental elective eligibility across thousands of students without human verification bottlenecks.",
    constraints: [
      { label: "Policy Rigor", value: "NEP 2020 regulatory compliance", icon: Scale },
      { label: "Scale", value: "Thousands of course combinations", icon: Database },
      { label: "Auditability", value: "Deterministic traceable decisions", icon: ShieldCheck },
      { label: "Verification", value: "457 automated regression tests", icon: Terminal },
    ],
    alternatives: [
      {
        name: "4-Tier Rule Engine + 457 Pytests (Chosen)",
        isChosen: true,
        description: "Staged deterministic verification pipeline (Schema → Business Rules → Prerequisite Graph → Invariant Audit) verified with Pytest.",
        pros: [
          "Instantaneous automated eligibility checks across 1,000+ course variants",
          "Zero credit calculation discrepancies during departmental graduation audits",
          "Exhaustive test suite guarantees that rule adjustments never break past policies",
        ],
        cons: [
          "Substantial initial engineering investment to codify messy policy edge cases",
          "Requires strict formal syntax for every new academic council amendment",
        ],
      },
      {
        name: "Departmental Committee Manual Review",
        isChosen: false,
        description: "Traditional spreadsheet submissions verified manually by department faculty heads.",
        pros: [
          "Human discretion accommodates ambiguous edge cases and student appeals",
          "Zero software development requirement or formal rule encoding",
        ],
        cons: [
          "Multi-week administrative delays causing registration registration backlogs",
          "High error rate in prerequisite validation and credit tallying",
        ],
      },
    ],
    architectureFlow: [
      { step: "01. Schema Invariant", detail: "Validate payload typing, course codes, and semester prerequisites via Pydantic." },
      { step: "02. Policy Guardrails", detail: "Enforce departmental credit minimums and cross-disciplinary NEP boundaries." },
      { step: "03. Graph Traversal", detail: "Traverse academic prerequisite DAG to ensure zero prerequisite bypasses." },
      { step: "04. Pytest Regression", detail: "Continuous CI execution of 457 test cases across edge-case combinations." },
    ],
    gained: "Absolute mathematical precision in degree eligibility, immediate registration confirmations, and a bulletproof regression safety net.",
    sacrificed: "Early development speed; codifying every departmental ambiguity into executable rules required intensive domain interviews.",
    outcome: "457/457 tests passing in CI; 0 degree credit calculation errors in pilot run.",
    limitation: "Exceptional compassionate discretionary waivers still require administrative override authentication.",
    caseStudyUrl: "/work/eklavya",
  },
  {
    id: "aisarthi-qlora",
    projectSlug: "ai-sarthi",
    projectName: "AI Sarthi",
    domain: "Applied SLM & Retrieval",
    title: "4-bit QLoRA Fine-Tuned SLM vs. Commercial Cloud API",
    problemStatement:
      "Delivering accurate clinical and maternal healthcare guidance based on official National Health Mission (NHM) protocols in Hindi and Marathi while protecting patient privacy and eliminating recurring API fees.",
    constraints: [
      { label: "Privacy", value: "Zero sensitive data egress", icon: ShieldCheck },
      { label: "Language", value: "Hindi, Marathi & English support", icon: Activity },
      { label: "Compute", value: "Constrained local inference memory", icon: Cpu },
      { label: "Cost", value: "Zero ongoing commercial API fees", icon: Database },
    ],
    alternatives: [
      {
        name: "4-bit QLoRA Fine-Tuned SLM (Chosen)",
        isChosen: true,
        description: "Quantized Parameter-Efficient Fine-Tuning (PEFT) on a 7B/8B foundational model using curated NHM clinical corpora.",
        pros: [
          "Complete data sovereignty with all inference executing locally/on-premise",
          "Deterministic zero external API subscription costs or token fees",
          "Deep alignment with official Indian public health terminology and vernaculars",
        ],
        cons: [
          "Requires dedicated hardware (GPU/NPU) with minimum 6GB VRAM for 4-bit weights",
          "Narrower general reasoning breadth outside public health domain",
        ],
      },
      {
        name: "Commercial Frontier Cloud LLM API",
        isChosen: false,
        description: "Zero-shot prompting of hosted cloud models via REST API endpoints.",
        pros: [
          "Zero local GPU hardware requirement; turnkey cloud infrastructure",
          "Broad general knowledge and fluid multi-turn conversational nuance",
        ],
        cons: [
          "Unacceptable patient privacy violation sending health records to third-party APIs",
          "Severe recurring token billing costs unsustainable for public civic deployments",
        ],
      },
    ],
    architectureFlow: [
      { step: "01. Corpus Extraction", detail: "Parse and chunk official NHM clinical guidelines, immunization schedules, and manuals." },
      { step: "02. 4-bit Quantization", detail: "Quantize base weights to NF4 precision to fit consumer VRAM limits." },
      { step: "03. QLoRA Adapter", detail: "Inject low-rank adaptation matrices to train attention layers on medical query pairs." },
      { step: "04. Grounded Inference", detail: "Generate vernacular responses strictly anchored to verified protocol passages." },
    ],
    gained: "Total patient privacy, predictable latency, zero recurring external API bills, and clinically grounded vernacular responses.",
    sacrificed: "Broad generic trivia knowledge; the model is tightly specialized for public health guidance and protocol lookups.",
    outcome: "Domain-grounded vernacular protocol retrieval with zero third-party data egress.",
    limitation: "Designed as an informational assistive aid for health workers; strictly not an autonomous diagnostic instrument.",
    caseStudyUrl: "/work/ai-sarthi",
  },
];

export function DecisionLaboratory() {
  const [selectedId, setSelectedId] = useState<string>(DILEMMAS[0].id);
  const shouldReduceMotion = useReducedMotion();

  const activeDilemma = DILEMMAS.find((d) => d.id === selectedId) || DILEMMAS[0];

  return (
    <section
      id="laboratory"
      className="relative py-20 lg:py-28 bg-[#0F1118]/95 border-b border-[rgba(255,255,255,0.06)]"
      aria-label="Engineering Decision Laboratory"
    >
      <div className="max-w-[1536px] 2xl:max-w-[1720px] mx-auto px-6 sm:px-8 lg:px-12 xl:px-16 relative z-10">
        <SectionHeading
          number="[ 02 ]"
          tag="ARCHITECTURAL BENCH // THE LIVING ARCHIVE"
          title="The Engineering Decision Laboratory."
          description="Real software systems demand hard compromises. Inspect the genuine architectural trade-offs, constraints, and empirical outcomes behind four core systems."
        />

        {/* Laboratory Interactive Switchboard */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Dilemma Selector Tabs */}
          <div className="lg:col-span-4 flex lg:flex-col gap-2.5 overflow-x-auto pb-2 lg:pb-0 scrollbar-none">
            {DILEMMAS.map((dilemma, idx) => {
              const isSelected = dilemma.id === selectedId;
              return (
                <button
                  key={dilemma.id}
                  onClick={() => setSelectedId(dilemma.id)}
                  className={`group relative text-left p-4 sm:p-5 rounded-xl border transition-all duration-300 w-full min-w-[260px] lg:min-w-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8387C3] ${
                    isSelected
                      ? "bg-[#171924] border-[#8387C3]/60 shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
                      : "bg-[#111218]/60 border-[rgba(255,255,255,0.06)] hover:bg-[#151720] hover:border-[rgba(255,255,255,0.12)]"
                  }`}
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`panel-${dilemma.id}`}
                >
                  {/* Active Indicator Bar */}
                  {isSelected && (
                    <motion.div
                      layoutId="activeLabIndicator"
                      className="absolute left-0 top-3 bottom-3 w-1 bg-[#8387C3] rounded-r"
                      transition={{ duration: 0.24, ease: CINEMATIC_EASING }}
                    />
                  )}

                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="font-code text-[11px] font-bold text-[#8387C3] uppercase tracking-wider">
                      {`BENCH 0${idx + 1} // ${dilemma.projectName}`}
                    </span>
                    <span className="font-code text-[10px] text-[#9A9EB8] px-2 py-0.5 rounded bg-[#101116] border border-[rgba(255,255,255,0.05)]">
                      {dilemma.domain}
                    </span>
                  </div>

                  <h3
                    className={`font-serif text-base sm:text-lg font-medium leading-snug transition-colors ${
                      isSelected ? "text-[#F0EEF4]" : "text-[#A5A9C0] group-hover:text-[#F0EEF4]"
                    }`}
                  >
                    {dilemma.title}
                  </h3>
                </button>
              );
            })}
          </div>

          {/* Dilemma Diagnostic Panel */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeDilemma.id}
                id={`panel-${activeDilemma.id}`}
                role="tabpanel"
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
                transition={{ duration: 0.32, ease: CINEMATIC_EASING }}
                className="bg-[#151720]/95 border border-[rgba(255,255,255,0.1)] rounded-2xl p-6 sm:p-8 space-y-8 backdrop-blur-sm shadow-[0_20px_50px_rgba(0,0,0,0.6)]"
              >
                {/* Panel Header */}
                <div className="border-b border-[rgba(255,255,255,0.08)] pb-6 space-y-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-code text-xs text-[#8387C3] font-semibold tracking-wider uppercase">
                      DILEMMA INVESTIGATION: {activeDilemma.projectName}
                    </span>
                    <span className="text-[rgba(255,255,255,0.2)]">•</span>
                    <span className="font-code text-xs text-[#9A9EB8]">
                      {activeDilemma.domain}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl sm:text-3xl text-[#F0EEF4] font-medium leading-tight">
                    {activeDilemma.title}
                  </h3>

                  <p className="text-sm sm:text-base text-[#A5A9C0] leading-relaxed">
                    {activeDilemma.problemStatement}
                  </p>
                </div>

                {/* Constraint Matrix */}
                <div className="space-y-3">
                  <span className="font-code text-[11px] uppercase tracking-wider text-[#9A9EB8] font-semibold">
                    {"01 // REAL-WORLD CONSTRAINT MATRIX"}
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {activeDilemma.constraints.map((c, i) => {
                      const Icon = c.icon;
                      return (
                        <div
                          key={i}
                          className="p-3 rounded-xl bg-[#111218] border border-[rgba(255,255,255,0.06)] space-y-1.5"
                        >
                          <div className="flex items-center gap-1.5 text-[#8387C3]">
                            <Icon className="w-3.5 h-3.5" />
                            <span className="font-code text-[10px] uppercase tracking-wider font-medium">
                              {c.label}
                            </span>
                          </div>
                          <p className="text-xs text-[#F0EEF4] font-medium leading-snug">
                            {c.value}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Alternative Comparison (Chosen vs Counterpart) */}
                <div className="space-y-3">
                  <span className="font-code text-[11px] uppercase tracking-wider text-[#9A9EB8] font-semibold">
                    {"02 // ARCHITECTURAL OPTIONS EVALUATED"}
                  </span>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {activeDilemma.alternatives.map((alt, i) => (
                      <div
                        key={i}
                        className={`p-5 rounded-xl border space-y-3 ${
                          alt.isChosen
                            ? "bg-[#171924] border-[#8387C3]/50 ring-1 ring-[#8387C3]/20"
                            : "bg-[#111218]/50 border-[rgba(255,255,255,0.06)] opacity-80"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <h4 className="font-serif text-base text-[#F0EEF4] font-semibold">
                            {alt.name}
                          </h4>
                          {alt.isChosen ? (
                            <span className="font-code text-[10px] text-emerald-300 bg-emerald-950/70 border border-emerald-500/30 px-2 py-0.5 rounded-full font-bold">
                              IMPLEMENTED
                            </span>
                          ) : (
                            <span className="font-code text-[10px] text-[#9A9EB8] bg-[#151720] border border-[rgba(255,255,255,0.08)] px-2 py-0.5 rounded-full">
                              REJECTED
                            </span>
                          )}
                        </div>

                        <p className="text-xs text-[#A5A9C0] leading-relaxed">
                          {alt.description}
                        </p>

                        <div className="space-y-1.5 pt-2 border-t border-[rgba(255,255,255,0.06)]">
                          {alt.pros.map((p, pi) => (
                            <div key={pi} className="flex items-start gap-1.5 text-xs text-emerald-400/90">
                              <CheckCircle2 className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                              <span>{p}</span>
                            </div>
                          ))}
                          {alt.cons.map((c, ci) => (
                            <div key={ci} className="flex items-start gap-1.5 text-xs text-[#9A9EB8]">
                              <AlertTriangle className="w-3.5 h-3.5 mt-0.5 shrink-0 text-amber-400/80" />
                              <span>{c}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Architecture Data Flow */}
                <div className="space-y-3">
                  <span className="font-code text-[11px] uppercase tracking-wider text-[#9A9EB8] font-semibold">
                    {"03 // EXECUTION PIPELINE"}
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                    {activeDilemma.architectureFlow.map((flow, i) => (
                      <div
                        key={i}
                        className="p-3.5 rounded-xl bg-[#111218] border border-[rgba(255,255,255,0.06)] space-y-1"
                      >
                        <p className="font-code text-xs text-[#8387C3] font-bold">
                          {flow.step}
                        </p>
                        <p className="text-xs text-[#A5A9C0] leading-relaxed">
                          {flow.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Trade-off Analysis & Empirical Outcome */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="p-4 rounded-xl bg-[#111218] border-l-2 border-l-[#8387C3] border border-[rgba(255,255,255,0.06)] space-y-1.5">
                    <span className="font-code text-[10px] uppercase tracking-wider text-[#8387C3] font-bold">
                      WHAT WAS GAINED
                    </span>
                    <p className="text-xs text-[#F0EEF4] leading-relaxed">
                      {activeDilemma.gained}
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-[#111218] border-l-2 border-l-amber-500/80 border border-[rgba(255,255,255,0.06)] space-y-1.5">
                    <span className="font-code text-[10px] uppercase tracking-wider text-amber-400 font-bold">
                      WHAT WAS SACRIFICED
                    </span>
                    <p className="text-xs text-[#F0EEF4] leading-relaxed">
                      {activeDilemma.sacrificed}
                    </p>
                  </div>
                </div>

                {/* Empirical Outcome & Case Study Link */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-[rgba(255,255,255,0.08)]">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      <span className="font-code text-xs text-[#F0EEF4] font-semibold">
                        VERIFIED RESULT: {activeDilemma.outcome}
                      </span>
                    </div>
                    <p className="font-code text-[11px] text-[#9A9EB8]">
                      Known Boundary: {activeDilemma.limitation}
                    </p>
                  </div>

                  <Link
                    href={activeDilemma.caseStudyUrl}
                    className="btn-fluid inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#8387C3]/15 hover:bg-[#8387C3]/25 text-[#F0EEF4] border border-[#8387C3]/40 hover:border-[#8387C3] font-code text-xs font-semibold tracking-wider uppercase transition-colors shrink-0"
                  >
                    <span>Read Full Case Study</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#8387C3]" />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
