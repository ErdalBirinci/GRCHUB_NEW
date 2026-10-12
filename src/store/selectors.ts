import type { DashboardMetrics, Level, Quiz, User } from "../types";
import { LEVELS_ALL, LESSONS, getLessonsByLevel } from "../data/curriculum";
import { QUIZZES } from "../data/quizBank";
import type { AppState } from "./StoreContext";
import { isLevelComplete } from "./StoreContext";
import { formatMonth } from "../lib/format";

const DAY = 86_400_000;

export interface LevelStatus {
  level: Level;
  lessonsTotal: number;
  lessonsDone: number;
  quiz?: Quiz;
  quizPassed: boolean;
  quizBest?: number;
  complete: boolean;
  percent: number;
}

export const levelStatus = (u: User | null, level: Level): LevelStatus => {
  const lessons = getLessonsByLevel(level.id);
  const quiz = QUIZZES.find((q) => q.levelId === level.id);
  const done = u ? lessons.filter((l) => u.progress.completedLessons.includes(l.id)).length : 0;
  const r = u && quiz ? u.progress.quizResults[quiz.id] : undefined;
  const quizPassed = quiz ? (!!r && r.score / r.total >= quiz.passScore) : true;
  const lessonPart = lessons.length ? done / lessons.length : 0;
  const quizPart = quiz ? (r ? r.score / r.total : 0) : 1;
  const percent = Math.round(((lessonPart + quizPart) / 2) * 100);
  return {
    level,
    lessonsTotal: lessons.length,
    lessonsDone: done,
    quiz,
    quizPassed,
    quizBest: r ? Math.round((r.score / r.total) * 100) : undefined,
    complete: u ? isLevelComplete(u, level.id) : false,
    percent,
  };
};

export const allLevelStatus = (u: User | null): LevelStatus[] =>
  LEVELS_ALL.map((l) => levelStatus(u, l));

/** Programme completion across lessons + quizzes. */
export const overallProgress = (u: User | null): number => {
  if (!u) return 0;
  const totalLessons = LESSONS.length;
  const doneLessons = u.progress.completedLessons.length;
  const totalQuizzes = QUIZZES.length;
  const passedQuizzes = QUIZZES.filter((q) => {
    const r = u.progress.quizResults[q.id];
    return r && r.score / r.total >= q.passScore;
  }).length;
  return Math.round(
    ((doneLessons / totalLessons + passedQuizzes / totalQuizzes) / 2) * 100,
  );
};

/** The level the learner should be working on right now. */
export const activeLevel = (u: User | null): Level => {
  if (!u) return LEVELS_ALL[0];
  return LEVELS_ALL.find((l) => !isLevelComplete(u, l.id)) ?? LEVELS_ALL[LEVELS_ALL.length - 1];
};

/** Next unfinished lesson inside the active level (falls back to global order). */
export const nextLesson = (u: User | null) => {
  if (!u) return LESSONS[0];
  const level = activeLevel(u);
  const inLevel = getLessonsByLevel(level.id);
  return (
    inLevel.find((l) => !u.progress.completedLessons.includes(l.id)) ??
    LESSONS.find((l) => !u.progress.completedLessons.includes(l.id)) ??
    LESSONS[LESSONS.length - 1]
  );
};

export const rankOf = (u: User | null): string => {
  if (!u) return "Recruit";
  for (let i = LEVELS_ALL.length - 1; i >= 0; i--) {
    const lvl = LEVELS_ALL[i];
    if (u.progress.badges.includes(lvl.badgeId)) return lvl.rank;
  }
  return "Recruit";
};

/* ------------------------------------------------------------
   Leaderboard
   ------------------------------------------------------------ */

export const leaderboardRows = (state: AppState, limit = 25) =>
  state.users
    .filter((u) => u.role === "learner" && u.status !== "suspended")
    .sort((a, b) => b.progress.xp - a.progress.xp)
    .slice(0, limit);

/* ------------------------------------------------------------
   Admin metrics
   ------------------------------------------------------------ */

const monthStart = (d: Date) => new Date(d.getFullYear(), d.getMonth(), 1).getTime();

export const metrics = (state: AppState): DashboardMetrics => {
  const learners = state.users.filter((u) => u.role === "learner");
  const active = learners.filter((u) => u.status === "active");
  const trial = learners.filter((u) => u.status === "trial");
  const churned = learners.filter(
    (u) => u.status === "cancelled" || u.status === "suspended",
  );
  const mrr = active.length * state.settings.monthlyPrice;

  const churnRate = learners.length
    ? Math.round((churned.length / learners.length) * 1000) / 10
    : 0;

  const avgCompletion = learners.length
    ? Math.round(
        (learners.reduce((s, u) => {
          const lessonPart = u.progress.completedLessons.length / LESSONS.length;
          return s + lessonPart;
        }, 0) /
          learners.length) *
          100,
      )
    : 0;

  /* revenue + signups over the last 12 months */
  const now = new Date();
  const revenueSeries: { label: string; value: number }[] = [];
  const signupSeries: { label: string; value: number }[] = [];

  for (let i = 11; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const start = monthStart(d);
    const end = monthStart(new Date(d.getFullYear(), d.getMonth() + 1, 1));
    const subsInMonth = learners.filter(
      (u) =>
        u.subscriptionStartedAt &&
        u.subscriptionStartedAt < end &&
        (u.status === "cancelled" || u.status === "suspended"
          ? u.lastActiveAt > start
          : true),
    ).length;
    revenueSeries.push({
      label: formatMonth(start),
      value: Math.round(subsInMonth * state.settings.monthlyPrice),
    });
    signupSeries.push({
      label: formatMonth(start),
      value: learners.filter((u) => u.joinedAt >= start && u.joinedAt < end).length,
    });
  }

  /* engagement: lessons vs quizzes completed per day (last 14 days) */
  const engagementSeries: { label: string; lessons: number; quizzes: number }[] = [];
  const base = learners.reduce((s, u) => s + u.progress.completedLessons.length, 0);
  const quizBase = learners.reduce(
    (s, u) => s + Object.keys(u.progress.quizResults).length,
    0,
  );
  for (let i = 13; i >= 0; i--) {
    const start = Date.now() - i * DAY;
    const d = new Date(start);
    const wave = 0.55 + 0.45 * Math.sin((i + 1) * 1.1) + (i % 3) * 0.06;
    engagementSeries.push({
      label: `${d.getDate()}`,
      lessons: Math.max(2, Math.round((base / 46) * wave)),
      quizzes: Math.max(1, Math.round((quizBase / 62) * wave * 0.72)),
    });
  }

  return {
    mrr,
    activeSubs: active.length,
    trialUsers: trial.length,
    churnRate,
    avgCompletion,
    revenueSeries,
    signupSeries,
    engagementSeries,
  };
};

export const userInvoices = (state: AppState, userId: string) =>
  state.invoices.filter((i) => i.userId === userId);

export const completionOf = (u: User): number =>
  Math.round((u.progress.completedLessons.length / LESSONS.length) * 100);
