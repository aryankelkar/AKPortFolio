"use client";

import React, { useState } from "react";
import { Sparkles, Activity, CheckCircle2, AlertCircle, ArrowRight } from "lucide-react";

export function KrishiMitraExhibit() {
  const [selectedLeafCondition, setSelectedLeafCondition] = useState<"blight" | "rust" | "healthy">("blight");

  const conditions = {
    blight: {
      name: "Early Blight (Alternaria solani)",
      confidence: "91.4%",
      remedy: "Apply copper-based fungicide; increase soil aeration and drip interval.",
      marketImpact: "Tomato mandi rate: ₹32/kg (stable)",
    },
    rust: {
      name: "Brown Leaf Rust (Puccinia recondita)",
      confidence: "88.7%",
      remedy: "Foliar spray with propiconazole; prune heavily infected bottom leaves.",
      marketImpact: "Wheat benchmark rate: ₹2,450/quintal",
    },
    healthy: {
      name: "Vigorous Vegetative Foliage",
      confidence: "96.2%",
      remedy: "Maintain balanced nitrogen-phosphorus soil fertilization schedule.",
      marketImpact: "Crop yield projection: +15% expected",
    },
  };

  const current = conditions[selectedLeafCondition];

  return (
    <div className="rounded-xl bg-[#12131A] border border-[rgba(255,255,255,0.08)] p-5 space-y-4 shadow-xl">
      <div className="flex items-center justify-between pb-3 border-b border-[rgba(255,255,255,0.08)]">
        <span className="font-code text-[11px] text-[#8387C3] uppercase tracking-wider flex items-center gap-1.5 font-semibold">
          <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
          EDGE VISION DIAGNOSTIC PIPELINE
        </span>
        <span className="font-code text-[10px] text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full">
          TURNAROUND: &lt; 1.4s
        </span>
      </div>

      {/* Interactive Condition Selector */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-[11px] font-code text-[#9A9EB8]">
          <span>SIMULATED FIELD SPECIMEN:</span>
          <span>Payload: ~110 KB (Downscaled)</span>
        </div>

        <div className="grid grid-cols-3 gap-1.5">
          {(["blight", "rust", "healthy"] as const).map((cond) => (
            <button
              key={cond}
              type="button"
              onClick={() => setSelectedLeafCondition(cond)}
              className={`p-1.5 rounded text-center font-code text-[10px] uppercase transition-all ${
                selectedLeafCondition === cond
                  ? "bg-[#8387C3] text-[#101116] font-bold"
                  : "bg-[#171924] text-[#A5A9C0] hover:text-[#F0EEF4] border border-[rgba(255,255,255,0.06)]"
              }`}
            >
              {cond}
            </button>
          ))}
        </div>
      </div>

      {/* Advisory Output */}
      <div className="p-3.5 rounded-lg bg-[#171924] border border-[rgba(255,255,255,0.06)] space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="font-editorial text-sm text-[#F0EEF4] font-medium">
            {current.name}
          </span>
          <span className="font-code text-[10px] text-emerald-400">
            Conf: {current.confidence}
          </span>
        </div>
        <p className="text-xs text-[#A5A9C0] font-light leading-relaxed">
          {current.remedy}
        </p>
        <div className="flex items-center justify-between font-code text-[10px] text-[#9A9EB8] pt-1 border-t border-[rgba(255,255,255,0.06)]">
          <span>{current.marketImpact}</span>
          <span className="text-emerald-400">Local Weather Synced</span>
        </div>
      </div>
    </div>
  );
}

