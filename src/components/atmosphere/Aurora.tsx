import React from "react";
import "./atmosphere.css";

export interface AuroraProps {
  /**
   * Visual intensity preset.
   *  - `app`      → calm, low-opacity wash behind the learner shell.
   *  - `landing`  → richer, more luminous wash for the marketing hero.
   * Both stay readable in light and dark; dark lifts opacity automatically.
   */
  variant?: "landing" | "app";
  /**
   * How the layer is positioned.
   *  - `fixed`    (default)  → full-viewport ambient background (app shell).
   *  - `absolute`            → clipped inside a `relative` parent (hero bands).
   */
  position?: "fixed" | "absolute";
  /** Extra classes (e.g. to nudge layering). */
  className?: string;
}

interface Blob {
  cls: string;
  style: React.CSSProperties;
}

/**
 * Layered gradient blobs. Soft edges come from radial-gradients — no
 * `filter: blur()` — so only `transform` ever animates (GPU-friendly).
 * Positions use vmax/vh so they scale with the viewport.
 */
const BLOBS: Blob[] = [
  {
    cls: "aurora__b1",
    style: {
      top: "-14%",
      left: "-10%",
      width: "48vmax",
      height: "48vmax",
      background:
        "radial-gradient(circle at 50% 50%, rgba(255,122,24,0.55) 0%, rgba(255,122,24,0.14) 42%, transparent 68%)",
    },
  },
  {
    cls: "aurora__b2",
    style: {
      top: "-10%",
      right: "-12%",
      width: "44vmax",
      height: "44vmax",
      background:
        "radial-gradient(circle at 50% 50%, rgba(47,155,255,0.5) 0%, rgba(47,155,255,0.12) 44%, transparent 70%)",
    },
  },
  {
    cls: "aurora__b3",
    style: {
      bottom: "-16%",
      left: "-6%",
      width: "46vmax",
      height: "46vmax",
      background:
        "radial-gradient(circle at 50% 50%, rgba(16,185,129,0.42) 0%, rgba(16,185,129,0.1) 44%, transparent 70%)",
    },
  },
  {
    cls: "aurora__b4",
    style: {
      top: "28%",
      left: "38%",
      width: "40vmax",
      height: "40vmax",
      background:
        "radial-gradient(circle at 50% 50%, rgba(124,92,255,0.4) 0%, rgba(124,92,255,0.1) 44%, transparent 70%)",
    },
  },
  {
    cls: "aurora__b5",
    style: {
      top: "58%",
      right: "6%",
      width: "26vmax",
      height: "26vmax",
      background:
        "radial-gradient(circle at 50% 50%, rgba(245,158,11,0.4) 0%, rgba(245,158,11,0.08) 46%, transparent 70%)",
    },
  },
];

/**
 * Aurora — the GRCHub ambient background.
 *
 * A fixed, pointer-events-none layer of slow-drifting gradient blobs
 * (flame / sky / mint / grape / gold) layered under a dot grid, a soft
 * edge vignette and a whisper of grain. Sits behind content (z-index 0),
 * reads in both themes, and finishes/static-ises under
 * `prefers-reduced-motion` (the global rule zeroes its animation).
 */
export const Aurora: React.FC<AuroraProps> = ({
  variant = "app",
  position = "fixed",
  className,
}) => (
  <div
    aria-hidden
    className={[
      "aurora",
      variant === "landing" ? "aurora--landing" : "aurora--app",
      position === "absolute" ? "aurora--absolute" : undefined,
      className,
    ]
      .filter(Boolean)
      .join(" ")}
  >
    {BLOBS.map((b, i) => (
      <span key={i} className={`aurora__blob ${b.cls}`} style={b.style} />
    ))}
    <span className="aurora__grid dotgrid" />
    <span className="aurora__vignette" />
    <span className="aurora__grain" />
  </div>
);

export default Aurora;
