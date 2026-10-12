import React from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { motion } from "motion/react";
import {
  ArrowRight,
  Brain,
  Check,
  ChevronRight,
  Clock,
  Dices,
  FlaskConical,
  Lightbulb,
  RotateCcw,
  Target,
  Trophy,
  X,
  Zap,
} from "lucide-react";
import { useStore } from "../store/StoreContext";
import { LEVELS_ALL, getLessonsByLevel } from "../data/curriculum";
import { QUIZZES, QUIZ_QUESTIONS } from "../data/quizBank";
import { LABS } from "../data/labs";
import { GAMES } from "../data/games";
import { BADGES } from "../data/badges";
import {
  Avatar,
  BadgeIcon,
  Button,
  Card,
  Pill,
  ProgressBar,
  ProgressRing,
  BadgeMedallion,
} from "../components/ui";
import { Celebration } from "../components/Celebration";
import { XP_RULES } from "../types";
import type { Lab, MiniGame, StoryCharacter } from "../types";
import type { ActionResult } from "../store/StoreContext";
import { cx } from "../lib/cn";
import "../styles/practice.css";
import "../styles/content-visuals.css";

/* ============================================================
   Card cover art — one band shared by quiz / lab / game cards
   ============================================================ */

/** Domain icon of the level a card belongs to (compass, radar, scroll…). */
const domainIconOf = (levelId: string) =>
  BADGES.find((b) => b.id === LEVELS_ALL.find((l) => l.id === levelId)?.badgeId)?.icon ?? "shield";

const Cover: React.FC<{
  levelIndex: number;
  icon: string;
  chip: string;
  status: React.ReactNode;
  /** Highlight the status chip when a personal best / streak is on the line. */
  highlight?: boolean;
  cast?: StoryCharacter[];
}> = ({ levelIndex, icon, chip, status, highlight = false, cast }) => (
  <div className={cx("pr-cover", `pr-cover--${Math.min(6, Math.max(1, levelIndex))}`)}>
    <span className="pr-cover__glow" aria-hidden />
    <span className="cv-cover-sheen" aria-hidden />
    <span className="pr-cover__icon" aria-hidden>
      <BadgeIcon icon={icon} size={70} />
    </span>
    <span className="pr-cover__scrim" aria-hidden />
    <div className="pr-cover__top">
      <span className={cx("pr-status", highlight && "cv-best")}>
        {highlight && <span className="cv-chip__sheen" aria-hidden />}
        {status}
      </span>
      {cast && cast.length > 0 && (
        <span
          className="pr-cast"
          title={cast.map((c) => `${c.name} — ${c.role}`).join("\n")}
        >
          {cast.slice(0, 4).map((c, i) => (
            <Avatar
              key={c.id}
              name={c.name}
              color={c.color}
              size={26}
              className={cx(i > 0 && "-ml-2.5")}
            />
          ))}
        </span>
      )}
    </div>
    <div className="pr-cover__bottom">
      <span className="pr-chip">{chip}</span>
    </div>
  </div>
);

/** One-line dossier under a lab title: industry · headcount (or the step count). */
const labMeta = (lab: Lab) =>
  [lab.industry, lab.orgSize].filter(Boolean).join(" · ") || `${lab.steps.length} steps`;

/** One-line shape of a mini-game, whatever kind it is. */
const gameMeta = (g: MiniGame) => {
  const c = g.config;
  switch (c.kind) {
    case "match":
      return `${c.pairs.length} pairs to link`;
    case "sequence":
      return `${c.items.length} steps to put in order`;
    case "sort":
      return `${c.items.length} cards to sort into buckets`;
    case "matrix":
      return `${c.risks.length} risks to place on the heat map`;
    case "blitz":
      return `${c.questionIds.length} questions · ${c.secondsPerQuestion}s each`;
    case "spot":
      return `${c.statements.length} statements to judge`;
  }
};

/** XP + CTA footer shared by every practice card. */
const CardFooter: React.FC<{ xp: number; cta: string }> = ({ xp, cta }) => (
  <div className="mt-auto border-t border-line pt-3.5 flex items-center justify-between gap-3 text-[13px]">
    <span className="cv-xp cv-xp--tight">
      <span className="cv-chip__sheen" aria-hidden />
      <Zap size={13} className="fill-current" /> +{xp} XP
    </span>
    <span className="inline-flex items-center gap-1.5 font-semibold text-navy-600 transition-colors group-hover:text-flame-600">
      {cta}
      <ArrowRight
        size={14}
        className="transition-transform duration-300 group-hover:translate-x-1"
      />
    </span>
  </div>
);

/* ============================================================
   Practice hub
   ============================================================ */

const DAY = 86_400_000;

export const Practice: React.FC = () => {
  const { user } = useStore();
  const nav = useNavigate();
  const [tab, setTab] = React.useState<"quiz" | "lab" | "game">("quiz");
  if (!user) return null;

  /* Smart review — how many missed-question flashcards are due right now */
  const reviewItems = Object.values(user.progress.reviewQueue ?? {});
  const now = Date.now();
  const dueCount = reviewItems.filter((r) => r.dueAt <= now).length;
  const nextDueAt = reviewItems.reduce((min, r) => Math.min(min, r.dueAt), Infinity);
  const nextDueLabel = Number.isFinite(nextDueAt)
    ? nextDueAt - now <= DAY
      ? "tomorrow"
      : `in ${Math.ceil((nextDueAt - now) / DAY)} days`
    : "";

  const levelDone = (levelId: string) => {
    const lessons = getLessonsByLevel(levelId);
    return lessons.every((l) => user.progress.completedLessons.includes(l.id));
  };

  const TABS = [
    { id: "quiz" as const, label: "Checkpoint quizzes", icon: Target, count: QUIZZES.length },
    { id: "lab" as const, label: "Hands-on labs", icon: FlaskConical, count: LABS.length },
    { id: "game" as const, label: "Mini-game arcade", icon: Dices, count: GAMES.length },
  ];

  const quizPassed = QUIZZES.filter((q) => {
    const r = user.progress.quizResults[q.id];
    return r && r.score / r.total >= q.passScore;
  });
  const labsDone = LABS.filter((l) => user.progress.completedLabs.includes(l.id));
  const gamesPlayed = GAMES.filter((g) => user.progress.playedGames[g.id]);
  const banked =
    quizPassed.reduce((s, q) => s + q.xp, 0) +
    labsDone.reduce((s, l) => s + l.xp, 0) +
    gamesPlayed.reduce((s, g) => s + g.xp, 0);
  const bankedCount = quizPassed.length + labsDone.length + gamesPlayed.length;
  const totalCount = QUIZZES.length + LABS.length + GAMES.length;

  return (
    <div className="stagger">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
        <div>
          <p className="text-[13px] font-semibold text-flame-600">Practice</p>
          <h1 className="text-[30px] font-bold tracking-[-0.03em] leading-tight mt-0.5">
            Rep it until it sticks
          </h1>
          <p className="text-[15px] text-ink-soft mt-1.5">
            Quizzes test you, labs make you build, games make you fast. All three pay XP.
          </p>
        </div>

        {/* progress strip — practice-only numbers, the top bar owns the totals */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2.5 sm:self-end">
          <p className="text-[14px] font-semibold text-ink-soft">
            {bankedCount === 0
              ? "Nothing banked yet"
              : `${bankedCount} of ${totalCount} activities banked`}
          </p>
          <span className="w-28 sm:w-40 shrink-0">
            <ProgressBar value={(bankedCount / totalCount) * 100} size="sm" />
          </span>
          <Pill tone="flame">
            <Trophy size={12} /> {banked} XP from practice
          </Pill>
        </div>
      </div>

      {/* Smart review — spaced repetition of missed quiz questions */}
      <Link to="/app/review" className="group block mb-5">
        <Card
          className={cx(
            "p-4 sm:px-5 flex flex-wrap items-center gap-x-4 gap-y-3 justify-between transition-all duration-300 hover:-translate-y-0.5",
            dueCount > 0 ? "border-flame-200 shadow-glow" : "",
          )}
        >
          <span className="flex items-center gap-3.5 min-w-0">
            <span
              className={cx(
                "grid place-items-center size-11 rounded-2xl shrink-0 transition-colors",
                dueCount > 0 ? "bg-flame-500 text-white" : "bg-navy-100 text-navy-600",
              )}
            >
              <Brain size={20} />
            </span>
            <span className="min-w-0">
              <span className="flex items-center gap-2">
                <span className="text-[15.5px] font-bold">Smart review</span>
                {dueCount > 0 ? (
                  <Pill tone="flame">
                    <Zap size={11} className="fill-current" /> {dueCount} due
                  </Pill>
                ) : (
                  <Pill tone="mint">
                    <Check size={11} strokeWidth={3} /> All clear
                  </Pill>
                )}
              </span>
              <span className="block text-[13.5px] text-ink-mute mt-0.5">
                {dueCount > 0
                  ? `${dueCount} missed question${dueCount === 1 ? "" : "s"} ready for a re-test — 1 / 3 / 7-day schedule.`
                  : reviewItems.length > 0
                    ? `Nothing due right now — your next card comes back ${nextDueLabel}.`
                    : "Miss a checkpoint question and it comes back here tomorrow to make it stick."}
              </span>
            </span>
          </span>
          <span
            className={cx(
              "inline-flex items-center gap-1.5 rounded-full px-4 h-10 text-[14px] font-bold shrink-0 transition-colors",
              dueCount > 0
                ? "bg-flame-500 text-white group-hover:bg-flame-600"
                : "bg-navy-50 text-ink-soft border border-line group-hover:border-navy-200",
            )}
          >
            {dueCount > 0 ? (
              <>
                Review now <ArrowRight size={15} />
              </>
            ) : (
              <>
                Open review <ArrowRight size={15} />
              </>
            )}
          </span>
        </Card>
      </Link>

      {/* segmented control */}
      <div
        className="inline-flex flex-wrap p-1 rounded-[20px] sm:rounded-full bg-navy-100 mb-6"
        role="tablist"
        aria-label="Practice categories"
      >
        {TABS.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => setTab(t.id)}
            className={cx(
              "relative inline-flex items-center gap-2 rounded-full px-4 h-10 text-[14px] font-semibold transition-all",
              tab === t.id ? "text-ink" : "text-ink-soft hover:text-ink",
            )}
          >
            {tab === t.id && (
              <motion.span
                layoutId="practice-tab-pill"
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
                className="absolute inset-0 rounded-full bg-white shadow-card"
              />
            )}
            <t.icon size={16} className="relative" />{" "}
            <span className="relative">{t.label}</span>
            <span
              className={cx(
                "relative text-[11.5px] font-bold rounded-full px-1.5 py-px",
                tab === t.id ? "bg-flame-100 text-flame-700" : "bg-white/70 text-ink-mute",
              )}
            >
              {t.count}
            </span>
          </button>
        ))}
      </div>

      <motion.div
        key={tab}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
        className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
      >
        {tab === "quiz" &&
          QUIZZES.map((q) => {
            const lvl = LEVELS_ALL.find((l) => l.id === q.levelId)!;
            const r = user.progress.quizResults[q.id];
            const best = r ? Math.round((r.score / r.total) * 100) : null;
            const passed = best !== null && best >= q.passScore * 100;
            const passPct = Math.round(q.passScore * 100);
            return (
              <button
                key={q.id}
                onClick={() => nav(`/app/practice/quiz/${q.id}`)}
                className="group block w-full text-left"
              >
                <Card className="pr-card p-0 h-full flex flex-col overflow-hidden">
                  <Cover
                    levelIndex={lvl.index}
                    icon={domainIconOf(q.levelId)}
                    chip={`LEVEL ${lvl.index} · CHECKPOINT`}
                    highlight={passed}
                    status={
                      passed ? (
                        <>
                          <Check size={13} strokeWidth={3} /> Passed
                        </>
                      ) : best !== null ? (
                        <>Best {best}%</>
                      ) : (
                        <>Not attempted</>
                      )
                    }
                  />
                  <div className="flex flex-col flex-1 p-5">
                    <h3 className="text-[17px] font-bold leading-snug">{q.title}</h3>
                    <p className="text-[13.5px] text-ink-mute mt-1.5 mb-3 line-clamp-2">
                      {q.subtitle}
                    </p>
                    <p className="text-[12.5px] text-ink-mute">
                      {q.questionIds.length} questions · {passPct}% to pass
                    </p>
                    <CardFooter xp={q.xp} cta={best !== null ? "Retake quiz" : "Start quiz"} />
                  </div>
                </Card>
              </button>
            );
          })}

        {tab === "lab" &&
          LABS.map((lab) => {
            const lvl = LEVELS_ALL.find((l) => l.id === lab.levelId)!;
            const done = user.progress.completedLabs.includes(lab.id);
            const chapters = lab.story?.scenes.length ?? 0;
            return (
              <button
                key={lab.id}
                onClick={() => nav(`/app/practice/lab/${lab.id}`)}
                className="group block w-full text-left"
              >
                <Card className="pr-card p-0 h-full flex flex-col overflow-hidden">
                  <Cover
                    levelIndex={lvl.index}
                    icon={domainIconOf(lab.levelId)}
                    chip={
                      lab.story
                        ? `LEVEL ${lvl.index} · STORY MISSION · ${chapters} chapters`
                        : `LEVEL ${lvl.index} · ${lab.steps.length} steps`
                    }
                    cast={lab.story?.characters}
                    highlight={done}
                    status={
                      done ? (
                        <>
                          <Check size={13} strokeWidth={3} /> Submitted
                        </>
                      ) : (
                        <>
                          <Clock size={13} /> {lab.durationMin} min
                        </>
                      )
                    }
                  />
                  <div className="flex flex-col flex-1 p-5">
                    <h3 className="text-[17px] font-bold leading-snug">{lab.title}</h3>
                    <p className="text-[13.5px] text-ink-mute mt-1.5 mb-3 line-clamp-2">
                      {lab.summary}
                    </p>
                    <p className="text-[12.5px] text-ink-mute truncate">{labMeta(lab)}</p>
                    <CardFooter xp={lab.xp} cta={done ? "Review lab" : "Start lab"} />
                  </div>
                </Card>
              </button>
            );
          })}

        {tab === "game" &&
          GAMES.map((g) => {
            const lvl = LEVELS_ALL.find((l) => l.id === g.levelId)!;
            const played = user.progress.playedGames[g.id];
            return (
              <button
                key={g.id}
                onClick={() => nav(`/app/practice/game/${g.id}`)}
                className="group block w-full text-left"
              >
                <Card className="pr-card p-0 h-full flex flex-col overflow-hidden">
                  <Cover
                    levelIndex={lvl.index}
                    icon={domainIconOf(g.levelId)}
                    chip={`LEVEL ${lvl.index} · ARCADE · ${g.config.kind.toUpperCase()}`}
                    highlight={played !== undefined}
                    status={
                      played ? (
                        <>Best {played.bestScore} · {played.plays} plays</>
                      ) : (
                        <>New</>
                      )
                    }
                  />
                  <div className="flex flex-col flex-1 p-5">
                    <h3 className="text-[17px] font-bold leading-snug">{g.title}</h3>
                    <p className="text-[13.5px] text-ink-mute mt-1.5 mb-3 line-clamp-2">
                      {g.summary}
                    </p>
                    <p className="text-[12.5px] text-ink-mute truncate">{gameMeta(g)}</p>
                    <CardFooter xp={g.xp} cta={played ? "Play again" : "Play now"} />
                  </div>
                </Card>
              </button>
            );
          })}
      </motion.div>

      {/* level gating hint */}
      <Card className="mt-6 p-5 flex flex-wrap items-center gap-4 justify-between cv-panel">
        <div className="flex items-center gap-3">
          <span className="grid place-items-center size-10 rounded-2xl bg-flame-100 text-flame-600 shrink-0">
            <Trophy size={19} />
          </span>
          <div>
            <p className="text-[15px] font-bold">Levels unlock as you climb</p>
            <p className="text-[13.5px] text-ink-mute">
              Finish a level's lessons and checkpoint to earn its rank — {levelDone("l1") ? "Level 1 done, keep going." : "start with Level 1."}
            </p>
          </div>
        </div>
        <Button variant="secondary" onClick={() => nav("/app/learn")}>
          Go to curriculum <ArrowRight size={16} />
        </Button>
      </Card>
    </div>
  );
};

/* ============================================================
   Quiz runner
   ============================================================ */

export const QuizRunner: React.FC = () => {
  const { id } = useParams();
  const nav = useNavigate();
  const { user, gradeQuiz } = useStore();

  const quiz = QUIZZES.find((q) => q.id === id);
  const questions = React.useMemo(
    () => (quiz ? QUIZ_QUESTIONS.filter((q) => quiz.questionIds.includes(q.id)) : []),
    [quiz],
  );

  const [stage, setStage] = React.useState<"intro" | "play" | "done">("intro");
  const [i, setI] = React.useState(0);
  const [picked, setPicked] = React.useState<number | null>(null);
  const [correct, setCorrect] = React.useState(0);
  const [marks, setMarks] = React.useState<boolean[]>([]);
  const [result, setResult] = React.useState<ActionResult | null>(null);

  React.useEffect(() => {
    setStage("intro");
    setI(0);
    setPicked(null);
    setCorrect(0);
    setMarks([]);
    setResult(null);
    window.scrollTo(0, 0);
  }, [id]);

  if (!user) return null;
  if (!quiz) {
    return (
      <Card className="p-8 text-center">
        <p className="font-bold">Quiz not found</p>
        <Button className="mt-4" onClick={() => nav("/app/practice")}>
          Back to practice
        </Button>
      </Card>
    );
  }

  const lvl = LEVELS_ALL.find((l) => l.id === quiz.levelId)!;
  const q = questions[i];
  const passPct = Math.round(quiz.passScore * 100);

  const next = () => {
    const isLast = i + 1 >= questions.length;
    if (isLast) {
      const finalCorrect = correct;
      // every question answered is marked — collect the misses for Smart review
      const wrongQuestionIds = questions.filter((_, qi) => marks[qi] === false).map((qq) => qq.id);
      const r = gradeQuiz(quiz.id, finalCorrect, questions.length, wrongQuestionIds);
      setResult(r);
      setStage("done");
    } else {
      setI(i + 1);
      setPicked(null);
    }
  };

  /* ---------- intro ---------- */
  if (stage === "intro") {
    return (
      <div className="max-w-2xl">
        <Link to="/app/practice" className="text-[13.5px] font-semibold text-ink-mute hover:text-flame-600">
          ← Practice
        </Link>
        <Card className="mt-4 p-7 text-center relative overflow-hidden">
          <div className="absolute -top-20 -right-20 size-52 rounded-full bg-sky-100 blur-2xl" />
          <div className="relative">
            <span className="mx-auto grid place-items-center size-16 rounded-3xl bg-sky-500 text-white shadow-[0_16px_34px_-16px_rgba(47,155,255,0.9)]">
              <Target size={30} />
            </span>
            <p className="text-[12px] font-bold text-flame-600 mt-4 tracking-wide">
              LEVEL {lvl.index} · CHECKPOINT
            </p>
            <h1 className="text-[28px] font-bold tracking-[-0.03em] mt-1">{quiz.title}</h1>
            <p className="text-[15.5px] text-ink-soft mt-2">{quiz.subtitle}</p>

            <div className="mt-6 grid grid-cols-3 gap-3">
              {[
                { v: `${questions.length}`, l: "questions" },
                { v: `${passPct}%`, l: "to pass" },
                { v: `+${quiz.xp}`, l: "max XP" },
              ].map((s) => (
                <div key={s.l} className="rounded-2xl bg-navy-50 py-4">
                  <p className="text-[22px] font-bold leading-none">{s.v}</p>
                  <p className="text-[12px] text-ink-mute mt-1">{s.l}</p>
                </div>
              ))}
            </div>

            <p className="mt-5 text-[14px] text-ink-mute">
              You'll see an explanation after each answer. Passing unlocks the level rank.
            </p>

            <div className="mt-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-ink-mute mb-2">
                Topics covered
              </p>
              <div className="flex flex-wrap justify-center gap-1.5">
                {Array.from(new Set(questions.map((x) => x.topic))).map((t) => (
                  <Pill key={t}>{t}</Pill>
                ))}
              </div>
            </div>

            <Button size="lg" className="mt-5 w-full sm:w-auto" onClick={() => setStage("play")}>
              Start quiz <ArrowRight size={17} />
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  /* ---------- results ---------- */
  if (stage === "done") {
    const score = Math.round((correct / questions.length) * 100);
    const passed = score >= passPct;

    // per-topic breakdown from the recorded marks
    const topicMap = new Map<string, { total: number; ok: number }>();
    questions.forEach((qq, qi) => {
      const entry = topicMap.get(qq.topic) ?? { total: 0, ok: 0 };
      entry.total += 1;
      if (marks[qi]) entry.ok += 1;
      topicMap.set(qq.topic, entry);
    });
    const topics = [...topicMap.entries()].map(([name, v]) => ({ name, ...v }));

    return (
      <div className="max-w-2xl">
        <Card className="p-7 text-center">
          <span
            className={cx(
              "mx-auto grid place-items-center size-16 rounded-3xl text-white",
              passed ? "bg-mint-500" : "bg-rose-500",
            )}
          >
            {passed ? <Check size={32} strokeWidth={3} /> : <RotateCcw size={28} />}
          </span>
          <h1 className="text-[28px] font-bold mt-4">
            {passed ? "Checkpoint passed!" : "Almost there"}
          </h1>
          <p className="text-[15.5px] text-ink-soft mt-2">
            You scored <span className="font-bold text-ink">{correct}/{questions.length}</span> (
            {score}%) — {passed ? `${passPct}% was the bar. Nice.` : `you need ${passPct}% to pass.`}
          </p>

          {/* score ring + topic breakdown */}
          <div className="mt-7 flex flex-col sm:flex-row items-center gap-6 text-left">
            <ProgressRing value={score} size={144} stroke={13}>
              <div>
                <p className="text-[32px] font-bold leading-none tracking-[-0.03em]">{score}%</p>
                <p className="text-[11.5px] text-ink-mute mt-1">
                  {correct}/{questions.length} correct
                </p>
              </div>
            </ProgressRing>
            <div className="flex-1 w-full space-y-3">
              <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-ink-mute">
                By topic
              </p>
              {topics.map((t) => (
                <div key={t.name}>
                  <div className="flex justify-between items-baseline text-[13px] mb-1">
                    <span className="font-semibold text-ink-soft truncate pr-2">{t.name}</span>
                    <span
                      className={cx(
                        "font-bold shrink-0",
                        t.ok === t.total ? "text-mint-500" : "text-flame-600",
                      )}
                    >
                      {t.ok}/{t.total}
                    </span>
                  </div>
                  <ProgressBar
                    value={(t.ok / t.total) * 100}
                    tone={t.ok === t.total ? "mint" : "flame"}
                    size="sm"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-3">
            {[
              { v: `+${(result?.xp ?? 0) - (result?.questBonus ?? 0)}`, l: "XP earned" },
              { v: `${score}%`, l: "score" },
              { v: passed ? "Pass" : "Retry", l: "status" },
            ].map((s) => (
              <div key={s.l} className="rounded-2xl bg-navy-50 py-4">
                <p className="text-[21px] font-bold leading-none">{s.v}</p>
                <p className="text-[12px] text-ink-mute mt-1">{s.l}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button
              onClick={() => {
                setStage("intro");
                setI(0);
                setPicked(null);
                setCorrect(0);
                setMarks([]);
              }}
              variant="secondary"
            >
              <RotateCcw size={16} /> Retake
            </Button>
            <Button onClick={() => nav("/app/practice")}>Back to practice</Button>
          </div>
        </Card>

        <Celebration result={result} onClose={() => setResult(null)} />
      </div>
    );
  }

  /* ---------- playing ---------- */
  if (!q) return null;
  const chosen = picked;
  const reveal = chosen !== null;

  return (
    <div className="max-w-2xl">
      <div className="flex items-center justify-between mb-3">
        <Link to="/app/practice" className="text-[13.5px] font-semibold text-ink-mute hover:text-flame-600">
          ← Exit
        </Link>
        <span className="text-[13.5px] font-bold text-ink-soft">
          Question {i + 1} of {questions.length}
        </span>
      </div>

      {/* per-question rail — green/red history, sky = current */}
      <div className="flex items-center gap-1.5 mb-5" aria-hidden>
        {questions.map((qq, qi) => (
          <span
            key={qq.id}
            className={cx(
              "h-2 flex-1 rounded-full transition-colors",
              marks[qi] !== undefined
                ? marks[qi]
                  ? "bg-mint-500"
                  : "bg-rose-500"
                : qi === i
                  ? "bg-sky-500 ring-2 ring-sky-200"
                  : "bg-navy-100",
            )}
          />
        ))}
      </div>

      <Card className="p-6">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span className="grid place-items-center size-9 rounded-2xl bg-navy-800 text-white text-[14.5px] font-bold shrink-0">
            {i + 1}
          </span>
          <Pill tone="sky">{q.topic}</Pill>
          <Pill tone={q.difficulty === "easy" ? "mint" : q.difficulty === "medium" ? "gold" : "grape"}>
            {q.difficulty}
          </Pill>
        </div>
        <motion.h2
          key={q.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-[20px] font-bold leading-relaxed"
        >
          {q.prompt}
        </motion.h2>

        <div className="mt-5 grid gap-2.5">
          {q.options.map((o, oi) => {
            const isAnswer = oi === q.answerIndex;
            return (
              <button
                key={o}
                onClick={() => {
                  setPicked(oi);
                  setMarks((m) => {
                    const n = [...m];
                    n[i] = oi === q.answerIndex;
                    return n;
                  });
                  if (oi === q.answerIndex) setCorrect((c) => c + 1);
                }}
                disabled={reveal}
                className={cx(
                  "text-left rounded-2xl border px-4 py-3.5 text-[15.5px] transition-all",
                  reveal && isAnswer
                    ? "border-mint-400 bg-mint-100 text-[#066c4e] font-semibold"
                    : reveal && chosen === oi
                      ? "border-rose-400 bg-rose-100 text-rose-500 font-semibold"
                      : reveal
                        ? "border-line text-ink-mute"
                        : "border-line hover:border-sky-300 hover:bg-sky-50 hover:-translate-y-[1px] hover:shadow-[0_12px_26px_-20px_rgba(7,22,52,0.9)]",
                )}
              >
                <span className="flex items-start gap-3">
                  <span className="mt-0.5 size-6 shrink-0 rounded-full border-2 border-current grid place-items-center text-[12px] font-bold">
                    {reveal && isAnswer ? (
                      <Check size={13} strokeWidth={3} />
                    ) : reveal && chosen === oi ? (
                      <X size={13} strokeWidth={3} />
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

        {reveal && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className={cx(
              "mt-4 rounded-2xl px-4 py-3.5 flex gap-3 items-start",
              chosen === q.answerIndex ? "bg-mint-100" : "bg-sky-100",
            )}
          >
            <span className="grid place-items-center size-7 rounded-full bg-white/85 shrink-0 mt-0.5 shadow-sm">
              {chosen === q.answerIndex ? (
                <Check size={15} strokeWidth={3} className="text-[#07805c]" />
              ) : (
                <Lightbulb size={15} className="text-[#0d5f9e]" />
              )}
            </span>
            <div className="min-w-0">
              <p
                className={cx(
                  "text-[12.5px] font-bold uppercase tracking-[0.11em] mb-1",
                  chosen === q.answerIndex ? "text-[#07805c]" : "text-[#0d5f9e]",
                )}
              >
                {chosen === q.answerIndex
                  ? `Correct · +${XP_RULES.quizCorrect} XP`
                  : "Not quite — here's why"}
              </p>
              <p className="text-[14.5px] leading-relaxed text-ink-soft">{q.explain}</p>
            </div>
          </motion.div>
        )}

        <div className="mt-5 flex justify-end">
          <Button onClick={next} disabled={!reveal}>
            {i + 1 >= questions.length ? "See results" : "Next question"} <ArrowRight size={16} />
          </Button>
        </div>
      </Card>
    </div>
  );
};
