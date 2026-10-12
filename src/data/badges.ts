import type { Badge } from "../types";

/**
 * 12 badges: 6 awarded on level completion (tier = level index)
 * + 6 achievement badges available at any time (tier = 0).
 */
export const BADGES: Badge[] = [
  /* ---------- Level badges ---------- */
  {
    id: "badge-l1",
    name: "Foundation Initiate",
    description: "Completed Level 1 and proved you speak GRC fluently.",
    icon: "compass",
    rarity: "common",
    tier: 1,
    color: "navy",
    criteria: "Finish all Level 1 lessons and pass the Foundation Checkpoint.",
  },
  {
    id: "badge-l2",
    name: "Risk Scout",
    description: "Reads a process and sees the risk hiding inside it.",
    icon: "radar",
    rarity: "rare",
    tier: 2,
    color: "flame",
    criteria: "Finish all Level 2 lessons and pass the Risk checkpoint.",
  },
  {
    id: "badge-l3",
    name: "Compliance Practitioner",
    description: "Turns legal text into controls that auditors accept.",
    icon: "scroll",
    rarity: "rare",
    tier: 3,
    color: "mint",
    criteria: "Finish all Level 3 lessons and pass the Compliance checkpoint.",
  },
  {
    id: "badge-l4",
    name: "Control Specialist",
    description: "Designs controls that survive contact with reality.",
    icon: "sliders",
    rarity: "epic",
    tier: 4,
    color: "sky",
    criteria: "Finish all Level 4 lessons and pass the Controls checkpoint.",
  },
  {
    id: "badge-l5",
    name: "Assurance Strategist",
    description: "Keeps organisations audit-ready and incident-ready.",
    icon: "search",
    rarity: "epic",
    tier: 5,
    color: "grape",
    criteria: "Finish all Level 5 lessons and pass the Assurance checkpoint.",
  },
  {
    id: "badge-l6",
    name: "GRC Master",
    description: "Runs the programme, owns the roadmap, briefs the board.",
    icon: "crown",
    rarity: "legendary",
    tier: 6,
    color: "gold",
    criteria: "Complete the capstone and finish the full 24-week programme.",
  },

  /* ---------- Achievement badges ---------- */
  {
    id: "badge-first-lesson",
    name: "First Step",
    description: "Completed your very first GRCHub lesson.",
    icon: "footprints",
    rarity: "common",
    tier: 0,
    color: "flame",
    criteria: "Complete any lesson.",
  },
  {
    id: "badge-streak-7",
    name: "Week of Fire",
    description: "Showed up seven days in a row without breaking the chain.",
    icon: "flame",
    rarity: "rare",
    tier: 0,
    color: "flame",
    criteria: "Reach a 7-day learning streak.",
  },
  {
    id: "badge-perfect",
    name: "Perfect Round",
    description: "Nailed a checkpoint quiz with zero mistakes.",
    icon: "target",
    rarity: "rare",
    tier: 0,
    color: "mint",
    criteria: "Score 100% on any checkpoint quiz.",
  },
  {
    id: "badge-lab-1",
    name: "Lab Technician",
    description: "Submitted your first hands-on deliverable.",
    icon: "flask",
    rarity: "common",
    tier: 0,
    color: "sky",
    criteria: "Complete any lab.",
  },
  {
    id: "badge-game-1",
    name: "Arcade Pilot",
    description: "Won your first GRC mini-game.",
    icon: "gamepad",
    rarity: "common",
    tier: 0,
    color: "grape",
    criteria: "Win any mini-game.",
  },
  {
    id: "badge-all-labs",
    name: "Hands-On Hero",
    description: "Completed every lab in the programme — theory is nothing without practice.",
    icon: "wrench",
    rarity: "legendary",
    tier: 0,
    color: "gold",
    criteria: "Complete all labs across the six levels.",
  },
];

export const getBadge = (id: string): Badge | undefined =>
  BADGES.find((b) => b.id === id);

export const RARITY_LABEL: Record<Badge["rarity"], string> = {
  common: "Common",
  rare: "Rare",
  epic: "Epic",
  legendary: "Legendary",
};

/** Palette per rarity used for the medallion gradient. */
export const RARITY_GRADIENT: Record<Badge["rarity"], [string, string]> = {
  common: ["#4b7db8", "#123059"],
  rare: ["#ff9436", "#f26508"],
  epic: ["#9b85ff", "#7c5cff"],
  legendary: ["#ffd3ab", "#ff7a18"],
};
