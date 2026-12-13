"use client";

import { useState } from "react";

const poses = [
  { transform: "rotate(0deg) scale(1)", text: "x: 48.21 | y: -12.04 | z: 91.80" },
  { transform: "rotate(12deg) scale(1.04) skewX(2deg)", text: "x: 52.14 | y: +04.18 | z: 88.02" },
  { transform: "rotate(-8deg) scale(0.97) skewY(-2deg)", text: "x: 39.80 | y: -22.90 | z: 94.15" },
  { transform: "rotate(24deg) scale(1.02)", text: "x: 61.32 | y: +11.45 | z: 76.50" },
];

/** Hero "geo kinetic" wireframe from the Stitch Home screen; CYCLE_POSE rotates through fixed poses. */
export default function GeoSculpture() {
  const [pose, setPose] = useState(0);

  return (
    <div className="relative w-full rounded bg-surface-subtle border border-border-hairline p-4 flex flex-col gap-3 overflow-hidden shadow-2xl">
      {/* Top Bar Spec */}
      <div className="flex items-center justify-between text-text-muted">
        <div className="flex items-center gap-2">
          <span className="font-label-mono text-label-mono text-[10px] text-text-primary uppercase tracking-wider">
            [0x00_GEO_KINETIC]
          </span>
          <span className="px-1.5 py-0.5 rounded bg-surface-elevated font-label-mono text-label-mono text-[8px] text-accent-lime">
            ACTIVE_MESH
          </span>
        </div>
        <span className="font-label-mono text-label-mono text-[9px] text-text-muted font-mono tracking-tight" id="geo-coords">
          {poses[pose].text}
        </span>
      </div>
      {/* Vector Scaffolding Canvas Visual */}
      <div className="relative h-48 w-full flex items-center justify-center bg-surface-base/80 rounded overflow-hidden">
        {/* Grid Matrix Background */}
        <svg className="absolute inset-0 w-full h-full opacity-20 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern height="20" id="scaffold-grid" patternUnits="userSpaceOnUse" width="20">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#FF5722" strokeDasharray="2,2" strokeWidth="0.5">
              </path>
            </pattern>
          </defs>
          <rect fill="url(#scaffold-grid)" height="100%" width="100%">
          </rect>
        </svg>
        {/* Dynamic Architectural Wireframe Sculpture */}
        <svg className="w-full h-full relative z-10 transition-transform duration-700 ease-out" id="interactive-sculpture" style={{ transform: poses[pose].transform }} viewBox="0 0 320 180">
          <defs>
            <linearGradient id="sculpture-chrome" x1="0%" x2="100%" y1="0%" y2="100%">
              <stop offset="0%" stopColor="#FF5722" stopOpacity="0.95">
              </stop>
              <stop offset="50%" stopColor="#D6C5A5" stopOpacity="0.3">
              </stop>
              <stop offset="100%" stopColor="#FF5722" stopOpacity="0.8">
              </stop>
            </linearGradient>
            <linearGradient id="facet-fill" x1="0%" x2="100%" y1="100%" y2="0%">
              <stop offset="0%" stopColor="#53482F" stopOpacity="0.45">
              </stop>
              <stop offset="100%" stopColor="#FF5722" stopOpacity="0.08">
              </stop>
            </linearGradient>
          </defs>
          {/* Polyhedron Planes */}
          <polygon fill="url(#facet-fill)" points="160,20 250,75 160,160" stroke="#312E29" strokeWidth="1">
          </polygon>
          <polygon fill="url(#facet-fill)" opacity="0.6" points="160,20 70,75 160,160" stroke="#312E29" strokeWidth="1">
          </polygon>
          <polygon fill="none" points="70,75 160,105 250,75" stroke="#FF5722" strokeDasharray="4,2" strokeWidth="1.25">
          </polygon>
          {/* Cross-bracing Spine Lines */}
          <line stroke="#FF5722" strokeOpacity="0.9" strokeWidth="1.5" x1="160" x2="160" y1="20" y2="160">
          </line>
          <line stroke="#53482F" strokeWidth="1" x1="70" x2="250" y1="75" y2="75">
          </line>
          <line stroke="#FF5722" strokeWidth="1" x1="160" x2="160" y1="20" y2="105">
          </line>
          <line stroke="#312E29" strokeWidth="1" x1="70" x2="160" y1="75" y2="160">
          </line>
          <line stroke="#D6C5A5" strokeOpacity="0.6" strokeWidth="1" x1="250" x2="160" y1="75" y2="160">
          </line>
          {/* High-Tension Refraction Vertex Nodes */}
          <circle className="animate-pulse" cx="160" cy="20" fill="#FF5722" r="4">
          </circle>
          <circle cx="250" cy="75" fill="#EDE8E1" r="3.5" stroke="#FF5722" strokeWidth="1">
          </circle>
          <circle cx="70" cy="75" fill="#EDE8E1" r="3.5" stroke="#D6C5A5" strokeWidth="1">
          </circle>
          <circle cx="160" cy="105" fill="#FF5722" r="3">
          </circle>
          <circle cx="160" cy="160" fill="#111110" r="4.5" stroke="#D6C5A5" strokeWidth="2">
          </circle>
          {/* Coordinate Annotations */}
          <text fill="#FF5722" fontFamily="JetBrains Mono" fontSize="8" letterSpacing="1" x="170" y="24">
            V_01[TOP]
          </text>
          <text fill="#D6C5A5" fontFamily="JetBrains Mono" fontSize="7" x="256" y="80">
            θ: +34.2°
          </text>
          <text fill="#A19C93" fontFamily="JetBrains Mono" fontSize="7" x="32" y="80">
            ROT: -11.8°
          </text>
          <text fill="#D6C5A5" fontFamily="JetBrains Mono" fontSize="8" x="170" y="162">
            {"ORBIT // STABLE"}
          </text>
        </svg>
        {/* Tap-to-Rotate Interactive Trigger Button */}
        <button className="absolute z-20 bottom-2 right-2 px-2 py-1 rounded bg-surface-elevated/90 border border-border-hairline text-accent-lime font-label-mono text-label-mono text-[9px] uppercase tracking-wider flex items-center gap-1 active:scale-95 transition-transform" id="toggle-rotate" onClick={() => setPose((current) => (current + 1) % poses.length)} type="button">
          <span className="material-symbols-outlined text-[13px]">
            cyclone
          </span>
          <span>
            CYCLE_POSE
          </span>
        </button>
      </div>
      {/* Telemetry Subtext */}
      <div className="flex items-center justify-between pt-1 border-t border-border-hairline text-text-muted font-label-mono text-label-mono text-[9px]">
        <span>
          {"POLYS: 1,420 // SHADER: PBR"}
        </span>
        <span className="text-accent-lime">
          SURFACE_DEPTH: TRUE
        </span>
      </div>
    </div>
  );
}
