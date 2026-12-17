"use client";

import React, { useState } from "react";
import { Cpu, Activity, BarChart3, Sliders, CheckCircle2 } from "lucide-react";

export function BankSenseExhibit() {
  const [balanceTier, setBalanceTier] = useState<"low" | "medium" | "high">("medium");
  const [previousContact, setPreviousContact] = useState<boolean>(true);
  const [durationTier, setDurationTier] = useState<"short" | "optimal">("optimal");

  // Dynamic propensity calculation based on feature weights
  let score = 38;
  if (balanceTier === "medium") score += 22;
  if (balanceTier === "high") score += 34;
  if (previousContact) score += 16;
  if (durationTier === "optimal") score += 18;
  score = Math.min(score, 94);

  return (
    <div className="rounded-xl bg-[#12131A] border border-[rgba(255,255,255,0.08)] p-5 space-y-4 shadow-xl">
      <div className="flex items-center justify-between pb-3 border-b border-[rgba(255,255,255,0.08)]">
        <span className="font-code text-[11px] text-[#8387C3] uppercase tracking-wider flex items-center gap-1.5 font-semibold">
          <Cpu className="w-3.5 h-3.5 text-[#8387C3]" />
          PREDICTIVE CLASSIFICATION PIPELINE
        </span>
        <span className="font-code text-[10px] text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 px-2 py-0.5 rounded-full">
          ROC-AUC: 0.892 (CV)
        </span>
      </div>

      {/* Interactive Simulation Controls */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between text-[11px] font-code text-[#9A9EB8]">
          <span className="flex items-center gap-1">
            <Sliders className="w-3 h-3 text-[#8387C3]" />
            FEATURE PARAMETER SIMULATOR
          </span>
          <span className="text-xs text-[#F0EEF4]">41,188 Benchmark Records</span>
        </div>

        <div className="grid grid-cols-3 gap-2 text-xs font-code">
          <div>
            <label className="block text-[10px] text-[#9A9EB8] mb-1">ACCOUNT BALANCE</label>
            <div className="grid grid-cols-3 gap-1">
              {(["low", "medium", "high"] as const).map((tier) => (
                <button
                  key={tier}
                  type="button"
                  onClick={() => setBalanceTier(tier)}
                  className={`py-1 rounded text-[10px] uppercase font-medium transition-all ${
                    balanceTier === tier
                      ? "bg-[#8387C3] text-[#101116] font-bold"
                      : "bg-[#171924] text-[#A5A9C0] hover:text-[#F0EEF4] border border-[rgba(255,255,255,0.06)]"
                  }`}
                >
                  {tier[0].toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-[10px] text-[#9A9EB8] mb-1">PAST OUTCOME</label>
            <div className="grid grid-cols-2 gap-1">
              {[true, false].map((val) => (
                <button
                  key={String(val)}
                  type="button"
                  onClick={() => setPreviousContact(val)}
                  className={`py-1 rounded text-[10px] uppercase font-medium transition-all ${
                    previousContact === val
                      ? "bg-[#8387C3] text-[#101116] font-bold"
                      : "bg-[#171924] text-[#A5A9C0] hover:text-[#F0EEF4] border border-[rgba(255,255,255,0.06)]"
                  }`}
                >
                  {val ? "YES" : "NO"}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-[10px] text-[#9A9EB8] mb-1">CALL ENGAGEMENT</label>
            <div className="grid grid-cols-2 gap-1">
              {(["short", "optimal"] as const).map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDurationTier(d)}
                  className={`py-1 rounded text-[10px] uppercase font-medium transition-all ${
                    durationTier === d
                      ? "bg-[#8387C3] text-[#101116] font-bold"
                      : "bg-[#171924] text-[#A5A9C0] hover:text-[#F0EEF4] border border-[rgba(255,255,255,0.06)]"
                  }`}
                >
                  {d === "short" ? "< 2M" : "> 4M"}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Model Output & Confidence Indicator */}
      <div className="p-3.5 rounded-lg bg-[#171924] border border-[rgba(255,255,255,0.06)] space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="font-editorial text-sm text-[#F0EEF4] font-medium flex items-center gap-1.5">
            <Activity className="w-3.5 h-3.5 text-cyan-400" />
            Propensity Score: {score}%
          </span>
          <span
            className={`font-code text-[10px] px-2 py-0.5 rounded-full ${
              score >= 70
                ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                : score >= 50
                ? "bg-amber-500/10 text-amber-300 border border-amber-500/20"
                : "bg-red-500/10 text-red-400 border border-red-500/20"
            }`}
          >
            {score >= 70 ? "HIGH CONVERSION" : score >= 50 ? "MODERATE PROBABILITY" : "LOW EFFICIENCY"}
          </span>
        </div>

        {/* Confidence Gauge Bar */}
        <div className="w-full bg-[#111218] h-2 rounded-full overflow-hidden border border-[rgba(255,255,255,0.06)]">
          <div
            className="h-full bg-gradient-to-r from-[#8387C3] to-cyan-400 transition-all duration-300 ease-out"
            style={{ width: `${score}%` }}
          />
        </div>

        <div className="flex items-center justify-between font-code text-[10px] text-[#9A9EB8] pt-1">
          <span>Inference: &lt; 25ms</span>
          <span>Class Balancing: SMOTE + Class-Weight</span>
        </div>
      </div>
    </div>
  );
}

