import type {
  Announcement,
  Certificate,
  Invoice,
  PlatformSettings,
  Progress,
  User,
} from "../types";
import { MONTHLY_PRICE } from "../types";
import { LEVELS_ALL as LEVELS, LESSONS } from "./curriculum";
import { QUIZZES } from "./quizBank";
import { LABS } from "./labs";
import { BADGES } from "./badges";

/* ------------------------------------------------------------
   Deterministic PRNG so the demo dataset is stable
   ------------------------------------------------------------ */
const mulberry32 = (seed: number) => () => {
  seed |= 0;
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const pick = <T>(rnd: () => number, arr: T[]): T =>
  arr[Math.floor(rnd() * arr.length)];

const DAY = 86_400_000;

const FIRST = [
  "Alex","Maya","Noah","Sofia","Liam","Emma","Yusuf","Elif","Marco","Lucia",
  "Jonas","Ines","Priya","Rahul","Chloe","Tomas","Nadia","Omar","Grace","Felix",
  "Hannah","Diego","Aiko","Samir","Lena","Victor","Iris","Karim","Julia","Andre",
  "Mei","Paul","Sara","Ken","Ana","Piotr","Zoe","Hugo","Nina","Tariq",
  "Elena","Ben","Leila","Ryan","Clara","Mikael","Amara","Joao","Rosa","Daniel",
];
const LAST = [
  "Rivera","Novak","Okafor","Weber","Silva","Haddad","Lindqvist","Moreau","Keller","Costa",
  "Bergman","Fischer","Petrov","Chowdhury","Alvarez","Osei","Tanaka","Dubois","Kowalski","Marino",
  "Fernandez","Bauer","Andersen","Rossi","Mendes","Sokolov","Iqbal","Vargas","Larsen","Hoffman",
  "Duarte","Yilmaz","Schneider","Bakker","Krause","Moretti","Vasquez","Nilsson","Reyes","Fontaine",
];
const COUNTRIES = [
  "Germany","France","Netherlands","Spain","Italy","Poland","Sweden","Türkiye",
  "United Kingdom","Ireland","Portugal","Belgium","Austria","Denmark","Finland",
  "United States","Canada","Brazil","India","Singapore","UAE","Norway",
];
const COLORS = ["navy", "flame", "mint", "sky", "grape", "gold"] as const;

/* ------------------------------------------------------------
   Demo accounts
   ------------------------------------------------------------ */

const emptyProgress = (xp = 0): Progress => ({
  xp,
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
  dailyQuestDone: false,
  goalXpPerDay: 120,
});

/** The guided demo learner — Level 1 finished, Level 2 in progress. */
const demoLearner = (): User => {
  const now = Date.now();
  const l1Lessons = LESSONS.filter((l) => l.levelId === "l1").map((l) => l.id);
  const l2Lessons = LESSONS.filter((l) => l.levelId === "l2").map((l) => l.id);
  const completed = [...l1Lessons, l2Lessons[0], l2Lessons[1]];
  const quiz = QUIZZES.find((q) => q.levelId === "l1")!;
  const level3Quiz = QUIZZES.find((q) => q.levelId === "l2")!;

  return {
    id: "u-demo",
    name: "Alex Rivera",
    email: "demo@grchub.io",
    password: "demo1234",
    role: "learner",
    status: "active",
    country: "Ireland",
    joinedAt: now - 26 * DAY,
    lastActiveAt: now - 4 * 3600_000,
    avatarColor: "flame",
    notes: "Demo account used in sales walkthroughs.",
    plan: "monthly",
    monthlyPrice: MONTHLY_PRICE,
    subscriptionStartedAt: now - 26 * DAY,
    renewsAt: now + 4 * DAY,
    cancelAtPeriodEnd: false,
    progress: {
      ...emptyProgress(1480),
      streak: 6,
      longestStreak: 9,
      lastActiveDay: new Date().toISOString().slice(0, 10),
      completedLessons: completed,
      quizResults: {
        [quiz.id]: {
          score: Math.max(1, Math.round(quiz.questionIds.length * 0.9)),
          total: quiz.questionIds.length,
          at: now - 9 * DAY,
        },
        [level3Quiz.id]: {
          score: Math.max(1, Math.round(level3Quiz.questionIds.length * 0.75)),
          total: level3Quiz.questionIds.length,
          at: now - 2 * DAY,
        },
      },
      completedLabs: [LABS[0]?.id].filter(Boolean) as string[],
      playedGames: {
        "g-l1-1": { bestScore: 6, plays: 3, at: now - 11 * DAY },
        "g-l2-1": { bestScore: 5, plays: 1, at: now - DAY },
      },
      badges: ["badge-l1", "badge-first-lesson", "badge-perfect", "badge-game-1"],
      certificates: ["cert-demo-l1"],
      dailyQuestDone: false,
      goalXpPerDay: 120,
    },
    activity: [
      {
        at: now - 4 * 3600_000,
        kind: "quiz",
        text: `Scored ${Math.max(1, Math.round(level3Quiz.questionIds.length * 0.75))}/${
          level3Quiz.questionIds.length
        } on the Risk Checkpoint`,
      },
      { at: now - DAY, kind: "game", text: "Played Heat-Map Hero (best 5/6)" },
      { at: now - 9 * DAY, kind: "level", text: "Earned the GRC Explorer badge" },
      { at: now - 9 * DAY, kind: "billing", text: "Monthly subscription renewed" },
      { at: now - 26 * DAY, kind: "auth", text: "Joined GRCHub" },
    ],
  };
};

const demoAdmin = (): User => ({
  id: "u-admin",
  name: "Erdal Birinci",
  email: "admin@grchub.io",
  password: "admin1234",
  role: "admin",
  status: "active",
  country: "Netherlands",
  joinedAt: now365(),
  lastActiveAt: Date.now() - 18 * 60_000,
  avatarColor: "navy",
  notes: "Platform owner.",
  plan: "none",
  monthlyPrice: 0,
  subscriptionStartedAt: null,
  renewsAt: null,
  cancelAtPeriodEnd: false,
  progress: emptyProgress(),
  activity: [
    { at: Date.now() - 18 * 60_000, kind: "system", text: "Signed in to the admin console" },
  ],
});

const now365 = () => Date.now() - 365 * DAY;

/* ------------------------------------------------------------
   Generated learner population
   ------------------------------------------------------------ */

const buildLearner = (rnd: () => number, i: number): User => {
  const name = `${pick(rnd, FIRST)} ${pick(rnd, LAST)}`;
  const joinedAt = Date.now() - Math.floor(rnd() * 430 + 3) * DAY;
  const ageDays = Math.floor((Date.now() - joinedAt) / DAY);
  const roll = rnd();

  let status: User["status"] = "active";
  if (roll > 0.96) status = "suspended";
  else if (roll > 0.9) status = "cancelled";
  else if (roll > 0.85) status = "past_due";
  else if (roll > 0.78) status = "trial";

  const engaged = rnd();
  const lessonsDone =
    engaged < 0.18
      ? 0
      : Math.min(LESSONS.length, Math.floor(rnd() * rnd() * LESSONS.length * 1.15) + 1);

  const completedLessons = LESSONS.slice(0, lessonsDone).map((l) => l.id);
  const levelIds = Array.from(new Set(completedLessons.map((id) => id.slice(0, 2))));

  const quizResults: Progress["quizResults"] = {};
  QUIZZES.forEach((q) => {
    if (levelIds.includes(q.levelId) && rnd() > 0.25) {
      const total = q.questionIds.length;
      const score = Math.max(Math.round(total * 0.6), Math.floor(rnd() * (total + 1)));
      quizResults[q.id] = { score, total, at: joinedAt + ageDays * DAY * 0.7 };
    }
  });

  const completedLabs = LABS.filter(() => rnd() > 0.82)
    .slice(0, lessonsDone > 4 ? 3 : 1)
    .map((l) => l.id);

  const xp =
    completedLessons.length * 40 +
    Object.values(quizResults).reduce((s, r) => s + r.score * 12, 0) +
    completedLabs.length * 90 +
    Math.floor(rnd() * 400);

  const badges: string[] = [];
  if (completedLessons.length > 0) badges.push("badge-first-lesson");
  if (levelIds.includes("l1")) badges.push("badge-l1");
  if (levelIds.includes("l2")) badges.push("badge-l2");
  if (levelIds.includes("l3")) badges.push("badge-l3");
  if (levelIds.includes("l4")) badges.push("badge-l4");
  if (levelIds.includes("l5")) badges.push("badge-l5");
  if (levelIds.includes("l6")) badges.push("badge-l6");
  if (completedLabs.length > 0) badges.push("badge-lab-1");
  if (rnd() > 0.6) badges.push("badge-perfect");

  const streak = status === "active" ? Math.floor(rnd() * 21) : Math.floor(rnd() * 3);
  const lastActiveAt = Date.now() - Math.floor(rnd() * (status === "active" ? 6 : 90)) * DAY;

  const emailHost = ["gmail.com", "outlook.com", "proton.me", "company.eu", "mail.de"][
    Math.floor(rnd() * 5)
  ];
  const email = `${name.toLowerCase().replace(/[^a-z ]/g, "").replace(" ", ".")}.${
    i % 97
  }@${emailHost}`;

  const renewsAt = lastActiveAt + 30 * DAY;

  return {
    id: `u-${1000 + i}`,
    name,
    email,
    password: "changeme",
    role: "learner",
    status,
    country: pick(rnd, COUNTRIES),
    joinedAt,
    lastActiveAt,
    avatarColor: pick(rnd, [...COLORS]),
    notes: "",
    plan: status === "trial" ? "none" : status === "cancelled" ? "none" : "monthly",
    monthlyPrice: MONTHLY_PRICE,
    subscriptionStartedAt: status === "trial" ? null : joinedAt + 12 * 3600_000,
    renewsAt: status === "active" || status === "past_due" ? renewsAt : null,
    cancelAtPeriodEnd: status === "cancelled",
    progress: {
      ...emptyProgress(xp),
      streak,
      longestStreak: streak + Math.floor(rnd() * 8),
      lastActiveDay: new Date(lastActiveAt).toISOString().slice(0, 10),
      completedLessons,
      quizResults,
      completedLabs,
      playedGames: {},
      badges,
      certificates: badges
        .filter((b) => /^badge-l[1-6]$/.test(b))
        .map((b) => `cert-${i}-${b}`),
      dailyQuestDone: rnd() > 0.5,
      goalXpPerDay: 120,
    },
    activity: [
      { at: lastActiveAt, kind: "lesson", text: "Completed a lesson" },
      { at: joinedAt, kind: "auth", text: "Joined GRCHub" },
    ],
  };
};

/* ------------------------------------------------------------
   Invoices
   ------------------------------------------------------------ */

const buildInvoices = (users: User[]): Invoice[] => {
  const invoices: Invoice[] = [];
  let counter = 1;
  for (const u of users) {
    if (!u.subscriptionStartedAt) continue;
    const months = Math.min(8, Math.floor((Date.now() - u.subscriptionStartedAt) / (30 * DAY)));
    for (let m = 0; m <= months; m++) {
      const date = u.subscriptionStartedAt + m * 30 * DAY;
      if (date > Date.now()) continue;
      const refunded = u.status === "cancelled" && m === months && Math.random() > 0.7;
      invoices.push({
        id: `INV-${String(counter++).padStart(5, "0")}`,
        userId: u.id,
        date,
        amount: MONTHLY_PRICE,
        currency: "EUR",
        status: refunded ? "refunded" : "paid",
        description: "GRCHub Monthly Membership",
      });
    }
  }
  return invoices.sort((a, b) => b.date - a.date);
};

/* ------------------------------------------------------------
   Public seed
   ------------------------------------------------------------ */

export const SEED_USERS = (): User[] => {
  const rnd = mulberry32(20260419);
  const learners: User[] = [];
  for (let i = 0; i < 184; i++) learners.push(buildLearner(rnd, i));
  return [demoAdmin(), demoLearner(), ...learners];
};

export const SEED_INVOICES = (users: User[]): Invoice[] => buildInvoices(users);

/* ------------------------------------------------------------
   Certificates
   ------------------------------------------------------------ */

export const SEED_CERTS = (users: User[]): Certificate[] => {
  const certs: Certificate[] = [];
  let counter = 1;
  for (const u of users) {
    const lvlIds = u.progress.certificates
      .map((id) => id.split("-").pop() ?? "")
      .filter((s) => /^l[1-6]$/.test(s));
    for (const lvlId of lvlIds) {
      const lvl = LEVELS.find((l) => l.id === lvlId);
      if (!lvl) continue;
      const quiz = QUIZZES.find((q) => q.levelId === lvlId);
      const r = quiz ? u.progress.quizResults[quiz.id] : undefined;
      certs.push({
        id: `cert-${u.id}-${lvlId}`,
        certNo: `GRCH-${new Date().getFullYear()}-L${lvl.index}-${String(counter++).padStart(4, "0")}`,
        levelId: lvlId,
        title: lvl.rank,
        holderId: u.id,
        holderName: u.name,
        issuedAt: u.joinedAt + lvl.weeks[1] * 5 * DAY,
        finalScore: r ? Math.round((r.score / r.total) * 100) : 88,
      });
    }
  }
  return certs.sort((a, b) => b.issuedAt - a.issuedAt);
};

export const SEED_ANNOUNCEMENTS = (): Announcement[] => [
  {
    id: "an-1",
    title: "Level 3 labs are live",
    body: "The obligation-register lab now includes NIS2 Article 21 mapping exercises. Complete it this week for a 2× XP boost on your next quiz.",
    createdAt: Date.now() - 2 * DAY,
    audience: "all",
    pinned: true,
  },
  {
    id: "an-2",
    title: "New: Board Pack in Five Slides",
    body: "Level 6 now ends with a capstone where you build and defend a board-level GRC pack. Graduates receive the GRC Master certificate.",
    createdAt: Date.now() - 9 * DAY,
    audience: "active",
    pinned: false,
  },
  {
    id: "an-3",
    title: "Community leaderboard reset",
    body: "The monthly leaderboard has been reset. Top three learners this month win a free month of GRCHub.",
    createdAt: Date.now() - 17 * DAY,
    audience: "all",
    pinned: false,
  },
];

export const SEED_SETTINGS = (): PlatformSettings => ({
  monthlyPrice: MONTHLY_PRICE,
  currency: "EUR",
  trialDays: 7,
  platformName: "GRCHub",
  tagline: "From first principles to GRC Master in 24 weeks.",
  supportEmail: "support@grchub.io",
  maintenanceMode: false,
  leaderboardEnabled: true,
  dailyQuestEnabled: true,
});
