import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import {
  ArrowRight,
  Brain,
  Check,
  ChevronRight,
  Clock,
  Lightbulb,
  RotateCcw,
  Sparkles,
  Zap,
} from "lucide-react";
import { useStore } from "../store/StoreContext";
import { QUIZ_QUESTIONS, QUIZZES } from "../data/quizBank";
import { Button, Card, Pill, ProgressBar } from "../components/ui";
import { playSfx } from "../lib/audio";
import { XP_RULES } from "../types";
import type { ReviewItem } from "../types";
import { cx } from "../lib/cn";

const DAY = 86_400_000;

const QUESTION_BY_ID = new Map(QUIZ_QUESTIONS.map((q) => [q.id, q]));

/** The spaced-repetition ladder shown to the learner: 1 → 3 → 7 → graduate. */
const SRS_STEPS = [
  { label: "1 day", hint: "retry tomorrow" },
  { label: "3 days", hint: "2nd recall" },
  { label: "7 days", hint: "3rd recall" },
  { label: "Graduate", hint: "leaves the queue" },
];

/** "tomorrow" / "in 4 days" — used for the next-due copy. */
const relDays = (ts: number): string => {
  const days = Math.max(0, Math.ceil((ts - Date.now()) / DAY));
  if (days <= 0) return "today";
  if (days === 1) return "tomorrow";
  return `in ${days} days`;
};

/** Caption describing where the current card sits on the ladder. */
const stepCaption = (streak: number): string => {
  if (streak <= 0) return "Due now · a miss sends it back to +1 day";
  if (streak === 1) return "1 recall banked · +3 days if you remember it";
  if (streak === 2) return "2 recalls banked · +7 days, then it graduates";
  return "Graduated — it has left the queue";
};

/** What the schedule does after this card, given its current streak. */
const nextIfRemembered = (streak: number): string => {
  if (streak + 1 >= 3) return "graduates";
  return streak + 1 === 1 ? "in 3 days" : "in 7 days";
};

/* ------------------------------------------------------------
   The 1 → 3 → 7 → graduate ladder
   ------------------------------------------------------------ */

const SrsStrip: React.FC<{ streak: number }> = ({ streak }) => {
  const active = Math.min(streak, SRS_STEPS.length - 1);
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {SRS_STEPS.map((s, i) => (
        <React.Fragment key={s.label}>
          {i > 0 && <ChevronRight size={14} className="text-ink-mute shrink-0" />}
          <span
            title={s.hint}
            className={cx(
              "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-bold transition-colors",
              i < active
                ? "bg-mint-100 text-[#07805c]"
                : i === active
                  ? "bg-flame-500 text-white shadow-[0_8px_18px_-10px_rgba(255,122,24,0.9)]"
                  : "bg-navy-50 text-ink-mute",
            )}
          >
            {i < active && <Check size={12} strokeWidth={3} />}
            {s.label}
          </span>
        </React.Fragment>
      ))}
    </div>
  );
};

/* ============================================================
   Smart review — spaced repetition of missed quiz questions
   ============================================================ */

export const Review: React.FC = () => {
  const { user, reviewResult } = useStore();
  const nav = useNavigate();
  const now = Date.now();

  const queue = user?.progress.reviewQueue ?? {};
  const items = Object.values(queue);

  /**
   * Snapshot the cards that are due right now, once per learner: grading
   * mutates the store queue, which must not shrink the session list under
   * our feet. Ref-mutation during render is idempotent (keyed on user id).
   */
  const snapshot = React.useRef<{ uid: string | null; due: string[] }>({ uid: null, due: [] });
  if (user && snapshot.current.uid !== user.id) {
    snapshot.current = {
      uid: user.id,
      due: items
        .filter((i) => i.dueAt <= now && QUESTION_BY_ID.has(i.questionId))
        .map((i) => i.questionId),
    };
  }

  const [pending, setPending] = React.useState<string[]>(snapshot.current.due);
  const [picked, setPicked] = React.useState<number | null>(null);
  const [tally, setTally] = React.useState({
    remembered: 0,
    forgotten: 0,
    graduated: 0,
    xp: 0,
    questBonus: 0,
  });
  const [done, setDone] = React.useState(false);

  /* fresh session on mount and whenever the signed-in learner changes */
  React.useEffect(() => {
    setPending(snapshot.current.due);
    setPicked(null);
    setDone(false);
    setTally({ remembered: 0, forgotten: 0, graduated: 0, xp: 0, questBonus: 0 });
  }, [user?.id]);

  /* drop any id that no longer resolves to a question (stale saves) */
  React.useEffect(() => {
    if (pending.some((id) => !QUESTION_BY_ID.has(id))) {
      setPending((p) => p.filter((id) => QUESTION_BY_ID.has(id)));
    }
  }, [pending]);

  if (!user) return null;

  const answered = tally.remembered + tally.forgotten;
  /* Cards graded this session + the ones still to come = today's pile. */
  const total = answered + pending.length;
  const currentId = pending[0];
  const question = currentId ? QUESTION_BY_ID.get(currentId) : undefined;
  const item: ReviewItem = currentId
    ? (queue[currentId] ?? {
        questionId: currentId,
        quizId: "",
        wrongCount: 0,
        streak: 0,
        dueAt: now + DAY,
      })
    : { questionId: "", quizId: "", wrongCount: 0, streak: 0, dueAt: now };
  const streak = Math.min(item.streak, SRS_STEPS.length - 1);
  const nextDueAt = items.reduce((min, i) => Math.min(min, i.dueAt), Infinity);

  /* ---------------- actions ---------------- */

  /** Peek — picking an option reveals the correct answer + explanation. */
  const pick = (oi: number) => {
    if (picked !== null) return;
    setPicked(oi);
    playSfx("tap");
  };

  /** Self-grade the card: persist it via the store and advance. */
  const grade = (remembered: boolean) => {
    if (!currentId || picked === null) return;
    const isLast = pending.length <= 1;
    const before = queue[currentId];
    const res = reviewResult(currentId, remembered);
    const graduated = remembered && (before?.streak ?? 0) + 1 >= 3;
    playSfx(isLast ? "powerup" : remembered ? "correct" : "wrong");
    setTally((t) => ({
      remembered: t.remembered + (remembered ? 1 : 0),
      forgotten: t.forgotten + (remembered ? 0 : 1),
      graduated: t.graduated + (graduated ? 1 : 0),
      xp: t.xp + res.xp,
      questBonus: t.questBonus + res.questBonus,
    }));
    setPicked(null);
    setPending((p) => p.slice(1));
    if (isLast) setDone(true);
  };

  /** Come back later — rotate the card to the back of today's pile. */
  const later = () => {
    if (pending.length <= 1) return;
    playSfx("tap");
    setPicked(null);
    setPending((p) => [...p.slice(1), p[0]]);
  };

  /* ============================================================
     Results
     ============================================================ */

  if (done) {
    const perfect = tally.forgotten === 0;
    return (
      <div className="max-w-2xl">
        <Card className="p-7 text-center animate-rise">
          <span
            className={cx(
              "mx-auto grid place-items-center size-16 rounded-3xl text-white",
              perfect ? "bg-mint-500" : "bg-flame-500",
            )}
          >
            {perfect ? <Sparkles size={30} /> : <Brain size={30} />}
          </span>
          <p className="text-[12px] font-bold text-flame-600 mt-4 tracking-wide uppercase">
            Smart review complete
          </p>
          <h1 className="text-[28px] font-bold tracking-[-0.03em] mt-1">
            {perfect ? "You remembered every card" : "Nice reps — that's how it sticks"}
          </h1>
          <p className="text-[15.5px] text-ink-soft mt-2">
            <span className="font-bold text-ink">{tally.remembered}</span> remembered ·{" "}
            <span className="font-bold text-ink">{tally.forgotten}</span> re-queued for tomorrow
          </p>

          <div className="mt-6 grid grid-cols-3 gap-3">
            {[
              { v: `${tally.remembered}`, l: "remembered" },
              { v: `${tally.forgotten}`, l: "forgotten" },
              { v: `+${tally.xp}`, l: "XP earned" },
            ].map((s) => (
              <div key={s.l} className="rounded-2xl bg-navy-50 py-4">
                <p className="text-[22px] font-bold leading-none">{s.v}</p>
                <p className="text-[12px] text-ink-mute mt-1">{s.l}</p>
              </div>
            ))}
          </div>

          {tally.graduated > 0 && (
            <p className="mt-4">
              <Pill tone="mint">
                <Sparkles size={12} /> {tally.graduated} card
                {tally.graduated === 1 ? "" : "s"} graduated — out of the queue for good
              </Pill>
            </p>
          )}

          <div className="mt-5 rounded-2xl bg-sky-100 px-4 py-3.5 text-left flex gap-3 items-start">
            <span className="grid place-items-center size-7 rounded-full bg-white/85 shrink-0 mt-0.5 shadow-sm">
              <Clock size={15} className="text-[#0d5f9e]" />
            </span>
            <div className="min-w-0">
              <p className="text-[12.5px] font-bold uppercase tracking-[0.11em] text-[#0d5f9e] mb-1">
                Next review
              </p>
              <p className="text-[14.5px] leading-relaxed text-ink-soft">
                {Number.isFinite(nextDueAt)
                  ? `Your next card comes back ${relDays(nextDueAt)}. Missed cards always return in 1 day; recalls push them out 3, then 7.`
                  : "Your queue is clear — every card graduated. Miss a checkpoint question and it lands back here tomorrow."}
                {tally.questBonus > 0 && ` +${tally.questBonus} daily-quest bonus banked.`}
              </p>
            </div>
          </div>

          <div className="mt-6">
            <Button size="lg" onClick={() => nav("/app/practice")}>
              Back to practice <ArrowRight size={16} />
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  /* ============================================================
     Empty — nothing due right now
     ============================================================ */

  if (pending.length === 0 || !question) {
    return (
      <div className="max-w-[720px] mx-auto animate-rise">
        <Card className="p-7 text-center relative overflow-hidden">
          <div className="absolute -top-20 -right-20 size-52 rounded-full bg-sky-100 blur-2xl" />
          <div className="relative">
            <span className="mx-auto grid place-items-center size-16 rounded-3xl bg-navy-800 text-white shadow-navy">
              <Brain size={30} />
            </span>
            <span className="inline-flex mt-4 items-center gap-1.5 rounded-full bg-sky-100 text-navy-700 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em]">
              <Sparkles size={13} /> Smart review
            </span>
            <h1 className="text-[26px] font-bold tracking-[-0.03em] mt-3">
              Nothing due right now
            </h1>
            <p className="text-[15px] text-ink-soft mt-2 max-w-md mx-auto">
              {items.length > 0
                ? `You have ${items.length} card${items.length === 1 ? "" : "s"} in the queue — the next one comes back ${relDays(nextDueAt)}.`
                : "Miss a checkpoint question and it lands here — reviewed after 1 day, then 3, then 7, until it sticks."}
            </p>

            <div className="mt-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-ink-mute mb-2.5">
                How the schedule works
              </p>
              <div className="flex justify-center">
                <SrsStrip streak={-1} />
              </div>
            </div>

            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Button size="lg" onClick={() => nav("/app/practice")}>
                Go to practice <ArrowRight size={16} />
              </Button>
              <Link
                to="/app/learn"
                className="inline-flex items-center justify-center gap-2 rounded-full font-semibold h-14 px-7 text-base bg-white text-ink border border-line hover:border-navy-200 hover:bg-navy-50 transition-all"
              >
                Keep learning
              </Link>
            </div>
          </div>
        </Card>
      </div>
    );
  }

  /* ============================================================
     Flashcard
     ============================================================ */

  const quizTitle = QUIZZES.find((q) => q.id === item.quizId)?.title;
  const revealed = picked !== null;

  return (
    <div className="max-w-2xl">
      <div className="flex items-center justify-between mb-3 gap-3">
        <Link
          to="/app/practice"
          className="text-[13.5px] font-semibold text-ink-mute hover:text-flame-600"
        >
          ← Practice
        </Link>
        <span className="text-[13.5px] font-bold text-ink-soft">
          Card {Math.min(answered + 1, total)} of {total}
        </span>
      </div>

      <ProgressBar value={(answered / total) * 100} size="sm" className="mb-5" />

      <motion.div
        key={currentId}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 24 }}
      >
        <Card className="p-6">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <Pill tone="flame">
              <Clock size={12} /> Due now
            </Pill>
            <Pill tone="sky">{question.topic}</Pill>
            <Pill
              tone={
                question.difficulty === "easy"
                  ? "mint"
                  : question.difficulty === "medium"
                    ? "gold"
                    : "grape"
              }
            >
              {question.difficulty}
            </Pill>
            <span className="ml-auto text-[12.5px] font-semibold text-ink-mute">
              Missed {item.wrongCount}×{quizTitle ? ` · ${quizTitle}` : ""}
            </span>
          </div>

          <h2 className="text-[20px] font-bold leading-relaxed">{question.prompt}</h2>

          <div className="mt-5 grid gap-2.5">
            {question.options.map((o, oi) => {
              const isAnswer = oi === question.answerIndex;
              return (
                <button
                  key={o}
                  onClick={() => pick(oi)}
                  disabled={revealed}
                  className={cx(
                    "text-left rounded-2xl border px-4 py-3.5 text-[15.5px] transition-all",
                    revealed && isAnswer
                      ? "border-mint-400 bg-mint-100 text-[#066c4e] font-semibold"
                      : revealed && picked === oi
                        ? "border-rose-400 bg-rose-100 text-rose-500 font-semibold"
                        : revealed
                          ? "border-line text-ink-mute"
                          : "border-line hover:border-sky-300 hover:bg-sky-50 hover:-translate-y-[1px] hover:shadow-[0_12px_26px_-20px_rgba(7,22,52,0.9)]",
                  )}
                >
                  <span className="flex items-start gap-3">
                    <span className="mt-0.5 size-6 shrink-0 rounded-full border-2 border-current grid place-items-center text-[12px] font-bold">
                      {revealed && isAnswer ? (
                        <Check size={13} strokeWidth={3} />
                      ) : (
                        String.fromCharCode(65 + oi)
                      )}
                    </span>
                    {o}
                  </span>
                </button>
              );
            })}
          </div>

          {revealed && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 rounded-2xl bg-sky-100 px-4 py-3.5 flex gap-3 items-start"
            >
              <span className="grid place-items-center size-7 rounded-full bg-white/85 shrink-0 mt-0.5 shadow-sm">
                <Lightbulb size={15} className="text-[#0d5f9e]" />
              </span>
              <div className="min-w-0">
                <p className="text-[12.5px] font-bold uppercase tracking-[0.11em] text-[#0d5f9e] mb-1">
                  Why it sticks — the correct answer
                </p>
                <p className="text-[14.5px] leading-relaxed text-ink-soft">{question.explain}</p>
              </div>
            </motion.div>
          )}

          {revealed ? (
            <div className="mt-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-ink-mute mb-2.5">
                Did it come back to you?
              </p>
              <div className="flex flex-wrap gap-3">
                <Button
                  variant="mint"
                  className="flex-1 min-w-[180px]"
                  onClick={() => grade(true)}
                >
                  <Check size={17} strokeWidth={3} /> I remembered it
                  <span className="text-[12.5px] font-bold opacity-85">
                    · {nextIfRemembered(item.streak)}
                  </span>
                </Button>
                <Button
                  variant="danger"
                  className="flex-1 min-w-[180px]"
                  onClick={() => grade(false)}
                >
                  <RotateCcw size={16} /> I forgot it
                  <span className="text-[12.5px] font-bold opacity-85">· +1 day</span>
                </Button>
              </div>
            </div>
          ) : (
            <div className="mt-5 flex items-center justify-between gap-3">
              <button
                onClick={later}
                className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-ink-mute hover:text-ink transition-colors"
              >
                <Clock size={14} /> Come back later
              </button>
              <span className="text-[13px] text-ink-mute">
                Pick an option to reveal the answer
              </span>
            </div>
          )}
        </Card>
      </motion.div>

      {/* SRS explainer — the ladder, with the current card's step lit */}
      <Card className="mt-4 p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-ink-mute">
            Smart schedule
          </p>
          <p className="text-[12.5px] font-semibold text-ink-soft">{stepCaption(item.streak)}</p>
        </div>
        <div className="mt-3">
          <SrsStrip streak={streak} />
        </div>
        <p className="mt-3 text-[12.5px] text-ink-mute flex items-center gap-1.5">
          <Zap size={13} className="text-flame-500 fill-current" /> Recall pays +
          {XP_RULES.reviewCorrect} XP · forgetting costs nothing but a day
        </p>
      </Card>
    </div>
  );
};

export default Review;
