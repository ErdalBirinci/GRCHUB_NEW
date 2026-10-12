import type { LabStory } from "../../types";

/* ------------------------------------------------------------
   Level 6 — Capstone missions
   ------------------------------------------------------------ */

/* lab-l6-1 — 90-Day GRC Roadmap · Meridian Mutual (Vienna) */
const labL61: LabStory = {
  hook: "Friday morning in Vienna and the CRO has just left the supervisory board room with a maturity assessment that scores 'initial' in four of six domains. Ninety days of funding have been approved, the annual budget decision follows them, and nobody has said yet what changes first.",
  characters: [
    { id: "ingrid", name: "Ingrid Hoffmann", role: "Chief Risk Officer", color: "navy" },
    { id: "elena", name: "Elena Prokop", role: "Head of Internal Audit", color: "mint" },
    { id: "markus", name: "Markus Feldner", role: "Chief Information Security Officer", color: "sky" },
    { id: "renate", name: "Renate Aigner", role: "Chair of the Supervisory Board", color: "gold" },
  ],
  scenes: [
    {
      id: "s1",
      kind: "dialogue",
      speakerId: "ingrid",
      lines: [
        "You start on Monday as our external GRC consultant, and I have already told the supervisory board that four of six domains sit at 'initial'.",
        "You hold the maturity self-assessment, twenty-two proposed initiatives and three executives who each swear their project is the structural one.",
        "My mandate is plain: by day ninety the board must be able to see movement, or the annual budget goes elsewhere.",
      ],
    },
    {
      id: "s2",
      kind: "choice",
      speakerId: "ingrid",
      prompt:
        "The CRO asks where the roadmap should start: one quarter of money, a board that wants something it can see, and twenty-two candidates. What earns the first thirty days?",
      options: [
        "The lowest-scoring domain that needs no new system",
        "The CISO's platform project, because it is the biggest",
        "All six domains at once, so nothing is left behind",
        "Whatever the three executives finally agree on",
      ],
      answer: 0,
      praise:
        "Anchoring on the lowest domain with no system dependency buys credibility before the board spends anything.",
      oops:
        "Leading with the largest purchase tells the board you had the answer before the assessment.",
    },
    {
      id: "s3",
      kind: "classify",
      title: "Triage the backlog",
      prompt:
        "The backlog holds twenty-two initiatives and the quarter holds room for about ten. Sort these six into what supervision forces, what you would choose, and what waits.",
      buckets: ["Supervisory must-do", "Internal priority", "Defer this quarter"],
      items: [
        {
          text: "I-03 board risk appetite statement",
          bucket: 0,
          hint: "The CRO has already quoted this to the board as a supervisory expectation.",
        },
        {
          text: "I-07 risk register cleanup with named owners",
          bucket: 0,
          hint: "A register last refreshed seven months ago is a finding waiting to be raised.",
        },
        {
          text: "I-14 one-page monthly board risk pack",
          bucket: 1,
          hint: "Effort S and visible by day 30, but no rule compels it.",
        },
        {
          text: "I-16 threat-led penetration testing",
          bucket: 1,
          hint: "It strengthens assurance, yet no supervisor has attached a deadline to it.",
        },
        {
          text: "I-12 automated control-testing platform",
          bucket: 2,
          hint: "Licensing, data access and integration will not finish inside the quarter.",
        },
        {
          text: "I-21 replacement of three legacy GRC systems",
          bucket: 2,
          hint: "No vendor migration survives a ninety-day window, so defer it with a reason.",
        },
      ],
    },
    {
      id: "s4",
      kind: "dialogue",
      speakerId: "elena",
      lines: [
        "Internal audit's thematic review lands on day forty-five, and its draft already names the same four gaps your assessment does.",
        "If the roadmap tackles those gaps in a different order, the board sees two plans and funds neither.",
        "Send me your day-thirty items by Friday and I will align the audit's wording to them.",
      ],
    },
    {
      id: "s5",
      kind: "inspect",
      title: "Review the draft sequence",
      prompt:
        "The programme office has drafted the 30 / 60 / 90 sequence. Click every line that breaks the dependency chain or would mislead the board.",
      lines: [
        {
          text: "Days 1-30: Risk register cleaned - stale scores refreshed, owners named for every high risk.",
        },
        {
          text: "Days 1-30: Board risk appetite statement drafted and tabled for the committee.",
        },
        {
          text: "Days 1-30: Control-testing platform procured, configured and first tests executed.",
          issue: "Procurement, access and configuration will not fit inside thirty days.",
        },
        {
          text: "Days 31-60: KRIs automated against appetite thresholds fed from the new platform.",
          issue: "Automation cannot start the day after a platform that is only ordered.",
        },
        {
          text: "Days 31-60: Control library refreshed with a named owner per control.",
        },
        {
          text: "Days 61-90: Appetite statement approved by the board.",
          issue: "Approval sits after the KRI work that already assumes approved thresholds.",
        },
        {
          text: "Days 61-90: First quarterly assurance report delivered to the budget committee.",
        },
      ],
    },
    {
      id: "s6",
      kind: "order",
      title: "Reconcile owners and capacity",
      prompt:
        "The capacity check only means something once ownership is fixed. Put these moves in the order the CRO will be held to.",
      items: [
        "Name one accountable owner per initiative, with the authority to deliver it",
        "Estimate the people-weeks each initiative consumes in that owner's team",
        "Total the effort and compare it with the quarter's real capacity",
        "Cut or defer initiatives until the plan fits the capacity",
        "Record the dependencies most likely to derail the plan and the mitigation for each",
      ],
      hint: "Reconcile effort only after ownership is fixed, because capacity nobody owns cannot be cut.",
    },
    {
      id: "s7",
      kind: "dialogue",
      speakerId: "ingrid",
      lines: [
        "The committee's pre-read closes in forty-eight hours, and the chair wants one document, not a study.",
        "Take the scored domains, the sequenced backlog, the owners and the measures, and write the narrative I can read aloud on day ninety.",
        "Make it defensible: every score with evidence, every measure with a baseline, every slip with a name.",
      ],
    },
    {
      id: "s8",
      kind: "report",
      title: "The 90-day roadmap",
      prompt:
        "Write the final roadmap for the CRO's budget-committee pre-read. Cover every element of the brief: scores, sequence, owners, measures and the decision you need from the board.",
      brief:
        "Draft the 90-day roadmap: justified maturity scores for all six domains, ten to twelve initiatives sequenced 30 / 60 / 90 with the dependency chain shown, and one accountable owner with people-weeks for each, reconciled against capacity. Close with the narrative the CRO can read aloud, three to five success measures carrying baseline and target including a leading indicator, and the next board decision with its date.",
      placeholder:
        "Roadmap, days 1-90: four domains start at Level 1; day 30 delivers a cleaned risk register with named owners and a drafted appetite statement, and it needs no new system.",
      hint: "State every baseline before you promise a target, and give each deferred initiative a one-line reason.",
      minWords: 64,
      modelAnswer:
        "Meridian Mutual begins with four of six domains at Level 1: risk, compliance, controls and reporting, with risk the anchor. Days 1 to 30 deliver quick wins needing no new system: a risk register cleaned and owned, and an appetite statement drafted and tabled. Days 31 to 60 derive KRI thresholds from that draft. Days 61 to 90 carry the structural work: board approval of the appetite statement and the first assurance report. Every initiative has one accountable owner and a people-weeks estimate reconciled against capacity; two were deferred because procurement cannot finish inside ninety days. Measures: high risks with named owners, baseline 41 percent, target 100 percent by day 90; appetite statement approved by day 90, baseline none. Decision requested: release four FTE by 15 March.",
    },
  ],
};

/* lab-l6-2 — Board Pack in Five Slides · Solara Telecom (Lisbon) */
const labL62: LabStory = {
  hook: "Thursday, 19:40 in Lisbon: a blank five-slide template sits open on your laptop and the chair's chief of staff has just confirmed thirty minutes on the board agenda. Five working days stand between you and a management body that can be held personally liable under NIS2.",
  characters: [
    { id: "sofia", name: "Sofia Marques", role: "Chief Information Security Officer", color: "sky" },
    { id: "beatriz", name: "Beatriz Cardoso", role: "Chair of the Board", color: "gold" },
    { id: "ana", name: "Ana Duarte", role: "General Counsel", color: "grape" },
    { id: "nuno", name: "Nuno Paiva", role: "Chief Financial Officer", color: "flame" },
  ],
  scenes: [
    {
      id: "s1",
      kind: "dialogue",
      speakerId: "sofia",
      lines: [
        "Under NIS2 my management body approves our cyber risk measures and can be held liable for getting them wrong, and the chair has said publicly she will not sit through an inventory.",
        "You have 138 risks, 412 controls, 27 audit findings and three incidents to compress into five slides that end with decisions.",
        "Five working days, thirty minutes on the agenda: everything that does not change a decision goes to the appendix.",
      ],
    },
    {
      id: "s2",
      kind: "choice",
      speakerId: "beatriz",
      prompt:
        "The chair's chief of staff asks what slide one will say. You have the full risk export and room for one headline sentence, so what opens the deck?",
      options: [
        "One headline answering 'are we safe?', with the appetite breaches named",
        "The full heat map of all 138 risks",
        "Last quarter's slide, refreshed with the newest numbers",
        "The programme activity list, to show the team's workload",
      ],
      answer: 0,
      praise:
        "A board reads the headline first, and naming the appetite breaches answers the only question the room opens with.",
      oops:
        "A 138-risk heat map is the compliance inventory the chair publicly refused to hear.",
    },
    {
      id: "s3",
      kind: "match",
      title: "Match evidence to slide",
      prompt:
        "Every raw finding has a natural home. Link what the data says to the slide one or slide two story it supports.",
      left: [
        "Three of eight strategic risks sit above appetite",
        "Two risks deteriorated since Q1 and one is new",
        "78% of 96 critical controls passed testing",
        "Eleven control failures are older than two quarters",
        "Twenty-two of 412 controls were never tested",
      ],
      right: [
        "Slide 2 ageing - how long failures have persisted",
        "Slide 1 headline - are we inside appetite?",
        "Slide 2 coverage - what was never tested",
        "Slide 1 movement - improving, deteriorating or new",
        "Slide 2 confidence - how much of the picture we trust",
      ],
      pairs: [1, 3, 4, 0, 2],
      hint: "Slide 1 answers whether the position is acceptable; slide 2 tells the board how much of that picture they can trust.",
    },
    {
      id: "s4",
      kind: "dialogue",
      speakerId: "ana",
      lines: [
        "Two things changed since your export: our NIS2 final incident report is due 4 November, and procurement signed a new supplier after the obligation register was frozen.",
        "Both carry management-body liability, and the chair will ask about them in the room whether they sit on a slide or not.",
        "They belong on slide three, with the clock and a named owner.",
      ],
    },
    {
      id: "s5",
      kind: "choice",
      speakerId: "ana",
      prompt:
        "The major-incident report was filed at T+68 hours against a T+72 statutory clock, and one obligation is already overdue with no owner named. How does that reach the board?",
      options: [
        "Slide three: clock, overdue item and a named owner",
        "Appendix, so the main deck stays constructive",
        "State that notifications were made on time, without timestamps",
        "Hold it until the final report is filed",
      ],
      answer: 0,
      praise:
        "Anything carrying management-body liability goes on the slide, with its clock and owner visible to the chair.",
      oops:
        "An overdue obligation hidden in the appendix is the first thing an examiner asks for.",
    },
    {
      id: "s6",
      kind: "classify",
      title: "Sort the progress lines",
      prompt:
        "Slide four keeps five items and everything else falls to the appendix. Sort each programme line where the board should see it.",
      buckets: ["Slide 4 - delivered", "Slide 4 - slipped or not started", "Appendix only"],
      items: [
        {
          text: "Obligation register delivered, on plan",
          bucket: 0,
          hint: "A completed outcome is exactly what slide four exists to show.",
        },
        {
          text: "Control-testing automation slipped six weeks; data-access approval pending; owner: CIO",
          bucket: 1,
          hint: "A slip with an owner and a new date reads as management.",
        },
        {
          text: "Incident-response tabletop exercises delivered in all three regions",
          bucket: 0,
          hint: "It is a checkable result against a plan the board funded.",
        },
        {
          text: "Awareness training completion by department, 17 rows",
          bucket: 2,
          hint: "Seventeen rows are appendix material; the aggregate already carries the message.",
        },
        {
          text: "Vendor inventory reconciliation not started; owner undecided",
          bucket: 1,
          hint: "Slide four must show it, with an owner named before the meeting.",
        },
        {
          text: "Tooling licence invoices and procurement correspondence",
          bucket: 2,
          hint: "Cost detail waits in the appendix until a director asks for it.",
        },
      ],
    },
    {
      id: "s7",
      kind: "dialogue",
      speakerId: "sofia",
      lines: [
        "The chief executive has read the draft and wants the deck locked by tomorrow noon.",
        "Five slides: position against appetite, control health, regulatory and incident picture, programme progress, and three decisions with options, recommendations and dates.",
        "Open with the two-sentence summary the chair can read verbatim, and close with what deferral costs.",
      ],
    },
    {
      id: "s8",
      kind: "report",
      title: "The five-slide board pack",
      prompt:
        "Assemble the five-slide pack for the board's thirty-minute slot. Every slide must change a decision, and the pack has to answer the full brief.",
      brief:
        "Write the five-slide board pack: position against appetite, control health, the regulatory and incident picture measured against statutory clocks, programme progress with an owner on every slip, and three explicit decisions. Open it with a two-sentence executive summary the chair can read verbatim and close with one sentence on what happens if the board defers.",
      placeholder:
        "Executive summary: three of eight strategic risks sit outside appetite and two have moved up since Q1, while eleven control failures have now persisted beyond two quarters.",
      hint: "Give each decision an option, a recommendation and a date, or the board will read it as an observation.",
      minWords: 62,
      modelAnswer:
        "Slide 1 answers the board's question: three of eight strategic risks sit outside appetite, two deteriorated since Q1 and one is new, so the headline is movement, not a snapshot. Slide 2 covers 96 critical controls: 84 percent tested, 78 percent passed, eleven failures older than two quarters, qualifying how much of the residual picture the board can trust. Slide 3 carries the liability: the major-incident report filed at T+68 hours against a T+72 clock, the final report due 4 November, and one overdue obligation with an owner named today. Slide 4 shows five lines: control-testing automation slipped six weeks, with the CIO owning a new date. Slide 5 requests three decisions, each with options, a recommendation, a cost and a date, and states what deferral costs.",
    },
  ],
};

/* lab-l6-3 — Design the GRC Operating Model · Helio Robotics (Eindhoven) */
const labL63: LabStory = {
  hook: "Thursday morning in Eindhoven: the automotive customer's renewal sits unsigned on the CEO's desk and the board vote on one GRC operating model is six weeks out. Three org charts are taped to the glass wall of meeting room Kahan - finance, security and legal - and only one will survive.",
  characters: [
    { id: "vera", name: "Vera Linders", role: "Chief of Staff to the CEO", color: "mint" },
    { id: "piet", name: "Piet Janssen", role: "Chief Financial Officer", color: "flame" },
    { id: "nadia", name: "Nadia Okafor", role: "Chief Information Security Officer", color: "sky" },
    { id: "isabel", name: "Isabel Moreno", role: "General Counsel", color: "grape" },
  ],
  scenes: [
    {
      id: "s1",
      kind: "dialogue",
      speakerId: "vera",
      lines: [
        "The CEO has asked the board to approve a single GRC operating model in six weeks: where the function sits, what centralises, how many people it takes and what it costs.",
        "We grew from 900 to 3,400 people through four acquisitions, and each business runs its own routine - one has a consultancy, one a quality manager, two have an HR policy.",
        "An automotive customer refuses to renew without group-level assurance, so this stopped being a design exercise the day that letter arrived.",
      ],
    },
    {
      id: "s2",
      kind: "choice",
      speakerId: "piet",
      prompt:
        "The CFO argues that GRC should sit lean inside finance, where the numbers and the audit relationship already live. How does his option reach the option paper?",
      options: [
        "Write the finance option fairly, then state its failure mode",
        "Drop the finance option so only strong models remain",
        "Back it, because the cheapest model is the one approved",
        "Postpone the choice until the executives agree among themselves",
      ],
      answer: 0,
      praise:
        "An option paper earns trust by writing each advocate's case as honestly as its obituary.",
      oops: "A paper that buries the CFO's option will simply be rewritten by the CFO.",
    },
    {
      id: "s3",
      kind: "order",
      title: "Sequence the design work",
      prompt:
        "The board will judge the model by how you built it as much as what you built. Put these moves in order before you draw a single box.",
      items: [
        "Record the three executive positions as options with their trade-offs",
        "Add the hybrid centre-of-excellence option and compare all four honestly",
        "List every group activity on one page, from policy to product compliance",
        "Assign each activity: centralise, standardise-and-embed, or leave local, with a one-line reason",
        "Mark the activities where nobody is accountable today, so the model creates an owner",
      ],
      hint: "Compare the options before you split the activities, because the split is what the options disagree about.",
    },
    {
      id: "s4",
      kind: "dialogue",
      speakerId: "isabel",
      lines: [
        "The customer's group assurance team has confirmed their review lands in week five, not week nine.",
        "Whatever we call Phase 1 has to exist by then - policy set, group risk register, one assurance pack - or the renewal stays frozen.",
      ],
    },
    {
      id: "s5",
      kind: "inspect",
      title: "Audit the model page",
      prompt:
        "This draft operating-model page goes to the executive team tomorrow. Click every line that leaves a decision-rights gap or breaks assurance independence.",
      lines: [
        {
          text: "Centre: 6 FTE - lead, risk, compliance x2, assurance x2 - plus 4 embedded business partners.",
        },
        {
          text: "Exceptions: the Group GRC Lead may approve any exception to group policy.",
          issue: "Unlimited exception approval is not a decision right; it removes the board's control.",
        },
        {
          text: "Risk acceptance: business unit general managers may accept residual risk at any level.",
          issue: "No threshold escalates an acceptance to the group risk committee.",
        },
        {
          text: "Control testing performed by the GRC centre is accepted as final assurance evidence.",
          issue: "Second line would mark its own homework; internal audit must opine on those results.",
        },
        {
          text: "Quality: each acquisition keeps its quality management system and reports conformity data to the centre.",
        },
        {
          text: "Escalation: disputes between the centre and the businesses are settled by the business unit general manager.",
          issue: "The business settles its own dispute with the centre, so the group standard loses.",
        },
        {
          text: "Embedded partners are line-managed by the centre and functionally accountable to their business.",
        },
        {
          text: "Headcount: all four embedded partners are existing staff redeployed at no additional cost.",
        },
      ],
    },
    {
      id: "s6",
      kind: "match",
      title: "Place the cost lines",
      prompt:
        "Every number in the cost model needs a home. Match each line to where it belongs across run cost, one-off cost, phasing and dependencies.",
      left: [
        "EUR 1.1m a year for 10 FTE plus tooling",
        "EUR 420k for the initial policy and register build",
        "Policy set, group risk register and one assurance pack",
        "Control-testing tooling rollout across the group",
        "ERP data cleanup before the centre can report group numbers",
      ],
      right: [
        "Dependency - blocks later work",
        "One-off cost - build it, then it stops",
        "Phase 1 - before the week-5 review",
        "Run cost - repeats every year",
        "Year one - lands after board approval",
      ],
      pairs: [3, 1, 2, 4, 0],
      hint: "Run cost repeats every year, one-off stops when it is built, and anything the customer sees is Phase 1.",
    },
    {
      id: "s7",
      kind: "dialogue",
      speakerId: "vera",
      lines: [
        "The CEO presents in six weeks and wants one page, not a deck: structure, reporting line, central versus embedded, roles, headcount, decision rights, cost and measures.",
        "She also wants the three objections pre-answered, because the CFO, the CISO and the general counsel will each raise theirs.",
        "Write the resolution she can put to the board, with its date - and expect the counter-offer to start smaller.",
      ],
    },
    {
      id: "s8",
      kind: "report",
      title: "The operating model recommendation",
      prompt:
        "Produce the one-page recommendation the CEO can present in six weeks. Answer every element of the brief and hand her a resolution, not a request for support.",
      brief:
        "Write the one-page operating model: structure and reporting line, centralised versus embedded activities, roles and headcount, decision rights, phased three-year cost and success measures. Pre-empt the three executive objections with answers, and close with the board resolution you need approved, its date, and what you propose if the board wants to start smaller.",
      placeholder:
        "Recommendation: a hybrid model - a centre of excellence of six FTE reporting to the CEO with four embedded partners, because obligations must be consistent while product quality must stay local.",
      hint: "End with a resolution, a number and a date you could take in the meeting itself.",
      minWords: 68,
      modelAnswer:
        "Recommend a hybrid: six-FTE centre of excellence reporting to the CEO, with four embedded partners line-managed by the centre. It beats finance, security and legal on the two criteria that matter: obligations covered consistently across four businesses, and conduct, quality and security each keeping a named owner. The centre sets standards and owns the obligation register; exceptions above EUR 50k escalate to the group risk committee; internal audit alone gives the assurance opinion. First hires: GRC lead, risk and compliance managers by day 30. Phase 1 before the customer review: policy set, group risk register, one assurance pack. Resolution: approve the model and Phase 1 budget on 12 June; if the board wants to start smaller, start with three hires and defer partners to year two.",
    },
  ],
};

export const LAB_STORIES_L6: Record<string, LabStory> = {
  "lab-l6-1": labL61,
  "lab-l6-2": labL62,
  "lab-l6-3": labL63,
};