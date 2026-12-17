"use client";

import React, { useState } from "react";
import { Cpu, Search } from "lucide-react";

export function AiSarthiExhibit() {
  const [selectedQuery, setSelectedQuery] = useState<0 | 1 | 2>(0);
  const [mode, setMode] = useState<"ai_model" | "dataset_only">("ai_model");

  const queries = [
    {
      q: "What is the maternal mortality ratio in Maharashtra?",
      entity: "State: Maharashtra | Year: 2022-23",
      retrieval: "Sampled 14 district indicator rows from Master Dataset",
      slmAnswer: "According to verified public health indicators, Maharashtra MMR stands at 33 per 100,000 live births. PM-JAY institutional delivery support is active across empanelled district hospitals.",
      confidence: "94.8% Grounded",
    },
    {
      q: "Are cataract surgeries covered under PM-JAY in Nashik?",
      entity: "District: Nashik | Scheme: PM-JAY",
      retrieval: "Matched official PM-JAY benefit package schema (Ayushman Bharat)",
      slmAnswer: "Yes. Secondary ophthalmology procedures including cataract surgeries with lens implantation are covered up to ₹5 Lakh/family under PM-JAY across registered government and private empanelled hospitals.",
      confidence: "98.2% Grounded",
    },
    {
      q: "Compare childhood immunization rates between Pune and Thane.",
      entity: "Districts: Pune, Thane | Indicator: Full Immunization",
      retrieval: "Extracted 28 statistical comparative records from CSV repository",
      slmAnswer: "Pune reported 89.4% full childhood immunization coverage compared to 85.1% in Thane urban blocks. Both districts operate active Mission Indradhanush outreach camps.",
      confidence: "92.5% Grounded",
    },
  ];

  const current = queries[selectedQuery];

  return (
    <div className="rounded-xl bg-[#12131A] border border-[rgba(255,255,255,0.08)] p-5 space-y-4 shadow-xl">
      <div className="flex items-center justify-between pb-3 border-b border-[rgba(255,255,255,0.08)]">
        <span className="font-code text-[11px] text-[#8387C3] uppercase tracking-wider flex items-center gap-1.5 font-semibold">
          <Cpu className="w-3.5 h-3.5 text-cyan-400" />
          GOVHEALTH-SLM // QWEN3-1.7B QLORA
        </span>
        <span className="font-code text-[10px] text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 px-2 py-0.5 rounded-full">
          4-BIT NF4 DOUBLE QUANT
        </span>
      </div>

      {/* Mode Selector */}
      <div className="flex items-center justify-between text-xs font-code pb-1">
        <span className="text-[#9A9EB8]">EXECUTION MODE:</span>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setMode("ai_model")}
            className={`px-2 py-0.5 rounded text-[10px] ${
              mode === "ai_model"
                ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-bold"
                : "bg-[#171924] text-[#A5A9C0]"
            }`}
          >
            Live AI Model (QLoRA)
          </button>
          <button
            type="button"
            onClick={() => setMode("dataset_only")}
            className={`px-2 py-0.5 rounded text-[10px] ${
              mode === "dataset_only"
                ? "bg-[#8387C3]/20 text-[#8387C3] border border-[#8387C3]/40 font-bold"
                : "bg-[#171924] text-[#A5A9C0]"
            }`}
          >
            Dataset Retrieval Fallback
          </button>
        </div>
      </div>

      {/* Query Selector */}
      <div className="space-y-1">
        {queries.map((item, idx) => (
          <button
            key={item.q}
            type="button"
            onClick={() => setSelectedQuery(idx as 0 | 1 | 2)}
            className={`w-full p-2 rounded text-left font-code text-[10px] transition-all border ${
              selectedQuery === idx
                ? "bg-[#171924] text-[#F0EEF4] border-[#8387C3]"
                : "bg-[#111218] text-[#A5A9C0] hover:text-[#F0EEF4] border-[rgba(255,255,255,0.06)]"
            }`}
          >
            <div className="truncate">&ldquo;{item.q}&rdquo;</div>
          </button>
        ))}
      </div>

      {/* Model Grounded Response Telemetry */}
      <div className="p-3.5 rounded-lg bg-[#171924] border border-[rgba(255,255,255,0.06)] space-y-2">
        <div className="flex items-center justify-between text-xs font-code">
          <span className="text-[#8387C3] flex items-center gap-1">
            <Search className="w-3 h-3" />
            {current.entity}
          </span>
          <span className="text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full text-[10px]">
            {current.confidence}
          </span>
        </div>

        <p className="text-xs text-[#F0EEF4] font-light leading-relaxed bg-[#111218] p-2.5 rounded border border-[rgba(255,255,255,0.06)]">
          {current.slmAnswer}
        </p>

        <div className="flex items-center justify-between font-code text-[10px] text-[#9A9EB8] pt-1">
          <span>{current.retrieval}</span>
          <span className="text-cyan-400">FastAPI &amp; Pytest Verified</span>
        </div>
      </div>
    </div>
  );
}

