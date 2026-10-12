import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { Flame } from "lucide-react";
import { cx } from "../../lib/cn";
import { multiplierLabel, multiplierTone, nextStepAt } from "./engine";

/* ============================================================
   ComboMeter — the streak multiplier, live
   ------------------------------------------------------------
   1× → 1.5× → 2× → 3× as correct moves stack up. The flame
   escalates sky → gold → flame → rose, the bar fills toward the
   next step and pulses once it is hot, and the numeral slams
   every time the multiplier actually steps up.
   ============================================================ */

const TONE: Record<string, { text: string; ring: string; chip: string }> = {
  sky: { text: "text-sky-300", ring: "ring-sky-400/50", chip: "bg-sky-500/20" },
  gold: { text: "text-gold-500", ring: "ring-gold-500/50", chip: "bg-gold-500/20" },
  flame: { text: "text-flame-400", ring: "ring-flame-400/60", chip: "bg-flame-500/25" },
  rose: { text: "text-rose-500", ring: "ring-rose-400/60", chip: "bg-rose-500/25" },
};

export const ComboMeter: React.FC<{
  combo: number;
  multiplier: number;
  bestCombo: number;
  slamKey: number;
}> = ({ combo, multiplier, bestCombo, slamKey }) => {
  const reduced = useReducedMotion();
  const tone = TONE[multiplierTone(multiplier)] ?? TONE.sky;
  const hot = multiplier >= 2;
  const step = nextStepAt(combo);
  const prevStep = multiplier === 1 ? 0 : multiplier === 1.5 ? 2 : multiplier === 2 ? 3 : 5;
  const span = Math.max(1, step - prevStep);
  const fill = Math.max(6, Math.min(100, ((combo - prevStep) / span) * 100));

  return (
    <div
      className={cx(
        "flex items-center gap-2.5 rounded-2xl border border-white/10 px-3 py-2",
        tone.chip,
        hot && "ring-1",
        hot && tone.ring,
      )}
      data-testid="combo-meter"
      data-multiplier={multiplier}
      aria-label={`Combo: ${combo} in a row, multiplier ${multiplierLabel(multiplier)}`}
    >
      <span className={cx("grid size-8 shrink-0 place-items-center rounded-xl bg-white/10")}>
        <Flame
          size={17}
          strokeWidth={2.4}
          className={cx(tone.text, !reduced && "flame-flicker")}
          aria-hidden
        />
      </span>
      <div className="min-w-[104px]">
        <div className="flex items-baseline gap-1.5 leading-none">
          <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/55">
            Combo
          </span>
          <span key={slamKey} className={cx("text-[19px] font-bold leading-none text-white", !reduced && "combo-slam")}>
            {multiplierLabel(multiplier)}
          </span>
        </div>
        <div className="combo-track mt-1.5">
          <div
            className="combo-fill"
            data-hot={hot ? "1" : "0"}
            style={{ width: `${fill}%` }}
          />
        </div>
        <p className="mt-1 text-[10.5px] font-semibold leading-none text-white/55">
          {combo} in a row{bestCombo > combo ? ` · best ${bestCombo}` : ""}
        </p>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------
   Floating "+points" — CSS-driven so it always shows (never
   stuck at opacity 0 when no animation frame is scheduled).
   ------------------------------------------------------------ */

export const ScorePop: React.FC<{ text: string; tone: string }> = ({ text, tone }) => {
  const colour: Record<string, string> = {
    flame: "text-flame-300",
    mint: "text-mint-400",
    sky: "text-sky-300",
    rose: "text-rose-400",
    grape: "text-grape-300",
    gold: "text-gold-500",
  };
  return (
    <span
      className={cx(
        "float-points pointer-events-none absolute right-2 top-0 text-[13px] font-extrabold whitespace-nowrap",
        colour[tone] ?? colour.flame,
      )}
    >
      {text}
    </span>
  );
};

export default ComboMeter;
