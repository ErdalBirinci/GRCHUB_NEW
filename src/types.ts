/* ============================================================
   GRCHub — Core type system
   ============================================================ */

export type ID = string;

/* ------------------------------------------------------------
   Curriculum
   ------------------------------------------------------------ */

export interface Level {
  id: ID;
  index: number; // 1..6
  title: string;
  subtitle: string;
  rank: string; // player rank awarded on completion
  weeks: [number, number]; // 24-week programme (one month per level)
  tagline: string;
  description: string;
  competencies: string[];
  badgeId: ID;
  color: ThemeColor;
}

export type ThemeColor = "navy" | "flame" | "mint" | "sky" | "grape" | "gold";

/**
 * Rich visual blocks rendered inside a lesson section. These exist to keep
 * lessons scannable: diagrams, comparisons, stat strips, timelines and
 * highlighted callouts break up the prose and carry the idea at a glance.
 */
export type LessonVisual =
  | {
      kind: "flow";
      title: string;
      steps: { label: string; desc: string }[];
    }
  | {
      kind: "compare";
      title: string;
      columns: { header: string; tone?: ThemeColor; items: string[] }[];
    }
  | {
      kind: "stats";
      title?: string;
      items: { value: string; label: string; tone?: ThemeColor }[];
    }
  | {
      kind: "callout";
      tone: "info" | "warn" | "win";
      title: string;
      body: string;
    }
  | {
      kind: "timeline";
      title: string;
      points: { when: string; what: string }[];
    }
  | {
      kind: "grid";
      title?: string;
      cells: { icon?: string; heading: string; body: string }[];
    }
  | {
      kind: "matrix";
      title: string;
      rows: string[];
      cols: string[];
      cells: (string | null)[][];
    }
  | {
      kind: "pyramid";
      title: string;
      layers: { label: string; desc: string }[];
    }
  | {
      kind: "quote";
      text: string;
      attribution?: string;
    };

export interface LessonSection {
  heading: string;
  /** Paragraphs under the heading. */
  body: string[];
  /** Optional visual callout rendered as a highlighted list. */
  bullets?: string[];
  /** Optional rich visual block rendered after the prose. */
  visual?: LessonVisual;
  /** lucide-react icon name shown next to the section heading. */
  icon?: string;
}

export interface Checkpoint {
  question: string;
  options: string[];
  answerIndex: number;
  explain: string;
}

export interface GlossaryTerm {
  term: string;
  definition: string;
}

export interface Lesson {
  id: ID;
  levelId: ID;
  week: number;
  title: string;
  summary: string;
  durationMin: number;
  xp: number;
  tags: string[];
  objectives: string[];
  content: LessonSection[];
  takeaways: string[];
  glossary: GlossaryTerm[];
  checkpoint?: Checkpoint;
  published: boolean;
}

/* ------------------------------------------------------------
   Practice — quizzes
   ------------------------------------------------------------ */

export type Difficulty = "easy" | "medium" | "hard";

export interface QuizQuestion {
  id: ID;
  levelId: ID;
  topic: string;
  difficulty: Difficulty;
  prompt: string;
  options: string[];
  answerIndex: number;
  explain: string;
}

export interface Quiz {
  id: ID;
  levelId: ID;
  title: string;
  subtitle: string;
  questionIds: ID[];
  /** 0..1 share of correct answers required to pass. */
  passScore: number;
  xp: number;
}

/* ------------------------------------------------------------
   Practice — smart review (spaced repetition)
   ------------------------------------------------------------ */

/**
 * One flashcard in the Smart review queue: a quiz question the learner
 * got wrong, scheduled back on a 1 / 3 / 7-day rhythm until it sticks.
 *
 * Schedule rules:
 *  - enqueued by `gradeQuiz` with `dueAt = now + 1 day`, `streak = 0`
 *  - remembered → `streak + 1`: streak 1 → +3 days, streak 2 → +7 days
 *  - streak ≥ 3 → the card graduates and leaves the queue
 *  - forgotten → `wrongCount + 1`, `streak = 0`, `dueAt = now + 1 day`
 */
export interface ReviewItem {
  questionId: ID;
  quizId: ID;
  /** How many times the learner has missed this question (quiz + reviews). */
  wrongCount: number;
  /** Consecutive correct reviews — reset to 0 whenever it is forgotten. */
  streak: number;
  /** Epoch ms when this card is next due for review. */
  dueAt: number;
  /** Epoch ms of the last self-graded review (absent = never reviewed). */
  lastReviewedAt?: number;
}

/* ------------------------------------------------------------
   Practice — labs (hands-on exercises)
   ------------------------------------------------------------ */

export interface LabStep {
  id: ID;
  title: string;
  brief: string;
  placeholder: string;
  hint: string;
  minWords: number;
}

export interface Lab {
  id: ID;
  levelId: ID;
  title: string;
  summary: string;
  scenario: string;
  deliverable: string;
  steps: LabStep[];
  xp: number;
  durationMin: number;
  /** Dossier chips rendered on the lab briefing card. */
  industry?: string;
  orgSize?: string;
  stakes?: string;
  /** Story-mode mission: characters, hook and playable scenes. */
  story?: LabStory;
}

export interface LabSubmission {
  labId: ID;
  answers: Record<ID, string>;
  submittedAt: number;
  passed: boolean;
}

/* ------------------------------------------------------------
   Practice — story-mode missions (interactive lab game)
   ------------------------------------------------------------ */

export interface StoryCharacter {
  id: ID;
  name: string;
  role: string;
  color: ThemeColor;
}

/**
 * Story scenes are the playable chapters of a lab mission.
 * `report` must always be the final scene; everything before it
 * is a dialogue, decision or puzzle the player must clear.
 */
export type StoryScene =
  /** Character speaks — player advances line by line. */
  | { id: ID; kind: "dialogue"; speakerId: ID; lines: string[] }
  /** Pick the right action — wrong picks cost a heart. */
  | {
      id: ID;
      kind: "choice";
      speakerId?: ID;
      prompt: string;
      options: string[];
      /** Index of the single correct option. */
      answer: number;
      praise: string;
      oops: string;
    }
  /** Sort chips into buckets — misplacement bounces back. */
  | {
      id: ID;
      kind: "classify";
      speakerId?: ID;
      title: string;
      prompt: string;
      buckets: string[];
      items: { text: string; bucket: number; hint: string }[];
    }
  /** Link left column to right column — pairs[i] matches left[i]. */
  | {
      id: ID;
      kind: "match";
      speakerId?: ID;
      title: string;
      prompt: string;
      left: string[];
      right: string[];
      pairs: number[];
      hint: string;
    }
  /** Click items into the correct sequence — items are shown shuffled. */
  | {
      id: ID;
      kind: "order";
      speakerId?: ID;
      title: string;
      prompt: string;
      /** Listed in the correct order; the UI shuffles them. */
      items: string[];
      hint: string;
    }
  /** Read a mock document and click every flawed line. */
  | {
      id: ID;
      kind: "inspect";
      speakerId?: ID;
      title: string;
      prompt: string;
      lines: { text: string; issue?: string }[];
    }
  /** Final written deliverable — submits the mission. */
  | {
      id: ID;
      kind: "report";
      title: string;
      prompt: string;
      brief: string;
      placeholder: string;
      hint: string;
      minWords: number;
      /** Model answer shown on the debrief screen. */
      modelAnswer: string;
    };

export interface LabStory {
  /** Cinematic hook shown on the mission briefing screen. */
  hook: string;
  characters: StoryCharacter[];
  /** 7–9 chapters; the last one must be a `report`. */
  scenes: StoryScene[];
}

/* ------------------------------------------------------------
   Practice — mini-games
   ------------------------------------------------------------ */

export type GameKind =
  | "match" // pair the two columns
  | "sequence" // put the steps in order
  | "sort" // drop items into buckets
  | "matrix" // place risks on a 5x5 heat map
  | "blitz" // timed rapid-fire quiz
  | "spot"; // identify compliant vs non-compliant

export interface MiniGame {
  id: ID;
  levelId: ID;
  title: string;
  summary: string;
  xp: number;
  config: GameConfig;
}

export type GameConfig =
  | { kind: "match"; pairs: { left: string; right: string }[] }
  | { kind: "sequence"; prompt: string; items: string[] } // correct order === items order
  | { kind: "sort"; prompt: string; buckets: string[]; items: { label: string; bucket: string }[] }
  | { kind: "matrix"; prompt: string; risks: { name: string; likelihood: number; impact: number }[] }
  | { kind: "blitz"; questionIds: ID[]; secondsPerQuestion: number }
  | {
      kind: "spot";
      prompt: string;
      statements: { text: string; verdict: "compliant" | "risky"; why: string }[];
    };

/* ------------------------------------------------------------
   Library — curated public GRC education & documents
   ------------------------------------------------------------ */

export type LibraryCategory =
  | "frameworks" // security & governance frameworks and standards
  | "regulations" // laws, directives and regulatory texts
  | "risk" // risk management, quantification and assurance
  | "privacy" // data protection and privacy guidance
  | "operations" // audit, incident response, resilience, operations
  | "career"; // certifications, career paths, interview prep

export type LibraryKind =
  | "framework"
  | "standard"
  | "directive"
  | "regulation"
  | "guide"
  | "report"
  | "template"
  | "checklist"
  | "course"
  | "certification";

export type LibraryLevel = "beginner" | "intermediate" | "advanced";

export interface LibraryDoc {
  id: ID;
  title: string;
  issuer: string;
  /** Short label shown on the card, e.g. "NIST · 2024". */
  edition: string;
  category: LibraryCategory;
  kind: LibraryKind;
  level: LibraryLevel;
  /** Original GRCHub summary — never copied source text. */
  summary: string;
  /** 3–5 original study takeaways. */
  takeaways: string[];
  /** Official (usually free / public) source URL. */
  url: string;
  /** True when the linked document itself is freely accessible. */
  free: boolean;
  /** Estimated minutes to read the document (or study the material). */
  readMin: number;
  relatedLevels: ID[];
  tags: string[];
}

export interface StudyPath {
  id: ID;
  title: string;
  subtitle: string;
  /** lucide-react icon name. */
  icon: string;
  color: ThemeColor;
  docIds: ID[];
}

/* ------------------------------------------------------------
   Gamification
   ------------------------------------------------------------ */

export type Rarity = "common" | "rare" | "epic" | "legendary";

export interface Badge {
  id: ID;
  name: string;
  description: string;
  /** lucide-react icon name resolved at render time. */
  icon: string;
  rarity: Rarity;
  tier: number; // level index 0 = platform-wide
  color: ThemeColor;
  criteria: string;
}

export interface Certificate {
  id: ID;
  certNo: string;
  levelId: ID;
  title: string;
  holderId: ID;
  holderName: string;
  issuedAt: number;
  finalScore: number; // 0..100
}

/* ------------------------------------------------------------
   Accounts, subscriptions, billing
   ------------------------------------------------------------ */

export type UserRole = "learner" | "admin";
export type UserStatus = "active" | "trial" | "past_due" | "cancelled" | "suspended";

export interface Progress {
  xp: number;
  streak: number;
  longestStreak: number;
  lastActiveDay: string; // YYYY-MM-DD
  completedLessons: ID[];
  quizResults: Record<ID, { score: number; total: number; at: number }>;
  completedLabs: ID[];
  playedGames: Record<ID, { bestScore: number; plays: number; at: number }>;
  badges: ID[];
  certificates: ID[];
  /** Library documents opened / marked as studied. */
  readDocs: ID[];
  /**
   * Smart review queue (spaced repetition). Optional so saves that pre-date
   * the feature keep working — `loadState` backfills `{}` on old snapshots.
   */
  reviewQueue?: Record<ID, ReviewItem>;
  dailyQuestDone: boolean;
  goalXpPerDay: number;
}

export interface ActivityEvent {
  at: number;
  kind:
    | "lesson"
    | "quiz"
    | "lab"
    | "game"
    | "badge"
    | "level"
    | "billing"
    | "auth"
    | "system"
    | "library"
    | "review";
  text: string;
}

export interface Invoice {
  id: string;
  userId: ID;
  date: number;
  amount: number;
  currency: "EUR";
  status: "paid" | "refunded" | "failed";
  description: string;
}

export interface User {
  id: ID;
  name: string;
  email: string;
  password: string;
  role: UserRole;
  status: UserStatus;
  country: string;
  joinedAt: number;
  lastActiveAt: number;
  avatarColor: ThemeColor;
  notes: string;
  plan: "monthly" | "none";
  monthlyPrice: number;
  subscriptionStartedAt: number | null;
  renewsAt: number | null;
  cancelAtPeriodEnd: boolean;
  progress: Progress;
  activity: ActivityEvent[];
}

export interface Announcement {
  id: ID;
  title: string;
  body: string;
  createdAt: number;
  audience: "all" | "active" | "trial";
  pinned: boolean;
}

export interface PlatformSettings {
  monthlyPrice: number;
  currency: string;
  trialDays: number;
  platformName: string;
  tagline: string;
  supportEmail: string;
  maintenanceMode: boolean;
  leaderboardEnabled: boolean;
  dailyQuestEnabled: boolean;
}

/* ------------------------------------------------------------
   Aggregates used by the admin dashboard
   ------------------------------------------------------------ */

export interface DashboardMetrics {
  mrr: number;
  activeSubs: number;
  trialUsers: number;
  churnRate: number;
  avgCompletion: number;
  revenueSeries: { label: string; value: number }[];
  signupSeries: { label: string; value: number }[];
  engagementSeries: { label: string; lessons: number; quizzes: number }[];
}

/* ------------------------------------------------------------
   XP rules
   ------------------------------------------------------------ */

export const XP_RULES = {
  lesson: 40,
  quizCorrect: 12,
  quizPerfectBonus: 50,
  labComplete: 90,
  gameWin: 60,
  levelComplete: 300,
  dailyQuest: 25,
  docRead: 15,
  /** Smart review — a card recalled on schedule (0 when forgotten). */
  reviewCorrect: 5,
} as const;

export const MONTHLY_PRICE = 49.99;
export const PROGRAM_WEEKS = 24;
