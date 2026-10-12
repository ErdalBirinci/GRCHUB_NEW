import type { GameKind } from "../../types";

export type { GameKind };

/* ============================================================
   Mini-game engine — pure rules & tuning
   ------------------------------------------------------------
   No React here, so the numbers stay testable and the shape of
   a run (rounds, multipliers, timers, lifelines) is defined in
   exactly one place for all 12 arcade games.
   ============================================================ */

/* ---- feedback primitives shared with the React runtime ---- */

export type ShockKind = "combo" | "boss" | "win" | "miss";
export type PopupTone = "flame" | "mint" | "sky" | "rose" | "grape" | "gold";

export interface Popup {
  id: number;
  text: string;
  tone: PopupTone;
}

export interface Shock {
  id: number;
  kind: ShockKind;
}

/** One round of a run. Rounds are contiguous chunks of the
 *  game's own item list, which is what keeps the score
 *  identical to a flat play-through: a chunk that holds exactly
 *  the items belonging in those slots has the same number of
 *  fixed points whether you grade it in absolute or relative
 *  positions. */
export interface RoundPlan {
  /** 0-based position of this round in the run. */
  index: number;
  /** How many rounds the run has. */
  count: number;
  /** First item of the game's item list covered by this round. */
  start: number;
  /** Items covered by this round. */
  size: number;
  /** The final round — dark vignette, double points, faster clock. */
  boss: boolean;
  /** "Round 2/3" */
  label: string;
}

/** Aim for three rounds when the game has enough items, two when
 *  it does not — so every run gets a real boss finale. */
export const buildRounds = (itemCount: number): RoundPlan[] => {
  const target = itemCount >= 7 ? 3 : itemCount >= 4 ? 2 : 1;
  const size = Math.max(1, Math.ceil(itemCount / target));
  const out: RoundPlan[] = [];
  for (let start = 0, i = 0; start < itemCount; start += size, i++) {
    const n = Math.min(size, itemCount - start);
    out.push({
      index: i,
      count: 0,
      start,
      size: n,
      boss: false,
      label: "",
    });
  }
  const count = out.length;
  return out.map((r, i) => ({
    ...r,
    count,
    boss: i === count - 1,
    label: `Round ${i + 1}/${count}`,
  }));
};

/** Consecutive correct moves → score multiplier. */
export const MULTIPLIERS = [1, 1.5, 2, 3] as const;
export type Multiplier = (typeof MULTIPLIERS)[number];

export const multiplierFor = (combo: number): Multiplier => {
  if (combo >= 5) return 3;
  if (combo >= 3) return 2;
  if (combo >= 2) return 1.5;
  return 1;
};

/** Streak needed for the next step up — drives the combo bar. */
export const nextStepAt = (combo: number): number => {
  const m = multiplierFor(combo);
  if (m === 1) return 2;
  if (m === 1.5) return 3;
  if (m === 2) return 5;
  return 6; // maxed — bar stays full
};

export const multiplierLabel = (m: number): string =>
  Number.isInteger(m) ? `×${m}` : `×${m.toFixed(1)}`;

const COMBO_TONE: Record<number, string> = {
  1: "sky",
  1.5: "gold",
  2: "flame",
  3: "rose",
};

export const multiplierTone = (m: number): "sky" | "gold" | "flame" | "rose" =>
  (COMBO_TONE[m] ?? "sky") as "sky" | "gold" | "flame" | "rose";

/* ------------------------------------------------------------
   Timers
   ------------------------------------------------------------ */

/** Seconds per round for games without a natural clock. Blitz
 *  keeps its own per-question clock from the game data. */
export const ROUND_SECONDS: Record<GameKind, number> = {
  match: 26,
  sequence: 34,
  sort: 26,
  matrix: 24,
  blitz: 20,
  spot: 18,
};

/** The boss clock is tighter. */
export const BOSS_TIME_FACTOR = 0.72;

/** Last stretch of the clock: pulse, tick sfx, "FINAL 5" label. */
export const FINAL_SECONDS = 5;

/** The freeze lifeline. */
export const FREEZE_SECONDS = 10;

export const roundSecondsFor = (kind: GameKind, boss: boolean): number =>
  Math.round(ROUND_SECONDS[kind] * (boss ? BOSS_TIME_FACTOR : 1));

/* ------------------------------------------------------------
   Points
   ------------------------------------------------------------ */

export const BASE_POINTS = 100;

/** Time bonus per whole second left on the clock. */
export const TIME_BONUS = 6;

export interface PointsInput {
  combo: number;
  boss: boolean;
  /** Whole seconds left when the move landed. */
  timeLeft: number;
  /** A lifeline was spent on this move — half points. */
  assisted?: boolean;
}

export const pointsFor = ({ combo, boss, timeLeft, assisted }: PointsInput): number => {
  const m = multiplierFor(combo);
  const raw = BASE_POINTS * m * (boss ? 2 : 1) + Math.max(0, timeLeft) * TIME_BONUS;
  return Math.max(25, Math.round(assisted ? raw * 0.5 : raw));
};

/** Percentage needed to bank the full win (matches the store rule). */
export const PASS_MARK = 0.7;

/* ------------------------------------------------------------
   Lifelines
   ------------------------------------------------------------ */

export type LifelineKey = "hint" | "fifty" | "freeze" | "skip";

export interface LifelineSpec {
  key: LifelineKey;
  label: string;
  /** Short line under the button once it is spent. */
  spent: string;
}

/** One or two per game, chosen by what the game data supports. */
export const LIFELINES: Record<GameKind, LifelineSpec[]> = {
  match: [
    { key: "hint", label: "Reveal a match", spent: "Match revealed" },
    { key: "skip", label: "Skip a pair", spent: "Pair skipped" },
  ],
  sequence: [
    { key: "hint", label: "Show next step", spent: "Step revealed" },
    { key: "skip", label: "Skip the round", spent: "Round skipped" },
  ],
  sort: [
    { key: "hint", label: "Point to a bucket", spent: "Bucket pointed out" },
    { key: "skip", label: "Skip an item", spent: "Item skipped" },
  ],
  matrix: [
    { key: "hint", label: "Light the cell", spent: "Cell lit" },
    { key: "freeze", label: `+${FREEZE_SECONDS}s freeze`, spent: "Clock frozen" },
  ],
  blitz: [
    { key: "fifty", label: "50/50", spent: "Two answers removed" },
    { key: "freeze", label: `+${FREEZE_SECONDS}s freeze`, spent: "Clock frozen" },
  ],
  spot: [
    { key: "freeze", label: `+${FREEZE_SECONDS}s freeze`, spent: "Clock frozen" },
    { key: "skip", label: "Pass on it", spent: "Statement passed" },
  ],
};

/* ------------------------------------------------------------
   Item bookkeeping — how many gradeable moves each game has
   ------------------------------------------------------------ */

export const itemCountFor = (
  kind: GameKind,
  cfg: {
    pairs?: unknown[];
    items?: unknown[];
    risks?: unknown[];
    questionIds?: string[];
    statements?: unknown[];
  },
): number => {
  switch (kind) {
    case "match":
      return cfg.pairs?.length ?? 0;
    case "sequence":
    case "sort":
      return cfg.items?.length ?? 0;
    case "matrix":
      return cfg.risks?.length ?? 0;
    case "blitz":
      return cfg.questionIds?.length ?? 0;
    case "spot":
      return cfg.statements?.length ?? 0;
    default:
      return 0;
  }
};

/** "Round clear" / "Final call" copy for the between-round beat. */
export const roundBeatCopy = (round: RoundPlan): string =>
  round.boss ? "Final call — go!" : "Round clear!";

/** Short boss-round name per game family, for the banner. */
export const bossName = (kind: GameKind): string => {
  switch (kind) {
    case "match":
      return "THE FINAL PAIRING";
    case "sequence":
      return "THE LAST STRETCH";
    case "sort":
      return "THE FINAL SORT";
    case "matrix":
      return "THE RED ZONE";
    case "blitz":
      return "SUDDEN DEATH";
    case "spot":
    default:
      return "THE FINAL CALL";
  }
};
