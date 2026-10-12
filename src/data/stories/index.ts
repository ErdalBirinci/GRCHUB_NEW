import type { LabStory } from "../../types";
import { LAB_STORIES_L1 } from "./l1";
import { LAB_STORIES_L2 } from "./l2";
import { LAB_STORIES_L3 } from "./l3";
import { LAB_STORIES_L4 } from "./l4";
import { LAB_STORIES_L5 } from "./l5";
import { LAB_STORIES_L6 } from "./l6";

/**
 * All 18 lab story missions, keyed by lab id.
 * Every lab becomes a playable story: briefing → chapters (dialogues,
 * decisions, mini-game puzzles) → final report → scored debrief.
 */
export const LAB_STORIES: Record<string, LabStory> = {
  ...LAB_STORIES_L1,
  ...LAB_STORIES_L2,
  ...LAB_STORIES_L3,
  ...LAB_STORIES_L4,
  ...LAB_STORIES_L5,
  ...LAB_STORIES_L6,
};

export const getLabStory = (labId: string): LabStory | undefined => LAB_STORIES[labId];
