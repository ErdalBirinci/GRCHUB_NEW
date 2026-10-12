import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type {
  Announcement,
  Badge,
  Certificate,
  Invoice,
  Lesson,
  Level,
  PlatformSettings,
  Progress,
  User,
} from "../types";
import { MONTHLY_PRICE, XP_RULES } from "../types";
import { getLessonsByLevel, LEVELS_ALL } from "../data/curriculum";
// Side-effect: applies persisted admin content overrides (mini-CMS) to the
// shared content objects before any view or lazy chunk reads them.
import "../data/contentOverrides";
import { QUIZZES, QUIZ_QUESTIONS } from "../data/quizBank";
import { LABS } from "../data/labs";
import { BADGES } from "../data/badges";
import {
  SEED_ANNOUNCEMENTS,
  SEED_CERTS,
  SEED_INVOICES,
  SEED_SETTINGS,
  SEED_USERS,
} from "../data/seed";
import { dayKey, yesterdayKey } from "../lib/format";
import { parseAppState } from "./schema";
import { storage, hydrateStorage } from "./persistence";

const STORAGE_KEY = "grchub.state.v1";
const DAY = 86_400_000;

/** Known quiz question ids — Smart review only ever queues real questions. */
const QUESTION_IDS = new Set(QUIZ_QUESTIONS.map((q) => q.id));

/* ------------------------------------------------------------
   State
   ------------------------------------------------------------ */

export interface AppState {
  users: User[];
  currentUserId: string | null;
  invoices: Invoice[];
  certificates: Certificate[];
  announcements: Announcement[];
  settings: PlatformSettings;
  certCounter: number;
}

const freshState = (): AppState => {
  const users = SEED_USERS();
  return {
    users,
    currentUserId: null,
    invoices: SEED_INVOICES(users),
    certificates: SEED_CERTS(users),
    announcements: SEED_ANNOUNCEMENTS(),
    settings: SEED_SETTINGS(),
    certCounter: 1,
  };
};

const loadState = (): AppState => {
  try {
    const raw = storage.read(STORAGE_KEY) ?? localStorage.getItem(STORAGE_KEY);
    if (!raw) return freshState();
    const parsed = parseAppState(raw);
    if (!parsed || parsed.users.length === 0) return freshState();
    return parsed;
  } catch {
    return freshState();
  }
};

/* ------------------------------------------------------------
   Result of a learning action — drives celebrations
   ------------------------------------------------------------ */

export interface ActionResult {
  xp: number;
  questBonus: number;
  earnedBadges: Badge[];
  levelCompleted: Level | null;
  certificate: Certificate | null;
  passed: boolean;
}

const result = (patch: Partial<ActionResult> = {}): ActionResult => ({
  xp: 0,
  questBonus: 0,
  earnedBadges: [],
  levelCompleted: null,
  certificate: null,
  passed: true,
  ...patch,
});

/* ------------------------------------------------------------
   Pure helpers
   ------------------------------------------------------------ */

export const isLevelComplete = (u: User, levelId: string): boolean => {
  const lessons = getLessonsByLevel(levelId);
  if (lessons.length === 0) return false;
  const allLessons = lessons.every((l) => u.progress.completedLessons.includes(l.id));
  const quiz = QUIZZES.find((q) => q.levelId === levelId);
  if (!quiz) return allLessons;
  const r = u.progress.quizResults[quiz.id];
  const quizOk = !!r && r.score / r.total >= quiz.passScore;
  return allLessons && quizOk;
};

const touchStreak = (p: Progress): Progress => {
  const today = dayKey();
  if (p.lastActiveDay === today) return p;
  const streak = p.lastActiveDay === yesterdayKey() ? p.streak + 1 : 1;
  return { ...p, streak, longestStreak: Math.max(p.longestStreak, streak), lastActiveDay: today };
};

/** Deep-enough clone so actions can mutate then commit synchronously. */
const clone = (state: AppState): AppState => ({
  ...state,
  users: state.users.map((u) => ({ ...u, progress: { ...u.progress } })),
  invoices: [...state.invoices],
  announcements: [...state.announcements],
  settings: { ...state.settings },
});

/* ------------------------------------------------------------
   Context
   ------------------------------------------------------------ */

interface StoreValue {
  state: AppState;
  user: User | null;
  isAdmin: boolean;
  /* auth */
  login: (email: string, password: string) => { ok: boolean; error?: string };
  signup: (name: string, email: string, password: string) => { ok: boolean; error?: string };
  logout: () => void;
  /* billing */
  subscribe: () => void;
  cancelSubscription: () => void;
  resumeSubscription: () => void;
  /* learning */
  completeLesson: (lesson: Lesson) => ActionResult;
  gradeQuiz: (
    quizId: string,
    correct: number,
    total: number,
    wrongQuestionIds?: string[],
  ) => ActionResult;
  submitLab: (labId: string, answers: Record<string, string>, storyComplete?: boolean) => ActionResult;
  recordGame: (gameId: string, correct: number, total: number) => ActionResult;
  /** Mark a library document as studied — +15 XP the first time. */
  markDocRead: (docId: string, docTitle: string) => ActionResult;
  /**
   * Smart review — self-grade one flashcard. Remembered cards advance on the
   * 1 → 3 → 7-day schedule (graduating after 3 correct reviews); forgotten
   * cards go back to +1 day with the streak reset. +XP_RULES.reviewCorrect
   * on a recall, 0 on a miss.
   */
  reviewResult: (questionId: string, remembered: boolean) => ActionResult;
  /* admin */
  updateUser: (id: string, patch: Partial<User>) => void;
  deleteUser: (id: string) => void;
  resetUserProgress: (id: string) => void;
  createAnnouncement: (a: Omit<Announcement, "id" | "createdAt">) => void;
  deleteAnnouncement: (id: string) => void;
  togglePinned: (id: string) => void;
  updateSettings: (patch: Partial<PlatformSettings>) => void;
  refundInvoice: (id: string) => void;
  resetDemo: () => void;
}

const StoreContext = createContext<StoreValue | null>(null);

/**
 * Dev-only shortcut for reviewers and screenshots: opening
 * `/?demo=learner` or `/?demo=admin` signs you in as the matching demo
 * account. Never compiled into the production build.
 */
const demoParam = import.meta.env.DEV
  ? new URLSearchParams(window.location.search).get("demo")
  : null;

const applyDemoSession = (s: AppState): AppState => {
  if (demoParam !== "learner" && demoParam !== "admin") return s;
  const email = demoParam === "admin" ? "admin@grchub.io" : "demo@grchub.io";
  const found = s.users.find((u) => u.email.toLowerCase() === email);
  if (!found || found.status === "suspended") return s;
  return { ...s, currentUserId: found.id };
};

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AppState>(() => applyDemoSession(loadState()));
  const ref = useRef(state);
  ref.current = state;

  useEffect(() => {
    storage.write(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  /* Remote backend hydration (no-op unless VITE_API_URL is set):
     a brand-new device adopts the server snapshot on first boot. */
  useEffect(() => {
    let alive = true;
    void (async () => {
      let hadLocal = true;
      try {
        hadLocal = !!localStorage.getItem(STORAGE_KEY);
      } catch {
        hadLocal = true;
      }
      await hydrateStorage([STORAGE_KEY]);
      if (!alive || hadLocal) return;
      const raw = storage.read(STORAGE_KEY);
      if (!raw) return;
      try {
        const parsed = parseAppState(raw);
        if (parsed && parsed.users.length > 0) {
          const adopted = applyDemoSession(parsed);
          ref.current = adopted;
          setState(adopted);
        }
      } catch {
        /* malformed snapshot — keep the local state */
      }
    })();
    return () => {
      alive = false;
    };
  }, []);

  /** Synchronous commit: mutate a draft, publish it, return the result. */
  const commit = useCallback(
    (fn: (draft: AppState, out: ActionResult) => void): ActionResult => {
      const draft = clone(ref.current);
      const out = result();
      fn(draft, out);
      ref.current = draft;
      setState(draft);
      return out;
    },
    [],
  );

  const user = useMemo(
    () => state.users.find((u) => u.id === state.currentUserId) ?? null,
    [state.users, state.currentUserId],
  );

  /* ---------------- shared learning mutation ---------------- */

  const learn = useCallback(
    (
      draft: AppState,
      out: ActionResult,
      opts: {
        xp: number;
        kind: "lesson" | "quiz" | "lab" | "game" | "level" | "library" | "review";
        text: string;
        mutate?: (p: Progress) => Progress;
      },
    ) => {
      const idx = draft.users.findIndex((u) => u.id === draft.currentUserId);
      if (idx < 0) return;
      const u = draft.users[idx];

      let p = touchStreak(u.progress);
      if (opts.mutate) p = opts.mutate(p);

      let questBonus = 0;
      if (!p.dailyQuestDone && draft.settings.dailyQuestEnabled && opts.xp > 0) {
        p = { ...p, dailyQuestDone: true };
        questBonus = XP_RULES.dailyQuest;
      }

      p = { ...p, xp: p.xp + opts.xp + questBonus };

      const activity: User["activity"] = [
        { at: Date.now(), kind: opts.kind, text: opts.text },
        ...u.activity,
      ].slice(0, 40);

      let updated: User = { ...u, progress: p, activity, lastActiveAt: Date.now() };
      draft.users[idx] = updated;

      /* ---- badge checks ---- */
      const earned: Badge[] = [];
      const grant = (id: string) => {
        const b = BADGES.find((x) => x.id === id);
        if (b && !p.badges.includes(id)) {
          p = { ...p, badges: [...p.badges, id] };
          earned.push(b);
          activity.unshift({ at: Date.now(), kind: "badge", text: `Earned the “${b.name}” badge` });
          updated = { ...updated, progress: p, activity };
          draft.users[idx] = updated;
        }
      };

      if (p.completedLessons.length >= 1) grant("badge-first-lesson");
      if (p.streak >= 7) grant("badge-streak-7");
      if (p.completedLabs.length >= 1) grant("badge-lab-1");
      if (Object.keys(p.playedGames).length >= 1) grant("badge-game-1");
      if (LABS.length > 0 && p.completedLabs.length >= LABS.length) grant("badge-all-labs");

      /* ---- level completion ---- */
      let completedLevel: Level | null = null;
      let cert: Certificate | null = null;
      for (const level of LEVELS_ALL) {
        if (p.badges.includes(level.badgeId)) continue;
        if (!isLevelComplete(updated, level.id)) continue;

        const quiz = QUIZZES.find((q) => q.levelId === level.id);
        const r = quiz ? p.quizResults[quiz.id] : undefined;
        const score = r ? Math.round((r.score / r.total) * 100) : 100;

        draft.certCounter += 1;
        cert = {
          id: `cert-${updated.id}-${level.id}`,
          certNo: `GRCH-${new Date().getFullYear()}-L${level.index}-${String(
            draft.certCounter,
          ).padStart(4, "0")}`,
          levelId: level.id,
          title: level.rank,
          holderId: updated.id,
          holderName: updated.name,
          issuedAt: Date.now(),
          finalScore: score,
        };
        p = {
          ...p,
          xp: p.xp + XP_RULES.levelComplete,
          certificates: [...p.certificates, cert.id],
        };
        draft.certificates = [cert, ...draft.certificates];
        grant(level.badgeId);
        activity.unshift({
          at: Date.now(),
          kind: "level",
          text: `Reached rank: ${level.rank}`,
        });
        completedLevel = level;
        updated = { ...updated, progress: p, activity };
        draft.users[idx] = updated;
      }

      draft.users[idx] = { ...updated, progress: p, activity };
      out.xp = opts.xp + questBonus;
      out.questBonus = questBonus;
      out.earnedBadges = earned;
      out.levelCompleted = completedLevel;
      out.certificate = cert;
    },
    [],
  );

  /* ---------------- auth ---------------- */

  const login: StoreValue["login"] = (email, password) => {
    const found = ref.current.users.find(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase(),
    );
    if (!found) return { ok: false, error: "No account found for that email address." };
    if (found.password !== password) return { ok: false, error: "Incorrect password. Try again." };
    if (found.status === "suspended")
      return { ok: false, error: "This account has been suspended. Contact support." };
    commit((draft) => {
      draft.currentUserId = found.id;
      draft.users = draft.users.map((u) =>
        u.id === found.id ? { ...u, lastActiveAt: Date.now() } : u,
      );
    });
    return { ok: true };
  };

  const signup: StoreValue["signup"] = (name, email, password) => {
    const clean = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean))
      return { ok: false, error: "Enter a valid email address." };
    if (password.length < 6)
      return { ok: false, error: "Password must be at least 6 characters." };
    if (ref.current.users.some((u) => u.email.toLowerCase() === clean))
      return { ok: false, error: "An account with that email already exists." };

    const newUser: User = {
      id: `u-${Date.now().toString(36)}`,
      name: name.trim() || "New Learner",
      email: clean,
      password,
      role: "learner",
      status: "trial",
      country: "—",
      joinedAt: Date.now(),
      lastActiveAt: Date.now(),
      avatarColor: "flame",
      notes: "",
      plan: "none",
      monthlyPrice: MONTHLY_PRICE,
      subscriptionStartedAt: null,
      renewsAt: null,
      cancelAtPeriodEnd: false,
      progress: {
        xp: 0,
        streak: 0,
        longestStreak: 0,
        lastActiveDay: "",
        completedLessons: [],
        quizResults: {},
        completedLabs: [],
        playedGames: {},
        badges: [],
        certificates: [],
        readDocs: [],
        reviewQueue: {},
        dailyQuestDone: false,
        goalXpPerDay: 120,
      },
      activity: [{ at: Date.now(), kind: "auth", text: "Created a GRCHub account" }],
    };
    commit((draft) => {
      draft.users = [newUser, ...draft.users];
      draft.currentUserId = newUser.id;
    });
    return { ok: true };
  };

  const logout = () => commit((draft) => void (draft.currentUserId = null));

  /* ---------------- billing ---------------- */

  const subscribe = () =>
    commit((draft) => {
      const u = draft.users.find((x) => x.id === draft.currentUserId);
      if (!u) return;
      const start = Date.now();
      draft.invoices = [
        {
          id: `INV-${String(draft.invoices.length + 1).padStart(5, "0")}`,
          userId: u.id,
          date: start,
          amount: draft.settings.monthlyPrice,
          currency: "EUR",
          status: "paid",
          description: "GRCHub Monthly Membership",
        },
        ...draft.invoices,
      ];
      draft.users = draft.users.map((x) =>
        x.id === u.id
          ? {
              ...x,
              status: "active",
              plan: "monthly",
              subscriptionStartedAt: start,
              renewsAt: start + 30 * DAY,
              cancelAtPeriodEnd: false,
              activity: [
                {
                  at: start,
                  kind: "billing" as const,
                  text: `Subscribed to GRCHub Monthly (${draft.settings.monthlyPrice.toFixed(2)} ${draft.settings.currency})`,
                },
                ...x.activity,
              ].slice(0, 40),
            }
          : x,
      );
    });

  const cancelSubscription = () =>
    commit((draft) => {
      draft.users = draft.users.map((x) =>
        x.id === draft.currentUserId
          ? {
              ...x,
              cancelAtPeriodEnd: true,
              activity: [
                { at: Date.now(), kind: "billing" as const, text: "Cancelled subscription at period end" },
                ...x.activity,
              ].slice(0, 40),
            }
          : x,
      );
    });

  const resumeSubscription = () =>
    commit((draft) => {
      draft.users = draft.users.map((x) =>
        x.id === draft.currentUserId
          ? {
              ...x,
              cancelAtPeriodEnd: false,
              renewsAt: Date.now() + 30 * DAY,
              activity: [
                { at: Date.now(), kind: "billing" as const, text: "Reactivated subscription" },
                ...x.activity,
              ].slice(0, 40),
            }
          : x,
      );
    });

  /* ---------------- learning ---------------- */

  const completeLesson: StoreValue["completeLesson"] = (lesson) =>
    commit((draft, out) =>
      learn(draft, out, {
        xp: lesson.xp,
        kind: "lesson",
        text: `Completed “${lesson.title}”`,
        mutate: (p) =>
          p.completedLessons.includes(lesson.id)
            ? p
            : { ...p, completedLessons: [...p.completedLessons, lesson.id] },
      }),
    );

  const gradeQuiz: StoreValue["gradeQuiz"] = (quizId, correct, total, wrongQuestionIds) => {
    const quiz = QUIZZES.find((q) => q.id === quizId);
    const passed = quiz ? correct / total >= quiz.passScore : false;
    const perfect = total > 0 && correct === total;
    const baseXp = correct * XP_RULES.quizCorrect + (perfect ? XP_RULES.quizPerfectBonus : 0);
    // Smart review: queue every missed question for a +1 day re-test.
    const wrongIds = [...new Set(wrongQuestionIds ?? [])].filter((id) => QUESTION_IDS.has(id));

    const out = commit((draft, o) => {
      learn(draft, o, {
        xp: baseXp,
        kind: "quiz",
        text: `Scored ${correct}/${total} on ${quiz?.title ?? "a checkpoint"}`,
        mutate: (p) => {
          let reviewQueue = p.reviewQueue;
          if (wrongIds.length > 0) {
            const now = Date.now();
            const queue = { ...(reviewQueue ?? {}) };
            for (const questionId of wrongIds) {
              const prev = queue[questionId];
              queue[questionId] = {
                questionId,
                quizId,
                wrongCount: (prev?.wrongCount ?? 0) + 1,
                streak: 0,
                dueAt: now + DAY,
                lastReviewedAt: prev?.lastReviewedAt,
              };
            }
            reviewQueue = queue;
          }
          return {
            ...p,
            quizResults: { ...p.quizResults, [quizId]: { score: correct, total, at: Date.now() } },
            reviewQueue: reviewQueue ?? {},
          };
        },
      });
      if (perfect && !o.earnedBadges.some((b) => b.id === "badge-perfect")) {
        const idx = draft.users.findIndex((u) => u.id === draft.currentUserId);
        const u = draft.users[idx];
        if (idx >= 0 && u && !u.progress.badges.includes("badge-perfect")) {
          const b = BADGES.find((x) => x.id === "badge-perfect");
          if (b) {
            u.progress = { ...u.progress, badges: [...u.progress.badges, "badge-perfect"] };
            u.activity = [
              { at: Date.now(), kind: "badge" as const, text: `Earned the “${b.name}” badge` },
              ...u.activity,
            ].slice(0, 40);
            o.earnedBadges = [...o.earnedBadges, b];
          }
        }
      }
    });
    return { ...out, passed };
  };

  const submitLab: StoreValue["submitLab"] = (labId, answers, storyComplete = false) => {
    const lab = LABS.find((l) => l.id === labId);
    const answered = lab
      ? lab.steps.filter((s) => (answers[s.id] ?? "").trim().length > 0).length
      : 0;
    const passed = !!lab && (storyComplete || answered >= Math.ceil(lab.steps.length * 0.6));
    const xp = passed ? (lab?.xp ?? 0) : Math.round((lab?.xp ?? 0) * 0.3);

    const out = commit((draft, o) =>
      learn(draft, o, {
        xp,
        kind: "lab",
        text: storyComplete
          ? `Cleared the story mission “${lab?.title ?? "lab"}”`
          : `Submitted “${lab?.title ?? "lab"}” — ${answered}/${lab?.steps.length ?? 0} steps`,
        mutate: (p) =>
          !passed || p.completedLabs.includes(labId)
            ? p
            : { ...p, completedLabs: [...p.completedLabs, labId] },
      }),
    );
    return { ...out, passed };
  };

  const recordGame: StoreValue["recordGame"] = (gameId, correct, total) => {
    const passed = total > 0 && correct / total >= 0.7;
    const xp = passed ? XP_RULES.gameWin : Math.round(XP_RULES.gameWin * 0.4);

    const out = commit((draft, o) =>
      learn(draft, o, {
        xp,
        kind: "game",
        text: `Played a mini-game — ${correct}/${total}`,
        mutate: (p) => {
          const prev = p.playedGames[gameId];
          return {
            ...p,
            playedGames: {
              ...p.playedGames,
              [gameId]: {
                bestScore: Math.max(prev?.bestScore ?? 0, correct),
                plays: (prev?.plays ?? 0) + 1,
                at: Date.now(),
              },
            },
          };
        },
      }),
    );
    return { ...out, passed };
  };

  const markDocRead: StoreValue["markDocRead"] = (docId, docTitle) =>
    commit((draft, out) => {
      const already = draft.users
        .find((u) => u.id === draft.currentUserId)
        ?.progress.readDocs.includes(docId);
      if (already) return; // one-time XP per document
      learn(draft, out, {
        xp: XP_RULES.docRead,
        kind: "library",
        text: `Studied “${docTitle}” in the Library`,
        mutate: (p) => ({ ...p, readDocs: [...p.readDocs, docId] }),
      });
    });

  /* ---------------- smart review (spaced repetition) ---------------- */

  /**
   * Self-grade one Smart review flashcard.
   *
   * Remembered → streak + 1: streak 1 reschedules +3 days, streak 2 +7 days,
   * streak ≥ 3 removes the card from the queue (graduated). Forgot → the card
   * returns tomorrow (+1 day), wrongCount + 1 and the streak resets.
   * Recall pays `XP_RULES.reviewCorrect`; a miss pays 0.
   */
  const reviewResult: StoreValue["reviewResult"] = (questionId, remembered) => {
    const question = QUIZ_QUESTIONS.find((q) => q.id === questionId);
    const label = question ? `“${question.topic}”` : "a card";

    return commit((draft, out) => {
      learn(draft, out, {
        xp: remembered ? XP_RULES.reviewCorrect : 0,
        kind: "review",
        text: remembered
          ? `Recalled ${label} in Smart review`
          : `Forgot ${label} in Smart review — back tomorrow`,
        mutate: (p) => {
          const prev = (p.reviewQueue ?? {})[questionId];
          if (!prev) return p; // not queued (already graduated) — nothing to schedule
          const queue = { ...(p.reviewQueue ?? {}) };
          const now = Date.now();
          if (remembered) {
            const streak = prev.streak + 1;
            if (streak >= 3) {
              delete queue[questionId]; // graduated — it sticks now
            } else {
              queue[questionId] = {
                ...prev,
                streak,
                dueAt: now + (streak === 1 ? 3 * DAY : 7 * DAY),
                lastReviewedAt: now,
              };
            }
          } else {
            queue[questionId] = {
              ...prev,
              wrongCount: prev.wrongCount + 1,
              streak: 0,
              dueAt: now + DAY,
              lastReviewedAt: now,
            };
          }
          return { ...p, reviewQueue: queue };
        },
      });
    });
  };

  /* ---------------- admin ---------------- */

  const updateUser: StoreValue["updateUser"] = (id, patch) =>
    commit((draft) => {
      draft.users = draft.users.map((u) => (u.id === id ? { ...u, ...patch } : u));
    });

  const deleteUser: StoreValue["deleteUser"] = (id) =>
    commit((draft) => {
      draft.users = draft.users.filter((u) => u.id !== id);
      draft.invoices = draft.invoices.filter((i) => i.userId !== id);
      if (draft.currentUserId === id) draft.currentUserId = null;
    });

  const resetUserProgress: StoreValue["resetUserProgress"] = (id) =>
    commit((draft) => {
      draft.users = draft.users.map((u) =>
        u.id === id
          ? {
              ...u,
              progress: {
                ...u.progress,
                xp: 0,
                streak: 0,
                completedLessons: [],
                quizResults: {},
                completedLabs: [],
                playedGames: {},
                badges: [],
                certificates: [],
                reviewQueue: {},
              },
            }
          : u,
      );
    });

  const createAnnouncement: StoreValue["createAnnouncement"] = (a) =>
    commit((draft) => {
      draft.announcements = [
        { ...a, id: `an-${Date.now().toString(36)}`, createdAt: Date.now() },
        ...draft.announcements,
      ];
    });

  const deleteAnnouncement: StoreValue["deleteAnnouncement"] = (id) =>
    commit((draft) => {
      draft.announcements = draft.announcements.filter((a) => a.id !== id);
    });

  const togglePinned: StoreValue["togglePinned"] = (id) =>
    commit((draft) => {
      draft.announcements = draft.announcements.map((a) =>
        a.id === id ? { ...a, pinned: !a.pinned } : a,
      );
    });

  const updateSettings: StoreValue["updateSettings"] = (patch) =>
    commit((draft) => {
      draft.settings = { ...draft.settings, ...patch };
    });

  const refundInvoice: StoreValue["refundInvoice"] = (id) =>
    commit((draft) => {
      draft.invoices = draft.invoices.map((i) =>
        i.id === id && i.status === "paid" ? { ...i, status: "refunded" } : i,
      );
    });

  const resetDemo = () => {
    storage.clear(STORAGE_KEY);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
    const fresh = freshState();
    ref.current = fresh;
    setState(fresh);
  };

  const value: StoreValue = {
    state,
    user,
    isAdmin: user?.role === "admin",
    login,
    signup,
    logout,
    subscribe,
    cancelSubscription,
    resumeSubscription,
    completeLesson,
    gradeQuiz,
    submitLab,
    recordGame,
    markDocRead,
    reviewResult,
    updateUser,
    deleteUser,
    resetUserProgress,
    createAnnouncement,
    deleteAnnouncement,
    togglePinned,
    updateSettings,
    refundInvoice,
    resetDemo,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
};

export const useStore = (): StoreValue => {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside <StoreProvider>");
  return ctx;
};
