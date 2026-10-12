import { describe, expect, it } from "vitest";
import { parseAppState } from "../src/store/schema";

/* ============================================================
   Persistence guard — a corrupt, stale or half-written save
   must never reach the app as `AppState`.
   ============================================================ */

describe("parseAppState", () => {
  it("rejects malformed JSON with null so the caller reseeds", () => {
    expect(parseAppState("{not json")).toBeNull();
    expect(parseAppState("")).toBeNull();
    expect(parseAppState("null")).toBeNull();
  });

  it("accepts a well-formed snapshot", () => {
    const payload = {
      users: [
        {
          id: "u-1",
          name: "Nova",
          email: "nova@grchub.io",
          password: "x",
          role: "learner",
          status: "active",
          progress: {
            xp: 1200,
            streak: 3,
            longestStreak: 9,
            lastActiveDay: "2026-10-10",
            completedLessons: ["l1e1"],
            quizResults: { q1: { score: 9, total: 12, at: 1 } },
            completedLabs: [],
            playedGames: {},
            badges: ["b-first-step"],
            certificates: [],
            readDocs: [],
            dailyQuestDone: false,
            goalXpPerDay: 25,
          },
          activity: [],
        },
      ],
      currentUserId: "u-1",
      invoices: [],
      certificates: [],
      announcements: [],
      certCounter: 4,
    };
    const state = parseAppState(JSON.stringify(payload));
    expect(state).not.toBeNull();
    expect(state?.users).toHaveLength(1);
    expect(state?.users[0].name).toBe("Nova");
    expect(state?.users[0].progress.xp).toBe(1200);
    expect(state?.users[0].progress.completedLessons).toEqual(["l1e1"]);
    expect(state?.certCounter).toBe(4);
  });

  it("backfills missing progress fields from older saves", () => {
    /* a Level-1 era save: no readDocs, no reviewQueue, no playedGames */
    const state = parseAppState(
      JSON.stringify({
        users: [
          {
            id: "u-1",
            name: "Old",
            email: "old@grchub.io",
            password: "x",
            progress: { xp: 40, completedLessons: ["l1e1"] },
          },
        ],
        currentUserId: "u-1",
      }),
    );
    expect(state).not.toBeNull();
    const p = state?.users[0].progress;
    expect(p?.xp).toBe(40);
    expect(p?.readDocs).toEqual([]);
    expect(p?.reviewQueue).toEqual({});
    expect(p?.playedGames).toEqual({});
    expect(p?.badges).toEqual([]);
    expect(p?.lastActiveDay).toBe("");
    expect(state?.settings.trialDays).toBe(7);
    expect(state?.certCounter).toBe(1);
  });

  it("repairs mistyped values instead of crashing views", () => {
    const state = parseAppState(
      JSON.stringify({
        users: [
          {
            id: "u-1",
            name: "Weird",
            email: "weird@grchub.io",
            password: "x",
            role: "moderator",
            status: "past_due",
            progress: { xp: "not-a-number", streak: null, completedLessons: "nope" },
            activity: "also-wrong",
          },
        ],
        certificates: [{ certNo: "GRCHUB-2026-L1-0009" }],
        settings: { monthlyPrice: "49.99 EUR" },
      }),
    );
    expect(state).not.toBeNull();
    const u = state?.users[0];
    expect(u?.role).toBe("learner"); // unknown enum falls back
    expect(u?.status).toBe("past_due");
    expect(u?.progress.xp).toBe(0);
    expect(u?.progress.streak).toBe(0);
    expect(u?.progress.completedLessons).toEqual([]);
    expect(u?.activity).toEqual([]);
    expect(state?.certificates[0].holderName).toBe("");
    /* the whole settings object was malformed → its catch() defaults apply */
    expect(state?.settings.monthlyPrice).toBe(49.99);
    expect(state?.settings.trialDays).toBe(7);
  });

  it("survives an empty users array (caller decides to reseed)", () => {
    const state = parseAppState(
      JSON.stringify({ users: [], currentUserId: "u-1" }),
    );
    expect(state?.users).toHaveLength(0);
  });
});
