import React from "react";
import { act, cleanup, fireEvent, render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { StoreProvider } from "../src/store/StoreContext";
import { StoryMission } from "../src/components/mission/StoryMission";
import { LABS } from "../src/data/labs";
import type { Lab } from "../src/types";

/* ============================================================
   StoryMission — briefing, chapter HUD and the preview embed
   ============================================================ */

const STATE_KEY = "grchub.state.v1";

const storyLab: Lab = LABS[0];

const renderMission = (props: { previewChapters?: number } = {}) => {
  const utils = render(
    <StoreProvider>
      <MemoryRouter>
        <StoryMission lab={storyLab} story={storyLab.story!} preview {...props} />
      </MemoryRouter>
    </StoreProvider>,
  );
  return utils;
};

const buttonByText = (text: string): HTMLButtonElement => {
  const found = [...document.querySelectorAll("button")].find((b) =>
    (b.textContent ?? "").includes(text),
  );
  if (!found) throw new Error(`no button containing "${text}"`);
  return found as HTMLButtonElement;
};

const chapterTiles = (): Element[] =>
  [...document.querySelectorAll('[role="listitem"][aria-label^="Chapter "]')];

/**
 * `AnimatePresence mode="wait"` finishes exit animations on rAF/timers, so
 * poll until the next piece of UI has actually mounted.
 */
const buttonAppears = async (match: (text: string) => boolean): Promise<HTMLButtonElement> => {
  for (let i = 0; i < 40; i++) {
    const found = [...document.querySelectorAll("button")].find((b) =>
      match(b.textContent ?? ""),
    );
    if (found) return found as HTMLButtonElement;
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 50));
    });
  }
  throw new Error("button never appeared");
};

const clickButton = async (el: HTMLButtonElement) => {
  await act(async () => {
    fireEvent.click(el);
  });
};

beforeEach(() => {
  localStorage.clear();
});

afterEach(() => {
  cleanup();
  localStorage.clear();
});

describe("StoryMission — preview embed", () => {
  it("renders the mission briefing with stats, cast and deliverable", () => {
    renderMission();

    const body = document.body.textContent ?? "";
    // briefing header + cinematic hook
    expect(body).toContain("Mission briefing");
    expect(body).toContain(storyLab.story!.hook);

    // dossier chips
    expect(body).toContain(storyLab.industry!);
    expect(body).toContain(storyLab.orgSize!);
    expect(body).toContain(storyLab.stakes!);

    // contacts
    for (const c of storyLab.story!.characters) {
      expect(body).toContain(c.name);
      expect(body).toContain(c.role);
    }

    // mission stats — chapter / mini-game / reward / hearts tiles
    const scenes = storyLab.story!.scenes;
    const puzzles = scenes.filter((s) => s.kind !== "dialogue" && s.kind !== "report").length;
    expect(body).toContain("Chapters");
    expect(body).toContain(String(scenes.length));
    expect(body).toContain("Mini-games");
    expect(body).toContain(String(puzzles));
    expect(body).toContain("Reward");
    expect(body).toContain(`+${storyLab.xp} XP`);
    expect(body).toContain("Hearts");
    expect(body).toContain("Final deliverable");
    expect(body).toContain(storyLab.deliverable);

    // preview CTA
    expect(buttonByText("Play the preview")).toBeTruthy();
  });

  it("starting the preview shows the chapter HUD and an aria-live region", () => {
    renderMission();
    const scenes = storyLab.story!.scenes;

    act(() => {
      fireEvent.click(buttonByText("Play the preview"));
    });

    // one HUD tile per chapter, each labelled "Chapter N: …"
    const tiles = chapterTiles();
    expect(tiles.length).toBe(scenes.length);
    tiles.forEach((tile, i) => {
      expect(tile.getAttribute("aria-label")).toMatch(new RegExp(`^Chapter ${i + 1}: `));
    });

    // the chapter track is a labelled list
    const track = document.querySelector('[role="list"][aria-label="Chapters"]');
    expect(track).toBeTruthy();

    // position readout + score + hearts
    const body = document.body.textContent ?? "";
    expect(body).toContain(`Ch. 1/${scenes.length}`);
    expect(document.querySelector('[aria-label$="of 3 hearts left"]')).toBeTruthy();

    // screen-reader status line
    const live = document.querySelector('[aria-live="polite"]');
    expect(live, "aria-live status region must exist while playing").toBeTruthy();
  });

  it("previewChapters caps the mission to the first chapters", () => {
    renderMission({ previewChapters: 2 });

    // briefing stat reflects the cap
    const briefBody = document.body.textContent ?? "";
    expect(briefBody).toContain("Chapters");
    expect(briefBody).toContain("2");

    act(() => {
      fireEvent.click(buttonByText("Play the preview"));
    });

    const tiles = chapterTiles();
    expect(tiles.length).toBe(2);
    expect(tiles[0].getAttribute("aria-label")).toMatch(/^Chapter 1: /);
    expect(tiles[1].getAttribute("aria-label")).toMatch(/^Chapter 2: /);
    expect(document.body.textContent).toContain("Ch. 1/2");
    // the capped run only offers the first two scenes
    const scenes = storyLab.story!.scenes.slice(0, 2);
    expect(scenes[0].kind).toBe("dialogue");
    expect(scenes[1].kind).toBe("choice");
  });

  it("preview mode never writes to the store persistence key", async () => {
    renderMission();

    // the provider persists the initial snapshot on mount
    const before = localStorage.getItem(STATE_KEY);
    expect(before, "store snapshot must exist after mount").toBeTruthy();

    // play through the capped preview: dialogue → choice
    await clickButton(buttonByText("Play the preview"));

    // advance the dialogue scene line by line until it clears itself
    for (let i = 0; i < 4; i++) {
      const next = await buttonAppears((t) => t.startsWith("Next")).catch(() => null);
      if (!next) break;
      await clickButton(next);
    }
    await buttonAppears((t) => t.includes("Continue"));
    expect(document.body.textContent).toContain("Scene cleared");

    // move to the choice chapter and clear it too
    await clickButton(buttonByText("Continue"));
    const answer = storyLab.story!.scenes[1];
    if (answer.kind === "choice") {
      const correct = await buttonAppears((t) => t.includes(answer.options[answer.answer]));
      await clickButton(correct);
    }
    expect(document.body.textContent).toContain("Chapter cleared");

    // the store snapshot is byte-identical — preview writes nothing
    expect(localStorage.getItem(STATE_KEY)).toBe(before);
  });
});
