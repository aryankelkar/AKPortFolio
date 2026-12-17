"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Compass, Box, Eye, CheckCircle2, Navigation, Layers } from "lucide-react";

export function ThreeDMazeExhibit() {
  const [mazeScale, setMazeScale] = useState<"4x4x4" | "6x6x6" | "8x8x8">("6x6x6");

  const scales = {
    "4x4x4": { corridors: "64 Corridors", cells: "729 Lattice Nodes", drawCalls: "1 per material (InstancedMesh)" },
    "6x6x6": { corridors: "216 Corridors", cells: "2,197 Lattice Nodes", drawCalls: "1 per material (InstancedMesh)" },
    "8x8x8": { corridors: "512 Corridors", cells: "4,913 Lattice Nodes", drawCalls: "1 per material (InstancedMesh)" },
  };

  const current = scales[mazeScale];

  return (
    <div className="rounded-xl bg-[#12131A] border border-[rgba(255,255,255,0.08)] p-5 space-y-4 shadow-xl">
      <div className="flex items-center justify-between pb-3 border-b border-[rgba(255,255,255,0.08)]">
        <span className="font-code text-[11px] text-[#8387C3] uppercase tracking-wider flex items-center gap-1.5 font-semibold">
          <Box className="w-3.5 h-3.5 text-[#8387C3]" />
          WILSON&apos;S 3D LOOP-ERASED ALGORITHM
        </span>
        <span className="font-code text-[10px] text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full">
          60 FPS (WEBGL)
        </span>
      </div>

      {/* Real Gameplay Screenshot Preview */}
      <div className="relative w-full aspect-[16/9] rounded-lg overflow-hidden border border-[rgba(255,255,255,0.06)] bg-[#0B0C10]">
        <Image
          src="/projects/3d-maze/gameplay_maze.png"
          alt="3D Maze WebGL In-Game Corridor View"
          fill
          sizes="(max-width: 768px) 100vw, 500px"
          className="object-cover opacity-85 hover:opacity-100 transition-opacity duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#12131A] via-transparent to-transparent pointer-events-none" />
        <div className="absolute bottom-2 left-3 right-3 flex items-center justify-between font-code text-[10px] text-[#F0EEF4]">
          <span className="flex items-center gap-1 bg-[#101116]/80 px-2 py-0.5 rounded">
            <Compass className="w-3 h-3 text-[#8387C3]" />
            Exit Vector Compass HUD
          </span>
          <span className="text-[#8387C3] bg-[#101116]/80 px-2 py-0.5 rounded">
            WebXR VR Ready
          </span>
        </div>
      </div>

      {/* Scale Selector */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-[11px] font-code text-[#9A9EB8]">
          <span>SELECT 3D MAZE VOLUME:</span>
          <span className="text-[#F0EEF4]">6-Direction Corridors (XYZ)</span>
        </div>

        <div className="grid grid-cols-3 gap-1.5">
          {(["4x4x4", "6x6x6", "8x8x8"] as const).map((dim) => (
            <button
              key={dim}
              type="button"
              onClick={() => setMazeScale(dim)}
              className={`py-1.5 rounded text-center font-code text-[10px] uppercase transition-all ${
                mazeScale === dim
                  ? "bg-[#8387C3] text-[#101116] font-bold"
                  : "bg-[#171924] text-[#A5A9C0] hover:text-[#F0EEF4] border border-[rgba(255,255,255,0.06)]"
              }`}
            >
              {dim} Dimension
            </button>
          ))}
        </div>
      </div>

      {/* Metrics Card */}
      <div className="p-3.5 rounded-lg bg-[#171924] border border-[rgba(255,255,255,0.06)] space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="font-editorial text-sm text-[#F0EEF4] font-medium flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-emerald-400" />
            {current.corridors}
          </span>
          <span className="font-code text-[10px] text-[#8387C3]">
            {current.cells}
          </span>
        </div>
        <p className="text-xs text-[#A5A9C0] font-light leading-relaxed">
          Wilson&apos;s loop-erased random walk carves true 3-dimensional corridors going up, down, left, and right with zero bias. Three.js `InstancedMesh` guarantees solid 60 FPS across desktop, mobile, and WebXR headsets.
        </p>

        <div className="flex items-center justify-between font-code text-[10px] text-[#9A9EB8] pt-1 border-t border-[rgba(255,255,255,0.06)]">
          <span>{current.drawCalls}</span>
          <span className="text-emerald-400">Mobile Dual-Stick PWA</span>
        </div>
      </div>
    </div>
  );
}

