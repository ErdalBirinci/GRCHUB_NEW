import React from "react";
import { act, cleanup, render } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { StoreProvider, useStore } from "../src/store/StoreContext";
import type { ActionResult } from "../src/store/StoreContext";
import type { Progress, ReviewItem } from "../src/types";
import { XP_RULES } from "../src/types";
import { QUIZZES } from "../src/data/quizBank";
import { LESSONS } from "../src/data/curriculum";
import { LABS } from "../src/data/labs";
import { Review } from "../src/views/Review";
import { dayKey } from "../src/lib/format";

/* ============================================================
   Harness — render the real store and read committed state
   ============================================================ */

type Store = ReturnType<typeof useStore>;

const DAY = 86_400_000;
const STATE_KEY = "grchub.state.v1";

/** Renders the live progress as JSON so assertions read committed state. */
const Probe: React.FC = () => {
  const { user } = useStore();
  return (
    <div
      data-testid="probe"
      data-user-id={user?.id ?? ""}
      data-progress={JSON.stringify(user?.progress ?? null)}
      data-activity={JSON.stringify(user?.activity ?? null)}
    />
  );
};

/** Captures the newest context value after every commit. */
const Capture: React.FC = () => {
  const store = useStore();
  React.useEffect(() => {
    latest = store;
  });
  return null;
};

let latest: Store | undefined;

const mountStore = () => {
  latest = undefined;
  return render(
    <StoreProvider>
      <Capture />
      <Probe />
    </StoreProvider>,
  );
};

const readProgress = (): Progress => {
  const el = document.querySelector('[data-testid="probe"]');
  if (!el) throw new Error("probe component not rendered");
  const raw = el.getAttribute("data-progress");
  const parsed = JSON.parse(raw ?? "null") as Progress | null;
  if (!parsed) throw new Error("no signed-in user — call login() first");
  return parsed;
};

const readActivity = (): { at: number; kind: string; text: string }[] => {
  const el = document.querySelector('[data-testid="probe"]');
  const raw = el?.getAttribute("data-activity") ?? "null";
  return JSON.parse(raw) as { at: number; kind: string; text: string }[];
};

const storeNow = (): Store => {
  if (!latest) throw new Error("store not captured yet");
  return latest;
};

/** Sign in as the deterministic demo learner. */
const loginDemo = () => {
  let out: { ok: boolean; error?: string } | undefined;
  act(() => {
    out = storeNow().login("demo@grchub.io", "demo1234");
  });
  if (!out?.ok) throw new Error(`demo login failed: ${out?.error}`);
};

const queueOf = (p: Progress) => p.reviewQueue ?? {};

/** "≈ now + n days" with a generous window for CI slowness. */
const assertDueInDays = (dueAt: number | undefined, days: number) => {
  expect(dueAt, "dueAt must be set").toBeGreaterThan(0);
  expect(dueAt ?? 0).toBeGreaterThanOrEqual(Date.now() + days * DAY - 10_000);
  expect(dueAt ?? 0).toBeLessThanOrEqual(Date.now() + days * DAY + 10_000);
};

beforeEach(() => {
  localStorage.clear();
});

afterEach(() => {
  cleanup();
  localStorage.clear();
});

/* ============================================================
   a) gradeQuiz queues missed questions
   ============================================================ */

describe("gradeQuiz — smart review queueing", () => {
  it("queues every missed question with a +1 day re-test", () => {
    mountStore();
    loginDemo();

    const before = readProgress();
    const quiz = QUIZZES.find((q) => q.id === "quiz-l1")!;
    let result: ActionResult | undefined;
    act(() => {
      result = storeNow().gradeQuiz(quiz.id, 10, 12, ["q1-1", "q1-2"]);
    });
    const after = readProgress();

    expect(result?.passed).toBe(true);
    expect(after.quizResults[quiz.id]).toMatchObject({ score: 10, total: 12 });

    const queue = queueOf(after);
    expect(Object.keys(queue).sort()).toEqual(["q1-1", "q1-2"]);
    for (const id of ["q1-1", "q1-2"]) {
      const item = queue[id];
      expect(item, `queue entry for ${id} must exist`).toBeDefined();
      expect(item.quizId).toBe(quiz.id);
      expect(item.wrongCount).toBe(1);
      expect(item.streak).toBe(0);
      expect(item.lastReviewedAt ?? null).toBeNull();
      assertDueInDays(item.dueAt, 1);
    }

    // XP moved (12 per correct answer + the daily-quest bonus)
    expect(after.xp).toBeGreaterThan(before.xp);
  });

  it("re-grading the same quiz bumps wrongCount instead of duplicating cards", () => {
    mountStore();
    loginDemo();

    act(() => {
      storeNow().gradeQuiz("quiz-l1", 10, 12, ["q1-1"]);
    });
    const first = readProgress();
    expect(queueOf(first)["q1-1"].wrongCount).toBe(1);

    let result: ActionResult | undefined;
    act(() => {
      result = storeNow().gradeQuiz("quiz-l1", 11, 12, ["q1-1"]);
    });
    const second = readProgress();

    expect(result?.passed).toBe(true);
    expect(Object.keys(queueOf(second))).toEqual(["q1-1"]);
    expect(queueOf(second)["q1-1"].wrongCount).toBe(2);
    expect(queueOf(second)["q1-1"].streak).toBe(0);
    assertDueInDays(queueOf(second)["q1-1"].dueAt, 1);
  });

  it("ignores unknown question ids and needs no wrong ids for a clean run", () => {
    mountStore();
    loginDemo();
    act(() => {
      storeNow().gradeQuiz("quiz-l1", 12, 12, ["q1-1", "not-a-question"]);
    });
    const p = readProgress();
    expect(Object.keys(queueOf(p))).toEqual(["q1-1"]);

    act(() => {
      storeNow().gradeQuiz("quiz-l2", 12, 12, []);
    });
    const p2 = readProgress();
    // quiz-l2 added no new cards, the queue only keeps the q1-1 entry
    expect(Object.keys(queueOf(p2))).toEqual(["q1-1"]);
  });
});

/* ============================================================
   b) reviewResult SRS ladder 1 → 3 → 7 → graduate
   ============================================================ */

describe("reviewResult — spaced repetition ladder", () => {
  const primeQueue = () => {
    mountStore();
    loginDemo();
    act(() => {
      storeNow().gradeQuiz("quiz-l1", 10, 12, ["q1-1"]);
    });
  };

  it("remembered: streak 1 → +3 days, streak 2 → +7 days, streak 3 graduates", () => {
    primeQueue();
    const seeded = readProgress();
    expect(queueOf(seeded)["q1-1"].streak).toBe(0);
    const xpStart = seeded.xp;
    const reviewedAt: number[] = [];

    // ---- 1st recall ----
    let first: ActionResult | undefined;
    act(() => {
      first = storeNow().reviewResult("q1-1", true);
    });
    let p = readProgress();
    expect(first!.xp - first!.questBonus).toBe(XP_RULES.reviewCorrect);
    expect(p.xp - xpStart).toBe(first!.xp);
    let item = queueOf(p)["q1-1"];
    expect(item.streak).toBe(1);
    reviewedAt.push(item.lastReviewedAt ?? 0);
    expect(reviewedAt[0]).toBeGreaterThan(0);
    assertDueInDays(item.dueAt, 3);
    expect(readActivity()[0]).toMatchObject({ kind: "review" });
    expect(readActivity()[0].text).toContain("Recalled");

    // ---- 2nd recall ----
    let second: ActionResult | undefined;
    act(() => {
      second = storeNow().reviewResult("q1-1", true);
    });
    p = readProgress();
    expect(second!.xp - second!.questBonus).toBe(XP_RULES.reviewCorrect);
    expect(p.xp - xpStart).toBe(first!.xp + second!.xp);
    item = queueOf(p)["q1-1"];
    expect(item.streak).toBe(2);
    expect(item.lastReviewedAt ?? 0).toBeGreaterThanOrEqual(reviewedAt[0]);
    assertDueInDays(item.dueAt, 7);

    // ---- 3rd recall: graduates, leaves the queue ----
    let third: ActionResult | undefined;
    act(() => {
      third = storeNow().reviewResult("q1-1", true);
    });
    p = readProgress();
    expect(third!.xp - third!.questBonus).toBe(XP_RULES.reviewCorrect);
    expect(p.xp - xpStart).toBe(first!.xp + second!.xp + third!.xp);
    expect(Object.keys(queueOf(p))).toEqual([]);

    // A graduated card is still a no-op for the schedule — the queue stays
    // clear and the recall XP is still paid (the store treats "I remembered
    // it" as a recall regardless of the schedule state).
    let fourth: ActionResult | undefined;
    act(() => {
      fourth = storeNow().reviewResult("q1-1", true);
    });
    const done = readProgress();
    expect(fourth!.xp - fourth!.questBonus).toBe(XP_RULES.reviewCorrect);
    expect(done.xp).toBe(p.xp + fourth!.xp);
    expect(Object.keys(queueOf(done))).toEqual([]);
  });

  it("forgotten: streak resets, wrongCount +1, back tomorrow, 0 XP", () => {
    primeQueue();
    act(() => {
      storeNow().reviewResult("q1-1", true);
    });
    const banked = readProgress();
    expect(queueOf(banked)["q1-1"].streak).toBe(1);

    let res: ActionResult | undefined;
    act(() => {
      res = storeNow().reviewResult("q1-1", false);
    });
    const p = readProgress();
    expect(res!.xp).toBe(0);
    expect(p.xp).toBe(banked.xp);

    const item = queueOf(p)["q1-1"];
    expect(item.streak).toBe(0);
    expect(item.wrongCount).toBe(2); // 1 from the quiz miss + 1 forgotten review
    expect(item.lastReviewedAt ?? 0).toBeGreaterThan(0);
    assertDueInDays(item.dueAt, 1);
    expect(readActivity()[0].text).toContain("Forgot");
  });

  it("reviewResult mutates the persisted reviewQueue entry (KNOWN BUG probe)", () => {
    // Regression probe for the live-app symptom: the activity feed says
    // "Recalled …" and XP goes up, but the queue card itself appears frozen
    // at streak 0 / lastReviewedAt null. TODO(bug) keep until fixed.
    primeQueue();
    const before = readProgress();
    expect(queueOf(before)["q1-1"]).toMatchObject({ streak: 0 });
    expect(queueOf(before)["q1-1"].lastReviewedAt ?? null).toBeNull();

    let res: ActionResult | undefined;
    act(() => {
      res = storeNow().reviewResult("q1-1", true);
    });

    // The activity feed and XP side effects DO land…
    expect(res!.xp - res!.questBonus).toBe(XP_RULES.reviewCorrect);
    expect(readActivity()[0].text).toContain("Recalled");
    expect(readProgress().xp).toBe(before.xp + res!.xp);

    // …so the queue card must survive the same commit. TODO(bug)
    const after = readProgress();
    const items = Object.values(queueOf(after));
    expect(
      items.length,
      "reviewQueue must still hold the graded card after reviewResult committed",
    ).toBe(1);
    const item = queueOf(after)["q1-1"];
    expect(
      item,
      "reviewQueue entry for q1-1 must survive the commit (live-app bug: card stays streak 0 / lastReviewedAt null)",
    ).toBeDefined();
    expect(
      item?.streak,
      "queued card streak should advance to 1 after a recall",
    ).toBe(1);
    expect(
      item?.lastReviewedAt ?? 0,
      "queued card lastReviewedAt should be stamped by the same commit",
    ).toBeGreaterThan(0);
    assertDueInDays(item?.dueAt, 3);

    // and it must be visible to the persistence layer too
    const persisted = JSON.parse(localStorage.getItem(STATE_KEY) ?? "{}") as {
      users?: Progress extends never ? never : { progress?: Progress }[];
    };
    const demo = persisted.users?.find((u) => u.progress && queueOf(u.progress)["q1-1"]);
    expect(demo, "persisted state must contain the updated queue card").toBeTruthy();
  });
});

/* ============================================================
   d) other store invariants
   ============================================================ */

describe("other store invariants", () => {
  it("submitLab with storyComplete passes and banks the full XP", () => {
    mountStore();
    loginDemo();
    const lab = LABS[0];
    expect(lab.story, "LABS[0] should carry a story mission").toBeTruthy();

    const before = readProgress();
    let res: ActionResult | undefined;
    act(() => {
      res = storeNow().submitLab(lab.id, {}, true);
    });
    const after = readProgress();

    expect(res!.passed).toBe(true);
    expect(res!.xp - res!.questBonus).toBe(lab.xp);
    expect(after.xp).toBe(before.xp + res!.xp);
    expect(after.completedLabs).toContain(lab.id);
    // the "Cleared the story mission …" event is in the feed (the badge
    // grant that follows may be unshifted in front of it)
    expect(readActivity().some((a) => a.text.includes("story mission"))).toBe(true);
  });

  it("submitLab without storyComplete needs 60% of the steps answered", () => {
    mountStore();
    loginDemo();
    const lab = LABS[0];

    let poor: ActionResult | undefined;
    act(() => {
      poor = storeNow().submitLab(lab.id, { [lab.steps[0].id]: "a real answer" }, false);
    });
    expect(poor!.passed).toBe(false);

    let good: ActionResult | undefined;
    act(() => {
      good = storeNow().submitLab(
        lab.id,
        Object.fromEntries(lab.steps.slice(0, 4).map((s) => [s.id, "a real answer"])),
        false,
      );
    });
    expect(good!.passed).toBe(true);
    expect(readProgress().completedLabs).toContain(lab.id);
  });

  it("a perfect quiz score grants badge-perfect for a fresh learner", () => {
    mountStore();
    act(() => {
      storeNow().signup("Perfect Pat", "perfect@example.com", "secret1234");
    });
    const before = readProgress();
    expect(before.badges).not.toContain("badge-perfect");

    let res: ActionResult | undefined;
    act(() => {
      res = storeNow().gradeQuiz("quiz-l1", 12, 12, []);
    });
    const after = readProgress();

    const expectedXp = 12 * XP_RULES.quizCorrect + XP_RULES.quizPerfectBonus;
    expect(res!.passed).toBe(true);
    expect(res!.xp - res!.questBonus).toBe(expectedXp);
    expect(res!.earnedBadges.map((b) => b.id)).toContain("badge-perfect");
    expect(after.badges).toContain("badge-perfect");
    expect(after.xp).toBe(expectedXp + res!.questBonus);
  });

  it("completeLesson adds XP, records the lesson and starts a streak", () => {
    mountStore();
    act(() => {
      storeNow().signup("Lesson Lou", "lesson@example.com", "secret1234");
    });
    const lesson = LESSONS[0];

    let res: ActionResult | undefined;
    act(() => {
      res = storeNow().completeLesson(lesson);
    });
    const after = readProgress();

    expect(res!.xp - res!.questBonus).toBe(lesson.xp);
    expect(after.completedLessons).toEqual([lesson.id]);
    expect(after.xp).toBe(lesson.xp + res!.questBonus);
    expect(after.streak).toBe(1);
    expect(after.longestStreak).toBe(1);
    expect(after.lastActiveDay).toBe(dayKey());
    expect(after.badges).toContain("badge-first-lesson");
  });

  it("markDocRead pays once — the second read pays nothing", () => {
    mountStore();
    loginDemo();
    const before = readProgress();

    let first: ActionResult | undefined;
    act(() => {
      first = storeNow().markDocRead("doc-gdpr", "GDPR");
    });
    const afterFirst = readProgress();
    expect(first!.xp - first!.questBonus).toBe(XP_RULES.docRead);
    expect(afterFirst.xp).toBe(before.xp + first!.xp);
    expect(afterFirst.readDocs).toContain("doc-gdpr");

    let second: ActionResult | undefined;
    act(() => {
      second = storeNow().markDocRead("doc-gdpr", "GDPR");
    });
    const afterSecond = readProgress();
    expect(second!.xp).toBe(0);
    expect(afterSecond.xp).toBe(afterFirst.xp);
    expect(afterSecond.readDocs.filter((d) => d === "doc-gdpr")).toHaveLength(1);
  });

  it("only an un-queued id can produce the reported symptom", () => {
    // TODO(bug) This is the ONLY path in the store that yields the reported
    // live-app symptom ("Recalled …" + XP, but the queue card never moves):
    // `reviewResult`'s mutate bails out on an id that is not in the queue
    // while `learn` still pays XP and logs the activity:
    //   src/store/StoreContext.tsx:686 — `if (!prev) return p;`
    // Callers must therefore pass ids read from the queue itself.
    mountStore();
    loginDemo();

    let res: ActionResult | undefined;
    act(() => {
      res = storeNow().reviewResult("q1-1", true); // never queued
    });
    const p = readProgress();
    expect(res!.xp - res!.questBonus).toBe(XP_RULES.reviewCorrect); // XP + activity land
    expect(readActivity().some((a) => a.text.includes("Recalled"))).toBe(true);
    expect(Object.keys(queueOf(p))).toEqual([]); // nothing to schedule
    // …and queuing the same id afterwards makes the mutation stick again
    act(() => {
      storeNow().gradeQuiz("quiz-l1", 10, 12, ["q1-1"]);
    });
    act(() => {
      storeNow().reviewResult("q1-1", true);
    });
    expect(queueOf(readProgress())["q1-1"]).toMatchObject({ streak: 1 });
  });
});

/* ============================================================
   Live-app regression — the real Review view, booted from a
   persisted snapshot, exactly like the browser does it.
   ============================================================ */
describe("Review view — live-app regression", () => {
  const queueFromStorage = (): Record<string, ReviewItem> => {
    const state = JSON.parse(localStorage.getItem(STATE_KEY) ?? "{}") as {
      users?: { id: string; progress: Progress }[];
    };
    const demo = state.users?.find((u) => u.id === "u-demo");
    if (!demo) throw new Error("demo user missing from persisted state");
    return (demo.progress.reviewQueue ?? {}) as Record<string, ReviewItem>;
  };

  it("grading a card in the view advances the persisted queue card", async () => {
    // Boot 1 — queue a card through the real store actions.
    let utils = render(
      <StoreProvider>
        <Capture />
      </StoreProvider>,
    );
    act(() => {
      storeNow().login("demo@grchub.io", "demo1234");
    });
    act(() => {
      storeNow().gradeQuiz("quiz-l1", 10, 12, ["q1-1"]);
    });
    expect(queueFromStorage()["q1-1"]).toMatchObject({ streak: 0, wrongCount: 1 });
    utils.unmount();

    // Boot 2 — make the card due and persist that snapshot for the app to read.
    const state = JSON.parse(localStorage.getItem(STATE_KEY) ?? "{}");
    const demo = state.users.find((u: { id: string }) => u.id === "u-demo");
    demo.progress.reviewQueue["q1-1"].dueAt = Date.now() - 60_000;
    demo.progress.dailyQuestDone = true; // isolate the recall XP from the bonus
    localStorage.setItem(STATE_KEY, JSON.stringify(state));

    // Boot 3 — render the real Review route from that persisted state.
    latest = undefined;
    utils = render(
      <StoreProvider>
        <Capture />
        <MemoryRouter initialEntries={["/app/review"]}>
          <Routes>
            <Route path="/app/review" element={<Review />} />
          </Routes>
        </MemoryRouter>
      </StoreProvider>,
    );
    expect(latest!.user?.progress.reviewQueue?.["q1-1"]).toBeTruthy();

    // reveal the answer, then self-grade the card
    const option = [...document.querySelectorAll("button")].find((b) =>
      (b.textContent ?? "").trim().startsWith("A"),
    );
    expect(option, "the flashcard should offer answer options").toBeTruthy();
    await act(async () => {
      option!.click();
    });
    const remembered = [...document.querySelectorAll("button")].find((b) =>
      b.textContent?.includes("I remembered it"),
    );
    expect(remembered, "the self-grade buttons should appear").toBeTruthy();
    await act(async () => {
      remembered!.click();
    });

    // The activity feed and XP moved…
    const activity = latest!.user!.activity;
    expect(activity[0].text).toContain("Recalled");
    expect(latest!.user!.progress.xp).toBeGreaterThan(1480);

    // …and so did the queue card — this is what the live-app bug reported as
    // stuck at streak 0 / lastReviewedAt null. TODO(bug) keep guarding it.
    const persisted = queueFromStorage()["q1-1"];
    expect(
      persisted,
      "reviewQueue card for q1-1 must survive the commit (live-app bug: card stayed streak 0 / lastReviewedAt null)",
    ).toBeDefined();
    expect(persisted.streak).toBe(1);
    expect(persisted.wrongCount).toBe(1);
    expect(persisted.lastReviewedAt ?? 0).toBeGreaterThan(0);
    expect(persisted.dueAt).toBeGreaterThan(Date.now() + 2 * DAY);
  });
});
