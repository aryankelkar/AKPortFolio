"use client";

import React, { useState } from "react";
import { Activity, Wifi, WifiOff, Volume2, Database, Shield, RefreshCw, CheckCircle2 } from "lucide-react";

export function JanAarogyaExhibit() {
  const [isOnline, setIsOnline] = useState(false);
  const [offlineRecords, setOfflineRecords] = useState(4);
  const [isSyncing, setIsSyncing] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  const simulateSync = () => {
    setIsOnline(true);
    setIsSyncing(true);
    setTimeout(() => {
      setOfflineRecords(0);
      setIsSyncing(false);
    }, 850);
  };

  const simulateAudioGuidance = () => {
    setIsPlayingAudio(true);
    setTimeout(() => setIsPlayingAudio(false), 2200);
  };

  return (
    <div className="rounded-xl bg-[#12131A] border border-[rgba(255,255,255,0.08)] p-5 space-y-4 shadow-xl">
      <div className="flex items-center justify-between pb-3 border-b border-[rgba(255,255,255,0.08)]">
        <span className="font-code text-[11px] text-[#8387C3] uppercase tracking-wider flex items-center gap-1.5 font-semibold">
          <Activity className="w-3.5 h-3.5 text-emerald-400" />
          OFFLINE-FIRST CLINICAL PROTOCOL
        </span>
        <button
          type="button"
          onClick={() => setIsOnline(!isOnline)}
          className={`font-code text-[10px] px-2.5 py-0.5 rounded-full flex items-center gap-1 transition-all ${
            isOnline
              ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/30"
              : "bg-amber-500/10 text-amber-300 border border-amber-500/30"
          }`}
        >
          {isOnline ? <Wifi className="w-3 h-3" /> : <WifiOff className="w-3 h-3" />}
          <span>{isOnline ? "CELLULAR (ONLINE)" : "ZERO RECEPTION (OFFLINE)"}</span>
        </button>
      </div>

      {/* Dual Storage Visualizer */}
      <div className="grid grid-cols-2 gap-2 text-xs font-code">
        <div className="p-3 rounded-lg bg-[#171924] border border-[rgba(255,255,255,0.06)] space-y-1">
          <div className="text-[10px] text-[#9A9EB8] flex items-center gap-1">
            <Database className="w-3 h-3 text-[#8387C3]" />
            EXPO-SQLITE ON-DEVICE
          </div>
          <div className="text-sm font-semibold text-[#F0EEF4]">
            {offlineRecords} Records Queued
          </div>
          <div className="text-[10px] text-[#9A9EB8]">
            Monotonic timestamp buffer
          </div>
        </div>

        <div className="p-3 rounded-lg bg-[#171924] border border-[rgba(255,255,255,0.06)] space-y-1">
          <div className="text-[10px] text-[#9A9EB8] flex items-center gap-1">
            <Shield className="w-3 h-3 text-cyan-400" />
            SUPABASE VAULT (CLOUD)
          </div>
          <div className="text-sm font-semibold text-[#F0EEF4]">
            {offlineRecords === 0 ? "Synchronized" : "Pending Delta Handshake"}
          </div>
          <div className="text-[10px] text-[#9A9EB8]">
            5-Second Delta Sync
          </div>
        </div>
      </div>

      {/* Audio Guidance & Sync Trigger Card */}
      <div className="p-3.5 rounded-lg bg-[#171924] border border-[rgba(255,255,255,0.06)] space-y-2">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={simulateAudioGuidance}
            className={`font-code text-[10px] uppercase px-3 py-1 rounded flex items-center gap-1.5 transition-colors ${
              isPlayingAudio
                ? "bg-amber-400 text-[#101116] font-bold"
                : "bg-[#111218] hover:bg-[#8387C3]/20 text-[#8387C3] border border-[rgba(255,255,255,0.08)]"
            }`}
          >
            <Volume2 className={`w-3.5 h-3.5 ${isPlayingAudio ? "animate-bounce" : ""}`} />
            <span>{isPlayingAudio ? "AUDIO PLAYING (HINDI/MARATHI)" : "PLAY VOICE PROMPT"}</span>
          </button>

          <button
            type="button"
            onClick={simulateSync}
            disabled={isSyncing || offlineRecords === 0}
            className="btn-fluid font-code text-[10px] uppercase px-3 py-1 rounded bg-[#8387C3] hover:bg-[#A78BFA] text-[#101116] font-bold disabled:opacity-40 transition-all flex items-center gap-1"
          >
            <RefreshCw className={`w-3 h-3 ${isSyncing ? "animate-spin" : ""}`} />
            <span>{isSyncing ? "SYNCING..." : "SYNC TO CLOUD"}</span>
          </button>
        </div>

        <p className="text-xs text-[#A5A9C0] font-light leading-relaxed">
          Frontline ASHA workers log maternal intake, child vaccinations, and symptom triage offline. Audio prompts (`expo-speech`) and bilingual localization (`i18next`) ensure error-free data entry in rural field clinics.
        </p>
      </div>
    </div>
  );
}
