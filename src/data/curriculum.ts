import type { Lesson, Level } from "../types";
import { LEVELS } from "./curriculum/levels";
import { LESSONS_L1 } from "./curriculum/lessons-l1";
import { LESSONS_L2 } from "./curriculum/lessons-l2";
import { LESSONS_L3 } from "./curriculum/lessons-l3";
import { LESSONS_L4 } from "./curriculum/lessons-l4";
import { LESSONS_L5 } from "./curriculum/lessons-l5";
import { LESSONS_L6 } from "./curriculum/lessons-l6";

export const LEVELS_ALL: Level[] = LEVELS;

export const LESSONS: Lesson[] = [
  ...LESSONS_L1,
  ...LESSONS_L2,
  ...LESSONS_L3,
  ...LESSONS_L4,
  ...LESSONS_L5,
  ...LESSONS_L6,
];

export const getLevel = (id: string): Level | undefined =>
  LEVELS.find((l) => l.id === id);

export const getLessonsByLevel = (levelId: string): Lesson[] =>
  LESSONS.filter((l) => l.levelId === levelId);

export const getLesson = (id: string): Lesson | undefined =>
  LESSONS.find((l) => l.id === id);

export const getLevelForWeek = (week: number): Level | undefined =>
  LEVELS.find((l) => week >= l.weeks[0] && week <= l.weeks[1]);

/** Ordered list of every activity id in the programme (lessons only). */
export const LESSON_IDS: string[] = LESSONS.map((l) => l.id);

export const TOTAL_LESSONS = LESSONS.length;
export const TOTAL_MINUTES = LESSONS.reduce((s, l) => s + l.durationMin, 0);
