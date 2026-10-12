import React from "react";
import { animate, motion, useMotionValue, useReducedMotion } from "motion/react";
import { AnimatePresence } from "motion/react";
import { Crown, Target, Zap } from "lucide-react";
import { cx } from "../../lib/cn";
import { ComboMeter, ScorePop } from "./ComboMeter";
import { TimerRing } from "./TimerRing";
import type { Popup, RoundPlan } from "./engine";

/* ============================================================
   Hud — the arcade strip across the top of every game
   ------------------------------------------------------------
   Score with an animated count, one chip per round, the live
   combo multiplier and the round clock. The strip is navy in
   both themes, so it reads as the "cabinet" the game runs in.
   ============================================================ */

/** Animated figure — springs to its new value instead of jumping. */
const RollNumber: React.FC<{ value: number; className?: string }> = ({ value, className }) => {
  const reduced = useReducedMotion();
  const mv = useMotionValue(value);
  const [n, setN] = React.useState(value);

  React.useEffect(() => {
    if (reduced) {
      setN(value);
      return;
    }
    const unsub = mv.on("change", (v) => setN(Math.round(v)));
    const controls = animate(mv, value, { duration: 0.34, ease: [0.22, 1, 0.36, 1] });
    return () => {
      unsub();
      controls.stop();
    };
  }, [value, reduced, mv]);

  return <span className={cx("tabular-nums", className)}>{n}</span>;
};

const RoundChips: React.FC<{ rounds: RoundPlan[]; roundIndex: number }> = ({ rounds, roundIndex }) => (
  <div className="flex items-center gap-1.5" role="list" aria-label="Rounds">
    {rounds.map((r, i) => {
      const done = i < roundIndex;
      const current = i === roundIndex;
      return (
        <span
          key={r.index}
          role="listitem"
          aria-label={`Round ${i + 1} of ${rounds.length}${done ? " (cleared)" : current ? " (current)" : ""}${
            r.boss ? " — boss round" : ""
          }`}
          title={r.boss ? "Boss round — double points, faster clock" : `Round ${i + 1} of ${rounds.length}`}
          className={cx(
            "grid h-6 min-w-[26px] place-items-center rounded-lg border px-1.5 text-[11px] font-bold transition-all duration-300",
            r.boss && current
              ? "border-grape-400 bg-grape-500/30 text-white"
              : r.boss
                ? "border-grape-400/50 bg-grape-500/15 text-grape-300"
                : done
                  ? "border-flame-400 bg-flame-500 text-white"
                  : current
                    ? "border-white/40 bg-white/15 text-white"
                    : "border-white/10 bg-white/5 text-white/40",
          )}
        >
          {r.boss ? <Crown size={12} strokeWidth={2.6} /> : i + 1}
        </span>
      );
    })}
  </div>
);

export const Hud: React.FC<{
  score: number;
  combo: number;
  multiplier: number;
  bestCombo: number;
  multSlam: number;
  rounds: RoundPlan[];
  roundIndex: number;
  timer: { total: number; remaining: number; active: boolean };
  popups: Popup[];
  reduced: boolean;
  tally: { correct: number; total: number };
}> = ({
  score,
  combo,
  multiplier,
  bestCombo,
  multSlam,
  rounds,
  roundIndex,
  timer,
  popups,
  reduced,
  tally,
}) => {
  const accuracy = tally.total > 0 ? Math.round((tally.correct / tally.total) * 100) : 0;

  return (
    <div className="relative overflow-hidden bg-[radial-gradient(130%_170%_at_88%_-30%,#1b4272_0%,#0b1e3d_52%,#040d1f_100%)] px-4 py-3.5 sm:px-5">
      <div className="absolute inset-0 dotgrid opacity-25" aria-hidden />
      <div className="absolute -top-16 right-[8%] size-40 rounded-full bg-flame-500/25 blur-3xl" aria-hidden />

      <div className="relative flex flex-wrap items-center gap-x-4 gap-y-3">
        {/* score */}
        <div className="relative min-w-[92px]">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/55">Score</p>
          <div className="flex items-baseline gap-1.5">
            <Zap size={16} className="text-flame-400" fill="currentColor" aria-hidden />
            <span className="text-[26px] font-bold leading-none text-white">
              <RollNumber value={score} />
            </span>
          </div>
          <AnimatePresence>
            {popups.map((p) => (
              <ScorePop key={p.id} text={p.text} tone={p.tone} />
            ))}
          </AnimatePresence>
        </div>

        {/* combo */}
        <ComboMeter combo={combo} multiplier={multiplier} bestCombo={bestCombo} slamKey={multSlam} />

        {/* clock */}
        <TimerRing total={timer.total} remaining={timer.remaining} active={timer.active} reduced={reduced} />

        {/* position */}
        <div className="ml-auto flex items-center gap-3">
          <div className="text-right">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/55">
              {rounds[Math.min(roundIndex, rounds.length - 1)]?.boss ? "Boss round" : "Round"}
            </p>
            <p className="text-[15px] font-bold leading-none text-white">
              {roundIndex + 1}
              <span className="text-white/50">/{rounds.length}</span>
            </p>
          </div>
          <RoundChips rounds={rounds} roundIndex={roundIndex} />
          <div className="hidden sm:block text-right">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/55">Correct</p>
            <p className="text-[15px] font-bold leading-none text-white">
              {tally.correct}
              <span className="text-white/50">/{tally.total}</span>
              {tally.total > 0 && (
                <span className="ml-1.5 inline-flex items-center gap-1 text-[12px] font-bold text-mint-400">
                  <Target size={11} /> {accuracy}%
                </span>
              )}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hud;
