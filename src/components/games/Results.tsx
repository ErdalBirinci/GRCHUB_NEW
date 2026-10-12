import React from "react";
import { AnimatePresence, motion } from "motion/react";
import confetti from "canvas-confetti";
import { ArrowRight, Crown, Flame, RotateCcw, Star, Target, Trophy, Zap } from "lucide-react";
import { cx } from "../../lib/cn";
import { Button, Pill } from "../ui";
import { Celebration } from "../Celebration";
import { Mascot } from "../mascot/Mascot";
import type { ActionResult } from "../../store/StoreContext";
import { PASS_MARK } from "./engine";

/* ============================================================
   Results — the payoff screen
   ------------------------------------------------------------
   Bigger and louder than the intro: score ring, per-round score
   bars, a NEW BEST flare when the run beat the personal best,
   confetti on a win and Sage cheering (or consoling).
   ============================================================ */

const RING = 132;
const STROKE = 13;

export interface GameResultsProps {
  gameTitle: string;
  gameXp: number;
  result: ActionResult;
  score: number;
  bestCombo: number;
  tally: { correct: number; total: number };
  roundScores: number[];
  roundCorrect: number[];
  roundTotal: number[];
  /** Rounds in the run — bars are drawn for every one, even a
   *  round that scored nothing. */
  roundCount: number;
  newBest: boolean;
  bestBefore: number;
  onReplay: () => void;
  onExit: () => void;
}

export const GameResults: React.FC<GameResultsProps> = ({
  gameTitle,
  gameXp,
  result,
  score,
  bestCombo,
  tally,
  roundScores,
  roundCorrect,
  roundTotal,
  roundCount,
  newBest,
  bestBefore,
  onReplay,
  onExit,
}) => {
  const pct = tally.total > 0 ? Math.round((tally.correct / tally.total) * 100) : 0;
  /* Every round gets a bar — a round with no points still has one. */
  const bars = Array.from({ length: Math.max(1, roundCount) }, (_, i) => ({
    index: i,
    boss: i === roundCount - 1,
    points: roundScores[i] ?? 0,
    correct: roundCorrect[i] ?? 0,
    total: roundTotal[i] ?? 0,
  }));
  const maxRound = Math.max(1, ...bars.map((b) => b.points));
  const celebrate = React.useRef(false);

  React.useEffect(() => {
    if (celebrate.current) return;
    celebrate.current = true;
    if (!result.passed) return;
    const fire = (count: number, spread: number, y: number, delay = 0) =>
      window.setTimeout(
        () =>
          confetti({
            particleCount: count,
            spread,
            origin: { y },
            disableForReducedMotion: true,
            colors: ["#ff7a18", "#f59e0b", "#7c5cff", "#10b981", "#2f9bff"],
          }),
        delay,
      );
    fire(90, 74, 0.66);
    fire(60, 120, 0.35, 240);
  }, [result.passed]);

  const r = (RING - STROKE) / 2;
  const c = 2 * Math.PI * r;
  const passed = result.passed;

  return (
    <div className="relative max-w-2xl">
      <div className="overflow-hidden rounded-[22px] border border-line bg-white shadow-card">
          {/* hero */}
          <div className="relative overflow-hidden bg-[radial-gradient(130%_160%_at_88%_-30%,#1b4272_0%,#0b1e3d_52%,#040d1f_100%)] px-5 py-8 text-center sm:px-8">
            <div className="absolute inset-0 dotgrid opacity-25" aria-hidden />
            <div className="absolute -top-20 left-[12%] size-48 rounded-full bg-flame-500/30 blur-3xl" aria-hidden />
            <div className="absolute -bottom-24 right-[8%] size-52 rounded-full bg-grape-500/25 blur-3xl" aria-hidden />

            <div className="relative">
              <span
                className={cx(
                  "mx-auto grid size-16 place-items-center rounded-3xl text-white shadow-glow",
                  passed ? "bg-gradient-to-br from-flame-400 to-flame-600" : "bg-navy-600",
                )}
              >
                <Trophy size={30} />
              </span>

              <h1 className="mt-4 text-[30px] font-bold leading-tight tracking-[-0.03em] text-white">
                {passed ? "You beat the game!" : "Good try"}
              </h1>
              <p className="mx-auto mt-2 max-w-[46ch] text-[15px] leading-relaxed text-navy-200">
                {passed
                  ? `${gameXp} XP banked — that's the practice turning into instinct.`
                  : `Clear ${Math.round(PASS_MARK * 100)}% to bank +${gameXp} XP — a near miss still pays warm-up XP.`}
              </p>

              {newBest && (
                <div className="new-best mt-4">
                  <p className="best-sheen text-[38px] font-bold leading-none tracking-[-0.04em]">
                    NEW BEST
                  </p>
                  <p className="mt-1 text-[13px] font-semibold text-navy-200">
                    {tally.correct} correct — up from your previous best of {bestBefore}.
                  </p>
                </div>
              )}

              {/* score ring */}
              <div className="mt-6 flex flex-wrap items-center justify-center gap-6">
                <div className="relative grid place-items-center" style={{ width: RING, height: RING }}>
                  <svg width={RING} height={RING} className="-rotate-90" aria-hidden>
                    <defs>
                      <linearGradient id="grc-result-ring" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#ffb169" />
                        <stop offset="100%" stopColor="#ff7a18" />
                      </linearGradient>
                    </defs>
                    <circle
                      cx={RING / 2}
                      cy={RING / 2}
                      r={r}
                      fill="none"
                      stroke="rgba(255,255,255,0.16)"
                      strokeWidth={STROKE}
                    />
                    <motion.circle
                      cx={RING / 2}
                      cy={RING / 2}
                      r={r}
                      fill="none"
                      stroke="url(#grc-result-ring)"
                      strokeWidth={STROKE}
                      strokeLinecap="round"
                      strokeDasharray={c}
                      initial={{ strokeDashoffset: c }}
                      animate={{ strokeDashoffset: c - (c * pct) / 100 }}
                      transition={{ type: "spring", stiffness: 80, damping: 18 }}
                    />
                  </svg>
                  <div className="absolute inset-0 grid place-items-center">
                    <div>
                      <p className="text-[34px] font-bold leading-none text-white">{pct}%</p>
                      <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.14em] text-white/55">
                        Accuracy
                      </p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5 text-left">
                  <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                    <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-white/55">
                      Arcade score
                    </p>
                    <p className="mt-1 flex items-center gap-1.5 text-[22px] font-bold leading-none text-flame-400">
                      <Zap size={16} fill="currentColor" /> {score}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                    <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-white/55">
                      Correct
                    </p>
                    <p className="mt-1 flex items-center gap-1.5 text-[22px] font-bold leading-none text-white">
                      <Target size={16} className="text-mint-400" /> {tally.correct}
                      <span className="text-white/45">/{tally.total}</span>
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                    <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-white/55">
                      Best combo
                    </p>
                    <p className="mt-1 flex items-center gap-1.5 text-[22px] font-bold leading-none text-white">
                      <Flame size={16} className="text-flame-400" /> ×{bestCombo}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                    <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-white/55">
                      XP banked
                    </p>
                    <p className="mt-1 flex items-center gap-1.5 text-[22px] font-bold leading-none text-gold-500">
                      <Star size={16} fill="currentColor" /> +{result.xp}
                    </p>
                  </div>
                </div>
              </div>

              {/* Sage */}
              <div className="mt-6 flex justify-center">
                <Mascot
                  mood={passed ? "cheer" : "sad"}
                  size={92}
                  message={
                    passed
                      ? "That is the instinct building. Run it again and see if you can hold ×3 longer."
                      : "So close. Read the reasoning after every call and go again — the 70% bar is very reachable."
                  }
                />
              </div>
            </div>
          </div>

          {/* per-round breakdown */}
          <div className="px-5 py-6 sm:px-8">
            <h2 className="text-[12px] font-bold uppercase tracking-[0.16em] text-navy-600">
              Round by round
            </h2>
            <div className="mt-3 space-y-2.5">
              {bars.map((b) => {
                const width = Math.max(4, (b.points / maxRound) * 100);
                return (
                  <div key={b.index} className="flex items-center gap-3">
                    <span className="w-12 shrink-0 text-[12px] font-bold text-ink-mute">
                      R{b.index + 1}
                    </span>
                    <div className="h-7 flex-1 overflow-hidden rounded-full bg-navy-100">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${width}%` }}
                        transition={{ delay: 0.1 + b.index * 0.09, type: "spring", stiffness: 120, damping: 20 }}
                        className={cx(
                          "flex h-full items-center justify-end rounded-full px-2.5 text-[11.5px] font-bold text-white",
                          b.boss
                            ? "bg-gradient-to-r from-grape-500 to-flame-500"
                            : "bg-gradient-to-r from-sky-400 to-flame-500",
                        )}
                      >
                        {b.points} pts
                      </motion.div>
                    </div>
                    <span className="w-[74px] shrink-0 text-right text-[12px] font-semibold text-ink-soft">
                      {b.boss && <Crown size={11} className="mr-1 inline text-grape-500" />}
                      {b.correct}/{b.total}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
              <Pill tone="flame">
                <Zap size={13} /> +{result.xp} XP
              </Pill>
              {result.questBonus > 0 && <Pill tone="mint">Daily quest +{result.questBonus}</Pill>}
              {result.earnedBadges.map((b) => (
                <Pill key={b.id} tone="grape">
                  <Star size={13} fill="currentColor" /> {b.name}
                </Pill>
              ))}
              {result.certificate && <Pill tone="gold">Certificate issued</Pill>}
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Button
                variant="ghost"
                size="lg"
                className="flex-1"
                onClick={() => {
                  onReplay();
                }}
              >
                <RotateCcw size={16} /> Play again
              </Button>
              <Button size="lg" className="flex-1" onClick={onExit}>
                Back to arcade <ArrowRight size={16} />
              </Button>
            </div>

            <p className="mt-4 text-center text-[12.5px] text-ink-mute">
              {gameTitle} · clear {Math.round(PASS_MARK * 100)}% to bank the full +{gameXp} XP
            </p>
          </div>
        </div>

        <AnimatePresence>
          {passed && (
            <Celebration result={result} onClose={() => undefined} title="Game cleared!" />
          )}
        </AnimatePresence>
      </div>
  );
};

export default GameResults;
