"use client";

import React, { useState } from "react";
import { RefreshCw, CheckCircle2, ShieldCheck, ArrowRight } from "lucide-react";

export function ReDeviceExhibit() {
  const [activeStage, setActiveStage] = useState(0);

  const stages = [
    {
      step: "01",
      name: "DONATE",
      action: "Hardware Intake",
      desc: "Donor registers device specifications, battery state, and serial/IMEI through authenticated intake portal.",
      telemetry: "Postgres Intake Trigger: Verified",
      badge: "Intake Verified",
    },
    {
      step: "02",
      name: "INSPECT",
      action: "Diagnostic Triage",
      desc: "Lab technicians execute component triage: thermal tests, screen integrity checks, and battery degradation profiling.",
      telemetry: "Triage State Machine: Pass / Reroute",
      badge: "Hardware Tested",
    },
    {
      step: "03",
      name: "REFURBISH",
      action: "Hardware Sanitization",
      desc: "Drive wiping under DoD standard, hardware repairs, memory upgrades, and clean lightweight OS image flashing.",
      telemetry: "Sanitization Audit Hash: Generated",
      badge: "Storage Cleared",
    },
    {
      step: "04",
      name: "MATCH",
      action: "Need Allocation",
      desc: "Relational matching algorithm pairs ready devices with verified educational facilities and non-profit computer labs.",
      telemetry: "Priority Match Queue: Linked",
      badge: "School Paired",
    },
    {
      step: "05",
      name: "DELIVER",
      action: "Chain of Custody",
      desc: "Physical transfer tracked with digital acknowledgment receipts and verified school institution confirmation.",
      telemetry: "Custody Handover: Signed",
      badge: "Custody Confirmed",
    },
    {
      step: "06",
      name: "RECYCLE",
      action: "Certified Processing",
      desc: "Non-viable components routed to certified e-waste processors for toxic-free metallurgical recycling.",
      telemetry: "E-Waste Disposal Cert: Archived",
      badge: "Zero Landfill",
    },
  ];

  const current = stages[activeStage];

  return (
    <div className="rounded-xl bg-[#12131A] border border-[rgba(255,255,255,0.08)] p-5 space-y-4 shadow-xl">
      <div className="flex items-center justify-between pb-3 border-b border-[rgba(255,255,255,0.08)]">
        <span className="font-code text-[11px] text-[#8387C3] uppercase tracking-wider flex items-center gap-1.5 font-semibold">
          <RefreshCw className="w-3.5 h-3.5 text-[#8387C3] animate-spin-slow" />
          CIRCULAR RECOVERY LIFECYCLE
        </span>
        <span className="font-code text-[10px] text-[#9A9EB8]">
          STAGE {current.step} OF 06
        </span>
      </div>

      {/* Interactive Stage Step Pills */}
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
        {stages.map((st, idx) => {
          const isSelected = activeStage === idx;
          return (
            <button
              key={st.name}
              type="button"
              onClick={() => setActiveStage(idx)}
              className={`p-1.5 rounded text-center transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8387C3] ${
                isSelected
                  ? "bg-[#8387C3] text-[#101116] font-bold shadow-md shadow-[#8387C3]/20"
                  : "bg-[#171924] text-[#A5A9C0] hover:text-[#F0EEF4] border border-[rgba(255,255,255,0.06)]"
              }`}
            >
              <div className="font-code text-[9px] opacity-75">{st.step}</div>
              <div className="font-code text-[10px] uppercase truncate">{st.name}</div>
            </button>
          );
        })}
      </div>

      {/* Active Stage Technical Detail Card */}
      <div className="p-3.5 rounded-lg bg-[#171924] border border-[rgba(255,255,255,0.06)] space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="font-editorial text-sm text-[#F0EEF4] font-medium flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#8387C3]" />
            {current.action}
          </span>
          <span className="font-code text-[10px] text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full">
            {current.badge}
          </span>
        </div>
        <p className="text-xs text-[#A5A9C0] font-light leading-relaxed">
          {current.desc}
        </p>
        <div className="pt-1 flex items-center gap-2 font-code text-[10px] text-[#9A9EB8]">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span>{current.telemetry}</span>
        </div>
      </div>
    </div>
  );
}

