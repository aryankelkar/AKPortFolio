"use client";

import React, { useState } from "react";
import { Navigation, AlertTriangle, RefreshCw, CheckCircle2, ShieldAlert } from "lucide-react";

export function SmartEvacuationExhibit() {
  const [blockedNode, setBlockedNode] = useState<number | null>(2);

  // Nodes: 0 (Hallway A), 1 (Stairwell 1), 2 (Central Corridor), 3 (Stairwell 2), 4 (Safe Exit)
  const isNodeBlocked = (id: number) => blockedNode === id;

  return (
    <div className="rounded-xl bg-[#12131A] border border-[rgba(255,255,255,0.08)] p-5 space-y-4 shadow-xl">
      <div className="flex items-center justify-between pb-3 border-b border-[rgba(255,255,255,0.08)]">
        <span className="font-code text-[11px] text-[#8387C3] uppercase tracking-wider flex items-center gap-1.5 font-semibold">
          <Navigation className="w-3.5 h-3.5 text-[#8387C3]" />
          DYNAMIC GRAPH EGRESS ROUTER
        </span>
        <span className="font-code text-[10px] text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full">
          RECOMPUTE: &lt; 12ms / 250 NODES
        </span>
      </div>

      {/* Interactive Topology Graph Simulator */}
      <div className="p-3 rounded-lg bg-[#171924] border border-[rgba(255,255,255,0.06)] space-y-3">
        <div className="flex items-center justify-between text-[11px] font-code text-[#9A9EB8]">
          <span>SELECT HAZARD OBSTRUCTION:</span>
          <span className="text-emerald-400">EVAC TIME: -28% OPTIMAL</span>
        </div>

        <div className="flex items-center justify-between gap-1.5">
          {[
            { id: 1, label: "STAIRWELL 1" },
            { id: 2, label: "MAIN CORRIDOR" },
            { id: 3, label: "STAIRWELL 2" },
          ].map((n) => {
            const blocked = isNodeBlocked(n.id);
            return (
              <button
                key={n.id}
                type="button"
                onClick={() => setBlockedNode(blocked ? null : n.id)}
                className={`flex-1 py-2 px-1 rounded text-center font-code text-[10px] transition-all border ${
                  blocked
                    ? "bg-red-500/20 text-red-300 border-red-500/40 shadow-sm"
                    : "bg-[#111218] text-[#A5A9C0] hover:text-[#F0EEF4] border-[rgba(255,255,255,0.08)]"
                }`}
              >
                <div className="flex items-center justify-center gap-1 mb-0.5">
                  {blocked ? (
                    <AlertTriangle className="w-3 h-3 text-red-400" />
                  ) : (
                    <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                  )}
                  <span>{n.label}</span>
                </div>
                <div className="text-[9px] opacity-75">
                  {blocked ? "HAZARD (BLOCKED)" : "CLEAR PATH"}
                </div>
              </button>
            );
          })}
        </div>

        {/* Dynamic Computed Route Display */}
        <div className="pt-2 border-t border-[rgba(255,255,255,0.06)] flex items-center justify-between font-code text-[10px]">
          <span className="text-[#9A9EB8]">ACTIVE DIJKSTRA EGRESS:</span>
          <span className="text-[#F0EEF4] font-semibold">
            {blockedNode === 2
              ? "ENTRY → STAIRWELL 1 → FIRE TOWER B → EXIT"
              : blockedNode === 1
              ? "ENTRY → MAIN CORRIDOR → STAIRWELL 2 → EXIT"
              : "ENTRY → MAIN CORRIDOR → STAIRWELL 1 → EXIT"}
          </span>
        </div>
      </div>

      <p className="text-xs text-[#A5A9C0] font-light leading-relaxed">
        Algorithmic simulation engine models multi-floor venue topologies as dynamic weighted graphs, penalizing hazard proximity with exponential cost weight adjustments to prevent bottleneck stampedes.
      </p>
    </div>
  );
}

