import React from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  Check,
  ChevronRight,
  Flame,
  FlaskConical,
  Lock,
  Megaphone,
  Sparkles,
  Target,
  Trophy,
} from "lucide-react";
import { useStore } from "../store/StoreContext";
import {
  activeLevel,
  allLevelStatus,
  leaderboardRows,
  nextLesson,
  overallProgress,
  rankOf,
} from "../store/selectors";
import {
  Avatar,
  BadgeMedallion,
  Button,
  Card,
  CountUp,
  Pill,
  ProgressRing,
  ProgressBar,
} from "../components/ui";
import { Mascot } from "../components/mascot/Mascot";
import { GamePreviewCard } from "../components/GamePreviewCard";
import { BADGES, RARITY_GRADIENT } from "../data/badges";
import { QUIZZES } from "../data/quizBank";
import { LABS } from "../data/labs";
import { GAMES } from "../data/games";
import { getLessonsByLevel, TOTAL_LESSONS } from "../data/curriculum";
import { PROGRAM_WEEKS } from "../types";
import { cx } from "../lib/cn";
import { timeAgo } from "../lib/format";

/** Gradient backdrops for the stat-card icon tiles (keyed by tone). */
const STAT_TILE: Record<string, string> = {
  sky: "from-sky-400 to-sky-500",
  mint: "from-mint-400 to-mint-500",
  grape: "from-grape-400 to-grape-500",
  gold: "from-gold-500 to-flame-500",
  flame: "from-flame-400 to-flame-600",
};

export const Home: React.FC = () => {
  const { user, state } = useStore();
  const nav = useNavigate();
  const [params] = useSearchParams();
  const [dismissed, setDismissed] = React.useState(false);
  const reduce = useReducedMotion();

  if (!user) return null;

  const level = activeLevel(user);
  const status = allLevelStatus(user);
  const lesson = nextLesson(user);
  const progress = overallProgress(user);
  const week = Math.min(
    PROGRAM_WEEKS,
    Math.max(1, Math.ceil((progress / 100) * PROGRAM_WEEKS)),
  );
  const doneLessons = user.progress.completedLessons.length;
  const levelPercent = status[level.index - 1]?.percent ?? 0;
  const quiz = QUIZZES.find((q) => q.levelId === level.id);
  const lab = LABS.find((l) => l.levelId === level.id);
  const game = GAMES.find((g) => g.levelId === level.id);

  /* level objectives rail */
  const levelLessons = getLessonsByLevel(level.id);
  const quizResult = quiz ? user.progress.quizResults[quiz.id] : undefined;
  const quizStarted = quizResult !== undefined;
  const quizPassed =
    quiz !== undefined && quizResult !== undefined && quizResult.score / quizResult.total >= quiz.passScore;
  const quizScore = quizResult ? Math.round((quizResult.score / quizResult.total) * 100) : 0;
  const levelLabs = LABS.filter((l) => l.levelId === level.id);
  const levelLabsDone = levelLabs.filter((l) => user.progress.completedLabs.includes(l.id)).length;
  const objectivesDone =
    levelLessons.filter((l) => user.progress.completedLessons.includes(l.id)).length +
    (quizPassed ? 1 : 0);
  const objectivesTotal = levelLessons.length + 1;
  const announcement = state.announcements.find((a) => a.pinned) ?? state.announcements[0];
  const top = leaderboardRows(state, 5);
  const myRank = top.findIndex((u) => u.id === user.id) + 1;
  const recentBadges = user.progress.badges.slice(-3).reverse();

  const quizValues = Object.values(user.progress.quizResults);
  const avgQuiz = quizValues.length
    ? Math.round(
        (quizValues.reduce((s, r) => s + r.score / r.total, 0) / quizValues.length) * 100,
      )
    : 0;

  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

  const welcome = params.get("welcome") === "1";

  return (
    <div className="stagger">
      {welcome && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-5 flex items-center justify-between gap-4 rounded-[22px] bg-gradient-to-r from-navy-800 to-navy-700 text-white px-5 py-4 shadow-navy"
        >
          <p className="text-[14.5px] font-semibold flex items-center gap-2">
            <Sparkles size={17} className="text-flame-400" />
            Membership active — welcome aboard! Start with Level 1, Week 1.
          </p>
          <button onClick={() => nav("/app")} className="text-navy-300 hover:text-white">
            <ChevronRight size={18} />
          </button>
        </motion.div>
      )}

      {/* ---------------- header ---------------- */}
      <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
        <div className="min-w-0">
          <p className="text-[13px] font-semibold text-flame-600">
            {greeting}, {user.name.split(" ")[0]}
          </p>
          <h1 className="text-[30px] font-bold tracking-[-0.03em] leading-tight mt-0.5">
            Your journey to <span className="text-navy-600">GRC Master</span>
          </h1>

          {/* streak flare — a small reward moment once the habit sticks */}
          {user.progress.streak >= 3 && (
            <div className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-flame-500 to-gold-500 text-white px-3 py-1 text-[12.5px] font-bold shadow-glow animate-pop">
              <span className="flame-flicker">
                <Flame size={14} />
              </span>
              {user.progress.streak}-day streak — you're on fire!
            </div>
          )}
        </div>

        {/* programme position — XP / streak / rank already live in the top bar */}
        <div className="flex items-center gap-3 rounded-full bg-white border border-line shadow-card pl-4 pr-3.5 py-2">
          <span className="inline-flex items-center gap-2 text-[13.5px] font-bold text-ink whitespace-nowrap">
            <span className="flame-flicker text-flame-500">
              <Flame size={15} />
            </span>
            Week {week} <span className="font-semibold text-ink-mute">of {PROGRAM_WEEKS}</span>
          </span>
          <span className="h-1.5 w-14 sm:w-20 rounded-full bg-navy-100 overflow-hidden">
            <span
              className="block h-full rounded-full bg-gradient-to-r from-flame-400 to-flame-600 progress-sheen"
              style={{ width: `${Math.max(4, progress)}%` }}
            />
          </span>
        </div>
      </div>

      {/* ---------------- announcement ---------------- */}
      {announcement && !dismissed && (
        <Card className="mb-6 px-5 py-4 flex items-start gap-4 border-l-4 border-l-flame-500">
          <span className="grid place-items-center size-9 rounded-2xl bg-flame-100 text-flame-600 shrink-0">
            <Megaphone size={17} />
          </span>
          <div className="flex-1 min-w-0">
            <p className="text-[14.5px] font-bold">{announcement.title}</p>
            <p className="text-[14px] text-ink-soft leading-relaxed">{announcement.body}</p>
          </div>
          <button
            onClick={() => setDismissed(true)}
            className="text-[12.5px] font-semibold text-ink-mute hover:text-ink shrink-0"
          >
            Dismiss
          </button>
        </Card>
      )}

      {/* ---------------- hero: current level ---------------- */}
      <Card className="relative overflow-hidden mb-6">
        <div className="absolute inset-0 bg-gradient-to-br from-navy-800 via-navy-900 to-navy-950" />
        <div className="absolute inset-0 dotgrid opacity-20" />
        <div
          className="absolute -right-24 -top-24 size-72 rounded-full blur-[90px] opacity-40"
          style={{ background: "radial-gradient(circle, #ff7a18 0%, transparent 70%)" }}
        />
        <div
          className="absolute -left-20 -bottom-24 size-64 rounded-full blur-[90px] opacity-30"
          style={{ background: "radial-gradient(circle, #7c5cff 0%, transparent 70%)" }}
        />

        {/* floating motes */}
        <span aria-hidden className="mote" style={{ left: "17%", top: "20%", width: 6, height: 6, background: "#ffb169", animationDelay: "0s" }} />
        <span aria-hidden className="mote" style={{ right: "28%", bottom: "22%", width: 8, height: 8, background: "#10b981", animationDelay: "1.1s" }} />
        <span aria-hidden className="mote" style={{ left: "58%", top: "10%", width: 5, height: 5, background: "#7c5cff", animationDelay: "2.3s" }} />
        <span aria-hidden className="mote" style={{ right: "9%", top: "44%", width: 4, height: 4, background: "#2f9bff", animationDelay: "3.2s" }} />

        <div className="relative p-6 md:p-8 grid gap-7 items-center xl:grid-cols-[auto_1fr_300px] text-white">
          {/* animated conic level-ring glow behind the ring */}
          <div className="relative inline-block justify-self-center">
            <span aria-hidden className="level-ring-glow" />
            <ProgressRing value={levelPercent} size={150} stroke={13}>
              <div>
                <p className="text-[30px] font-bold leading-none tabular-nums">
                  <CountUp value={levelPercent} />%
                </p>
                <p className="text-[11px] text-navy-300 mt-1">level {level.index}</p>
              </div>
            </ProgressRing>
          </div>

          <div className="min-w-0">
            <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-flame-400">
              Level {level.index} · Weeks {level.weeks[0]}–{level.weeks[1]} · {rankOf(user)}
            </p>
            <h2 className="text-[27px] font-bold mt-1.5 leading-tight">{level.title}</h2>
            <p className="text-[15px] text-navy-200 mt-1.5 max-w-xl">{level.subtitle}</p>

            <div className="mt-4 flex flex-wrap items-center gap-3 text-[13.5px]">
              <span className="inline-flex items-center gap-1.5 text-navy-200">
                <BookOpen size={15} className="text-flame-400" />
                {getLessonsByLevel(level.id).length} lessons
              </span>
              {quiz && (
                <span className="inline-flex items-center gap-1.5 text-navy-200">
                  <Target size={15} className="text-flame-400" /> {quiz.questionIds.length}{" "}
                  questions
                </span>
              )}
              <span className="inline-flex items-center gap-1.5 text-navy-200">
                <Trophy size={15} className="text-flame-400" /> {level.rank} badge
              </span>
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              <Button
                onClick={() => nav(`/app/learn/${lesson.id}`)}
                className="relative overflow-hidden"
              >
                Continue: {lesson.title.length > 34 ? `${lesson.title.slice(0, 34)}…` : lesson.title}
                <ArrowRight size={17} />
                <span className="btn-shimmer" aria-hidden />
              </Button>
              <Button
                variant="secondary"
                className="bg-white/10 border-white/20 text-white hover:bg-white/15"
                onClick={() => nav("/app/learn")}
              >
                Level overview
              </Button>
            </div>

            {/* Sage greets the hero once there is progress */}
            <div className="mt-5 hidden xl:flex items-center">
              <Mascot
                mood={progress > 0 ? "cheer" : "idle"}
                size={118}
                message={
                  progress > 0
                    ? `Level ${level.index} is ${levelPercent}% done — keep climbing!`
                    : "Let's open Level 1 — your first lesson awaits."
                }
              />
            </div>
          </div>

          {/* ---------------- level objectives rail ---------------- */}
          <div className="hidden xl:flex flex-col self-stretch rounded-2xl border border-white/12 bg-white/[0.06] p-4 backdrop-blur-sm">
            <div className="flex items-center justify-between mb-3">
              <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-flame-400">
                Level objectives
              </p>
              <span className="text-[11.5px] font-bold text-navy-200">
                {objectivesDone}/{objectivesTotal}
              </span>
            </div>
            <div className="space-y-1">
              {levelLessons.map((l, i) => {
                const done = user.progress.completedLessons.includes(l.id);
                const current =
                  !done && levelLessons.slice(0, i).every((x) => user.progress.completedLessons.includes(x.id));
                return (
                  <button
                    key={l.id}
                    onClick={() => nav(`/app/learn/${l.id}`)}
                    className="w-full flex items-center gap-2.5 rounded-xl px-2 py-1.5 text-left transition hover:bg-white/10"
                  >
                    <span
                      className={cx(
                        "grid place-items-center size-5 rounded-full shrink-0 border",
                        done
                          ? "bg-mint-500 border-mint-500 text-white"
                          : current
                            ? "border-flame-400 text-flame-400"
                            : "border-white/25 text-white/30",
                      )}
                    >
                      {done ? (
                        <Check size={11} strokeWidth={3.5} />
                      ) : (
                        <span className="size-1.5 rounded-full bg-current" />
                      )}
                    </span>
                    <span
                      className={cx(
                        "text-[12.5px] font-semibold truncate",
                        done
                          ? "text-navy-300 line-through decoration-white/25"
                          : current
                            ? "text-white"
                            : "text-navy-200",
                      )}
                    >
                      {l.title}
                    </span>
                    {current && (
                      <span className="ml-auto text-[10px] font-bold text-flame-400 shrink-0">NEXT</span>
                    )}
                  </button>
                );
              })}

              {quiz && (
                <button
                  onClick={() => nav(`/app/practice/quiz/${quiz.id}`)}
                  className="w-full flex items-center gap-2.5 rounded-xl px-2 py-1.5 text-left transition hover:bg-white/10"
                >
                  <span
                    className={cx(
                      "grid place-items-center size-5 rounded-full shrink-0 border",
                      quizPassed
                        ? "bg-mint-500 border-mint-500 text-white"
                        : quizStarted
                          ? "border-gold-400 text-gold-400"
                          : "border-white/25 text-white/30",
                    )}
                  >
                    {quizPassed ? <Check size={11} strokeWidth={3.5} /> : <Target size={11} />}
                  </span>
                  <span className="text-[12.5px] font-semibold text-navy-200 truncate">
                    {quiz.title}
                  </span>
                  <span className="ml-auto text-[10.5px] font-bold text-navy-300 shrink-0">
                    {quizPassed ? `${quizScore}%` : `${Math.round((quiz.passScore ?? 0.75) * 100)}% to pass`}
                  </span>
                </button>
              )}

              <div className="flex items-center gap-2.5 rounded-xl px-2 py-1.5">
                <span className="grid place-items-center size-5 rounded-full shrink-0 border border-white/25 text-white/30">
                  <FlaskConical size={11} />
                </span>
                <span className="text-[12.5px] font-semibold text-navy-200">
                  {levelLabsDone}/{levelLabs.length} story missions cleared
                </span>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* ---------------- stats ---------------- */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {[
          {
            icon: BookOpen,
            label: "Lessons done",
            tone: "sky",
            num: doneLessons,
            hint: `of ${TOTAL_LESSONS} · ${Math.round((doneLessons / TOTAL_LESSONS) * 100)}% of the programme`,
          },
          {
            icon: Target,
            label: "Quiz average",
            tone: "mint",
            num: quizValues.length ? avgQuiz : undefined,
            suffix: quizValues.length ? "%" : undefined,
            value: quizValues.length ? `${avgQuiz}%` : "—",
            hint: quizValues.length
              ? `across ${quizValues.length} checkpoint${quizValues.length > 1 ? "s" : ""}`
              : "No checkpoint attempted yet",
          },
          {
            icon: FlaskConical,
            label: "Labs completed",
            tone: "grape",
            num: user.progress.completedLabs.length,
            suffix: `/${LABS.length}`,
            hint: user.progress.completedLabs.length
              ? "story missions cleared"
              : "No mission submitted yet",
          },
          {
            icon: Trophy,
            label: "Certificates",
            tone: "gold",
            num: user.progress.certificates.length,
            suffix: "/6",
            hint: user.progress.certificates.length
              ? "one per level passed"
              : "Pass a checkpoint to earn one",
          },
        ].map((s) => (
          <Card
            key={s.label}
            interactive
            className="p-4 hover:-translate-y-0.5 transition-transform duration-300"
          >
            <div className="flex items-center gap-2.5">
              <span
                className={cx(
                  "grid place-items-center size-9 rounded-xl bg-gradient-to-br text-white shrink-0",
                  STAT_TILE[s.tone] ?? STAT_TILE.flame,
                )}
              >
                <s.icon size={17} />
              </span>
              <span className="text-[12px] font-semibold uppercase tracking-[0.08em] text-ink-mute leading-tight">
                {s.label}
              </span>
            </div>
            <p className="text-[26px] font-bold mt-3 leading-none tabular-nums">
              {"num" in s && s.num !== undefined ? <CountUp value={s.num} /> : s.value}
              {"suffix" in s ? s.suffix : ""}
            </p>
            <p className="text-[12px] text-ink-mute mt-2 leading-snug">{s.hint}</p>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-[1.6fr_1fr] gap-5">
        {/* ---------------- level map ---------------- */}
        <div>
          <Card className="p-5 md:p-6 mb-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[17.5px] font-bold">24-week map</h3>
              <Pill tone="navy">{progress}% complete</Pill>
            </div>

            <ProgressBar value={progress} size="md" className="mb-5" />

            <div className="space-y-2.5">
              {status.map((s, i) => {
                const isCurrent = s.level.id === level.id && !s.complete;
                return (
                  <motion.div
                    key={s.level.id}
                    initial={reduce ? false : { opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={
                      reduce
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 150, damping: 18, delay: 0.04 * i }
                    }
                  >
                    <button
                      onClick={() => nav("/app/learn")}
                      className={cx(
                        "w-full flex items-center gap-3.5 rounded-2xl border px-4 py-3 text-left transition-all duration-200",
                        s.complete
                          ? "border-mint-400/50 bg-mint-100/60 hover:shadow-card"
                          : isCurrent
                            ? "border-flame-300 bg-flame-50 hover:shadow-card"
                            : "border-line bg-white hover:border-navy-200 hover:shadow-card",
                      )}
                    >
                      <span className="relative shrink-0" style={{ width: 44, height: 44 }}>
                        {isCurrent && <span className="gem-pulse" aria-hidden />}
                        <BadgeMedallion
                          icon={BADGES.find((b) => b.id === s.level.badgeId)?.icon ?? "shield"}
                          colors={
                            RARITY_GRADIENT[
                              BADGES.find((b) => b.id === s.level.badgeId)?.rarity ?? "common"
                            ]
                          }
                          size={44}
                          locked={!s.complete && !isCurrent}
                        />
                      </span>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <p className="text-[14.5px] font-bold truncate">{s.level.title}</p>
                          {s.complete ? (
                            <span className="inline-flex items-center gap-1 rounded-full bg-mint-500 text-white text-[10.5px] font-bold px-2 py-0.5">
                              <Check size={10} strokeWidth={3} /> DONE
                            </span>
                          ) : isCurrent ? (
                            <span className="inline-flex items-center gap-1 rounded-full bg-flame-500 text-white text-[10.5px] font-bold px-2 py-0.5 tracking-wide">
                              <span className="flame-flicker">
                                <Flame size={10} />
                              </span>
                              CURRENT
                            </span>
                          ) : null}
                        </div>
                        <p className="text-[12.5px] text-ink-mute">
                          L{s.level.index} · Weeks {s.level.weeks[0]}–{s.level.weeks[1]} ·{" "}
                          {s.lessonsDone}/{s.lessonsTotal} lessons
                          {s.quiz ? ` · quiz ${s.quizBest ?? "—"}%` : ""}
                        </p>
                      </div>
                      <span
                        className={cx(
                          "text-[13px] font-bold shrink-0 tabular-nums",
                          s.complete
                            ? "text-mint-500"
                            : isCurrent
                              ? "text-flame-600"
                              : "text-ink-mute",
                        )}
                      >
                        {s.complete ? "100%" : `${s.percent}%`}
                      </span>
                    </button>
                  </motion.div>
                );
              })}
            </div>

            <div className="mt-4 pt-3.5 border-t border-line flex flex-wrap items-center gap-x-4 gap-y-2 text-[12px] text-ink-mute">
              <span className="inline-flex items-center gap-1.5">
                <span className="size-2 rounded-full bg-mint-500" /> Complete
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="size-2 rounded-full bg-flame-500" /> In progress
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="size-2 rounded-full bg-navy-200" /> Locked
              </span>
              <span className="ml-auto font-semibold text-ink-soft">
                Next reward: {level.rank} badge
              </span>
            </div>
          </Card>

          {/* practice shortcuts */}
          <div className="grid sm:grid-cols-3 gap-4">
            {quiz && (
              <GamePreviewCard
                key="quiz"
                kind="quiz"
                label="Checkpoint quiz"
                levelId={level.id}
                title={quiz.title}
                summary={`${quiz.questionIds.length} questions · ${Math.round(quiz.passScore * 100)}% to pass`}
                onClick={() => nav(`/app/practice/quiz/${quiz.id}`)}
              />
            )}
            {lab && (
              <GamePreviewCard
                key="lab"
                kind="lab"
                label="Lab"
                levelId={level.id}
                title={lab.title}
                summary={lab.summary}
                onClick={() => nav(`/app/practice/lab/${lab.id}`)}
              />
            )}
            {game && (
              <GamePreviewCard
                key="game"
                kind="game"
                label="Mini-game"
                levelId={level.id}
                title={game.title}
                summary={game.summary}
                onClick={() => nav(`/app/practice/game/${game.id}`)}
              />
            )}
          </div>
        </div>

        {/* ---------------- right column ---------------- */}
        <div className="space-y-5">
          {/* recent badges */}
          <Card className="p-5">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-[16.5px] font-bold">Latest badges</h3>
              <Link to="/app/badges" className="text-[13px] font-semibold text-flame-600 hover:underline">
                See all
              </Link>
            </div>
            {recentBadges.length ? (
              <div className="flex gap-3">
                {[0, 1, 2].map((slot) => {
                  const b = recentBadges[slot]
                    ? BADGES.find((x) => x.id === recentBadges[slot])
                    : undefined;
                  if (!b) {
                    return (
                      <div
                        key={`locked-${slot}`}
                        className="flex flex-col items-center gap-1.5 w-20 text-center"
                      >
                        <span className="grid place-items-center rounded-full border-2 border-dashed border-line text-ink-mute" style={{ width: 52, height: 52 }}>
                          <Lock size={17} />
                        </span>
                        <span className="text-[11.5px] font-semibold leading-tight text-ink-mute">
                          Locked
                        </span>
                      </div>
                    );
                  }
                  return (
                    <div key={b.id} className="flex flex-col items-center gap-1.5 w-20 text-center">
                      <BadgeMedallion icon={b.icon} colors={RARITY_GRADIENT[b.rarity]} size={52} />
                      <span className="text-[11.5px] font-semibold leading-tight">{b.name}</span>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <span className="grid place-items-center size-11 rounded-full border-2 border-dashed border-line text-ink-mute shrink-0">
                  <Lock size={16} />
                </span>
                <p className="text-[13.5px] text-ink-mute">
                  Finish your first lesson to mint a badge.
                </p>
              </div>
            )}
          </Card>

          {/* leaderboard preview */}
          <Card className="p-5">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-[16.5px] font-bold">Leaderboard</h3>
              <Link
                to="/app/leaderboard"
                className="text-[13px] font-semibold text-flame-600 hover:underline"
              >
                Full table
              </Link>
            </div>
            <div className="flex items-center gap-3 px-2.5 pb-1.5 text-[11px] font-bold uppercase tracking-[0.1em] text-ink-mute">
              <span className="w-5 text-center">#</span>
              <span className="flex-1">Player</span>
              <span>XP</span>
            </div>
            <div className="space-y-1.5">
              {top.map((u, i) => (
                <div
                  key={u.id}
                  className={cx(
                    "flex items-center gap-3 rounded-xl px-2.5 py-2",
                    u.id === user.id && "bg-flame-50 border border-flame-200",
                  )}
                >
                  <span
                    className={cx(
                      "w-5 text-center text-[13px] font-bold",
                      i === 0 ? "text-gold-500" : i === 1 ? "text-navy-400" : i === 2 ? "text-flame-500" : "text-ink-mute",
                    )}
                  >
                    {i + 1}
                  </span>
                  <Avatar name={u.name} color={u.avatarColor} size={26} />
                  <span className="text-[13.5px] font-semibold truncate flex-1">
                    {u.name}
                    {u.id === user.id && <span className="text-flame-600"> (you)</span>}
                  </span>
                  <span className="text-[13px] font-bold text-navy-600 tabular-nums">
                    {u.progress.xp.toLocaleString()}
                  </span>
                </div>
              ))}
              {myRank > 5 && (
                <div className="flex items-center gap-3 rounded-xl px-2.5 py-2 bg-flame-50 border border-flame-200">
                  <span className="w-5 text-center text-[13px] font-bold text-flame-600">
                    {myRank}
                  </span>
                  <Avatar name={user.name} color={user.avatarColor} size={26} />
                  <span className="text-[13.5px] font-semibold flex-1 truncate">(you)</span>
                  <span className="text-[13px] font-bold text-navy-600 tabular-nums">
                    {user.progress.xp.toLocaleString()}
                  </span>
                </div>
              )}
            </div>
          </Card>

          {/* activity */}
          <Card className="p-5">
            <h3 className="text-[16.5px] font-bold mb-3">Recent activity</h3>
            {user.activity.length ? (
              <div className="space-y-3">
                {user.activity.slice(0, 5).map((a, i) => (
                  <div key={i} className="flex gap-3">
                    <span
                      className={cx(
                        "mt-1 size-2 rounded-full shrink-0",
                        a.kind === "badge" || a.kind === "level"
                          ? "bg-flame-500"
                          : a.kind === "quiz"
                            ? "bg-sky-500"
                            : a.kind === "lab"
                              ? "bg-grape-500"
                              : "bg-navy-300",
                      )}
                    />
                    <div className="min-w-0">
                      <p className="text-[13.5px] text-ink-soft leading-snug">{a.text}</p>
                      <p className="text-[11.5px] text-ink-mute">{timeAgo(a.at)}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <span className="grid place-items-center size-10 rounded-full bg-navy-50 text-ink-mute shrink-0">
                  <Sparkles size={16} />
                </span>
                <p className="text-[13.5px] text-ink-mute">
                  Nothing yet — finish a lesson, quiz or lab and it shows up here.
                </p>
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
};
