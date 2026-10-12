import { describe, expect, it } from "vitest";
import { LABS } from "../src/data/labs";
import { LAB_STORIES } from "../src/data/stories";
import { QUIZZES, QUIZ_QUESTIONS } from "../src/data/quizBank";
import { BADGES } from "../src/data/badges";
import { LEVELS_ALL, LESSONS, getLessonsByLevel } from "../src/data/curriculum";
import { SEED_SETTINGS } from "../src/data/seed";
import { MONTHLY_PRICE } from "../src/types";
import type { StoryScene } from "../src/types";

const DAY = 86_400_000;

/* ============================================================
   Story missions (lab.story)
   ============================================================ */

describe("story missions", () => {
  const withStory = LABS.filter((l) => l.story);

  it("every story-lab is wired up", () => {
    expect(withStory.length).toBeGreaterThan(0);
    // the story map and the lab attachments agree
    for (const [labId, story] of Object.entries(LAB_STORIES)) {
      const lab = LABS.find((l) => l.id === labId);
      expect(lab, `LAB_STORIES references unknown lab ${labId}`).toBeTruthy();
      expect(lab!.story).toBe(story);
    }
  });

  it("every story mission has >= 4 scenes", () => {
    for (const lab of withStory) {
      expect(lab.story!.scenes.length, `${lab.id} scene count`).toBeGreaterThanOrEqual(4);
    }
  });

  it("every story mission ends with exactly one report scene", () => {
    for (const lab of withStory) {
      const scenes = lab.story!.scenes;
      const reports = scenes.filter((s) => s.kind === "report");
      expect(reports.length, `${lab.id} must have exactly one report scene`).toBe(1);
      expect(scenes[scenes.length - 1].kind, `${lab.id}: report must be the last scene`).toBe(
        "report",
      );
      if (scenes[scenes.length - 1].kind === "report") {
        expect((scenes[scenes.length - 1] as Extract<StoryScene, { kind: "report" }>).modelAnswer)
          .not.toHaveLength(0);
      }
    }
  });

  it("scene ids are unique inside every mission", () => {
    for (const lab of withStory) {
      const ids = lab.story!.scenes.map((s) => s.id);
      expect(new Set(ids).size, `${lab.id} has duplicate scene ids`).toBe(ids.length);
    }
  });

  it("every scene has a speaker that exists in the cast", () => {
    for (const lab of withStory) {
      const characters = new Set(lab.story!.characters.map((c) => c.id));
      expect(lab.story!.characters.length).toBeGreaterThan(0);
      expect(new Set(lab.story!.characters.map((c) => c.id)).size).toBe(
        lab.story!.characters.length,
      );
      for (const scene of lab.story!.scenes) {
        if ("speakerId" in scene && scene.speakerId) {
          expect(characters.has(scene.speakerId), `${lab.id}/${scene.id} speaker`).toBe(true);
        }
      }
    }
  });

  it("dialogue scenes carry at least one line", () => {
    for (const lab of withStory) {
      for (const scene of lab.story!.scenes) {
        if (scene.kind !== "dialogue") continue;
        expect(scene.lines.length, `${lab.id}/${scene.id} lines`).toBeGreaterThanOrEqual(1);
        for (const line of scene.lines) expect(line.trim().length).toBeGreaterThan(0);
      }
    }
  });

  it("choice scenes have a valid answer index", () => {
    for (const lab of withStory) {
      for (const scene of lab.story!.scenes) {
        if (scene.kind !== "choice") continue;
        expect(scene.options.length, `${lab.id}/${scene.id} options`).toBeGreaterThanOrEqual(2);
        expect(Number.isInteger(scene.answer)).toBe(true);
        expect(scene.answer).toBeGreaterThanOrEqual(0);
        expect(scene.answer).toBeLessThan(scene.options.length);
        expect(scene.praise.trim().length).toBeGreaterThan(0);
        expect(scene.oops.trim().length).toBeGreaterThan(0);
        expect(scene.prompt.trim().length).toBeGreaterThan(0);
      }
    }
  });

  it("classify scenes have valid buckets and targets", () => {
    for (const lab of withStory) {
      for (const scene of lab.story!.scenes) {
        if (scene.kind !== "classify") continue;
        expect(scene.buckets.length, `${lab.id}/${scene.id} buckets`).toBeGreaterThanOrEqual(2);
        expect(new Set(scene.buckets).size).toBe(scene.buckets.length);
        expect(scene.items.length).toBeGreaterThanOrEqual(2);
        for (const item of scene.items) {
          expect(Number.isInteger(item.bucket)).toBe(true);
          expect(item.bucket).toBeGreaterThanOrEqual(0);
          expect(item.bucket).toBeLessThan(scene.buckets.length);
          expect(item.text.trim().length).toBeGreaterThan(0);
          expect(item.hint.trim().length).toBeGreaterThan(0);
        }
        // every bucket is actually used
        const used = new Set(scene.items.map((i) => i.bucket));
        expect(used.size, `${lab.id}/${scene.id} unused buckets`).toBe(scene.buckets.length);
      }
    }
  });

  it("match scenes have consistent pairs", () => {
    for (const lab of withStory) {
      for (const scene of lab.story!.scenes) {
        if (scene.kind !== "match") continue;
        expect(scene.left.length).toBeGreaterThanOrEqual(2);
        expect(scene.pairs.length, `${lab.id}/${scene.id} pairs length`).toBe(scene.left.length);
        expect(scene.right.length).toBe(scene.left.length);
        for (const p of scene.pairs) {
          expect(Number.isInteger(p)).toBe(true);
          expect(p).toBeGreaterThanOrEqual(0);
          expect(p).toBeLessThan(scene.right.length);
        }
        // a bijection — every right-hand entry is used exactly once
        expect(new Set(scene.pairs).size).toBe(scene.pairs.length);
        for (const side of [scene.left, scene.right]) {
          for (const entry of side) expect(entry.trim().length).toBeGreaterThan(0);
        }
      }
    }
  });

  it("order scenes are non-empty", () => {
    for (const lab of withStory) {
      for (const scene of lab.story!.scenes) {
        if (scene.kind !== "order") continue;
        expect(scene.items.length, `${lab.id}/${scene.id} items`).toBeGreaterThanOrEqual(2);
        expect(new Set(scene.items).size).toBe(scene.items.length);
      }
    }
  });

  it("inspect scenes contain at least one flawed line", () => {
    for (const lab of withStory) {
      for (const scene of lab.story!.scenes) {
        if (scene.kind !== "inspect") continue;
        expect(scene.lines.length, `${lab.id}/${scene.id} lines`).toBeGreaterThanOrEqual(2);
        const flawed = scene.lines.filter((l) => typeof l.issue === "string" && l.issue.length > 0);
        expect(flawed.length, `${lab.id}/${scene.id} needs issue lines`).toBeGreaterThanOrEqual(1);
        for (const line of scene.lines) expect(line.text.trim().length).toBeGreaterThan(0);
      }
    }
  });

  it("report scenes declare a word floor and placeholder", () => {
    for (const lab of withStory) {
      const report = lab.story!.scenes.find((s) => s.kind === "report");
      if (!report || report.kind !== "report") continue;
      expect(report.minWords).toBeGreaterThan(0);
      expect(report.brief.trim().length).toBeGreaterThan(0);
      expect(report.placeholder.trim().length).toBeGreaterThan(0);
      expect(report.hint.trim().length).toBeGreaterThan(0);
    }
  });

  it("lab steps and XP are well formed", () => {
    for (const lab of LABS) {
      expect(lab.steps.length).toBeGreaterThanOrEqual(3);
      expect(lab.xp).toBeGreaterThan(0);
      expect(lab.durationMin).toBeGreaterThan(0);
      expect(lab.deliverable.trim().length).toBeGreaterThan(0);
      const stepIds = lab.steps.map((s) => s.id);
      expect(new Set(stepIds).size).toBe(stepIds.length);
      for (const step of lab.steps) {
        expect(step.minWords).toBeGreaterThan(0);
        expect(step.brief.trim().length).toBeGreaterThan(0);
        expect(step.hint.trim().length).toBeGreaterThan(0);
      }
    }
  });
});

/* ============================================================
   Quiz bank
   ============================================================ */

describe("quiz bank", () => {
  it("question ids are unique", () => {
    const ids = QUIZ_QUESTIONS.map((q) => q.id);
    const dupes = ids.filter((id, i) => ids.indexOf(id) !== i);
    expect(dupes, `duplicate question ids: ${dupes.join(", ")}`).toEqual([]);
  });

  it("every question is well formed", () => {
    for (const q of QUIZ_QUESTIONS) {
      expect(q.options.length, `${q.id} options`).toBeGreaterThanOrEqual(2);
      expect(q.answerIndex, `${q.id} answerIndex`).toBeGreaterThanOrEqual(0);
      expect(q.answerIndex, `${q.id} answerIndex`).toBeLessThan(q.options.length);
      expect(q.prompt.trim().length, `${q.id} prompt`).toBeGreaterThan(0);
      expect(q.explain.trim().length, `${q.id} explain`).toBeGreaterThan(0);
      expect(q.topic.trim().length, `${q.id} topic`).toBeGreaterThan(0);
    }
  });

  it("quizzes reference real questions and hold exactly one question set", () => {
    const known = new Set(QUIZ_QUESTIONS.map((q) => q.id));
    for (const quiz of QUIZZES) {
      expect(Array.isArray(quiz.questionIds), `${quiz.id} must carry one questionIds set`).toBe(
        true,
      );
      expect(quiz.questionIds.length).toBeGreaterThan(0);
      expect(new Set(quiz.questionIds).size, `${quiz.id} repeats a question`).toBe(
        quiz.questionIds.length,
      );
      for (const id of quiz.questionIds) {
        expect(known.has(id), `${quiz.id} references unknown question ${id}`).toBe(true);
      }
      expect(quiz.passScore).toBeGreaterThan(0);
      expect(quiz.passScore).toBeLessThanOrEqual(1);
      expect(quiz.xp).toBeGreaterThan(0);
    }
  });

  it("every quiz points at the level it belongs to", () => {
    for (const quiz of QUIZZES) {
      const level = LEVELS_ALL.find((l) => l.id === quiz.levelId);
      expect(level, `${quiz.id} levelId ${quiz.levelId}`).toBeTruthy();
    }
  });
});

/* ============================================================
   Curriculum + levels
   ============================================================ */

describe("curriculum", () => {
  it("lesson ids are unique", () => {
    const ids = LESSONS.map((l) => l.id);
    const dupes = ids.filter((id, i) => ids.indexOf(id) !== i);
    expect(dupes, `duplicate lesson ids: ${dupes.join(", ")}`).toEqual([]);
  });

  it("every level carries six lessons", () => {
    for (const level of LEVELS_ALL) {
      const lessons = getLessonsByLevel(level.id);
      expect(lessons.length, `${level.id} lesson count`).toBe(6);
      for (const lesson of lessons) {
        expect(lesson.levelId).toBe(level.id);
        expect(lesson.xp).toBeGreaterThan(0);
        expect(lesson.durationMin).toBeGreaterThan(0);
        expect(lesson.content.length).toBeGreaterThan(0);
      }
    }
  });

  it("LEVELS_ALL has six levels with unique ids and badgeIds", () => {
    expect(LEVELS_ALL.length).toBe(6);
    expect(new Set(LEVELS_ALL.map((l) => l.id)).size).toBe(6);
    expect(new Set(LEVELS_ALL.map((l) => l.badgeId)).size).toBe(6);
    expect(LEVELS_ALL.map((l) => l.index).sort()).toEqual([1, 2, 3, 4, 5, 6]);
  });

  it("every level badge exists in the badge catalogue", () => {
    const badgeIds = new Set(BADGES.map((b) => b.id));
    for (const level of LEVELS_ALL) {
      expect(badgeIds.has(level.badgeId), `missing badge ${level.badgeId}`).toBe(true);
    }
  });

  it("badge ids are unique", () => {
    const ids = BADGES.map((b) => b.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});

/* ============================================================
   Monetisation / settings
   ============================================================ */

describe("monetisation settings", () => {
  it("the monthly price is a positive number", () => {
    expect(typeof MONTHLY_PRICE).toBe("number");
    expect(Number.isFinite(MONTHLY_PRICE)).toBe(true);
    expect(MONTHLY_PRICE).toBeGreaterThan(0);
  });

  it("seeded platform settings price the plan", () => {
    const settings = SEED_SETTINGS();
    expect(settings.monthlyPrice).toBeGreaterThan(0);
    expect(settings.monthlyPrice).toBe(MONTHLY_PRICE);
    expect(settings.currency.length).toBe(3);
    expect(settings.trialDays).toBeGreaterThan(0);
  });
});

/* ============================================================
   Timing helpers used by the SRS schedule
   ============================================================ */

describe("schedule constants", () => {
  it("a day is 24h in ms", () => {
    expect(DAY).toBe(86_400_000);
  });
});
