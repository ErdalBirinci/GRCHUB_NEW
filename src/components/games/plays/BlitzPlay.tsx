import React from "react";
import { motion } from "motion/react";
import { Check, Clock, Flame, Scissors, X } from "lucide-react";
import { cx } from "../../../lib/cn";
import { playSfx } from "../../../lib/audio";
import { QUIZ_QUESTIONS } from "../../../data/quizBank";
import { useGame } from "../GameEngine";
import { useShake } from "../useShake";
import { BOSS_TIME_FACTOR, type RoundPlan } from "../engine";
import type { LifelineKey } from "../engine";
import type { QuizQuestion } from "../../../types";

/* ============================================================
   BlitzPlay — rapid-fire questions against the clock
   ------------------------------------------------------------
   Obligation Blitz · Executive Blitz

   Options flip into place, the wrong one burns away while the
   right one flares, and the streak flame grows with the combo.
   50/50 takes two wrong answers off the table once per run and
   a freeze lifeline buys ten seconds. A timeout moves you on
   and costs the point, exactly as it always did.
   ============================================================ */

export interface BlitzPlayProps {
  round: RoundPlan;
  questionIds: string[];
  secondsPerQuestion: number;
}

export const BlitzPlay: React.FC<BlitzPlayProps> = ({
  round,
  questionIds,
  secondsPerQuestion,
}) => {
  const g = useGame();
  const questions = React.useMemo<QuizQuestion[]>(
    () =>
      QUIZ_QUESTIONS.filter((q) => questionIds.includes(q.id)).slice(
        round.start,
        round.start + round.size,
      ),
    [questionIds, round.start, round.size],
  );

  const [i, setI] = React.useState(0);
  const [picked, setPicked] = React.useState<number | null>(null);
  const [dropped, setDropped] = React.useState<number[]>([]);
  const correctRef = React.useRef(0);
  const shake = useShake();

  const q = questions[i];
  const totalForRound = round.start + questions.length;
  const perQuestion = Math.max(
    6,
    Math.round(secondsPerQuestion * (round.boss ? BOSS_TIME_FACTOR : 1)),
  );

  /* ---- the clock, restarted for every question ---- */
  React.useEffect(() => {
    if (!q) return;
    g.startTimer(perQuestion);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i, q?.id]);

  const advance = (correct: number) => {
    if (i + 1 >= questions.length) {
      g.completeRound(correct, totalForRound);
    } else {
      setI(i + 1);
      setPicked(null);
      setDropped([]);
    }
  };

  const answer = (oi: number) => {
    if (!q || picked !== null) return;
    const right = oi === q.answerIndex;
    setPicked(oi);
    const nextCorrect = correctRef.current + (right ? 1 : 0);
    correctRef.current = nextCorrect;
    if (right) {
      g.registerCorrect();
      playSfx("correct");
      g.announce(`Correct — ${nextCorrect} of ${totalForRound} banked.`);
    } else {
      g.registerWrong();
      shake.fire(`q${q.id}-${oi}`);
      playSfx("wrong");
      g.announce(`Not that one — ${nextCorrect} of ${totalForRound} banked.`);
    }
    window.setTimeout(() => advance(nextCorrect), 620);
  };

  /* time's up — the question is a miss */
  React.useEffect(() => {
    if (g.expireTick === 0 || !q) return;
    if (picked !== null) return;
    setPicked(-1);
    g.registerWrong({ timeout: true });
    g.announce(`Time's up — ${correctRef.current} of ${totalForRound} banked.`);
    const t = window.setTimeout(() => advance(correctRef.current), 620);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [g.expireTick]);

  /* ---- 50/50 ---- */
  const handlerRef = React.useRef<(key: LifelineKey) => boolean>(() => false);
  handlerRef.current = (key) => {
    if (!q || picked !== null) return false;
    if (key === "fifty") {
      const wrong = q.options
        .map((_, oi) => oi)
        .filter((oi) => oi !== q.answerIndex)
        .slice(0, Math.max(0, q.options.length - 2));
      setDropped(wrong);
      g.announce(`50/50 — ${wrong.length} answer${wrong.length === 1 ? "" : "s"} removed.`);
      return true;
    }
    return false;
  };
  React.useEffect(() => {
    g.setLifelineHandler((key) => handlerRef.current(key));
    return () => g.setLifelineHandler(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!q) return null;

  return (
    <div>
      <div className="mb-3 flex items-center justify-between gap-2">
        <span
          className={cx(
            "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-bold",
            g.timer.remaining <= 5
              ? "bg-rose-100 text-[#b0173c]"
              : "bg-sky-100 text-[#0d6fc4]",
          )}
        >
          <Clock size={13} /> {Math.ceil(g.timer.remaining)}s to answer
        </span>
        <span className="inline-flex items-center gap-1.5 text-[12.5px] font-bold text-ink-mute">
          <Flame size={13} className="text-flame-500" /> Q{i + 1}/{questions.length} ·{" "}
          {g.tally.correct} correct
        </span>
      </div>

      <div key={q.id} className="deal-in">
        <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-navy-100 px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-[0.14em] text-navy-700">
              {q.topic}
            </span>
            {round.boss && (
              <span className="rounded-full bg-grape-100 px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-[0.14em] text-grape-500">
                Boss · double points
              </span>
            )}
          </div>

          <p className="mt-3 text-[17px] font-bold leading-relaxed">{q.prompt}</p>

          <div className="mt-4 grid gap-2.5">
            {q.options.map((o, oi) => {
              const removed = dropped.includes(oi);
              const isAnswer = picked !== null && oi === q.answerIndex;
              const isWrongPick = picked === oi && oi !== q.answerIndex;
              return (
                <motion.button
                  key={o}
                  layout={!g.reduced && removed}
                  disabled={picked !== null || removed}
                  onClick={() => answer(oi)}
                  animate={
                    isWrongPick
                      ? { x: [0, -7, 7, -5, 0] }
                      : removed
                        ? { opacity: 0.25, scale: 0.97 }
                        : { opacity: 1, x: 0, scale: 1 }
                  }
                  transition={{ duration: removed ? 0.3 : 0.34 }}
                  className={cx(
                    "text-left rounded-2xl border px-4 py-3 text-[15px] transition-colors",
                    "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-200",
                    removed
                      ? "border-line bg-navy-50 text-ink-mute line-through"
                      : isAnswer
                        ? "border-mint-400 bg-mint-100 font-semibold text-[#066c4e]"
                        : isWrongPick
                          ? cx("border-rose-400 bg-rose-100 text-[#b0173c]", shake.cls(`q${q.id}-${oi}`))
                          : "border-line bg-white hover:border-sky-300 hover:bg-sky-50",
                    !removed && !isAnswer && !isWrongPick && "flip-in",
                  )}
                  style={{ animationDelay: `${oi * 60}ms` }}
                >
                  <span className="flex items-center gap-2.5">
                    <span
                      className={cx(
                        "grid size-6 shrink-0 place-items-center rounded-full text-[11.5px] font-bold",
                        isAnswer
                          ? "bg-mint-500 text-white"
                          : isWrongPick
                            ? "bg-rose-500 text-white"
                            : "bg-navy-100 text-navy-700",
                      )}
                    >
                      {String.fromCharCode(65 + oi)}
                    </span>
                    <span className="min-w-0 flex-1">{o}</span>
                    {isAnswer && <Check size={16} strokeWidth={3} className="shrink-0" />}
                    {isWrongPick && <X size={16} strokeWidth={3} className="shrink-0" />}
                    {removed && <Scissors size={14} className="shrink-0" />}
                  </span>
                </motion.button>
              );
            })}
          </div>

          {picked !== null && (
            <div className="open-in mt-3">
              <div
                className={cx(
                  "rounded-2xl px-4 py-3 text-[14px] leading-relaxed",
                  picked === q.answerIndex
                    ? "bg-mint-100 text-[#066c4e]"
                    : "bg-sky-100 text-[#0d5f9e]",
                )}
              >
                <strong>{picked === q.answerIndex ? "Correct. " : "Not that one. "}</strong>
                {q.explain}
              </div>
            </div>
          )}
        </div>
      </div>
  );
};

export default BlitzPlay;
