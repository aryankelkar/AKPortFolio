"use client";

import React, { useState } from "react";
import { ShieldCheck, CheckCircle2 } from "lucide-react";

export function EklavyaExhibit() {
  const [activeTier, setActiveTier] = useState<0 | 1 | 2 | 3>(1);

  const scrutinyTiers = [
    {
      stage: "01",
      role: "INSTITUTE NODAL OFFICER",
      action: "Academic & Attendance Scrutiny",
      rule: "Validates enrollment, minimum 75% biometric attendance, and fee structure against institute registry.",
      telemetry: "Institute Verification Stamp: Approved",
      status: "Verified",
    },
    {
      stage: "02",
      role: "DISTRICT WELFARE OFFICER",
      action: "Caste & Domicile Scrutiny",
      rule: "Cross-checks state ST certificate database, parental annual income threshold (< ₹2.5L), and PVTG entitlements.",
      telemetry: "District Welfare Clearance: Issued",
      status: "Cleared",
    },
    {
      stage: "03",
      role: "STATE WELFARE DEPARTMENT",
      action: "Budget Allocation & Sanction",
      rule: "Consolidates district dossiers, maps state quota allocations, and creates electronic sanction orders.",
      telemetry: "State Sanction Batch: Generated",
      status: "Sanctioned",
    },
    {
      stage: "04",
      role: "MINISTRY TREASURY / DBT",
      action: "Direct Benefit Transfer Ledger",
      rule: "Executes component-level disbursement: tuition fees paid directly to college, monthly maintenance credited to student account.",
      telemetry: "Component DBT Ledger: Disbursed",
      status: "Disbursed",
    },
  ];

  const current = scrutinyTiers[activeTier];

  return (
    <div className="rounded-xl bg-[#12131A] border border-[rgba(255,255,255,0.08)] p-5 space-y-4 shadow-xl">
      <div className="flex items-center justify-between pb-3 border-b border-[rgba(255,255,255,0.08)]">
        <span className="font-code text-[11px] text-[#8387C3] uppercase tracking-wider flex items-center gap-1.5 font-semibold">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          MOTA 4-TIER ANTI-FRAUD SCRUTINY
        </span>
        <span className="font-code text-[10px] text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full">
          457 PYTESTS PASSED
        </span>
      </div>

      {/* Interactive 4-Tier Scrutiny Selector */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
        {scrutinyTiers.map((tier, idx) => {
          const isSelected = activeTier === idx;
          return (
            <button
              key={tier.stage}
              type="button"
              onClick={() => setActiveTier(idx as 0 | 1 | 2 | 3)}
              className={`p-2 rounded text-center transition-all ${
                isSelected
                  ? "bg-[#8387C3] text-[#101116] font-bold shadow-md shadow-[#8387C3]/20"
                  : "bg-[#171924] text-[#A5A9C0] hover:text-[#F0EEF4] border border-[rgba(255,255,255,0.06)]"
              }`}
            >
              <div className="font-code text-[9px] opacity-75">TIER {tier.stage}</div>
              <div className="font-code text-[10px] truncate uppercase">{tier.status}</div>
            </button>
          );
        })}
      </div>

      {/* Active Scrutiny Detail Card */}
      <div className="p-3.5 rounded-lg bg-[#171924] border border-[rgba(255,255,255,0.06)] space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="font-editorial text-sm text-[#F0EEF4] font-medium flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            {current.role}
          </span>
          <span className="font-code text-[10px] text-[#8387C3] bg-[#8387C3]/10 border border-[#8387C3]/20 px-2 py-0.5 rounded-full">
            {current.action}
          </span>
        </div>
        <p className="text-xs text-[#A5A9C0] font-light leading-relaxed">
          {current.rule}
        </p>

        {/* Component-Level Financial Ledger Breakdown */}
        <div className="pt-2 border-t border-[rgba(255,255,255,0.06)] space-y-1.5">
          <span className="font-code text-[10px] text-[#9A9EB8] uppercase block">
            COMPONENT-LEVEL DBT LEDGER SEPARATION:
          </span>
          <div className="grid grid-cols-2 gap-2 text-xs font-code">
            <div className="p-2 rounded bg-[#111218] border border-[rgba(255,255,255,0.06)]">
              <span className="text-[10px] text-[#8387C3] block">COLLEGE TUITION</span>
              <span className="text-[#F0EEF4] font-semibold">Direct to Institute</span>
            </div>
            <div className="p-2 rounded bg-[#111218] border border-[rgba(255,255,255,0.06)]">
              <span className="text-[10px] text-emerald-400 block">MAINTENANCE STIPEND</span>
              <span className="text-[#F0EEF4] font-semibold">Direct to Student A/C</span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between font-code text-[10px] text-[#9A9EB8] pt-1">
          <span>FastAPI 0.110+ &amp; Pydantic v2</span>
          <span>PostgreSQL Row-Level Security (RLS)</span>
        </div>
      </div>
    </div>
  );
}
