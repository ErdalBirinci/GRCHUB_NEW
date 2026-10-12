import React from "react";
import "./mascot.css";

export type MascotMood = "idle" | "talk" | "cheer" | "think" | "sad";

export interface MascotProps {
  /** Mood drives the animation set. */
  mood?: MascotMood;
  /** Rendered size in px (width == height). */
  size?: number;
  /** Optional speech bubble rendered under the owl. */
  message?: string;
  className?: string;
}

/**
 * Sage — the GRCHub guard owl.
 *
 * A pure-SVG companion: no assets, scales cleanly, animates through CSS
 * moods (idle float, talk beak, cheer flap+hop, think lean, sad droop) and
 * honours prefers-reduced-motion.
 */
export const Mascot: React.FC<MascotProps> = ({
  mood = "idle",
  size = 120,
  message,
  className,
}) => (
  <div className={className} style={{ width: size, position: "relative" }}>
    {message && (
      <div className="mb-2 relative rounded-2xl bg-white border border-navy-100 shadow-card px-3.5 py-2.5 text-[13px] font-semibold text-ink leading-snug animate-rise">
        {message}
        <span className="absolute -bottom-1.5 left-8 size-3 rotate-45 bg-white border-r border-b border-navy-100" />
      </div>
    )}
    <svg
      className="mascot"
      data-mood={mood}
      width={size}
      height={size}
      viewBox="0 0 120 120"
      role="img"
      aria-label={mood === "cheer" ? "Sage celebrating" : "Sage, your GRC guide"}
    >
      <defs>
        <linearGradient id="mascot-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#275a95" />
          <stop offset="100%" stopColor="#123059" />
        </linearGradient>
        <linearGradient id="mascot-plume" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ff9436" />
          <stop offset="100%" stopColor="#f26508" />
        </linearGradient>
        <radialGradient id="mascot-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#7c5cff" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#7c5cff" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* soft aura */}
      <circle cx="60" cy="62" r="52" fill="url(#mascot-glow)" />

      {/* branch */}
      <path
        d="M14 104 Q60 96 106 104 L106 112 L14 112 Z"
        fill="#1b4272"
        opacity="0.9"
      />
      <path d="M14 104 Q60 96 106 104" stroke="#2d5186" strokeWidth="2" fill="none" />

      {/* body */}
      <g className="m-body">
        {/* tail feathers */}
        <path d="M84 84 L102 92 L84 96 Z" fill="#ffb169" />
        <path d="M84 88 L104 98 L82 100 Z" fill="#ff9436" />

        {/* body egg */}
        <ellipse cx="60" cy="72" rx="30" ry="33" fill="url(#mascot-body)" />
        {/* belly shield — the compliance pin */}
        <path
          d="M60 56 L74 61 V73 C74 81 67 87 60 90 C53 87 46 81 46 73 V61 Z"
          fill="#ff7a18"
        />
        <path
          d="M55 72.5 L59 76.5 L66.5 68"
          stroke="#0b1e3d"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />

        {/* wings */}
        <g className="m-wing-l">
          <path d="M32 66 Q20 78 30 92 Q38 84 36 70 Z" fill="#1b4272" />
        </g>
        <g className="m-wing-r">
          <path d="M88 66 Q100 78 90 92 Q82 84 84 70 Z" fill="#1b4272" />
        </g>

        {/* feet */}
        <path d="M52 104 L48 110 M52 104 L56 110" stroke="#ffb169" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M68 104 L64 110 M68 104 L72 110" stroke="#ffb169" strokeWidth="2.5" strokeLinecap="round" />

        {/* head */}
        <g className="m-head">
          {/* ear tufts */}
          <path d="M40 34 L36 18 L50 28 Z" fill="#275a95" />
          <path d="M80 34 L84 18 L70 28 Z" fill="#275a95" />

          {/* head */}
          <circle cx="60" cy="40" r="26" fill="url(#mascot-body)" />
          {/* facial disc */}
          <ellipse cx="60" cy="45" rx="19" ry="16" fill="#0e2350" />
          {/* brow band — the "scarf" reading "GRC" keeps it professional */}
          <path d="M42 32 Q60 22 78 32 L78 26 Q60 16 42 26 Z" fill="url(#mascot-plume)" />

          {/* eyes */}
          <g className="m-eyes">
            <circle cx="52" cy="43" r="7" fill="#fff" />
            <circle cx="68" cy="43" r="7" fill="#fff" />
            <circle cx="52.5" cy="43.5" r="3.2" fill="#0b1e3d" />
            <circle cx="68.5" cy="43.5" r="3.2" fill="#0b1e3d" />
            <circle cx="51" cy="42" r="1.1" fill="#fff" />
            <circle cx="67" cy="42" r="1.1" fill="#fff" />
          </g>

          {/* beak */}
          <path className="m-beak" d="M60 50 L66 58 L60 62 L54 58 Z" fill="#ff7a18" />
        </g>

        {/* head feather quill */}
        <g className="m-feather">
          <path d="M84 20 L92 8 L88 24 Z" fill="#ff9436" />
        </g>
      </g>

      {/* floating sparkle motes */}
      <g>
        <circle className="m-mote" cx="24" cy="48" r="2.4" fill="#7c5cff" opacity="0.9" />
        <circle className="m-mote" cx="98" cy="58" r="2" fill="#10b981" opacity="0.9" style={{ animationDelay: "0.9s" }} />
        <circle className="m-mote" cx="30" cy="24" r="1.8" fill="#ff7a18" opacity="0.9" style={{ animationDelay: "1.7s" }} />
      </g>
    </svg>
  </div>
);

export default Mascot;
