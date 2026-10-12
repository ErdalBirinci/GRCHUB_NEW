import React from "react";
import { motion } from "motion/react";
import { cx } from "../../lib/cn";
import { FINAL_SECONDS } from "./engine";

/* ============================================================
   TimerRing — the round clock
   ------------------------------------------------------------
   An SVG ring drained with stroke-dashoffset, whose colour
   walks mint → sky → flame → rose as the round runs out. The
   last five seconds pulse, tick and flip the label to "FINAL 5".
   ============================================================ */

const SIZE = 52;
const STROKE = 5;
const R = (SIZE - STROKE) / 2;
const C = 2 * Math.PI * R;

const toneFor = (frac: number): { stroke: string; text: string } => {
  if (frac <= 0.18) return { stroke: "#f4436c", text: "text-rose-400" };
  if (frac <= 0.4) return { stroke: "#ff7a18", text: "text-flame-300" };
  if (frac <= 0.7) return { stroke: "#f59e0b", text: "text-gold-500" };
  return { stroke: "#2f9bff", text: "text-sky-300" };
};

export const TimerRing: React.FC<{
  total: number;
  remaining: number;
  active: boolean;
  reduced: boolean;
}> = ({ total, remaining, active, reduced }) => {
  const frac = total > 0 ? Math.max(0, Math.min(1, remaining / total)) : 0;
  const secs = Math.ceil(remaining);
  const final = active && secs > 0 && secs <= FINAL_SECONDS;
  const tone = toneFor(frac);

  return (
    <div
      className="flex items-center gap-2.5"
      data-testid="timer-ring"
      data-final={final ? "1" : "0"}
      aria-label={`${secs} seconds left on the round clock`}
    >
      <div className="relative grid place-items-center" style={{ width: SIZE, height: SIZE }}>
        <svg width={SIZE} height={SIZE} className="-rotate-90" aria-hidden>
          <circle
            cx={SIZE / 2}
            cy={SIZE / 2}
            r={R}
            fill="none"
            stroke="rgba(255,255,255,0.14)"
            strokeWidth={STROKE}
          />
          <motion.circle
            cx={SIZE / 2}
            cy={SIZE / 2}
            r={R}
            fill="none"
            stroke={tone.stroke}
            strokeWidth={STROKE}
            strokeLinecap="round"
            strokeDasharray={C}
            initial={false}
            animate={{ strokeDashoffset: C * (1 - frac) }}
            transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 120, damping: 22 }}
          />
        </svg>
        <span
          className={cx(
            "absolute text-[14px] font-bold leading-none tabular-nums",
            tone.text,
            final && !reduced && "animate-pulse",
          )}
        >
          {secs}
        </span>
      </div>
      <div className="leading-tight">
        <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/55">Clock</p>
        {final ? (
          <p
            className={cx(
              "text-[12.5px] font-extrabold uppercase tracking-[0.08em] text-rose-400",
              !reduced && "animate-pulse",
            )}
          >
            Final {FINAL_SECONDS}
          </p>
        ) : (
          <p className="text-[12.5px] font-bold text-white/75">{active ? "running" : "on pause"}</p>
        )}
      </div>
    </div>
  );
};

export default TimerRing;
