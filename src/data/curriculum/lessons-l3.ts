import type { Lesson } from "../../types";

/** Level 3 — Compliance Intelligence (Weeks 9–12) */
export const LESSONS_L3: Lesson[] = [
  {
    id: "l3e1",
    levelId: "l3",
    week: 9,
    title: "Six Rulebooks, One Question: What Binds You?",
    summary:
      "GDPR, NIS2, DORA, ISO 27001, SOC 2 and the EU AI Act side by side — who each one applies to, and how to dissect a requirement clause before it reaches your control library.",
    durationMin: 22,
    xp: 40,
    tags: ["Regulation", "Scoping"],
    objectives: [
      "Determine which of the six instruments apply to a given organisation, and why",
      "Break a requirement clause into subject, verb, condition, action and evidence",
      "Spot overlap between regimes before building a single control",
    ],
    content: [
      {
        heading: "Scope first, controls later",
        icon: "Scale",
        body: [
          "Every compliance programme dies on a scoping error: buying a framework before asking who it actually binds. GDPR reaches any organisation processing the personal data of people in the EU, wherever that company itself sits, because Article 3(2) is explicitly extraterritorial.",
          "NIS2 Directive (EU) 2022/2555 binds entities in its Annex I and Annex II sectors above size thresholds, classified as essential or important entities. DORA Regulation (EU) 2022/2554 covers financial entities and, through its ICT third-party rules, the providers those entities depend on. The EU AI Act Regulation (EU) 2024/1689 splits duties between providers and users and grades systems as prohibited, high-risk under Annex III, or minimal risk.",
          "ISO 27001 and SOC 2 are a different species: no regulator fines you for them, but customers write them into contracts. ISO 27001 is certifiable against clauses 4 to 10 plus Annex A, while SOC 2 is an auditor's opinion on the trust services criteria you choose for the report.",
        ],
        bullets: [
          "GDPR: extraterritorial — touching EU personal data is enough (Art. 3)",
          "NIS2: sector and size test, with room for member states to go wider",
          "DORA: financial entities and their critical ICT third-party providers",
          "EU AI Act: provider or user first, then the risk tier",
          "ISO 27001 / SOC 2: contractual rather than statutory — still binding",
        ],
        visual: {
          kind: "grid",
          title: "Six instruments, three ways of binding",
          cells: [
            {
              icon: "Fingerprint",
              heading: "GDPR",
              body: "Binds anyone processing the personal data of people in the EU — the data is the test, not your postcode.",
            },
            {
              icon: "Router",
              heading: "NIS2",
              body: "Sector and size test across Annex I and II, classified essential or important, with room for member states to widen it.",
            },
            {
              icon: "Landmark",
              heading: "DORA",
              body: "Financial entities plus the critical ICT third-party providers those entities depend on.",
            },
            {
              icon: "Bot",
              heading: "EU AI Act",
              body: "Provider or user first, then the tier: prohibited, high-risk under Annex III, or minimal.",
            },
            {
              icon: "BadgeCheck",
              heading: "ISO 27001",
              body: "Certifiable against clauses 4 to 10 plus Annex A — no regulator, but contracts still bite.",
            },
            {
              icon: "FileCheck2",
              heading: "SOC 2",
              body: "An auditor's opinion on the trust services criteria the organisation chooses to report on.",
            },
          ],
        },
      },
      {
        heading: "Anatomy of a requirement clause",
        body: [
          "A clause is a machine, not a sentence. Break every requirement into five parts: the subject that must act, the obligation verb (shall or must is mandatory, should is recommended, may is optional), the scope condition that triggers it, the action required, and the evidence or deadline that proves completion.",
          "Take GDPR Article 32(1), which requires the controller to implement appropriate technical and organisational measures ensuring a level of security appropriate to the risk. The subject is the controller, the verb is mandatory, the action is measures, and the qualifier — appropriate to the risk — is exactly where a documented risk assessment earns its keep.",
        ],
      },
      {
        heading: "Overlap is a strategy, not an accident",
        icon: "Link2",
        body: [
          "The six instruments collide in predictable places: access control, logging, encryption, incident handling, supplier management and business continuity appear in at least four of them each. One quarterly access review can satisfy ISO 27001 Annex A.5.18, SOC 2 CC6.2, GDPR Article 32 and NIS2 Article 21 at the same time — but only if you mapped it on purpose.",
          "Teams that treat each regime as a separate project pay four times for the same assurance and maintain four contradictory versions of the truth. Teams that map deliberately keep one canonical control with a mapped-to column, so a new regulation becomes a diff instead of a rebuild.",
        ],
      },
    ],
    takeaways: [
      "Scope before substance: confirm applicability before selecting controls.",
      "Parse clauses into subject, verb, condition, action and evidence.",
      "Map shared obligations once and reuse the control across regimes.",
    ],
    glossary: [
      {
        term: "Applicability",
        definition: "The analysis of whether a law, regulation or standard binds a specific organisation given its sector, size, territory and activities.",
      },
      {
        term: "Controller",
        definition: "Under GDPR, the entity that determines the purposes and means of processing personal data; a processor acts only on the controller's instructions.",
      },
      {
        term: "Trust services criteria",
        definition: "The SOC 2 criteria set — security plus any of availability, confidentiality, processing integrity and privacy — on which an auditor issues an opinion.",
      },
    ],
    checkpoint: {
      question:
        "A SaaS company headquartered in Canada processes the personal data of customers in Germany and has no establishment in the EU. Which statement is correct?",
      options: [
        "GDPR does not apply — the company has no EU establishment",
        "GDPR likely applies under Article 3(2), because it offers services to individuals in the Union",
        "Only German national law applies, not the GDPR itself",
        "GDPR applies only if the company has more than 250 employees",
      ],
      answerIndex: 1,
      explain:
        "Article 3(2) extends the GDPR to non-EU organisations that offer goods or services to, or monitor, individuals in the Union — establishment and headcount are irrelevant to that test.",
    },
    published: true,
  },
  {
    id: "l3e2",
    levelId: "l3",
    week: 9,
    title: "From Legal Text to Living Controls",
    summary:
      "Build an obligation register that survives audits, map clauses to controls without gaps or duplicates, and design one evidence trail that answers every framework.",
    durationMin: 20,
    xp: 40,
    tags: ["Obligation register", "Control mapping"],
    objectives: [
      "Structure an obligation register with the fields auditors expect",
      "Map requirement clauses to canonical controls as a many-to-many relationship",
      "Apply control once, evidence everywhere to cut audit effort",
    ],
    content: [
      {
        heading: "The register that replaces the spreadsheet graveyard",
        icon: "ClipboardList",
        body: [
          "An obligation register is the compliance twin of a risk register: it turns scattered legal text into rows you can actually manage. Each row carries a source clause, a paraphrased requirement, an applicability rationale, an owner, linked controls, a due date and a status.",
          "Atomic matters. GDPR Article 32 contains separate duties on security of processing, pseudonymisation, confidentiality, resilience, restoration testing and breach notification, so splitting them lets one row pass while another fails and your register shows exactly which.",
          "The fields that prevent decay are version, rationale, links and ownership. Record which version of the source you analysed, why it binds you, which control IDs satisfy it, where the evidence lives, and a named accountable role — a role rather than a person, because people change jobs.",
        ],
        bullets: [
          "One row = one atomic obligation from one source clause",
          "Owner is a role; evidence is a link, not a name",
          "Applicability rationale written down, so scoping decisions survive staff turnover",
          "Status vocabulary: applicable, not applicable, planned, implemented, tested",
        ],
      },
      {
        heading: "Clause to control: the mapping discipline",
        icon: "Link2",
        body: [
          "Mapping is the join between the legal world and the operational world. For each obligation you ask which control, owned by which process owner, produces the evidence that proves the clause is met, and a blank answer means a gap while three half-working controls mean clutter.",
          "Treat the relationship as deliberately many-to-many. Encryption can satisfy GDPR Article 32(1)(a), ISO 27001 Annex A.8.24 and SOC 2 CC6.7 at once, while a single clause like incident response usually needs preparation, detection and notification controls together.",
          "Keep one canonical control library, because a new framework then becomes a mapping exercise instead of a rebuild. ISO 27001 Annex A's 93 controls or the NIST 800-53 catalogue make excellent starting vocabularies for that library.",
        ],
        visual: {
          kind: "flow",
          title: "Clause to control in five moves",
          steps: [
            {
              label: "Extract",
              desc: "One atomic duty from one source clause, with the article reference attached.",
            },
            {
              label: "Paraphrase",
              desc: "Plain language a process owner can act on without hiring a lawyer.",
            },
            {
              label: "Scope",
              desc: "Confirm applicability and record the rationale — including the no-impact calls.",
            },
            {
              label: "Map",
              desc: "Link canonical controls: no link is a gap, three half-links are clutter.",
            },
            {
              label: "Evidence",
              desc: "Name the artefact, the owner role, the capture cadence and the retention rule.",
            },
          ],
        },
      },
      {
        heading: "Control once, evidence everywhere",
        body: [
          "Evidence is the expensive part of compliance, so define it once per control. If a quarterly access review produces a dated report naming the reviewer, scope, exceptions and sign-off, that single artefact supports SOC 2 CC6.2, ISO 27001 Annex A.5.18, GDPR Article 32 and NIS2 Article 21 — provided the review is scheduled, complete and retained.",
          "The discipline is to store evidence against the control, not against the framework: name where it lives, automate its capture where possible, and keep it for the required retention period. Every framework-specific request then becomes a filtered view of the same truth, and auditors get consistent answers instead of four different stories.",
        ],
      },
    ],
    takeaways: [
      "Registers work only when rows are atomic and owners are roles.",
      "Map many-to-many, but keep a single canonical control library.",
      "Evidence belongs to the control; frameworks are just views of it.",
    ],
    glossary: [
      {
        term: "Obligation",
        definition: "A specific duty imposed on the organisation by a law, regulation, contract or standard.",
      },
      {
        term: "Control mapping",
        definition: "The documented link between one or more requirement clauses and the controls that satisfy them.",
      },
      {
        term: "Canonical control",
        definition: "A single framework-agnostic control definition reused across every obligation it serves.",
      },
    ],
    checkpoint: {
      question:
        "Two obligations from different regulations are both satisfied by the same quarterly access review. What is the correct evidence strategy?",
      options: [
        "Produce two separate reports so each auditor receives their own",
        "Keep one evidence set against the control and map both obligations to it",
        "Store evidence only for the regulation with the larger maximum fine",
        "Mark both obligations as met without evidence until audit season",
      ],
      answerIndex: 1,
      explain:
        "Evidence belongs to the control. One complete, retained evidence set mapped to both obligations halves collection effort and guarantees the two answers cannot contradict each other.",
    },
    published: true,
  },
  {
    id: "l3e3",
    levelId: "l3",
    week: 10,
    title: "Does It Actually Work? Monitoring That Proves It",
    summary:
      "Risk-based control testing cadences, evidence collection that stops being a panic, attestation campaigns and the compliance KPIs executives act on.",
    durationMin: 22,
    xp: 40,
    tags: ["Monitoring", "Metrics"],
    objectives: [
      "Set risk-based testing cadences for automated and manual controls",
      "Run evidence collection and attestation campaigns on a schedule",
      "Report compliance with KPIs that describe state rather than activity",
    ],
    content: [
      {
        heading: "Set the cadence",
        icon: "Timer",
        body: [
          "Testing cadence should follow control volatility and risk, not the calendar's convenience. An automated control enforced by system configuration can be tested semi-annually or monitored continuously through configuration baselines, while a manual control such as a quarterly access review needs a test every cycle because a human can drift between cycles.",
          "Risk-based tiers keep a programme affordable: key controls over high risks test monthly or quarterly, key controls over medium risks semi-annually, everything else annually, and any control touched by a significant change gets tested right after go-live. Anything flatter than that either over-tests what is stable or under-tests what actually moves.",
          "Test design before operation, because a control can be perfectly written and never performed. Testing operating effectiveness therefore means sampling real instances across the period rather than reading the procedure.",
        ],
        bullets: [
          "Key control, high risk: monthly or quarterly testing",
          "Key control, medium risk: semi-annual testing",
          "Non-key control: annual testing plus post-change testing",
          "Design walkthrough first, then sample for operation",
        ],
      },
      {
        heading: "Evidence on a timer, not on a panic",
        body: [
          "Evidence collection fails when it becomes an annual hunt, so shift it to a rhythm. Automated artefacts such as logs, configuration snapshots and ticket histories land in the evidence library continuously, while manual artefacts like signed reviews and approvals are requested at the moment of creation with an owner and a due date.",
          "Attestation campaigns formalise the human side of compliance. Management attests to control ownership and completion, employees attest to acceptable use and policy acknowledgement, and each campaign has a scope, a reminder schedule, an escalation path for non-responders and a hard deadline.",
          "If an attestation or a piece of evidence arrives ambiguous, re-perform the control once and capture the output properly. An unexplained gap in the evidence trail costs far more than the hour it takes to redo the work.",
        ],
      },
      {
        heading: "Numbers a board can read",
        icon: "Gauge",
        body: [
          "Compliance reporting fails when it lists activities instead of states. We updated 42 policies is noise, while control testing coverage is 91 percent with 12 overdue key controls, two of them more than 30 days late, is a decision someone can make.",
          "The working set of compliance KPIs includes testing coverage against schedule, first-time pass rate, overdue findings by severity and age, attestation completion, policy acknowledgement, evidence freshness, and open regulatory commitments past due. Each metric needs a numerator, a denominator and a named owner, or it is decoration.",
          "Cadence matters as much as content. Give the operational owner a monthly one-pager, give the risk or audit committee a quarterly pack, and escalate the moment a key control fails with no compensating measure behind it.",
        ],
        visual: {
          kind: "stats",
          title: "One line of the monthly one-pager",
          items: [
            { value: "91%", label: "control testing coverage against schedule", tone: "mint" },
            { value: "12", label: "overdue key controls", tone: "flame" },
            { value: "2", label: "of those more than 30 days late", tone: "flame" },
            { value: "94%", label: "attestation completion this cycle", tone: "sky" },
          ],
        },
      },
    ],
    takeaways: [
      "Cadence follows risk and volatility; design is tested before operation.",
      "Evidence captured at creation beats evidence chased at audit.",
      "Report states and trends, not activity volumes.",
    ],
    glossary: [
      {
        term: "Operating effectiveness",
        definition: "Whether a control operated as designed throughout the period, evidenced by sampled instances rather than by documentation alone.",
      },
      {
        term: "Attestation",
        definition: "A formal, recorded statement by an accountable person that a condition is true, such as control ownership or policy acknowledgement.",
      },
      {
        term: "Compliance KPI",
        definition: "A quantified measure of compliance performance, for example the percentage of controls tested on schedule.",
      },
    ],
    checkpoint: {
      question: "Which metric best signals that a compliance programme is decaying?",
      options: [
        "Number of policies published this quarter",
        "Rising count of key controls tested late or not at all",
        "Total hours employees spent in compliance training",
        "Number of frameworks currently in scope",
      ],
      answerIndex: 1,
      explain:
        "Late or missed testing of key controls is a leading indicator that the assurance layer is failing; the other options measure activity volume, not effectiveness.",
    },
    published: true,
  },
  {
    id: "l3e4",
    levelId: "l3",
    week: 10,
    title: "Chasing the Horizon: Regulatory Change Management",
    summary:
      "Scan for incoming rules with a routine instead of heroics, assess impact before deadlines land, triage what matters and keep obligations and controls current.",
    durationMin: 20,
    xp: 40,
    tags: ["Regulatory change", "Horizon scanning"],
    objectives: [
      "Run a horizon-scanning routine across official and industry sources",
      "Assess and triage regulatory change by applicability, delta and urgency",
      "Update obligations, controls, policies and training when a change lands",
    ],
    content: [
      {
        heading: "Sources worth waking up for",
        icon: "Radar",
        body: [
          "Horizon scanning is a routine, not an act of heroics, and it starts with a curated source list. The reliable feeds are the official journal for acts and delegated acts, regulator publications such as ESB guidelines, national NIS2 authorities and the ESAs' DORA technical standards, standards bodies like ISO, and one or two industry associations that translate faster than you can.",
          "A practical cadence is a weekly pass over automated alerts, a written regulatory update in the monthly risk committee pack, and a full applicability sweep every quarter. Ownership is non-negotiable: a named person curates the feed, because everyone monitoring means nobody monitoring.",
        ],
        visual: {
          kind: "timeline",
          title: "The scanning cadence",
          points: [
            {
              when: "Every week",
              what: "The named curator runs automated alerts across the official journal, regulators, standards bodies and curated industry feeds.",
            },
            {
              when: "Every month",
              what: "A written regulatory update lands in the risk committee pack, each change carrying an owner and a status.",
            },
            {
              when: "Every quarter",
              what: "Full applicability sweep: re-test recorded no-impact calls against new guidance and group-level changes.",
            },
            {
              when: "On trigger",
              what: "A major incident, a new product or a reorganisation forces an out-of-cycle pass rather than waiting for the rhythm.",
            },
          ],
        },
      },
      {
        heading: "Impact first, panic never",
        icon: "Filter",
        body: [
          "For every candidate change, run a short impact assessment before reacting. Ask whether it applies at all given entity type, sector, territory and thresholds, then what it requires that you do not already do, which obligations, controls, contracts and training it touches, and what the deadline and penalty are.",
          "Triage the result into four buckets: no impact, where you record the decision and its rationale; awareness, where you monitor because guidance may harden into rules; adapt, where an existing control changes how it works; and implement, where new obligations need a plan, an owner and a date. The bucket decides who does what next, so assign it at triage rather than later.",
          "The recorded no-impact rationale is as valuable as the plan itself. It is exactly what an auditor asks for two years later when someone wonders why you ignored a change.",
        ],
        bullets: [
          "Applicability: entity, sector, territory, data types, thresholds",
          "Delta: what changes against what we already do",
          "Effort: systems, contracts, policies, training, budget",
          "Deadline: entry into force, transition period, penalties",
        ],
      },
      {
        heading: "Close the loop",
        body: [
          "A change is only managed once it lands in the artefacts rather than in a memo. The obligation register gains new or amended rows with owners and dates, the control library gains or revises controls, and mappings are updated so evidence expectations move with them.",
          "Then comes the human layer — policy updates, targeted training and re-attestation wherever responsibilities shift — because the classic failure mode is controls finished and people unaware. DORA's mid-January 2025 application date and every deadline since produced the same pattern in organisations that tracked the law but not their people.",
        ],
      },
    ],
    takeaways: [
      "Horizon scanning needs named owners, a cadence and curated sources.",
      "Assess applicability first and record no-impact decisions with rationale.",
      "A change closes only when registers, controls, policies and people all move.",
    ],
    glossary: [
      {
        term: "Horizon scanning",
        definition: "Systematic monitoring of legislative and regulatory developments to identify change before it becomes binding.",
      },
      {
        term: "Impact assessment",
        definition: "A structured evaluation of whether and how a regulatory change affects the organisation's obligations, controls and evidence.",
      },
      {
        term: "Regulatory change",
        definition: "Any new or amended law, regulation, binding guidance or standard that alters compliance obligations.",
      },
    ],
    checkpoint: {
      question:
        "A delegated act amends a technical annex of a regulation you already comply with. What happens first?",
      options: [
        "Straight into the policy update queue",
        "Impact assessment, then updates to the obligation register if it applies",
        "Nothing — delegated acts are advisory only",
        "Hand it to internal audit and wait for their report",
      ],
      answerIndex: 1,
      explain:
        "Delegated acts are binding once adopted, so the loop starts with applicability and delta analysis; only after that do registers, controls, policies and training change.",
    },
    published: true,
  },
  {
    id: "l3e5",
    levelId: "l3",
    week: 11,
    title: "Privacy by Operation: DPIAs, Records and Data Subject Rights",
    summary:
      "GDPR's working machinery for a product team — lawful bases per purpose, a record of processing that answers the first question, DPIAs that precede go-live, and the clocks on requests and breaches.",
    durationMin: 24,
    xp: 40,
    tags: ["GDPR", "Privacy operations", "DPIA"],
    objectives: [
      "Choose and document a lawful basis per processing purpose, not per company",
      "Keep a record of processing activities that answers a regulator's opening question",
      "Decide when a DPIA is mandatory and structure one that ends in a sign-off",
      "Run data subject requests and breach notifications against their statutory clocks",
    ],
    content: [
      {
        heading: "Lawful basis is a per-purpose decision",
        icon: "Fingerprint",
        body: [
          "A product team ships a new analytics feature and the design document says we have consent. That is half an answer. GDPR offers six lawful bases — consent, contract, legal obligation, vital interests, public task and legitimate interests — and you select one per purpose rather than one per company, because the basis you pick dictates what you owe afterwards.",
          "Consent must be freely given, specific and withdrawable as easily as it was granted, which rules out burying it in a terms-of-service scroll. Legitimate interests instead needs a documented balancing test weighing your purpose against the individual's rights. Whichever you choose, the record of processing activities — the RoPA — captures purpose, data categories, recipients, retention, transfers and safeguards for every processing activity, and it is the first document a supervisory authority asks to see.",
          "In our feature there are two purposes: crash diagnostics tied to a device identifier, run on legitimate interests with the balancing test filed, and behavioural profiling for recommendations, run on granular, revocable consent. Two purposes, two bases, two RoPA rows — and a reviewer the product manager can answer in a single sitting.",
        ],
        bullets: [
          "One basis per purpose; reassess the moment the purpose changes",
          "Consent: specific, revocable and evidenced — never the default fallback",
          "RoPA: purpose, categories, recipients, retention, transfers, safeguards",
          "Transfers outside the EEA need a documented mechanism, not a hope",
        ],
        visual: {
          kind: "grid",
          title: "Six lawful bases, six different obligations",
          cells: [
            {
              icon: "MousePointerClick",
              heading: "Consent",
              body: "An affirmative, specific, withdrawable yes — and you must be able to prove it.",
            },
            {
              icon: "FileSignature",
              heading: "Contract",
              body: "Processing needed to deliver what the person actually asked for, and nothing beyond it.",
            },
            {
              icon: "Gavel",
              heading: "Legal obligation",
              body: "The law compels the processing — cite the provision, because you will be asked.",
            },
            {
              icon: "HeartPulse",
              heading: "Vital interests",
              body: "Life-or-death protection of someone, essentially emergency use only.",
            },
            {
              icon: "Landmark",
              heading: "Public task",
              body: "Official authority or a task carried out in the public interest.",
            },
            {
              icon: "Scale",
              heading: "Legitimate interests",
              body: "Your business need, balanced against people's rights and documented in advance.",
            },
          ],
        },
      },
      {
        heading: "DPIAs: when the law makes you look before you leap",
        icon: "FileSearch",
        body: [
          "A data protection impact assessment is mandatory when a type of processing is likely to result in a high risk to people. The recognised triggers include systematic monitoring on a large scale, systematic monitoring of publicly accessible areas, large-scale processing of special-category or criminal-offence data, automated decisions producing legal or similarly significant effects, and innovative uses of new technology.",
          "Our analytics feature profiles behaviour and scores customers against personalised offers — automated decisions with significant effects, at scale. The DPIA is therefore not optional, and its structure is plain: describe the processing and its purpose, assess necessity and proportionality, weigh the risks to individuals' rights and freedoms, then set out the measures that reduce them, each with an owner.",
          "The privacy lead signs it off with the DPO consulted, and if residual risk remains high after mitigation you must consult the supervisory authority before processing starts. Running the DPIA after go-live is the classic finding — every mitigation on the list suddenly costs a sprint, a data migration or an apology, instead of a design decision.",
        ],
        visual: {
          kind: "flow",
          title: "The DPIA path, from screen to sign-off",
          steps: [
            {
              label: "Screen",
              desc: "One page: does the project trip a high-risk criterion? Answered before a line of code.",
            },
            {
              label: "Describe",
              desc: "Purposes, data, recipients, retention periods, systems and who touches what.",
            },
            {
              label: "Assess",
              desc: "Necessity, proportionality, and the risks to individuals — not to the company.",
            },
            {
              label: "Mitigate",
              desc: "Measures with owners and dates; reducing risk counts, merely noting it does not.",
            },
            {
              label: "Sign off",
              desc: "Privacy lead approves, DPO consulted, residual risk recorded against the version.",
            },
            {
              label: "Consult",
              desc: "Residual risk still high? Notify the supervisory authority before processing begins.",
            },
          ],
        },
      },
      {
        heading: "DSAR clocks and the exemptions that actually hold",
        icon: "Clock",
        body: [
          "A data subject request — access, rectification, erasure, portability, restriction or objection — starts a one-month clock from receipt, extendable by two further months where the request is complex or arrives in bulk, with the individual told about the extension inside the first month. The response is free unless the request is manifestly unfounded or excessive, in which case a reasonable fee or a refusal must be justified in writing.",
          "The clock pauses while you verify identity, which is why vague verification procedures cause organisations to answer the wrong person. The work itself is a pipeline: locate the systems, extract the personal data, review third-party rights and legal professional privilege, redact, then deliver in a common electronic format. For a mid-sized fintech the hard part is rarely the data warehouse — it is the CRM export nobody documented.",
          "The exemptions are narrow: third-party data, trade secrets and privilege justify withholding or redacting, and manifestly unfounded requests can be refused with reasons recorded. Too busy is not on the list, and neither is cost — the extension exists for genuine complexity, not for workload spikes.",
        ],
        bullets: [
          "Verify identity first; the deadline only bites once you know who is asking",
          "Extract, review, redact, deliver — one pipeline, one owner, one log",
          "Refusals and extensions are documented decisions, not silence",
          "Every request gets a register entry, answered or refused",
        ],
        visual: {
          kind: "stats",
          title: "The DSAR clock, by the numbers",
          items: [
            { value: "1 month", label: "to respond, counted from receipt of the request", tone: "mint" },
            { value: "+2 months", label: "extension for complex or numerous requests", tone: "sky" },
            { value: "1 month", label: "in which to tell the person you are extending", tone: "gold" },
            { value: "Free", label: "unless manifestly unfounded or excessive", tone: "flame" },
          ],
        },
      },
      {
        heading: "Breach to the authority: the 72-hour path",
        icon: "Siren",
        body: [
          "Personal data breach notification has three audiences. The supervisory authority hears within 72 hours of becoming aware, unless the breach is unlikely to result in a risk to people. Individuals are informed without undue delay when the risk to their rights is high. And every breach — notified or not — is logged internally with the facts, its likely consequences and the remediation taken.",
          "Awareness means the point at which you have a reasonable degree of certainty that an incident compromised personal data, not the moment the ticket finally closes. The clock runs on decision-making: the first hours establish scope and data categories, the next assess consequences for individuals, and the notification itself may be submitted in phases while facts are still arriving.",
          "Late notification is defensible only with reasoning, because the rule requires reasons for delay. Teams that keep a breach register containing the assessment for every incident — including the no-risk, not-notified decisions — turn 72 hours into a rehearsed routine rather than a night-time scramble across three time zones.",
        ],
        visual: {
          kind: "timeline",
          title: "72 hours, hour by hour",
          points: [
            {
              when: "Hour 0",
              what: "Awareness confirmed: the incident is classified as a personal data breach and the register entry opens.",
            },
            {
              when: "Hour 4",
              what: "Scope locked: data categories, record counts, categories of data subjects, systems involved.",
            },
            {
              when: "Hour 12",
              what: "Risk assessed: likely consequences for individuals, from inconvenience to financial or reputational harm.",
            },
            {
              when: "Hour 24",
              what: "Draft notification written, phased submission decided, legal and communications aligned.",
            },
            {
              when: "Hour 72",
              what: "Notice filed with the supervisory authority — or a recorded, reasoned decision not to notify.",
            },
            {
              when: "Without undue delay",
              what: "Direct notice to affected individuals where the risk to their rights and freedoms is high.",
            },
          ],
        },
      },
    ],
    takeaways: [
      "Lawful basis is chosen per purpose and evidenced in the record of processing.",
      "A DPIA is triggered by risk to people, and it precedes go-live rather than following it.",
      "Request and breach clocks are rehearsed routines, not improvised scrambles.",
      "Refusals, extensions and no-notification decisions are logged with their rationale.",
    ],
    glossary: [
      {
        term: "RoPA",
        definition:
          "The record of processing activities: the GDPR's register of what personal data an organisation processes, why, with whom, where it goes and for how long.",
      },
      {
        term: "DPIA",
        definition:
          "A data protection impact assessment — the structured analysis of a high-risk processing activity's necessity, proportionality and risks to individuals, together with the measures that reduce them.",
      },
      {
        term: "DSAR",
        definition:
          "A data subject access request: an individual's right to obtain confirmation that their data is processed and a copy of that data.",
      },
      {
        term: "Lawful basis",
        definition:
          "One of the six GDPR grounds on which processing may rely, selected for each purpose and documented before the processing begins.",
      },
    ],
    checkpoint: {
      question:
        "A team launches a profiling feature that scores customers for targeted offers, then schedules the DPIA for next sprint 'to save time'. Which statement is correct?",
      options: [
        "The DPIA may be completed retrospectively, provided no complaint is received",
        "The DPIA was required before processing began; if mitigation leaves high residual risk, the supervisory authority must be consulted before the processing starts",
        "Only special-category data triggers a DPIA, so the timing is irrelevant here",
        "The DPO's approval alone substitutes for a DPIA on profiling",
      ],
      answerIndex: 1,
      explain:
        "Profiling with significant effects meets the high-risk criteria, so the assessment must precede processing, and Article 36 requires prior consultation where residual risk stays high. Retro-fitting paperwork after go-live documents the exposure rather than preventing it.",
    },
    published: true,
  },
  {
    id: "l3e6",
    levelId: "l3",
    week: 12,
    title: "Sector Spotlight: What Regulators Expect of Financial Services",
    summary:
      "DORA's five pillars at working height, NIS2's essential-versus-important split, impact tolerances that survive a scenario test, and one obligation set mapped across four regimes.",
    durationMin: 25,
    xp: 40,
    tags: ["DORA", "NIS2", "Operational resilience"],
    objectives: [
      "Explain DORA's five pillars and the evidence each one demands",
      "Distinguish essential from important entities under NIS2 and the supervision each attracts",
      "Set impact tolerances for important business services and test them against a scenario",
      "Map one obligation set across DORA, NIS2, GDPR and ISO 27001 without duplication",
    ],
    content: [
      {
        heading: "DORA, at working height",
        icon: "Landmark",
        body: [
          "DORA — Regulation (EU) 2022/2554 — has applied since mid-January 2025 to banks, insurers, payment institutions, investment firms and most other financial entities, plus the critical ICT third-party providers that serve them. It exists because every sector risk register listed outsourced IT as a line item while the concentration behind that line kept quietly growing.",
          "Five pillars carry it: an ICT risk management framework approved by the management body and driven by asset classification; incident management and reporting on strict authority timelines; digital operational resilience testing, escalating to threat-led penetration testing for entities designated significant; third-party risk management anchored by a register of information on contractual arrangements; and a governance pillar in which the management body owns the framework and can be held to account for it.",
          "A payments firm preparing for its first review will be asked three uncomfortable but simple questions: who on the management body owns the framework, is the register of information complete and reconciled to signed contracts, and can you show that your asset classification actually drove the testing plan? Pillars without evidence are just headings with a regulation number attached.",
        ],
        bullets: [
          "Board-level ownership named, trained and minuted — not delegated into a policy",
          "Register of information reconciled to contracts, not rebuilt the week before review",
          "Classification decides testing depth: one taxonomy feeding the whole programme",
          "Every pillar produces an artefact an examiner can pull from a folder",
        ],
        visual: {
          kind: "grid",
          title: "The five pillars, with what each one must produce",
          cells: [
            {
              icon: "Shield",
              heading: "ICT risk management",
              body: "Board-approved framework, asset classification, protection and detection controls, response and recovery.",
            },
            {
              icon: "Siren",
              heading: "Incident management & reporting",
              body: "Classification criteria plus early warning, intermediate and final reports on the authority's clocks.",
            },
            {
              icon: "Target",
              heading: "Resilience testing",
              body: "A baseline testing programme, escalating to threat-led penetration testing for designated significant entities.",
            },
            {
              icon: "Network",
              heading: "Third-party risk",
              body: "Register of information, risk-based contractual terms, concentration analysis and tested exit strategies.",
            },
            {
              icon: "Landmark",
              heading: "Governance",
              body: "The management body sets the direction, oversees execution and answers for the framework.",
            },
          ],
        },
      },
      {
        heading: "NIS2: essential or important changes the stakes",
        icon: "Scale",
        body: [
          "NIS2 Directive (EU) 2022/2555 covers sectors from energy, transport, banking and health to digital infrastructure, ICT service management, public administration and manufacturing of critical products, and it sorts entities into essential and important classes largely by size and by sub-sector.",
          "The label decides how the regulator behaves. Essential entities face ex ante supervision: registration, periodic audits and inspection powers used before anything goes wrong. Important entities are supervised ex post, meaning the authority arrives after an incident or a complaint. Both classes hold the management body personally accountable for the risk-management measures, and both face turnover-scaled administrative fines, with the essential tier carrying the higher ceiling.",
          "Transposition is national, so a payments firm operating across four member states checks four implementations for registration duties and for the clauses that let a state go wider than the directive. Treating NIS2 as one uniform EU answer is how companies discover a national requirement that nobody ever mapped.",
        ],
        visual: {
          kind: "compare",
          title: "Essential versus important: the practical difference",
          columns: [
            {
              header: "Essential entity",
              tone: "flame",
              items: [
                "Large entities in the highest-impact sub-sectors",
                "Supervised ex ante: registration and periodic audits",
                "Higher fine ceiling — up to 2% of turnover or €10m",
                "Management body personally accountable for measures",
                "Authority may order suspension of management or services",
              ],
            },
            {
              header: "Important entity",
              tone: "sky",
              items: [
                "Medium and large entities in the Annex I and II sectors",
                "Supervised ex post: after an incident or a complaint",
                "Fine ceiling — up to 1.4% of turnover or €7m",
                "Management body personally accountable for measures",
                "Authority may issue binding instructions and request proof",
              ],
            },
            {
              header: "Both must deliver",
              tone: "mint",
              items: [
                "Governance measures: training, accountability, supervision",
                "Risk-management measures across the Article 21 areas",
                "24-hour early warning, then incident notification and reporting",
                "Supply-chain security with contractual assurance",
                "Continuity, crisis communication and recovery arrangements",
              ],
            },
          ],
        },
      },
      {
        heading: "Impact tolerances you can defend in a scenario",
        icon: "Gauge",
        body: [
          "Operational resilience asks a sharper question than ordinary risk management: not what could break, but how much disruption to a critical service we can absorb before people, markets or the financial system are harmed. You name the important business services first — for a payments firm, authorising a card transaction or settling a payment — then set the impact tolerance as the maximum tolerable disruption expressed as a time.",
          "A four-hour tolerance on card authorisation is a claim until a scenario test examines it. Choose a severe but plausible event — a cloud region degraded for six hours, a key provider breached, a ransomware lockout of the settlement platform — trace every dependency behind the service, and ask whether people, technology, facilities and third parties together would still hold the line.",
          "Where the scenario breaks the tolerance you obtain a prioritised investment list with owners and dates, which is the entire point: the exercise converts a vague ambition into a funded remediation plan. Run it at least annually with board-level oversight of the results, and keep the dependency map current, because resilience fails silently when the map ages out.",
        ],
        visual: {
          kind: "pyramid",
          title: "From customer-facing services down to dependencies",
          layers: [
            {
              label: "Important business services",
              desc: "Named in the customer's language: authorise a card, settle a payment, release a payroll run.",
            },
            {
              label: "Impact tolerances",
              desc: "The maximum tolerable disruption per service, expressed as a time limit the board approves.",
            },
            {
              label: "Scenario tests",
              desc: "Severe but plausible events run against the map, annually at minimum, to prove or break the tolerance.",
            },
            {
              label: "Mapped dependencies",
              desc: "People, processes, technology, facilities and third parties — including concentration in one cloud region.",
            },
          ],
        },
      },
      {
        heading: "One obligation set, four rulebooks",
        icon: "Link2",
        body: [
          "Our payments firm sits inside DORA as a financial entity, possibly NIS2 through an in-house ICT subsidiary, GDPR as a data controller, and ISO 27001 because three enterprise customers wrote it into contract. The temptation is four parallel projects. The better answer is one control with four mapped references: incident classification and escalation, defined once, tested once, evidenced once.",
          "The mapping table does the work. Board accountability for ICT risk maps to DORA's governance pillar, NIS2's management liability and ISO 27001 clause 5.1. Breach and incident handling maps to DORA's staged reporting, NIS2's 24-hour early warning, GDPR's 72-hour rule and scheme-level contractual commitments — four clocks, one detection event, and a severity call that decides who gets told what and when.",
          "That single triage is where cross-mapping pays for itself. Firms that map deliberately explain one story four times in four formats; firms that do not tell four stories that disagree with each other, which is precisely the detail an investigator circles in red on the first day of an inspection.",
        ],
        visual: {
          kind: "matrix",
          title: "One control set, mapped across four regimes",
          rows: [
            "Board accountability for ICT risk",
            "Incident classification & reporting",
            "Third-party concentration review",
            "Annual resilience testing",
          ],
          cols: ["DORA", "NIS2", "GDPR", "ISO 27001"],
          cells: [
            ["Art. 5 governance", "Art. 20 accountability", "Art. 32(1)(b) processing governance", "Cl. 5.1 leadership"],
            ["Arts. 17–19 staged reporting", "Art. 23: 24h / 72h / 1 month", "Arts. 33–34: 72 hours", "A.5.24 incident management"],
            ["Ch. VI register & concentration", "Art. 21(2)(d) supply chain", "Art. 28 processor contracts", "A.5.19–5.22 supplier management"],
            ["Art. 25 testing programme", "Art. 21 assessment of effectiveness", null, "Cl. 9.1 internal audit"],
          ],
        },
      },
    ],
    takeaways: [
      "DORA's pillars only mean something when each one produces evidence a reviewer can pull.",
      "NIS2 classification decides whether supervision happens before or after your incident.",
      "An impact tolerance is a claim until a severe-but-plausible scenario proves it holds.",
      "Map obligations once, then let every regime's clock run from a single detection event.",
    ],
    glossary: [
      {
        term: "ICT third-party provider",
        definition:
          "A supplier delivering ICT services to a financial entity, classified under DORA according to the systemic impact it would have if it failed.",
      },
      {
        term: "Impact tolerance",
        definition:
          "The maximum tolerable disruption to an important business service, expressed as a time limit before harm reaches people, markets or the financial system.",
      },
      {
        term: "Essential entity",
        definition:
          "A NIS2 entity in a high-impact sub-sector or size class, subject to ex ante supervision, registration and periodic audit by the competent authority.",
      },
      {
        term: "Operational resilience",
        definition:
          "The ability to remain within impact tolerances during severe but plausible disruption, rather than merely to recover afterwards.",
      },
    ],
    checkpoint: {
      question:
        "A payments firm suffers a ransomware incident that also compromises personal data. Which sequence is correct?",
      options: [
        "Notify the data protection authority within 24 hours, then report under DORA when the systems are restored",
        "Triage once, then run each clock in parallel: NIS2's 24-hour early warning where it applies, GDPR's 72-hour notification, and DORA's staged reporting on its own timeline",
        "A single notification to the lead authority satisfies every regime that applies",
        "Wait until the incident is fully contained so that all notifications can be accurate first time",
      ],
      answerIndex: 1,
      explain:
        "One detection, one severity assessment, several clocks. Each regime sets its own recipient and deadline, and delay must be reasoned and recorded rather than chosen — containment is a reason to phase a notification, not a reason to miss it.",
    },
    published: true,
  },
];
