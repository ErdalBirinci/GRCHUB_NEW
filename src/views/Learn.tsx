import React from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  ChevronRight,
  Clock,
  FlaskConical,
  Lock,
  Sparkles,
  Target,
  Timer,
  Trophy,
  Zap,
} from "lucide-react";
import { Mascot } from "../components/mascot/Mascot";
import { useStore } from "../store/StoreContext";
import { LEVELS_ALL, TOTAL_LESSONS, getLesson, getLessonsByLevel } from "../data/curriculum";
import { QUIZZES } from "../data/quizBank";
import { allLevelStatus, activeLevel } from "../store/selectors";
import {
  BadgeMedallion,
  Button,
  Card,
  Pill,
  ProgressBar,
} from "../components/ui";
import { LessonIcon, VisualBlock } from "../components/ContentBlocks";
import { BADGES, RARITY_GRADIENT } from "../data/badges";
import { Celebration } from "../components/Celebration";
import type { ActionResult } from "../store/StoreContext";
import { cx } from "../lib/cn";
import "../styles/content-visuals.css";

/* ============================================================
   Shared lesson-reader pieces
   ============================================================ */

/** Numbered flame chip — the marker every section head wears. */
const SectionChip: React.FC<{ index: number }> = ({ index }) => (
  <span className="cv-chip-num shrink-0" aria-hidden>
    {String(index + 1).padStart(2, "0")}
  </span>
);

/** Row of the animated check-list (objectives / bullets / takeaways). */
const CheckRow: React.FC<{
  children: React.ReactNode;
  mint?: boolean;
  delay?: number;
}> = ({ children, mint = false, delay = 0 }) => (
  <li className="cv-rise-item flex gap-2.5 items-start" style={{ animationDelay: `${delay}ms` }}>
    <span className={cx("cv-check mt-0.5", mint && "cv-check--mint")}>
      <Check size={12} strokeWidth={3} />
    </span>
    <span className="text-[15px] leading-relaxed text-ink-soft">{children}</span>
  </li>
);

/** XP chip: pops in and keeps a slow shine sweep over the pill. */
const XpChip: React.FC<{ xp: number; suffix?: string; delay?: number; mint?: boolean }> = ({
  xp,
  suffix,
  delay = 0,
  mint = false,
}) => (
  <span
    className={cx("cv-xp", mint && "cv-xp--mint")}
    style={{ animationDelay: `${delay}ms` }}
  >
    <span className="cv-chip__sheen" aria-hidden />
    <Zap size={13} className="fill-current" />
    +{xp} XP{suffix ? ` · ${suffix}` : ""}
  </span>
);

/* ============================================================
   Learn — curriculum browser
   ============================================================ */

export const Learn: React.FC = () => {
  const { user } = useStore();
  const nav = useNavigate();
  if (!user) return null;

  const status = allLevelStatus(user);
  const current = activeLevel(user);

  return (
    <div className="stagger">
      <div className="mb-6">
        <p className="text-[13px] font-semibold text-flame-600">Curriculum</p>
        <h1 className="text-[30px] font-bold tracking-[-0.03em] leading-tight mt-0.5">
          Learn your way up
        </h1>
        <p className="text-[15px] text-ink-soft mt-1.5">
          {TOTAL_LESSONS} lessons across six levels over 24 weeks — one month per level. Finish a
          level’s lessons and its checkpoint quiz to unlock the rank.
        </p>
      </div>

      <div className="space-y-5">
        {LEVELS_ALL.map((lvl, idx) => {
          const s = status[idx];
          const locked = lvl.index > current.index;
          const isOpen = lvl.id === current.id;
          const lessons = getLessonsByLevel(lvl.id);
          const quiz = QUIZZES.find((q) => q.levelId === lvl.id);

          return (
            <Card
              key={lvl.id}
              className={cx(
                "overflow-hidden transition-all duration-300",
                isOpen && "ring-2 ring-flame-400/70",
                locked && "opacity-[0.72]",
              )}
            >
              <div className="p-5 md:p-6">
                <div className="flex items-start gap-4">
                  <BadgeMedallion
                    icon={BADGES.find((b) => b.id === lvl.badgeId)?.icon ?? "shield"}
                    colors={RARITY_GRADIENT[BADGES.find((b) => b.id === lvl.badgeId)?.rarity ?? "common"]}
                    size={58}
                    locked={locked && !s.complete}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-[12px] font-bold text-flame-600 tracking-wide">
                        LEVEL {lvl.index} · WEEKS {lvl.weeks[0]}–{lvl.weeks[1]}
                      </p>
                      {s.complete && (
                        <Pill tone="mint">
                          <Check size={12} /> Completed · {lvl.rank}
                        </Pill>
                      )}
                      {isOpen && !s.complete && <Pill tone="flame">In progress</Pill>}
                      {locked && !s.complete && (
                        <Pill tone="muted">
                          <Lock size={12} /> Locked
                        </Pill>
                      )}
                    </div>
                    <h2 className="text-[21px] font-bold mt-1">{lvl.title}</h2>
                    <p className="text-[14.5px] text-ink-soft mt-1">{lvl.description}</p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {lvl.competencies.map((c) => (
                        <Pill key={c}>{c}</Pill>
                      ))}
                    </div>
                  </div>
                  <div className="hidden md:block text-right shrink-0">
                    <p className="text-[26px] font-bold leading-none">{s.percent}%</p>
                    <p className="text-[12px] text-ink-mute mt-1">
                      {s.lessonsDone}/{s.lessonsTotal} lessons
                    </p>
                  </div>
                </div>

                <ProgressBar
                  value={s.percent}
                  tone={s.complete ? "mint" : isOpen ? "flame" : "navy"}
                  className="mt-4"
                />

                {/* lessons */}
                <div className="mt-4 space-y-2">
                  {lessons.map((l) => {
                    const done = user.progress.completedLessons.includes(l.id);
                    return (
                      <button
                        key={l.id}
                        disabled={locked && !done}
                        onClick={() => nav(`/app/learn/${l.id}`)}
                        className={cx(
                          "cv-row w-full flex items-center gap-3 rounded-2xl border px-4 py-3 text-left transition",
                          done
                            ? "border-mint-400/40 bg-mint-100/50 hover:bg-mint-100"
                            : locked && !done
                              ? "border-line bg-navy-50/50 cursor-not-allowed"
                              : "border-line bg-white hover:border-flame-300 hover:bg-flame-50",
                        )}
                      >
                        <span
                          className={cx(
                            "grid place-items-center size-7 rounded-full text-[12px] font-bold shrink-0",
                            done ? "bg-mint-500 text-white" : "bg-navy-100 text-navy-600",
                          )}
                        >
                          {done ? <Check size={14} strokeWidth={3} /> : lessons.indexOf(l) + 1}
                        </span>
                        <span className="flex-1 min-w-0">
                          <span className="block text-[14.5px] font-semibold truncate">{l.title}</span>
                          <span className="block text-[12.5px] text-ink-mute truncate">{l.summary}</span>
                        </span>
                        <span className="hidden sm:flex items-center gap-1 text-[12.5px] text-ink-mute shrink-0">
                          <Clock size={13} /> {l.durationMin} min
                        </span>
                        <span className="text-[12.5px] font-bold text-flame-600 shrink-0">
                          +{l.xp} XP
                        </span>
                      </button>
                    );
                  })}

                  {/* quiz row */}
                  {quiz && (
                    <button
                      onClick={() => nav(`/app/practice/quiz/${quiz.id}`)}
                      className={cx(
                        "cv-row w-full flex items-center gap-3 rounded-2xl border px-4 py-3 text-left transition",
                        s.quizPassed
                          ? "border-sky-400/40 bg-sky-100/50 hover:bg-sky-100"
                          : "border-line bg-white hover:border-sky-300 hover:bg-sky-50",
                      )}
                    >
                      <span
                        className={cx(
                          "grid place-items-center size-7 rounded-full shrink-0",
                          s.quizPassed ? "bg-sky-500 text-white" : "bg-sky-100 text-sky-500",
                        )}
                      >
                        <Target size={14} />
                      </span>
                      <span className="flex-1 min-w-0">
                        <span className="block text-[14.5px] font-semibold">{quiz.title}</span>
                        <span className="block text-[12.5px] text-ink-mute">
                          {quiz.questionIds.length} questions · 75% to pass ·{" "}
                          {s.quizBest !== undefined ? `best ${s.quizBest}%` : "not attempted"}
                        </span>
                      </span>
                      <ChevronRight size={16} className="text-ink-mute shrink-0" />
                    </button>
                  )}
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

/* ============================================================
   Lesson — reading + checkpoint
   ============================================================ */

/** Glossary term as a click-to-flip card (keyboard + screen-reader safe). */
const GlossaryCard: React.FC<{ term: string; definition: string; delay: number }> = ({
  term,
  definition,
  delay,
}) => {
  const [open, setOpen] = React.useState(false);
  return (
    <button
      type="button"
      className="cv-term cv-rise-item"
      data-open={open}
      aria-expanded={open}
      onClick={() => setOpen((v) => !v)}
      style={{ animationDelay: `${delay}ms` }}
    >
      <span className="cv-term__inner">
        {/* front — the term */}
        <span className="cv-term__face px-3.5 py-2.5 flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-sky-500 shrink-0" />
          <span className="text-[13.5px] font-bold text-navy-700 flex-1">{term}</span>
          <span className="cv-term__hint text-[10.5px] font-bold uppercase tracking-[0.12em] text-flame-600 shrink-0">
            {open ? "Hide" : "Tap"}
          </span>
        </span>
        {/* back — the definition */}
        <span className="cv-term__face cv-term__face--back px-3.5 py-2.5 flex items-center gap-2">
          <Sparkles size={14} className="text-flame-500 shrink-0" />
          <span className="text-[13.5px] text-ink-soft leading-relaxed">{definition}</span>
        </span>
      </span>
    </button>
  );
};

export const Lesson: React.FC = () => {
  const { id } = useParams();
  const nav = useNavigate();
  const { user, completeLesson } = useStore();
  const [result, setResult] = React.useState<ActionResult | null>(null);
  const [picked, setPicked] = React.useState<number | null>(null);

  const lesson = id ? getLesson(id) : undefined;
  const [readPct, setReadPct] = React.useState(0);

  React.useEffect(() => {
    setPicked(null);
    window.scrollTo(0, 0);
  }, [id]);

  React.useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement;
      const max = el.scrollHeight - el.clientHeight;
      setReadPct(max > 8 ? Math.min(100, (el.scrollTop / max) * 100) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [id]);

  if (!user) return null;
  if (!lesson) {
    return (
      <Card className="p-8 text-center">
        <p className="text-[16px] font-bold">Lesson not found</p>
        <Button className="mt-4" onClick={() => nav("/app/learn")}>
          Back to curriculum
        </Button>
      </Card>
    );
  }

  const level = LEVELS_ALL.find((l) => l.id === lesson.levelId)!;
  const siblings = getLessonsByLevel(lesson.levelId);
  const idx = siblings.findIndex((l) => l.id === lesson.id);
  const prev = idx > 0 ? siblings[idx - 1] : null;
  const next = idx < siblings.length - 1 ? siblings[idx + 1] : null;
  const done = user.progress.completedLessons.includes(lesson.id);

  /* Sage's mood: chatty while reading, proud once the checkpoint lands. */
  const checkpointCorrect =
    picked !== null && lesson.checkpoint ? picked === lesson.checkpoint.answerIndex : false;
  const mascotMood = done || (checkpointCorrect && picked !== null) ? "cheer" : "talk";
  const mascotMessage = done
    ? "Lesson banked. Your streak is doing the work for you!"
    : checkpointCorrect
      ? "Nailed the checkpoint — that's the bit that sticks."
      : lesson.summary.split("—")[0].split(".")[0].slice(0, 96).trim() + ".";

  const finish = () => {
    const r = completeLesson(lesson);
    setResult(r);
  };

  return (
    <div className="max-w-3xl">
      {/* breadcrumb */}
      <div className="flex items-center gap-2 text-[13px] text-ink-mute mb-4 flex-wrap">
        <Link to="/app/learn" className="hover:text-flame-600 font-semibold">
          Curriculum
        </Link>
        <ChevronRight size={13} />
        <span>Level {level.index}</span>
        <ChevronRight size={13} />
        <span className="text-ink font-semibold">{lesson.title}</span>
      </div>

      {/* reading progress — sticks under the app header */}
      <div className="sticky top-16 z-30 -mx-1 px-1 pb-2 mb-3">
        <div className="cv-progress" data-active={readPct > 2} role="presentation">
          <div className="cv-progress__fill" style={{ width: `${readPct}%` }} />
        </div>
      </div>

      {/* header */}
      <div className="mb-6">
        <div className="flex flex-wrap gap-2 mb-3">
          <Pill tone="flame">
            Week {lesson.week} · Lesson {idx + 1}/{siblings.length}
          </Pill>
          {lesson.tags.map((t) => (
            <Pill key={t}>{t}</Pill>
          ))}
          {done && (
            <Pill tone="mint">
              <Check size={12} /> Completed
            </Pill>
          )}
        </div>
        <div className="flex items-end gap-5">
          <div className="flex-1 min-w-0">
            <h1 className="text-[32px] md:text-[38px] font-bold tracking-[-0.035em] leading-[1.1]">
              {lesson.title}
            </h1>
            <p className="mt-3 text-[16.5px] text-ink-soft leading-relaxed">{lesson.summary}</p>
            <div className="mt-4 flex flex-wrap items-center gap-4 text-[13.5px] text-ink-mute">
              <span className="inline-flex items-center gap-1.5">
                <Timer size={15} /> {lesson.durationMin} min read
              </span>
              <span className="inline-flex items-center gap-1.5 text-flame-600 font-bold">
                <Zap size={15} /> +{lesson.xp} XP
              </span>
            </div>
          </div>
          {/* Sage, your reading companion */}
          <div className="hidden sm:block shrink-0 w-[190px]">
            <Mascot mood={mascotMood} size={108} message={mascotMessage} />
          </div>
        </div>
      </div>

      {/* objectives */}
      <Card className="p-5 mb-6 bg-navy-50/60">
        <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-navy-600 mb-3">
          What you&apos;ll learn
        </p>
        <ul className="space-y-2.5">
          {lesson.objectives.map((o, i) => (
            <CheckRow key={o} delay={i * 70}>
              {o}
            </CheckRow>
          ))}
        </ul>
      </Card>

      {/* body */}
      <article className="space-y-7">
        {lesson.content.map((s, i) => (
          <section
            key={s.heading}
            className="reveal cv-section"
            style={{ animationDelay: `${i * 70}ms` }}
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="flex items-center gap-2 shrink-0">
                <SectionChip index={i} />
                {s.icon && (
                  <span className="grid place-items-center size-[38px] rounded-[13px] bg-gradient-to-br from-navy-700 to-navy-900 text-white shadow-[0_8px_18px_-12px_rgba(7,22,52,0.9)] shrink-0">
                    <LessonIcon name={s.icon} size={17} />
                  </span>
                )}
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-flame-600">
                  Section
                </p>
                <h2 className="text-[22px] font-bold tracking-[-0.02em] leading-tight">
                  {s.heading}
                </h2>
              </div>
            </div>
            {s.body.map((p, j) => (
              <p key={j} className="text-[16.5px] leading-[1.75] text-ink-soft mb-3">
                {p}
              </p>
            ))}
            {s.bullets && (
              <ul className="mt-4 space-y-2.5 rounded-2xl bg-white border border-line p-4">
                {s.bullets.map((b, bi) => (
                  <CheckRow key={b} delay={bi * 60}>
                    {b}
                  </CheckRow>
                ))}
              </ul>
            )}
            {s.visual && <VisualBlock visual={s.visual} />}
          </section>
        ))}
      </article>

      {/* checkpoint */}
      {lesson.checkpoint && (
        <Card className="p-6 mt-8 border-l-4 border-l-sky-500 cv-panel">
          <div className="flex items-center gap-2 mb-3">
            <Target size={17} className="text-sky-500" />
            <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-sky-500">
              Quick checkpoint
            </p>
          </div>
          <p className="text-[16.5px] font-semibold leading-relaxed">
            {lesson.checkpoint.question}
          </p>
          <div className="mt-4 grid gap-2.5">
            {lesson.checkpoint.options.map((o, i) => {
              const isAnswer = i === lesson.checkpoint!.answerIndex;
              const chosen = picked === i;
              const reveal = picked !== null;
              return (
                <motion.button
                  key={o}
                  onClick={() => setPicked(i)}
                  disabled={reveal}
                  whileHover={reveal ? undefined : { x: 4 }}
                  whileTap={reveal ? undefined : { scale: 0.985 }}
                  className={cx(
                    "text-left rounded-2xl border px-4 py-3.5 text-[15px] transition-all",
                    reveal && isAnswer
                      ? "border-mint-400 bg-mint-100 text-[#066c4e] font-semibold"
                      : reveal && chosen
                        ? "border-rose-400 bg-rose-100 text-rose-500 font-semibold"
                        : reveal
                          ? "border-line bg-white text-ink-mute"
                          : "border-line bg-white hover:border-sky-300 hover:bg-sky-50 hover:shadow-[0_12px_26px_-20px_rgba(7,22,52,0.9)]",
                  )}
                >
                  <span className="flex items-start gap-3">
                    <span
                      className={cx(
                        "mt-0.5 size-5 shrink-0 rounded-full border-2 border-current grid place-items-center text-[11px] font-bold",
                        reveal && isAnswer && "bg-mint-500 text-white border-mint-500",
                      )}
                    >
                      {reveal && isAnswer ? (
                        <Check size={12} strokeWidth={3} />
                      ) : (
                        String.fromCharCode(65 + i)
                      )}
                    </span>
                    {o}
                  </span>
                </motion.button>
              );
            })}
          </div>
          {picked !== null && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className={cx(
                "mt-4 rounded-2xl px-4 py-3.5 text-[14.5px] leading-relaxed",
                checkpointCorrect ? "bg-mint-100 text-[#066c4e]" : "bg-sky-100 text-[#0d5f9e]",
              )}
            >
              <strong>{checkpointCorrect ? "Correct. " : "Not quite. "}</strong>
              {lesson.checkpoint.explain}
            </motion.div>
          )}
        </Card>
      )}

      {/* takeaways + glossary */}
      <div className="grid sm:grid-cols-2 gap-4 mt-6">
        <Card className="p-5 cv-panel">
          <div className="flex items-center justify-between gap-2 mb-3">
            <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-flame-600">
              Key takeaways
            </p>
            <XpChip xp={lesson.xp} delay={220} />
          </div>
          <ul className="space-y-2.5">
            {lesson.takeaways.map((t, i) => (
              <CheckRow key={t} mint={done} delay={i * 80}>
                {t}
              </CheckRow>
            ))}
          </ul>
        </Card>
        <Card className="p-5 cv-panel">
          <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-navy-600 mb-3">
            Glossary · {lesson.glossary.length} terms
          </p>
          {lesson.glossary.length === 0 ? (
            <p className="text-[13.5px] text-ink-mute">No new terms in this lesson.</p>
          ) : (
            <dl className="space-y-2">
              {lesson.glossary.map((g, i) => (
                <div key={g.term}>
                  <dt className="sr-only">{g.term}</dt>
                  <dd>
                    <GlossaryCard
                      term={g.term}
                      definition={g.definition}
                      delay={i * 90}
                    />
                  </dd>
                </div>
              ))}
            </dl>
          )}
          {lesson.glossary.length > 1 && (
            <p className="mt-2.5 text-[12px] text-ink-mute">
              Tap a term to flip it and reveal the definition.
            </p>
          )}
        </Card>
      </div>

      {/* actions */}
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <Button size="lg" onClick={finish} disabled={done} variant={done ? "secondary" : "primary"}>
          {done ? (
            <>
              <Check size={17} /> Lesson completed
            </>
          ) : (
            <>
              Mark complete · +{lesson.xp} XP <ArrowRight size={17} />
            </>
          )}
        </Button>
        {next && (
          <Button variant="secondary" size="lg" onClick={() => nav(`/app/learn/${next.id}`)}>
            Next: {next.title.length > 26 ? `${next.title.slice(0, 26)}…` : next.title}
          </Button>
        )}
      </div>

      {/* prev/next footer */}
      <div className="mt-6 flex justify-between gap-3">
        {prev ? (
          <button
            onClick={() => nav(`/app/learn/${prev.id}`)}
            className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-ink-soft hover:text-flame-600 transition"
          >
            <ArrowLeft size={15} /> {prev.title}
          </button>
        ) : (
          <span />
        )}
        <button
          onClick={() => nav("/app/learn")}
          className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-ink-soft hover:text-flame-600 transition"
        >
          All levels <ArrowRight size={15} />
        </button>
      </div>

      {/* celebration */}
      <Celebration result={result} onClose={() => setResult(null)} />
    </div>
  );
};
