"use client";

import React, { useState } from "react";
import { Cloud, Database, BarChart3, Clock, CheckCircle2, RefreshCw } from "lucide-react";

export function CloudExamExhibit() {
  const [isStreaming, setIsStreaming] = useState(false);
  const [recordsStreamed, setRecordsStreamed] = useState(148);

  const triggerStream = () => {
    setIsStreaming(true);
    setTimeout(() => {
      setRecordsStreamed((prev) => prev + 12);
      setIsStreaming(false);
    }, 700);
  };

  return (
    <div className="rounded-xl bg-[#12131A] border border-[rgba(255,255,255,0.08)] p-5 space-y-4 shadow-xl">
      <div className="flex items-center justify-between pb-3 border-b border-[rgba(255,255,255,0.08)]">
        <span className="font-code text-[11px] text-[#8387C3] uppercase tracking-wider flex items-center gap-1.5 font-semibold">
          <Cloud className="w-3.5 h-3.5 text-cyan-400" />
          BIGQUERY STREAMING INGESTION // CDAC
        </span>
        <span className="font-code text-[10px] text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 px-2 py-0.5 rounded-full">
          GCP CLOUD FUNCTIONS
        </span>
      </div>

      {/* Dual Database Architecture Flow */}
      <div className="grid grid-cols-2 gap-2 text-xs font-code">
        <div className="p-3 rounded-lg bg-[#171924] border border-[rgba(255,255,255,0.06)] space-y-1">
          <div className="text-[10px] text-[#9A9EB8] flex items-center gap-1">
            <Database className="w-3 h-3 text-amber-400" />
            FIRESTORE (OPERATIONAL)
          </div>
          <div className="text-sm font-semibold text-[#F0EEF4]">
            `results/{`{resultId}`}`
          </div>
          <div className="text-[10px] text-[#9A9EB8]">
            onCreate event trigger
          </div>
        </div>

        <div className="p-3 rounded-lg bg-[#171924] border border-[rgba(255,255,255,0.06)] space-y-1">
          <div className="text-[10px] text-[#9A9EB8] flex items-center gap-1">
            <BarChart3 className="w-3 h-3 text-cyan-400" />
            BIGQUERY (ANALYTICS)
          </div>
          <div className="text-sm font-semibold text-[#F0EEF4]">
            {recordsStreamed} Rows Ingested
          </div>
          <div className="text-[10px] text-[#9A9EB8]">
            Streaming insert &lt; 1.5s
          </div>
        </div>
      </div>

      {/* Interactive Trigger & Telemetry */}
      <div className="p-3.5 rounded-lg bg-[#171924] border border-[rgba(255,255,255,0.06)] space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="font-editorial text-sm text-[#F0EEF4] font-medium flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-[#8387C3]" />
            Dashboard Cache: &lt; 250ms
          </span>
          <button
            type="button"
            onClick={triggerStream}
            disabled={isStreaming}
            className="btn-fluid font-code text-[10px] uppercase px-3 py-1 rounded bg-[#8387C3] hover:bg-[#A78BFA] text-[#101116] font-bold disabled:opacity-40 transition-all flex items-center gap-1"
          >
            <RefreshCw className={`w-3 h-3 ${isStreaming ? "animate-spin" : ""}`} />
            <span>{isStreaming ? "STREAMING..." : "SIMULATE SUBMISSION"}</span>
          </button>
        </div>

        <p className="text-xs text-[#A5A9C0] font-light leading-relaxed">
          Student submissions in Firestore trigger `syncResultToBigQuery` serverless functions for analytical warehousing. A scheduled Cloud Function refreshes statistical metrics every 6 hours into Firestore cache documents.
        </p>

        <div className="flex items-center justify-between font-code text-[10px] text-[#9A9EB8] pt-1 border-t border-[rgba(255,255,255,0.06)]">
          <span>React 18 &amp; Material UI</span>
          <span>Google Cloud Scheduler Verified</span>
        </div>
      </div>
    </div>
  );
}

