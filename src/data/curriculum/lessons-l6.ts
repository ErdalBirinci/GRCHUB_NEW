import type { Lesson } from "../../types";

/** Level 6 — GRC Leadership (Weeks 21–24) */
export const LESSONS_L6: Lesson[] = [
  {
    id: "l6e1",
    levelId: "l6",
    week: 21,
    title: "Operating Models and Tooling: Where GRC Actually Lives",
    summary:
      "Centralised, federated or hybrid — how to choose one, what a GRC platform really does, and how to avoid buying theatre instead of capability.",
    durationMin: 22,
    xp: 40,
    tags: ["Operating model", "GRC tooling"],
    objectives: [
      "Compare centralised, federated and hybrid GRC operating models and choose for a context",
      "Map GRC platform capabilities — IRCM, policy, audit, vendor — to programme needs",
      "Apply build-versus-buy and integration tests that prevent tool-driven theatre",
    ],
    content: [
      {
        heading: "Central, federated, or the messy middle",
        icon: "Network",
        body: [
          "A centralised model puts risk, compliance and audit expertise in one team that owns the taxonomy, the registers and all reporting. It gives consistency and a single voice to the board, but the team becomes a bottleneck and drifts away from how the business actually works. A federated model pushes GRC responsibility into each business unit — regional risk officers, product compliance leads — with a centre setting standards; engagement is higher, duplication and inconsistency are the price.",
          "Most large organisations land on hybrid: the centre owns framework, taxonomy, tooling, methodology and consolidated reporting, while risk and control ownership stays embedded in the business lines. Choose based on footprint — geography, regulatory breadth, deal velocity — not fashion, and remember the classic mistake of buying a platform to settle an organisational argument nobody wants to have.",
        ],
        bullets: [
          "Centralised: consistent and efficient, but prone to becoming a bottleneck",
          "Federated: close to the business, but inconsistent and duplicative",
          "Hybrid: centre sets standards and reports; business owns execution",
          "Fix the model first — tooling amplifies whatever design you already have",
        ],
        visual: {
          kind: "compare",
          title: "Three models, three trade-offs",
          columns: [
            {
              header: "Centralised",
              tone: "navy",
              items: [
                "One team owns taxonomy, registers and reporting",
                "Consistent ratings, single voice upstairs",
                "Becomes the bottleneck at scale",
                "Drifts from how the business actually works",
              ],
            },
            {
              header: "Federated",
              tone: "sky",
              items: [
                "GRC responsibility sits in each business unit",
                "Close to decisions, engagement is higher",
                "Duplication and inconsistent ratings",
                "Centre sets standards — and little else",
              ],
            },
            {
              header: "Hybrid",
              tone: "grape",
              items: [
                "Centre owns framework, tooling, consolidated reporting",
                "Business owns risk and control execution",
                "Scales across geographies and regimes",
                "Needs a strong standard and one shared data model",
              ],
            },
          ],
        },
      },
      {
        heading: "What a GRC platform actually does",
        icon: "LayoutGrid",
        body: [
          "Modern GRC platforms — ServiceNow Integrated Risk Management, RSA Archer, MetricStream, LogicGate, AuditBoard, OneTrust, NAVEX — converge several capabilities on one data model. Integrated risk and compliance management covers risk registers, control libraries, obligations mapping, control testing and issue remediation; adjacent modules handle policy authoring and attestation, audit engagement management, vendor assessments, and incident or exception workflows.",
          "Build versus buy is less ideological than it looks. Buy the workflow engine, data model and audit trail — recreating approval chains and change history in-house is thankless undifferentiated labour. Build or extend the connectors: identity, ticketing, cloud posture feeds and anything specific to your regulatory niche. Spreadsheets are not evil at day one, but they break silently at scale, and their true cost is the reconciliation nobody has time for.",
        ],
        bullets: [
          "IRCM: risks, controls, obligations, testing, issues in one model",
          "Policy: lifecycle, versioning, acknowledgement tracking",
          "Audit: planning, workpapers, findings, follow-up",
          "Vendor: tiering, questionnaires, evidence, monitoring",
          "Buy the workflow, build the integrations",
        ],
        visual: {
          kind: "grid",
          title: "One platform, four module families",
          cells: [
            {
              icon: "Workflow",
              heading: "IRCM",
              body: "Risks, controls, obligations, testing and issues in a single data model.",
            },
            {
              icon: "FileText",
              heading: "Policy",
              body: "Lifecycle, versioning, approvals and acknowledgement tracking.",
            },
            {
              icon: "ClipboardCheck",
              heading: "Audit",
              body: "Planning, workpapers, findings and follow-up in one engagement trail.",
            },
            {
              icon: "Handshake",
              heading: "Vendor",
              body: "Tiering, questionnaires, evidence collection and continuous monitoring.",
            },
          ],
        },
      },
      {
        heading: "Integration or theatre?",
        body: [
          "The platform only earns its licence when data flows to it without manual labour: single sign-on for identity and attribution, ticketing systems where remediation already happens, HR feeds that keep owners current, and security tooling that pushes control evidence straight into tests. Every manual re-entry is a place where the register quietly goes stale and the dashboard starts lying.",
          "Tool-driven theatre is what happens when the system records activity instead of informing decisions — heat maps nobody reads, controls marked effective because someone submitted a form, and a risk register that mirrors last year's org chart. The test is brutally simple: did this screen change a decision, allocate a resource or produce evidence an auditor accepts? If not, you automated paperwork.",
          "Roll out one workflow, prove adoption, then expand. A pilot — say, access-review evidence flowing from the identity provider into control tests — demonstrates value in a quarter, and success there buys the political capital for the next module. A big-bang rollout across twelve modules buys resistance instead.",
        ],
        bullets: [
          "Warning signs: shelfware licences, stale registers, no drill-down owners",
          "Automate evidence ingest — manual entry rots within two quarters",
          "Pilot one workflow, measure decisions changed, then extend",
          "If a report has no named consumer, delete it",
        ],
        visual: {
          kind: "stats",
          title: "Adoption, not installation",
          items: [
            { value: "1", label: "workflow piloted before anything else is switched on", tone: "sky" },
            { value: "1 quarter", label: "to prove a pilot changes decisions, or drop it", tone: "mint" },
            { value: "0", label: "reports worth keeping that have no named consumer", tone: "flame" },
          ],
        },
      },
    ],
    takeaways: [
      "Operating model first, tool second — platforms amplify design, they do not replace it.",
      "Buy workflow and audit trail; build the integrations and niche logic.",
      "The only test that matters: did it change a decision or produce usable evidence?",
    ],
    glossary: [
      {
        term: "IRCM",
        definition: "Integrated Risk and Compliance Management — one platform and data model linking risks, obligations, controls, testing and issues.",
      },
      {
        term: "Federated model",
        definition: "An operating model where GRC responsibility sits in business units under standards set by a central team.",
      },
      {
        term: "GRC theatre",
        definition: "Compliance-looking activity — dashboards, attestations, heat maps — that produces no decisions, evidence or risk reduction.",
      },
    ],
    checkpoint: {
      question:
        "A GRC platform goes live, but risk entries are copied by hand from spreadsheets and dashboards show green while two critical findings run six months overdue. What is the real problem?",
      options: [
        "The vendor's product is missing features",
        "The organisation automated inconsistent processes — tooling theatre, not an operating model",
        "Access controls are too restrictive",
        "The platform should be replaced with spreadsheets",
      ],
      answerIndex: 1,
      explain:
        "Green dashboards masking overdue critical findings mean the tool is recording activity rather than reflecting risk. No platform fixes unclear ownership and broken processes — standardise the operating model and automate evidence flow first.",
    },
    published: true,
  },
  {
    id: "l6e2",
    levelId: "l6",
    week: 21,
    title: "Metrics and Board Storytelling: Five Slides That Change Minds",
    summary:
      "KRIs and KPIs that actually trigger decisions, a dashboard that survives contact with executives, and the five-slide board pack that leads with narrative.",
    durationMin: 20,
    xp: 40,
    tags: ["Metrics", "Board reporting"],
    objectives: [
      "Design KRIs tied to appetite, thresholds and named owners",
      "Translate control data into business language and material impact",
      "Structure a five-slide board pack that ends with an explicit decision request",
    ],
    content: [
      {
        heading: "Indicators that ring alarms",
        icon: "Gauge",
        body: [
          "A KRI earns its place only if crossing its threshold triggers a named action by a named person. “Number of policies published” never will; “share of critical assets with patches over 30 days overdue, against a 7-day appetite threshold, trending up three months running” will. The anatomy is fixed: link to a risk, direction of travel, green/amber/red thresholds aligned to appetite, an owner, and the pre-agreed response when it turns red.",
          "Board-level indicators should be few and honest — fifteen to twenty-five KRIs with trend lines, not two hundred rows nobody reads. Keep leading indicators (exposure moving) alongside lagging ones (losses realised), and pair every KRI with a KPI that shows whether remediation is actually happening. A red that has been red for four quarters without a decision is not a metric, it is decoration.",
        ],
        bullets: [
          "Anatomy: risk link + threshold + trend + owner + triggered action",
          "Leading beats lagging — patch backlog now, breach rate later",
          "Few indicators, real thresholds, honest colours",
          "Retire any KRI that has never changed a decision",
        ],
        visual: {
          kind: "grid",
          title: "Five parts, or it is just a number",
          cells: [
            {
              icon: "Flag",
              heading: "Risk link",
              body: "One named risk the indicator actually tracks — no orphan metrics.",
            },
            {
              icon: "Timer",
              heading: "Threshold",
              body: "Amber and red levels aligned to appetite, not to comfort.",
            },
            {
              icon: "TrendingUp",
              heading: "Trend",
              body: "Direction of travel over recent periods, not a single snapshot.",
            },
            {
              icon: "UserCog",
              heading: "Owner",
              body: "A person accountable for what happens when it turns red.",
            },
            {
              icon: "Zap",
              heading: "Triggered action",
              body: "The pre-agreed decision that fires the moment the line is crossed.",
            },
          ],
        },
      },
      {
        heading: "Translating control data into business language",
        icon: "Coins",
        body: [
          "Executives do not buy CVE counts, control pass rates or framework percentages; they buy consequences. “17 critical vulnerabilities in the payment service” becomes “an attacker could disrupt checkout for days — roughly €40,000 per hour of outage, plus NIS2 notification duties”. The translation work is the core skill of GRC leadership: from technical condition to business impact, in numbers the room already uses.",
          "Where possible, quantify — annualised loss expectancy, regulatory maximum fines, deals blocked by missing certifications. Where you cannot quantify, compare: exposure versus appetite, this quarter versus last, us versus the peer who just got fined. Then build the dashboard as an exception report: one page, thresholds, trend, owner and action, with detail one click away for the manager who wants it.",
        ],
        bullets: [
          "“42% of controls tested” → “quarterly access reviews are unproven at 58% of systems”",
          "“3 findings open” → “two overdue high findings escalate at month-end per policy”",
          "One page: exposure, trend, threshold, owner, action",
          "Detail lives in the appendix, not on slide one",
        ],
        visual: {
          kind: "stats",
          title: "Translation, in numbers",
          items: [
            {
              value: "€40k",
              label: "per hour of checkout outage behind one critical vulnerability",
              tone: "flame",
            },
            {
              value: "58%",
              label: "of systems where the quarterly access review is still unproven",
              tone: "gold",
            },
            {
              value: "1 page",
              label: "exposure, trend, threshold, owner, action — detail one click away",
              tone: "mint",
            },
          ],
        },
      },
      {
        heading: "The five-slide board pack",
        body: [
          "Structure beats volume. Slide one: what changed since the last meeting — three sentences of narrative. Slide two: top risks against appetite, with movements and owners. Slide three: incidents and issues, where overdue items are highlighted in the open rather than buried in an annex. Slide four: regulatory and programme status — milestones, obligations at risk, assurance results. Slide five: the decisions you are asking for, with options and a recommendation.",
          "Narrative over numbers means the pack tells a story with a decision at the end, while the numbers act as evidence rather than the plot. Deliver it in ten minutes, brief the chair beforehand, and keep the format stable between meetings so trends are readable at a glance. Boards forgive reds they were told about early; they never forgive surprises — credibility is the reporting asset you cannot rebuild.",
        ],
        bullets: [
          "1. What changed since last meeting",
          "2. Top risks vs appetite, with movements",
          "3. Incidents, issues and remediation status",
          "4. Regulatory and programme milestones",
          "5. Decisions requested — options and recommendation",
        ],
        visual: {
          kind: "flow",
          title: "The pack, slide by slide",
          steps: [
            { label: "What changed", desc: "Slide 1 — three sentences of narrative since the last meeting" },
            { label: "Top risks", desc: "Slide 2 — against appetite, with movements and owners" },
            { label: "Incidents & issues", desc: "Slide 3 — overdue items highlighted, not buried in an annex" },
            { label: "Milestones", desc: "Slide 4 — regulatory and programme status, obligations at risk" },
            { label: "Decisions", desc: "Slide 5 — options, a recommendation and a named owner" },
          ],
        },
      },
    ],
    takeaways: [
      "A KRI without a threshold, owner and triggered action is just a number.",
      "Translate everything into business consequence — exposure, cost, delay, fine.",
      "Five slides, ten minutes, one explicit decision request — and no surprises.",
    ],
    glossary: [
      {
        term: "KRI",
        definition: "Key Risk Indicator — a thresholded, forward-looking signal that exposure to a specific risk is changing.",
      },
      {
        term: "Risk appetite",
        definition: "The amount and type of risk an organisation is willing to accept in pursuit of its objectives.",
      },
      {
        term: "Board pack",
        definition: "The concise, decision-oriented briefing a board receives before a meeting, usually five slides plus appendix.",
      },
    ],
    checkpoint: {
      question: "Which of these is the strongest board-level KRI?",
      options: [
        "Percentage of policies reviewed on schedule",
        "Number of security tools deployed this year",
        "Critical assets with overdue critical patches, against a 7-day appetite threshold, rising for three months with a named owner",
        "Total security tickets closed in the quarter",
      ],
      answerIndex: 2,
      explain:
        "It links to a specific risk, is measured against an appetite threshold, shows a trend, and names an owner — so crossing red can trigger a decision. The others measure activity, not exposure.",
    },
    published: true,
  },
  {
    id: "l6e3",
    levelId: "l6",
    week: 22,
    title: "Roadmapping: The 90-Day Plan That Survives Reality",
    summary:
      "Maturity assessments, sequencing quick wins against structural work, resourcing honestly, and the stakeholder work that makes a roadmap stick.",
    durationMin: 21,
    xp: 40,
    tags: ["Roadmap", "Change management"],
    objectives: [
      "Run an evidence-based maturity assessment and convert gaps into priorities",
      "Sequence quick wins and structural work across a realistic 90-day plan",
      "Map stakeholders and apply change management to land the roadmap",
    ],
    content: [
      {
        heading: "Know where you actually stand",
        body: [
          "A roadmap without a baseline is a wish list. Assess maturity per capability — risk management, policy lifecycle, incident response, vendor risk, audit — using a recognised scale such as a CMMI-style 1–5 model or the NIST CSF tiers, and score against evidence rather than self-declared optimism. Have two raters score independently and reconcile, because “we're a 4” from the team that owns the process is reliably two levels optimistic.",
          "Then prioritise with a defensible rubric: risk exposure reduced, regulatory deadline pressure, customer or deal commitments, effort and cost, and dependencies between initiatives. A regulation with a fixed enforcement date outranks a tidy-up; a control gap blocking a €2m contract outranks both. Write the rubric down before the arguments start — decisions made with criteria are decisions you can defend later.",
        ],
        bullets: [
          "Score each capability with evidence, two raters, reconciled ratings",
          "Prioritise: exposure × deadline pressure × effort",
          "Regulatory dates and revenue-blocking gaps jump the queue",
          "Record the rationale for anything deliberately deferred",
        ],
      },
      {
        heading: "The first 90 days: visible wins, quiet foundations",
        icon: "CalendarDays",
        body: [
          "Days 1–30 are for stabilisation and proof: close the oldest overdue audit findings, standardise the risk taxonomy, run one tabletop, and automate one piece of evidence collection. These are deliberately visible — they buy the credibility that funds everything later. Days 31–60 carry the structural work: obligations register, canonical control library mapped across frameworks, a tooling pilot with real users.",
          "Days 61–90 scale and embed: integrate the pilot, baseline the KRI set, brief the board on progress, and queue the next wave. The two failure modes are predictable. Chasing only quick wins leaves no foundation, so the same findings return next year; chasing only architecture means four months with nothing to show, and the roadmap dies at the first budget review. Sequence quick wins as proof that structural work is worth funding.",
          "Resourcing has to be honest: count the run versus change capacity of every workstream owner, decide what stops to make room, and treat external audit or certification dates as forcing functions rather than aspirations. A plan that assumes the same people deliver business-as-usual and transformation at 100% each is a plan that fails in week five.",
        ],
        bullets: [
          "Days 1–30: overdue findings, taxonomy, tabletop, one automated evidence flow",
          "Days 31–60: obligations register, control library, tooling pilot",
          "Days 61–90: integration, KRI baseline, board update, next wave",
          "Name what stops — capacity comes from trade-offs, not enthusiasm",
        ],
        visual: {
          kind: "timeline",
          title: "The first 90 days, quarter at a glance",
          points: [
            {
              when: "Days 1–30",
              what: "Close oldest overdue findings, standardise taxonomy, run one tabletop, automate one evidence flow",
            },
            {
              when: "Days 31–60",
              what: "Obligations register, canonical control library, tooling pilot with real users",
            },
            {
              when: "Days 61–90",
              what: "Integrate the pilot, baseline KRIs, brief the board, queue the next wave",
            },
            {
              when: "Day 90",
              what: "Review what stopped — the capacity freed is the next wave's budget",
            },
          ],
        },
      },
      {
        heading: "People, not Gantt charts",
        icon: "Users",
        body: [
          "Map stakeholders on power and interest before you publish anything. You need an executive sponsor with air cover — the CFO, CIO or audit committee chair — plus allies in internal audit and legal, and you need to know who will quietly starve your workstream of staff. Treat audit as a forcing function rather than an adversary: their schedule can pull your priorities forward for free.",
          "Change management is what turns deployment into adoption. Every group needs the answer to “what's in it for me” — process owners get fewer audit requests through self-service evidence, engineers get controls that do not block releases, executives get a dashboard they can actually read. Measure adoption, not installation: percentage of teams using the workflow, evidence collected automatically, attestation completion — because a rolled-out process nobody uses has changed nothing.",
        ],
        bullets: [
          "Name a sponsor, allies and blockers on one power/interest grid",
          "Answer “what's in it for me” for each affected group",
          "Champions in each business unit beat mandates from the centre",
          "Track adoption metrics, not deployment milestones",
        ],
        visual: {
          kind: "grid",
          title: "Who is on the map",
          cells: [
            {
              icon: "ShieldCheck",
              heading: "Sponsor",
              body: "Executive air cover — CFO, CIO or audit committee chair — with budget authority.",
            },
            {
              icon: "Handshake",
              heading: "Allies",
              body: "Internal audit and legal: schedules and requirements you can pull forward for free.",
            },
            {
              icon: "AlertTriangle",
              heading: "Blockers",
              body: "Those who can quietly starve the workstream of staff — engage before publication.",
            },
            {
              icon: "CalendarDays",
              heading: "Forcing functions",
              body: "External audit and certification dates that pull priorities forward without a mandate.",
            },
          ],
        },
      },
    ],
    takeaways: [
      "Baseline with evidence and a written rubric — optimism is not a maturity level.",
      "Quick wins fund credibility; structural work prevents the next year's repeat findings.",
      "Adoption, not deployment, is the measure — and sponsors make it stick.",
    ],
    glossary: [
      {
        term: "Maturity assessment",
        definition: "A scored evaluation of how developed a capability is, usually on a 1–5 scale against evidence-based criteria.",
      },
      {
        term: "Quick win",
        definition: "A low-effort, high-visibility improvement that builds support for larger structural initiatives.",
      },
      {
        term: "Stakeholder mapping",
        definition: "Charting stakeholders by power and interest to plan engagement, sponsorship and resistance management.",
      },
    ],
    checkpoint: {
      question:
        "You inherit 12 overdue high audit findings and no standard risk taxonomy. What belongs in days 1–30?",
      options: [
        "Procure and implement an enterprise GRC platform",
        "Close the oldest overdue findings and standardise the taxonomy — visible progress plus foundation",
        "Redesign the GRC team's org chart",
        "Publish thirty new policies across the business",
      ],
      answerIndex: 1,
      explain:
        "Closing overdue findings delivers a credible win that builds sponsorship, while standardising the taxonomy is the structural prerequisite for everything else. Platform procurement and org redesign either take longer than 30 days or solve a problem you have not evidenced yet.",
    },
    published: true,
  },
  {
    id: "l6e4",
    levelId: "l6",
    week: 24,
    title: "Capstone: Design and Defend a Full GRC Programme",
    summary:
      "Scope, governance, risks, controls, obligations, metrics and budget assembled into one coherent programme — and delivered as your first board presentation.",
    durationMin: 24,
    xp: 40,
    tags: ["Capstone", "Board presentation"],
    objectives: [
      "Assemble a complete GRC programme covering scope, governance, controls, metrics and budget",
      "Defend prioritisation choices against sceptical challenge from a board",
      "Deliver a first board presentation with a clear, costed decision request",
    ],
    content: [
      {
        heading: "Draw the boundary first",
        icon: "Compass",
        body: [
          "Scope is a list of deliberate exclusions as much as inclusions. State the entities, geographies, systems and frameworks in scope — for a mid-sized EU firm, say ISO 27001 plus GDPR and NIS2, chosen because of where you sell and what regulators can reach — and name what is explicitly out of scope this year. Ambiguous scope is why GRC programmes expand until they consume everything and finish nothing.",
          "Governance needs the same precision: a steering committee with a named executive sponsor, a programme lead, workstream owners, a meeting cadence, and decision rights for scope changes and risk acceptances. Map it onto the three lines so ownership never drifts — the business operates controls, second line sets framework and challenge, audit assures independently.",
        ],
        bullets: [
          "Scope: entities, geographies, frameworks, systems — in and out",
          "Sponsor, steering cadence, decision rights for scope and acceptance",
          "Workstream owners with capacity booked, not assumed",
          "Programme-level risks tracked in their own register",
        ],
        visual: {
          kind: "pyramid",
          title: "Who decides what, top to bottom",
          layers: [
            {
              label: "Audit committee & sponsor",
              desc: "Budget, air cover, and acceptance of residual risk above appetite",
            },
            {
              label: "Steering committee",
              desc: "Scope changes, meeting cadence, cross-workstream trade-offs",
            },
            {
              label: "Programme lead",
              desc: "Sequencing, dependencies and day-to-day priorities",
            },
            {
              label: "Workstream owners",
              desc: "Delivery, evidence quality and honest status reporting",
            },
            {
              label: "First line teams",
              desc: "Controls operated in the business — where the risk actually lives",
            },
          ],
        },
      },
      {
        heading: "The machine: obligations → risks → controls → evidence",
        icon: "Workflow",
        body: [
          "The programme's engine is one connected chain. An obligations register extracts duties from laws, contracts, standards and licences; risk assessment scores what threatens them; a canonical control library answers each risk once and maps that control to every obligation it satisfies; testing generates evidence; findings become tracked issues; and KRIs report the whole chain upward. Everything you learned in levels 3 to 5 plugs in here — control once, evidence everywhere.",
          "Budget follows the chain in phases: people (internal FTE plus specialist support at peak), platform subscription and implementation, external audit or certification fees, and training. Frame spend against the cost of non-compliance — GDPR penalties up to 4% of global annual turnover, NIS2 fines and management liability, plus blocked deals and lost customers — while staying honest about what each euro buys in reduced exposure.",
        ],
        bullets: [
          "Obligations → risks → canonical controls → tests → issues → metrics",
          "One control mapped to every framework it satisfies",
          "Budget: people, platform, assurance, training — phased to milestones",
          "Cost of compliance weighed against cost of non-compliance",
        ],
        visual: {
          kind: "flow",
          title: "The programme engine",
          steps: [
            {
              label: "Obligations",
              desc: "Duties extracted from laws, contracts, standards and licences",
            },
            {
              label: "Risks",
              desc: "What threatens those obligations, scored and owned",
            },
            {
              label: "Canonical controls",
              desc: "One control answering each risk, mapped to every obligation it satisfies",
            },
            {
              label: "Testing & evidence",
              desc: "Control tests produce evidence an external auditor accepts",
            },
            {
              label: "Issues",
              desc: "Findings tracked with owners, dates and escalation",
            },
            {
              label: "KRIs",
              desc: "The whole chain reported upward in business language",
            },
          ],
        },
      },
      {
        heading: "Defend it in the room",
        body: [
          "Boards do not challenge slides; they challenge assumptions. Prepare for “why now, why this, and why not cheaper” — with trade-offs stated plainly: assurance versus speed, platform versus headcount, certification because customers demand it rather than because it is fashionable. Know your dependencies, your assumptions and the specific exposure each unfunded item leaves open.",
          "Then deliver like a leader: the five-slide pack from the previous lesson, plain business language, one explicit decision request — approve budget, accept a risk, or release capacity — with a recommendation attached. Walk in with an appendix of detail for the sceptic and a one-page summary for the chair. Own the reds before someone else finds them.",
          "The strongest closing line is a comparison of two futures: what the organisation looks like in 90 days with the programme funded, and what exposure remains if it is not. That is no longer a compliance pitch — it is a business case, and it is exactly what a GRC leader is hired to make.",
        ],
        bullets: [
          "Anticipate: why now, why this, why not cheaper?",
          "State trade-offs and the exposure each cut leaves behind",
          "One decision request, one recommendation, one owner",
          "Appendix ready; reds disclosed, never buried",
        ],
      },
    ],
    takeaways: [
      "Scope with named exclusions and governance with named decision rights.",
      "Connect obligations, risks, controls, evidence and metrics into one chain.",
      "End every board meeting with one decision — and disclose the reds first.",
    ],
    glossary: [
      {
        term: "Obligations register",
        definition: "A structured catalogue of legal, regulatory, contractual and internal duties mapped to owning controls.",
      },
      {
        term: "Executive sponsor",
        definition: "The senior leader who provides air cover, removes blockers and owns the programme's business case at board level.",
      },
      {
        term: "Risk acceptance",
        definition: "A documented decision by an authorised owner to live with a residual risk, with rationale and review date.",
      },
    ],
    checkpoint: {
      question:
        "A board member asks, “What happens if we don't fund this programme?” What is the strongest answer?",
      options: [
        "Present the full 24-month transformation vision",
        "State the specific exposure that remains — unremediated obligations, overdue findings, regulatory consequence — with a costed alternative",
        "Suggest deferring the decision to next year's planning cycle",
        "Hand the question to legal for an opinion",
      ],
      answerIndex: 1,
      explain:
        "Boards fund concrete, costed exposure — what breaks, what it costs, what the regulated consequence is, and what a smaller alternative buys. Vision without consequence loses; deferral is itself a decision with a price.",
    },
    published: true,
  },
  {
    id: "l6e5",
    levelId: "l6",
    week: 22,
    title: "Influencing Without Authority: Stakeholder Power Maps",
    summary:
      "Map who can actually move your agenda, tailor one request to four audiences, and say no with alternatives — without becoming a faction of one.",
    durationMin: 21,
    xp: 40,
    tags: ["Influence", "Stakeholders", "Communication"],
    objectives: [
      "Plot stakeholders on power and interest and identify sponsor, blockers and the persuadable middle",
      "Tailor a single request into four briefings — CFO, CISO and board, engineers, COO",
      "Refuse with alternatives, converting a flat no into a costed option and a trigger date",
      "Build coalitions through pre-wiring while staying out of internal faction fights",
    ],
    content: [
      {
        heading: "Map the power before you pitch",
        icon: "Compass",
        body: [
          "Authority on the org chart is only one kind of power. Before pitching security spend in a flat quarter, mark who can fund it — the CFO — who can stall it, a delivery director whose roadmap absorbs the same engineers, who can veto it late, usually the audit committee, and who simply does not care yet. Interest is something you create, not something you discover; the map is a living document, because people move quadrants when their incentives do.",
          "Plot four boxes honestly. High power, high interest gets managed closely — your sponsor and your most dangerous blocker. High power, low interest gets kept satisfied with short, financial updates. Low power, high interest is your coalition: engineering leads and audit who will campaign for you. Low power, low interest stays informed and cheap. Our scenario begins with the CFO in the wrong quadrant — high power, low interest — because nobody has framed security spend as a revenue question.",
        ],
        bullets: [
          "Count three powers: who funds you, who can stall you, who can veto you late",
          "Interest is manufactured by framing — CFOs convert when spend meets revenue",
          "Revisit the map monthly; people move when incentives move",
          "One sponsor is a requirement, not a nice-to-have",
        ],
        visual: {
          kind: "matrix",
          title: "Power and interest, one page",
          rows: ["High power", "Low power"],
          cols: ["High interest", "Low interest"],
          cells: [
            [
              "Manage closely — sponsor and most dangerous blocker, weekly contact",
              "Keep satisfied — CFO and delivery directors, short and decision-ready",
            ],
            [
              "Activate the coalition — engineering leads, audit, privacy",
              "Monitor cheaply — dashboards only, no briefing cost",
            ],
          ],
        },
      },
      {
        heading: "One request, four briefings",
        icon: "Megaphone",
        body: [
          "The same €300,000 request needs four translations. For the CFO: exposure, payback, what it unblocks in the sales cycle, and the cheaper option you rejected — finance people trust the option you turned down more than the one you present. For the board and the CISO: movement against appetite, the decision requested, and what stays open if it is refused. The evidence never changes; the emphasis does.",
          "For engineers, lead with friction: which guardrails slow releases, which controls you are deleting, and the self-service evidence that ends their audit interruptions — sell developer experience, not policy. For the COO, talk throughput: incidents avoided, audit hours saved, deals unblocked and the reputational cost of the alternative. Same request, four first sentences, each aimed at what that listener is already measured on.",
        ],
        bullets: [
          "CFO: euro exposure, payback, options considered — including the one you rejected",
          "Board and CISO: movement against appetite, one decision requested",
          "Engineers: guardrails that protect deploy speed; policy in the appendix",
          "COO: throughput, incidents avoided, audit hours saved, deals unblocked",
        ],
        visual: {
          kind: "grid",
          title: "Four listeners, four openings",
          cells: [
            {
              icon: "Coins",
              heading: "CFO",
              body: "Cost of exposure against cost of control, payback period, and the cheaper option you turned down.",
            },
            {
              icon: "ShieldCheck",
              heading: "CISO & board",
              body: "Risk against appetite, movement since last meeting, and the specific decision you need.",
            },
            {
              icon: "Code2",
              heading: "Engineers",
              body: "What gets faster, what gets safer, and where the guardrails sit relative to the pipeline.",
            },
            {
              icon: "TrendingUp",
              heading: "COO",
              body: "Throughput protected, incidents avoided, audit hours saved, deals unblocked.",
            },
          ],
        },
      },
      {
        heading: "Saying no with alternatives",
        body: [
          "A flat no spends trust; a no with alternatives spends five minutes and buys a relationship. Separate the constraint from the request: “not the full €300k this quarter” is a budget fact, not a verdict on your work. Offer two viable options — a smaller scope covering the top exposure, or a phased start with a decision date — and state plainly what each leaves open. Executives accept trade-offs; they resent ultimatums.",
          "Never ambush. Pre-wiring means the CFO hears the request one-to-one before the steering meeting, the delivery director knows what you are asking of his engineers, and the two people who disagree have spoken beforehand rather than performing for the room. Then agree the trigger: the event that converts “later” into “now” — a customer contract, a regulatory date, an incident — and record it beside the decision.",
        ],
        bullets: [
          "Two options minimum, each with cost, timeline and residual exposure",
          "Agree the trigger event that brings it back to the table",
          "Pre-wire every objection before the meeting, not during it",
          "Log the refusal with rationale — deferred is a decision with a date",
        ],
        visual: {
          kind: "flow",
          title: "The refusal that keeps the door open",
          steps: [
            {
              label: "Acknowledge",
              desc: "The constraint is real — the budget is flat, this is not about your work",
            },
            {
              label: "Reframe",
              desc: "Name precisely what stays exposed if the request waits",
            },
            {
              label: "Offer options",
              desc: "Two costed alternatives: smaller now, or phased with dates",
            },
            {
              label: "Set the trigger",
              desc: "The event and date that brings the decision back to the table",
            },
            {
              label: "Log it",
              desc: "Decision, rationale and owner recorded — a deferral with evidence",
            },
          ],
        },
      },
      {
        heading: "Politics without joining a faction",
        body: [
          "Every organisation has factions — the growth camp, the cost camp, the old guard — and a GRC leader seen as belonging to one stops being believed by the others. Stay useful to all of them: bring the same evidence to each side, refuse to launder anybody's preferred conclusion, and let the register be the neutral object in the room. Neutrality is not silence; it is the discipline of showing your working to everyone.",
          "That means absorbing pressure. You will be asked, gently, to soften a rating for a popular executive or to keep an item out of the board pack. Answer with the escalation rules everyone already signed — the ladder exists so the refusal is procedural rather than personal — and offer a private briefing before a public red. Do it consistently and politics routes around you: people stop trying to move the referee and start arguing with each other's numbers.",
        ],
        bullets: [
          "Same evidence, same standard — for every faction and every executive",
          "Prefer private correction over public exposure, then report the fix",
          "Lean on pre-agreed escalation rules so refusals are procedural, not personal",
          "Write decisions down; the record is your protection",
        ],
        visual: {
          kind: "quote",
          text: "Be useful to every faction and owned by none: the moment you become somebody's player, you stop being everybody's referee.",
        },
      },
    ],
    takeaways: [
      "Map funding power, veto power and interest — then move people between quadrants with framing.",
      "One request, four openings: lead with what each listener is already measured on.",
      "Refuse with two costed options and a trigger date; pre-wire before, log after.",
      "Stay owned by no faction — procedural refusals and a written record are your protection.",
    ],
    glossary: [
      {
        term: "Power/interest grid",
        definition:
          "A one-page map ranking stakeholders by influence over the decision and concern with the outcome, setting an engagement style for each quadrant.",
      },
      {
        term: "Pre-wiring",
        definition:
          "Briefing key stakeholders one-to-one before a meeting so objections surface privately rather than as performances.",
      },
      {
        term: "Coalition",
        definition:
          "The high-interest, lower-authority group whose combined pressure can move a decision you cannot move alone.",
      },
      {
        term: "Trigger event",
        definition:
          "The pre-agreed event or date that converts a deferred decision back into an active, funded request.",
      },
    ],
    checkpoint: {
      question:
        "It is a flat quarter. The CFO says security can wait until next year's planning cycle. What is the strongest next move?",
      options: [
        "Escalate to the audit committee immediately — budget follows escalation",
        "Accept the decision and remove the item from the register",
        "Present two costed options — a scoped fix for the top exposure and a phased start — with the trigger event and date that brings it back",
        "Repeat the technical case in more detail on the same slide",
      ],
      answerIndex: 2,
      explain:
        "A refusal within real constraints survives on alternatives: two costed options keep the decision alive, state what remains exposed, and fix the trigger that converts “later” into “now”. Escalation without pre-wiring spends political capital, and silence turns a deferral into an acceptance.",
    },
    published: true,
  },
  {
    id: "l6e6",
    levelId: "l6",
    week: 23,
    title: "Horizon Scanning: Preparing the Programme for What Comes Next",
    summary:
      "Build a regulatory horizon scan, spot the triggers that rewrite your roadmap, and brief executives early enough that future law becomes funded work — not a fire drill.",
    durationMin: 23,
    xp: 40,
    tags: ["Horizon scanning", "Regulatory change", "Strategy"],
    objectives: [
      "Assemble a horizon-scan routine with sources, cadence and distance bands",
      "Break a phased obligation — such as the EU AI Act's risk tiers — into a 12-month readiness countdown",
      "Define trigger events that jump the roadmap queue and the trade-offs they displace",
      "Brief executives early with costed options that convert future obligations into funded work",
    ],
    content: [
      {
        heading: "Build the scan",
        icon: "Radar",
        body: [
          "A horizon scan is not a news habit; it is a scheduled input to the roadmap. Fix a monthly two-hour slot: official journals and regulator newsletters, consultation papers from supervisory bodies, standards-body work programmes, enforcement bullets and supervisory opinions, sector associations — and, often earliest of all, what enterprise customers start writing into contracts. Capture each development with a distance band, an owner and a one-line “so what” for the programme.",
          "Distance bands keep the list honest. In force: obligations you already owe, monitored for gaps. Adopted with an application date: the clock is ticking, and this is where roadmaps are written. Public consultation: still shapeable, worth a position paper if you can move the outcome. Watchlist: proposals and trends that belong in the risk register, not the budget. The failure mode is forty unowned lines that nobody reads after March.",
        ],
        bullets: [
          "Monthly scan slot with named sources and a single curator",
          "Four bands: in force, adopted and ticking, consultation, watchlist",
          "Every line gets a “so what” and an owner, or it does not go on the list",
          "Customer contract clauses are horizon signals too — they arrive early",
        ],
        visual: {
          kind: "pyramid",
          title: "Four bands, four responses",
          layers: [
            {
              label: "In force now",
              desc: "Obligations owed today — tested, monitored, gaps remediated",
            },
            {
              label: "Adopted, clock ticking",
              desc: "Application date fixed — scope it, cost it, put it in the roadmap",
            },
            {
              label: "Public consultation",
              desc: "Still shapeable — submit a position if the outcome matters to you",
            },
            {
              label: "Watchlist",
              desc: "Proposals and trends — risk register and quarterly review only",
            },
          ],
        },
      },
      {
        heading: "Twelve months before the AI Act bites",
        icon: "Clock",
        body: [
          "The EU AI Act is the textbook case for scanning: duties phase in by risk tier — prohibitions first, then rules for general-purpose models, then the high-risk requirements that reach most deployers — and application dates have been the subject of continuing political debate, so verify every date against the official texts before you plan against it. The shape is what matters: tiers decide the duties, from banned practices through transparency duties to full obligations for risk management, data governance, documentation, human oversight and monitoring.",
          "Twelve months out, start with classification, not tooling. Inventory every system that could be AI — including features shipped by vendors you already pay for — and place each one against the tiers with legal and product; roughly a third of the list turns out to be autocomplete. Then sequence: gap assessment, controls and data governance, documentation and logging, vendor evidence, readiness review at T-1. Teams that begin with procurement at T-6 discover in month two that the real work is evidence, not licences.",
        ],
        bullets: [
          "T-12: inventory and classify — confirm scope with legal and product",
          "T-9: gap assessment per high-risk use, costed, with named owners",
          "T-6: controls, data governance, documentation and logging in place",
          "T-3: vendor evidence, human oversight and monitoring operating",
          "T-1: readiness review; residual gaps escalated with options",
        ],
        visual: {
          kind: "timeline",
          title: "The twelve-month readiness countdown",
          points: [
            {
              when: "T-12 months",
              what: "Inventory systems, classify against the risk tiers, confirm scope with legal",
            },
            {
              when: "T-9 months",
              what: "Gap assessment per high-risk use, costed, with named owners",
            },
            {
              when: "T-6 months",
              what: "Risk management, data governance, documentation and logging built",
            },
            {
              when: "T-3 months",
              what: "Vendor evidence, human oversight and monitoring controls operating",
            },
            {
              when: "T-1 month",
              what: "Readiness review; residual gaps escalated with costed options",
            },
            {
              when: "T-0",
              what: "The obligation applies — evidence already exists, nobody is surprised",
            },
          ],
        },
      },
      {
        heading: "Triggers that rewrite the roadmap",
        body: [
          "Static roadmaps die on contact with M&A. Decide in advance which events jump the queue and what they displace: an acquisition brings its obligations, its certificates and its control debt into scope; a new market activates a regulator's reach; a product that handles personal data or makes automated decisions opens a fresh chapter of duties. Each trigger needs a pre-agreed response — who assesses, within how many days, and which initiative makes room.",
          "Contractual triggers deserve equal billing. An enterprise customer demanding certification before signature converts “future” into “this quarter” with a handshake, and so do incidents — internal or at a critical vendor — and letters from a regulator. Naming triggers is about speed: the assessment is already scoped, so the conversation becomes a discussion of trade-offs rather than an argument about whether the trigger is real.",
        ],
        bullets: [
          "M&A: obligations, certificates and control debt arrive with the deal — scope within 30 days",
          "New market or product: regulator reach and new duties re-enter the plan",
          "Enterprise deal: certification or evidence demanded in contract sets a clock",
          "Incident or regulator letter: fast-track review, funded by the alarm it creates",
        ],
        visual: {
          kind: "grid",
          title: "Five triggers, pre-agreed responses",
          cells: [
            {
              icon: "Handshake",
              heading: "M&A",
              body: "Diligence covers control debt; obligations and certificates merged within 30 days.",
            },
            {
              icon: "Map",
              heading: "New market",
              body: "Confirm regulator reach, map new obligations, re-baseline the register.",
            },
            {
              icon: "FileText",
              heading: "Enterprise deal",
              body: "Certification or evidence demanded in contract — the clock starts at signature.",
            },
            {
              icon: "Siren",
              heading: "Material incident",
              body: "Fast-track control review, funded remediation, lessons logged against appetite.",
            },
            {
              icon: "Wrench",
              heading: "Vendor failure",
              body: "Concentration and fourth-party review triggered; exit plan tested for real.",
            },
          ],
        },
      },
      {
        heading: "Brief early, fund it now",
        body: [
          "Executives do not budget for regulation they read about in the trade press; they budget for a briefing that arrives with a date, a cost and options. Brief at 18, 12 and 6 months: first the “so what” and scope options, then the costed plan with resourcing, then the go/no-go. Early briefings let the obligation be traded inside the normal planning cycle — the expensive version arrives in October with a December deadline.",
          "Convert “future regulation” into a project while it is still cheap: a named owner, a scope, a phase-one budget for classification and gap analysis, and a decision point where the full investment is approved. That first slice de-risks the case and gives the board something concrete to approve. The aim is not to predict law perfectly — it is to ensure that when the obligation lands, the response is funded, sequenced and boring.",
        ],
        bullets: [
          "18 months: “so what” and scope options — 12 months: costed plan — 6 months: go/no-go",
          "Phase one is cheap: classify, assess gaps, size the work",
          "Convert every adopted obligation into an owned project with a budget line",
          "Boring is the objective: no fire drill, no penalty, no heroics",
        ],
        visual: {
          kind: "callout",
          tone: "warn",
          title: "The expensive version of this lesson",
          body: "An obligation briefed 18 months early costs a project with a line item. The same obligation discovered at T-1 month costs emergency consulting, a rushed control set and a board paper explaining both.",
        },
      },
    ],
    takeaways: [
      "Scan monthly, band by distance, owner per line — an unowned watchlist is decoration.",
      "Classify before you procure: obligations become manageable once every system has a tier and an owner.",
      "Name your triggers and their pre-agreed responses so new facts become trade-offs, not arguments.",
      "Brief at 18, 12 and 6 months with costed options — early money is cheap, late money is a fire drill.",
    ],
    glossary: [
      {
        term: "Horizon scanning",
        definition:
          "A scheduled routine for detecting regulatory, standards and market developments early enough to plan for them.",
      },
      {
        term: "Distance band",
        definition:
          "The grouping of a development by how soon it binds: in force, adopted, under consultation or watchlist.",
      },
      {
        term: "Application date",
        definition:
          "The date from which a formally adopted obligation starts to bind — the moment regulation becomes roadmap work.",
      },
      {
        term: "Readiness review",
        definition:
          "An independent pre-deadline check that controls and evidence will satisfy an obligation, with residual gaps escalated.",
      },
    ],
    checkpoint: {
      question:
        "Twelve months before a high-risk obligation applies, your inventory lists 40 candidate systems and you can name owners for three of them. What is the first move?",
      options: [
        "Procure a governance platform so classification can be scaled",
        "Classify the systems against the obligation's risk tiers with legal and product, then sequence the gaps by exposure",
        "Brief the board that compliance is unachievable in the timeframe",
        "Wait until the regulator's guidance is final, then reassess",
      ],
      answerIndex: 1,
      explain:
        "Scope and classification decide everything downstream — most systems fall out of scope or into light duties, and the survivors define the costed plan. Tooling before taxonomy buys theatre; a panic brief without analysis loses the room; waiting for perfect guidance burns the only year you had.",
    },
    published: true,
  },
];
