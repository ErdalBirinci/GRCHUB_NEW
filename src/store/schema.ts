/**
 * Persistence schema — every snapshot read from storage passes through
 * this guard before the store adopts it.
 *
 * Why: the previous loader only caught malformed JSON; a *valid JSON*
 * save with a stale or partial shape (a missing progress field, a
 * half-written record, hand-edited devtools data) still reached the
 * app as `AppState` and could crash a view or silently corrupt XP,
 * streaks or SRS queues. Each field below catches to its seed default,
 * which also replaces the hand-rolled forward migrations (readDocs,
 * reviewQueue) with one declarative pass.
 *
 * zod v4: `z.number()` rejects NaN/Infinity by default and `.catch()`
 * provides the fallback for anything absent or mistyped.
 */

import { z } from "zod";
import type {
  Announcement,
  Certificate,
  Invoice,
  Progress,
  User,
} from "../types";
import type { AppState } from "./StoreContext";

/* ---------------- leaf records ---------------- */

const quizResultSchema = z.object({
  score: z.number().catch(0),
  total: z.number().catch(0),
  at: z.number().catch(0),
});

const gamePlaySchema = z.object({
  bestScore: z.number().catch(0),
  plays: z.number().catch(0),
  at: z.number().catch(0),
});

const reviewItemSchema = z.object({
  questionId: z.string().catch(""),
  quizId: z.string().catch(""),
  wrongCount: z.number().catch(0),
  streak: z.number().catch(0),
  dueAt: z.number().catch(0),
  lastReviewedAt: z.number().optional(),
});

const activitySchema = z.object({
  at: z.number().catch(0),
  kind: z
    .enum([
      "lesson",
      "quiz",
      "lab",
      "game",
      "badge",
      "level",
      "billing",
      "auth",
      "system",
      "library",
      "review",
    ])
    .catch("system"),
  text: z.string().catch(""),
});

/* ---------------- progress ---------------- */

const progressSchema = z.object({
  xp: z.number().catch(0),
  streak: z.number().catch(0),
  longestStreak: z.number().catch(0),
  lastActiveDay: z.string().catch(""),
  completedLessons: z.array(z.string()).catch([]),
  quizResults: z.record(z.string(), quizResultSchema).catch({}),
  completedLabs: z.array(z.string()).catch([]),
  playedGames: z.record(z.string(), gamePlaySchema).catch({}),
  badges: z.array(z.string()).catch([]),
  certificates: z.array(z.string()).catch([]),
  readDocs: z.array(z.string()).catch([]),
  reviewQueue: z.record(z.string(), reviewItemSchema).catch({}),
  dailyQuestDone: z.boolean().catch(false),
  goalXpPerDay: z.number().catch(25),
});

/* ---------------- entities ---------------- */

const userSchema = z.object({
  id: z.string().catch(""),
  name: z.string().catch("Learner"),
  email: z.string().catch(""),
  password: z.string().catch(""),
  role: z.enum(["learner", "admin"]).catch("learner"),
  status: z
    .enum(["active", "trial", "past_due", "cancelled", "suspended"])
    .catch("active"),
  country: z.string().catch("—"),
  joinedAt: z.number().catch(0),
  lastActiveAt: z.number().catch(0),
  avatarColor: z.string().catch("navy"),
  notes: z.string().catch(""),
  plan: z.enum(["monthly", "none"]).catch("none"),
  monthlyPrice: z.number().catch(0),
  subscriptionStartedAt: z.number().nullable().catch(null),
  renewsAt: z.number().nullable().catch(null),
  cancelAtPeriodEnd: z.boolean().catch(false),
  progress: progressSchema.catch({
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
    goalXpPerDay: 25,
  }),
  activity: z.array(activitySchema).catch([]),
});

const invoiceSchema = z.object({
  id: z.string().catch(""),
  userId: z.string().catch(""),
  date: z.number().catch(0),
  amount: z.number().catch(0),
  currency: z.enum(["EUR"]).catch("EUR"),
  status: z.enum(["paid", "refunded", "failed"]).catch("paid"),
  description: z.string().catch(""),
});

const certificateSchema = z.object({
  id: z.string().catch(""),
  certNo: z.string().catch(""),
  levelId: z.string().catch(""),
  title: z.string().catch(""),
  holderId: z.string().catch(""),
  holderName: z.string().catch(""),
  issuedAt: z.number().catch(0),
  finalScore: z.number().catch(0),
});

const announcementSchema = z.object({
  id: z.string().catch(""),
  title: z.string().catch(""),
  body: z.string().catch(""),
  createdAt: z.number().catch(0),
  audience: z.enum(["all", "active", "trial"]).catch("all"),
  pinned: z.boolean().catch(false),
});

const settingsSchema = z.object({
  monthlyPrice: z.number().catch(49.99),
  currency: z.string().catch("EUR"),
  trialDays: z.number().catch(7),
  platformName: z.string().catch("GRCHub"),
  tagline: z.string().catch(""),
  supportEmail: z.string().catch("support@grchub.io"),
  maintenanceMode: z.boolean().catch(false),
  leaderboardEnabled: z.boolean().catch(true),
  dailyQuestEnabled: z.boolean().catch(true),
});

/* ---------------- root ---------------- */

const appStateSchema = z.object({
  users: z.array(userSchema).catch([]),
  currentUserId: z.string().nullable().catch(null),
  invoices: z.array(invoiceSchema).catch([]),
  certificates: z.array(certificateSchema).catch([]),
  announcements: z.array(announcementSchema).catch([]),
  settings: settingsSchema.catch({
    monthlyPrice: 49.99,
    currency: "EUR",
    trialDays: 7,
    platformName: "GRCHub",
    tagline: "",
    supportEmail: "support@grchub.io",
    maintenanceMode: false,
    leaderboardEnabled: true,
    dailyQuestEnabled: true,
  }),
  certCounter: z.number().catch(1),
});

/**
 * Parse a persisted snapshot. Returns a fully-shaped AppState, or
 * `null` when the payload is not usable at all (caller falls back to
 * a fresh seed). Shapes are repaired field-by-field, never rejected
 * wholesale, so a decade-old or hand-edited save stays loadable.
 */
export const parseAppState = (raw: string): AppState | null => {
  let json: unknown;
  try {
    json = JSON.parse(raw);
  } catch {
    return null;
  }
  const parsed = appStateSchema.safeParse(json);
  if (!parsed.success) return null;

  const data = parsed.data;
  return {
    users: data.users as unknown as User[],
    currentUserId: data.currentUserId,
    invoices: data.invoices as unknown as Invoice[],
    certificates: data.certificates as unknown as Certificate[],
    announcements: data.announcements as unknown as Announcement[],
    settings: data.settings,
    certCounter: data.certCounter,
  } satisfies AppState;
};

export type { Progress };
