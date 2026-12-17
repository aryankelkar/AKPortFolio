"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Trophy, Radio, CheckCircle2, Calendar, Clock, MapPin } from "lucide-react";

export function CampusPlayExhibit() {
  const [selectedSport, setSelectedSport] = useState<"basketball" | "volleyball" | "football">("basketball");
  const [slotStatus, setSlotStatus] = useState<"available" | "pending" | "approved">("approved");

  const sports = {
    basketball: { name: "Basketball Main Court", time: "05:00 PM - 06:30 PM", image: "/projects/campusplay/basketball-court.png" },
    volleyball: { name: "Volleyball Sand Court", time: "06:30 PM - 08:00 PM", image: "/projects/campusplay/campus-volleyball.jpg" },
    football: { name: "Athletic Turf Ground", time: "07:00 AM - 08:30 AM", image: "/projects/campusplay/campus-aerial-ground.jpg" },
  };

  const current = sports[selectedSport];

  return (
    <div className="rounded-xl bg-[#12131A] border border-[rgba(255,255,255,0.08)] p-5 space-y-4 shadow-xl">
      <div className="flex items-center justify-between pb-3 border-b border-[rgba(255,255,255,0.08)]">
        <span className="font-code text-[11px] text-[#8387C3] uppercase tracking-wider flex items-center gap-1.5 font-semibold">
          <Trophy className="w-3.5 h-3.5 text-amber-400" />
          CAMPUS SPORTS ACCESS PLATFORM
        </span>
        <span className="font-code text-[10px] text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full flex items-center gap-1">
          <Radio className="w-2.5 h-2.5 animate-pulse" />
          <span>SOCKET.IO REAL-TIME</span>
        </span>
      </div>

      {/* Real Facility Image Preview */}
      <div className="relative w-full aspect-[16/9] rounded-lg overflow-hidden border border-[rgba(255,255,255,0.06)] bg-[#0B0C10]">
        <Image
          src={current.image}
          alt={current.name}
          fill
          sizes="(max-width: 768px) 100vw, 500px"
          className="object-cover opacity-85 hover:opacity-100 transition-opacity duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#12131A] via-transparent to-transparent pointer-events-none" />
        <div className="absolute bottom-2 left-3 right-3 flex items-center justify-between font-code text-[10px] text-[#F0EEF4]">
          <span className="flex items-center gap-1 bg-[#101116]/80 px-2 py-0.5 rounded">
            <MapPin className="w-3 h-3 text-amber-400" />
            {current.name}
          </span>
          <span className="text-emerald-400 bg-[#101116]/80 px-2 py-0.5 rounded font-semibold">
            Status: {slotStatus.toUpperCase()}
          </span>
        </div>
      </div>

      {/* Sport Selector */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-[11px] font-code text-[#9A9EB8]">
          <span>SELECT CAMPUS FACILITY:</span>
          <span className="text-[#F0EEF4]">@vit.edu.in Verified</span>
        </div>

        <div className="grid grid-cols-3 gap-1.5">
          {(["basketball", "volleyball", "football"] as const).map((sport) => (
            <button
              key={sport}
              type="button"
              onClick={() => setSelectedSport(sport)}
              className={`py-1.5 rounded text-center font-code text-[10px] uppercase transition-all ${
                selectedSport === sport
                  ? "bg-[#8387C3] text-[#101116] font-bold"
                  : "bg-[#171924] text-[#A5A9C0] hover:text-[#F0EEF4] border border-[rgba(255,255,255,0.06)]"
              }`}
            >
              {sport}
            </button>
          ))}
        </div>
      </div>

      {/* Slot Telemetry Card */}
      <div className="p-3.5 rounded-lg bg-[#171924] border border-[rgba(255,255,255,0.06)] space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="font-editorial text-sm text-[#F0EEF4] font-medium flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-[#8387C3]" />
            Timeslot: {current.time}
          </span>
          <span className="font-code text-[10px] text-[#8387C3]">
            Latency: &lt; 100ms
          </span>
        </div>
        <p className="text-xs text-[#A5A9C0] font-light leading-relaxed">
          Students register with college roll credentials (`24XX1C00XX`). The multi-step booking wizard reserves court slots while admin approval decisions broadcast immediately via WebSockets.
        </p>

        <div className="flex items-center justify-between font-code text-[10px] text-[#9A9EB8] pt-1 border-t border-[rgba(255,255,255,0.06)]">
          <span>Backend: Live on Render</span>
          <span className="text-emerald-400">MongoDB Atlas Indexed</span>
        </div>
      </div>
    </div>
  );
}
