/* ============================================================
   GRCHub — admin content overrides (mini-CMS persistence engine)

   The app imports its content as static module arrays (LESSONS,
   QUIZZES, QUIZ_QUESTIONS, LABS). Admin edits made in the
   Content tab are persisted to localStorage and applied BY
   PATCHING THE SHARED OBJECTS IN PLACE at boot, so every
   consumer (views, store, telemetry) picks them up without
   touching its import graph.

   Notes on object identity:
   - LESSONS is a new array but holds the SAME objects as
     LESSONS_L1..L6, so patching them covers every import.
   - LABS is `RAW_LABS.map(lab => ({...lab, story}))` — new
     objects. Views and the store read LABS, so that is what we
     patch. RAW_LABS is module-private and never re-exported.

   Restore works across reloads because the pristine value of
   every patched field is deep-captured just before the first
   patch touches it.
   ============================================================ */

import type { Lab, Lesson, Quiz, QuizQuestion } from "../types";
import { LESSONS } from "./curriculum";
import { QUIZZES, QUIZ_QUESTIONS } from "./quizBank";
import { LABS } from "./labs";

export const CONTENT_OVERRIDES_KEY = "grchub.content.v1";

export type OverrideKind = "lessons" | "quizzes" | "quizQuestions" | "labs";

export type OverridePatch<K extends OverrideKind> = K extends "lessons"
  ? Partial<Lesson>
  : K extends "quizzes"
    ? Partial<Quiz>
    : K extends "quizQuestions"
      ? Partial<QuizQuestion>
      : Partial<Lab>;

export interface ContentOverrides {
  lessons: Record<string, Partial<Lesson>>;
  quizzes: Record<string, Partial<Quiz>>;
  quizQuestions: Record<string, Partial<QuizQuestion>>;
  labs: Record<string, Partial<Lab>>;
}

const KINDS: OverrideKind[] = ["lessons", "quizzes", "quizQuestions", "labs"];

const emptyOverrides = (): ContentOverrides => ({
  lessons: {},
  quizzes: {},
  quizQuestions: {},
  labs: {},
});

/* ------------------------------------------------------------
   Generic helpers (internally everything is a plain record —
   the typed facade is for the callers)
   ------------------------------------------------------------ */

type Bag = Record<OverrideKind, Record<string, Record<string, unknown>>>;

const asBag = (o: ContentOverrides): Bag => o as unknown as Bag;

/** Deep-enough clone: content is plain JSON data. */
const deepClone = <T>(value: T): T => {
  if (Array.isArray(value)) return value.map((v) => deepClone(v)) as unknown as T;
  if (value && typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      out[k] = deepClone(v);
    }
    return out as T;
  }
  return value;
};

/** Find the live object a patch should be applied to. */
function findTarget(kind: "lessons", id: string): Lesson | undefined;
function findTarget(kind: "quizzes", id: string): Quiz | undefined;
function findTarget(kind: "quizQuestions", id: string): QuizQuestion | undefined;
function findTarget(kind: "labs", id: string): Lab | undefined;
function findTarget(
  kind: OverrideKind,
  id: string,
): Lesson | Quiz | QuizQuestion | Lab | undefined;
function findTarget(kind: OverrideKind, id: string): object | undefined {
  switch (kind) {
    case "lessons":
      return LESSONS.find((x) => x.id === id);
    case "quizzes":
      return QUIZZES.find((x) => x.id === id);
    case "quizQuestions":
      return QUIZ_QUESTIONS.find((x) => x.id === id);
    case "labs":
      return LABS.find((x) => x.id === id);
  }
}

/* ------------------------------------------------------------
   Persistence
   ------------------------------------------------------------ */

const sanitize = (raw: unknown): ContentOverrides => {
  const out = emptyOverrides();
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return out;
  const source = raw as Record<string, unknown>;
  for (const kind of KINDS) {
    const section = source[kind];
    if (!section || typeof section !== "object" || Array.isArray(section)) continue;
    const target = asBag(out)[kind];
    for (const [id, patch] of Object.entries(section as Record<string, unknown>)) {
      if (patch && typeof patch === "object" && !Array.isArray(patch))
        target[id] = patch as Record<string, unknown>;
    }
  }
  return out;
};

const readPersisted = (): ContentOverrides => {
  try {
    const raw = localStorage.getItem(CONTENT_OVERRIDES_KEY);
    if (!raw) return emptyOverrides();
    return sanitize(JSON.parse(raw));
  } catch {
    return emptyOverrides();
  }
};

const persist = (): void => {
  try {
    localStorage.setItem(CONTENT_OVERRIDES_KEY, JSON.stringify(overrides));
  } catch {
    /* storage unavailable — overrides stay in-memory for this session */
  }
};

/* ------------------------------------------------------------
   State
   ------------------------------------------------------------ */

let overrides: ContentOverrides = readPersisted();

/** Pristine (pre-patch) values captured before the first edit touched them. */
const pristine: ContentOverrides = emptyOverrides();

let version = 0;
const listeners = new Set<() => void>();

const notify = (): void => {
  version += 1;
  for (const cb of listeners) cb();
};

/* ------------------------------------------------------------
   Apply / restore
   ------------------------------------------------------------ */

const applyOne = (kind: OverrideKind, id: string): void => {
  const target = findTarget(kind, id) as unknown as Record<string, unknown> | undefined;
  if (!target) return;
  const patch = asBag(overrides)[kind][id];
  if (!patch) return;

  const bag = asBag(pristine);
  const captured: Record<string, unknown> = bag[kind][id] ?? {};
  bag[kind][id] = captured;

  for (const [field, value] of Object.entries(patch)) {
    if (value === undefined) continue;
    if (!(field in captured)) captured[field] = deepClone(target[field]);
    target[field] = deepClone(value);
  }
};

const restoreOne = (kind: OverrideKind, id: string): void => {
  const target = findTarget(kind, id) as unknown as Record<string, unknown> | undefined;
  const captured = asBag(pristine)[kind][id];
  if (target && captured) {
    for (const [field, value] of Object.entries(captured)) {
      target[field] = deepClone(value);
    }
  }
  delete asBag(overrides)[kind][id];
};

/**
 * Patch the live content objects with every persisted override.
 * Safe (and cheap) to call repeatedly; runs once automatically
 * when this module loads.
 */
export const applyContentOverrides = (): void => {
  for (const kind of KINDS) {
    for (const id of Object.keys(asBag(overrides)[kind])) applyOne(kind, id);
  }
};

/* ------------------------------------------------------------
   Public API
   ------------------------------------------------------------ */

/** Merge a patch into an item's override, persist and re-apply immediately. */
export const setOverride = <K extends OverrideKind>(
  kind: K,
  id: string,
  patch: OverridePatch<K>,
): void => {
  const bag = asBag(overrides);
  const kindKey: OverrideKind = kind;
  const existing = bag[kindKey][id] ?? {};
  bag[kindKey][id] = { ...existing, ...(patch as Record<string, unknown>) };
  applyOne(kind, id);
  persist();
  notify();
};

/** Remove an item's override and restore its pristine values. */
export const resetOverride = (kind: OverrideKind, id: string): void => {
  if (!asBag(overrides)[kind][id]) return;
  restoreOne(kind, id);
  persist();
  notify();
};

/** Restore every item back to the shipped content. */
export const resetAllOverrides = (): void => {
  for (const kind of KINDS) {
    for (const id of Object.keys(asBag(pristine)[kind])) restoreOne(kind, id);
  }
  overrides = emptyOverrides();
  persist();
  notify();
};

/** The live overrides map (read-only for callers). */
export const getOverrides = (): ContentOverrides => overrides;

export const isItemEdited = (kind: OverrideKind, id: string): boolean =>
  Object.keys(asBag(overrides)[kind][id] ?? {}).length > 0;

export const countEdited = (kind: OverrideKind): number =>
  Object.keys(asBag(overrides)[kind]).length;

/** Change feed for React (useSyncExternalStore). */
export const subscribeContentOverrides = (cb: () => void): (() => void) => {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
};

export const getContentVersion = (): number => version;

/* Apply persisted overrides before anything else evaluates the data. */
applyContentOverrides();
