"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Navigation, Route, Sliders, CheckCircle2, MapPin, Bus, Clock } from "lucide-react";

export function MumbaFlowExhibit() {
  const [activeIsochrone, setActiveIsochrone] = useState<"15" | "30" | "45">("30");
  const [selectedIntervention, setSelectedIntervention] = useState<"frequency" | "feeder" | "relocation">("frequency");

  const isochrones = {
    "15": { opportunities: "38%", ttdr: "1.42", description: "First-mile pedestrian walking and local auto-feeder catchment." },
    "30": { opportunities: "74%", ttdr: "1.18", description: "Bandra East & Kurla West rail-bus inter-modal transfer reach." },
    "45": { opportunities: "96%", ttdr: "1.04", description: "Corridor-wide accessibility across all 8 major employment and transit hubs." },
  };

  const interventions = {
    frequency: { label: "Frequency Boost", cost: "₹4.2L / mo", gain: "+22% peak capacity", status: "Optimal (SCIP Solved)" },
    feeder: { label: "Rail-to-Office Feeder", cost: "₹6.8L / mo", gain: "-8.4 min transfer", status: "Pareto Feasible" },
    relocation: { label: "Stop Rationalization", cost: "₹1.5L cap", gain: "-140s dwell time", status: "Verified Feasible" },
  };

  const currentIso = isochrones[activeIsochrone];
  const currentInt = interventions[selectedIntervention];

  return (
    <div className="rounded-xl bg-[#12131A] border border-[rgba(255,255,255,0.08)] p-5 space-y-4 shadow-xl">
      <div className="flex items-center justify-between pb-3 border-b border-[rgba(255,255,255,0.08)]">
        <span className="font-code text-[11px] text-[#8387C3] uppercase tracking-wider flex items-center gap-1.5 font-semibold">
          <Bus className="w-3.5 h-3.5 text-[#8387C3]" />
          CSA TIMETABLE ROUTING // MUMBAI PILOT
        </span>
        <span className="font-code text-[10px] text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 px-2 py-0.5 rounded-full">
          114,070 BEST CONNECTIONS
        </span>
      </div>

      {/* Corridor Map Preview */}
      <div className="relative w-full aspect-[16/9] rounded-lg overflow-hidden border border-[rgba(255,255,255,0.06)] bg-[#0B0C10]">
        <Image
          src="/projects/mumbaflow/bandra_bkc_network_map.png"
          alt="Bandra East - BKC - Kurla West Transit Corridor Network Map"
          fill
          sizes="(max-width: 768px) 100vw, 500px"
          className="object-cover opacity-80 hover:opacity-100 transition-opacity duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#12131A] via-transparent to-transparent pointer-events-none" />
        <div className="absolute bottom-2 left-3 right-3 flex items-center justify-between font-code text-[10px] text-[#F0EEF4]">
          <span className="flex items-center gap-1 bg-[#101116]/80 px-2 py-0.5 rounded">
            <MapPin className="w-3 h-3 text-[#8387C3]" />
            Bandra East ↔ BKC ↔ Kurla West
          </span>
          <span className="text-[#8387C3] bg-[#101116]/80 px-2 py-0.5 rounded">
            Transfer Buffer: 120s
          </span>
        </div>
      </div>

      {/* Interactive Isochrone & Equity Analysis */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-[11px] font-code text-[#9A9EB8]">
          <span>CUMULATIVE OPPORTUNITY REACH:</span>
          <span className="text-[#F0EEF4]">60 Demand Cells / 8 Hubs</span>
        </div>

        <div className="grid grid-cols-3 gap-1.5">
          {(["15", "30", "45"] as const).map((mins) => (
            <button
              key={mins}
              type="button"
              onClick={() => setActiveIsochrone(mins)}
              className={`py-1.5 rounded text-center font-code text-[10px] uppercase transition-all ${
                activeIsochrone === mins
                  ? "bg-[#8387C3] text-[#101116] font-bold shadow-md shadow-[#8387C3]/20"
                  : "bg-[#171924] text-[#A5A9C0] hover:text-[#F0EEF4] border border-[rgba(255,255,255,0.06)]"
              }`}
            >
              {mins}-Minute Isochrone
            </button>
          ))}
        </div>
      </div>

      {/* Telemetry Output Card */}
      <div className="p-3.5 rounded-lg bg-[#171924] border border-[rgba(255,255,255,0.06)] space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="font-editorial text-sm text-[#F0EEF4] font-medium flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-[#8387C3]" />
            Reach: {currentIso.opportunities} Opportunities
          </span>
          <span className="font-code text-[10px] text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full">
            TTDR: {currentIso.ttdr}
          </span>
        </div>
        <p className="text-xs text-[#A5A9C0] font-light leading-relaxed">
          {currentIso.description}
        </p>

        <div className="flex items-center justify-between font-code text-[10px] text-[#9A9EB8] pt-1 border-t border-[rgba(255,255,255,0.06)]">
          <span>OR-Tools SCIP Formulation</span>
          <span className="text-emerald-400">48 Pytest Tests Passing</span>
        </div>
      </div>
    </div>
  );
}

