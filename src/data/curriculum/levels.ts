import type { Level } from "../../types";

/**
 * GRCHub learning journey — 6 levels across a 24-week programme.
 * One month (4 weeks) per level. Every level awards a rank + a badge + a certificate.
 */
export const LEVELS: Level[] = [
  {
    id: "l1",
    index: 1,
    title: "GRC Foundations",
    subtitle: "Speak the language of governance, risk and compliance",
    rank: "GRC Explorer",
    weeks: [1, 4],
    tagline: "Where every GRC career starts",
    description:
      "Understand what GRC really covers, how the pieces fit together inside a modern organisation, and the vocabulary that separates professionals from spectators.",
    competencies: [
      "GRC landscape & value",
      "Frameworks, standards & laws",
      "Three lines model",
      "Professional vocabulary",
    ],
    badgeId: "badge-l1",
    color: "navy",
  },
  {
    id: "l2",
    index: 2,
    title: "Risk Management",
    subtitle: "Find, analyse and treat risk like a practitioner",
    rank: "Risk Scout",
    weeks: [5, 8],
    tagline: "See risk before it becomes an incident",
    description:
      "Build a working risk instinct: taxonomies, heat maps, appetite and tolerance, treatment options and a risk register you can defend in any steering meeting.",
    competencies: [
      "Risk taxonomy",
      "Qualitative & quantitative analysis",
      "Appetite, tolerance & KRI",
      "Risk treatment & registers",
    ],
    badgeId: "badge-l2",
    color: "flame",
  },
  {
    id: "l3",
    index: 3,
    title: "Compliance Intelligence",
    subtitle: "Turn regulation into working controls",
    rank: "Compliance Practitioner",
    weeks: [9, 12],
    tagline: "From legal text to evidence",
    description:
      "Decode GDPR, NIS2, DORA, ISO 27001, SOC 2 and the EU AI Act — then convert obligations into obligations registers, controls, tests and monitoring.",
    competencies: [
      "Regulatory mapping",
      "Obligation registers",
      "Control testing & evidence",
      "Regulatory change management",
    ],
    badgeId: "badge-l3",
    color: "mint",
  },
  {
    id: "l4",
    index: 4,
    title: "Governance & Controls",
    subtitle: "Design the machinery that keeps the business safe",
    rank: "Control Specialist",
    weeks: [13, 16],
    tagline: "Controls that actually work",
    description:
      "Governance operating models, policy lifecycle, control design and the remediation loop that turns audit findings into measurable improvement.",
    competencies: [
      "Governance operating models",
      "Control design",
      "Testing & remediation",
      "Policy lifecycle & awareness",
    ],
    badgeId: "badge-l4",
    color: "sky",
  },
  {
    id: "l5",
    index: 5,
    title: "Audit & Assurance",
    subtitle: "Prove it — and respond when it breaks",
    rank: "Assurance Strategist",
    weeks: [17, 20],
    tagline: "Evidence, assurance and resilience",
    description:
      "Run audits that people trust, keep an organisation audit-ready, respond to incidents under real regulatory clocks, and hold third parties to the same standard.",
    competencies: [
      "Internal audit lifecycle",
      "Evidence & workpapers",
      "Incident response",
      "Third-party assurance",
    ],
    badgeId: "badge-l5",
    color: "grape",
  },
  {
    id: "l6",
    index: 6,
    title: "GRC Leadership",
    subtitle: "Run the programme, tell the story, own the roadmap",
    rank: "GRC Master",
    weeks: [21, 24],
    tagline: "From practitioner to programme leader",
    description:
      "Operating models, tooling, board-level storytelling and a capstone simulation where you design and defend a full 90-day GRC roadmap.",
    competencies: [
      "GRC operating models & tooling",
      "Metrics, KRI & board reporting",
      "Roadmapping & prioritisation",
      "Capstone programme simulation",
    ],
    badgeId: "badge-l6",
    color: "gold",
  },
];
