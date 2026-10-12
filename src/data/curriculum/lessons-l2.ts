import type { Lesson } from "../../types";

/** Level 2 — Risk Management (Weeks 5–8) */
export const LESSONS_L2: Lesson[] = [
  {
    id: "l2e1",
    levelId: "l2",
    week: 5,
    title: "The Risk Taxonomy: Naming What Can Go Wrong",
    summary:
      "Categories, sources and causes of risk — how to build a taxonomy that maps to your org chart instead of a generic template.",
    durationMin: 20,
    xp: 40,
    tags: ["Risk", "Taxonomy"],
    objectives: [
      "Classify risk into strategic, operational, financial, compliance and cyber categories",
      "Trace risk to its source, cause and effect",
      "Design a taxonomy that fits a real organisation",
    ],
    content: [
      {
        heading: "Categories that map to decisions",
        icon: "Tag",
        body: [
          "Strategic risk threatens the business model: market shifts, M&A integration failure, brand damage. Operational risk lives in processes and people: system outages, key-person dependency, fraud. Financial risk covers credit, liquidity and market exposure. Compliance risk is breach of law or regulation. Cyber and privacy risk concern confidentiality, integrity and availability of data and systems.",
          "Categories are only useful if each one maps to an owner and a committee. If nobody recognises a risk category in their budget, rename it.",
        ],
        bullets: [
          "Strategic → board and executive committee",
          "Operational → COO / process owners",
          "Financial → CFO and treasury",
          "Compliance → CCO and legal",
          "Cyber & privacy → CISO and DPO",
        ],
        visual: {
          kind: "grid",
          title: "Five categories, five owners",
          cells: [
            { icon: "Target", heading: "Strategic", body: "Business model exposure: market shifts, integration failure, brand damage. Owner: board and executive committee." },
            { icon: "Wrench", heading: "Operational", body: "Processes and people: outages, key-person dependency, fraud. Owner: COO and process owners." },
            { icon: "Coins", heading: "Financial", body: "Credit, liquidity and market exposure. Owner: CFO and treasury." },
            { icon: "Scale", heading: "Compliance", body: "Breach of law, regulation or contract. Owner: CCO and legal." },
            { icon: "ShieldCheck", heading: "Cyber & privacy", body: "Confidentiality, integrity and availability of data and systems. Owner: CISO and DPO." },
          ],
        },
      },
      {
        heading: "Cause, event, effect",
        body: [
          "A well-formed risk statement follows the chain: because of [cause], [event] may occur, resulting in [effect on objective]. “Because of unpatched internet-facing servers, ransomware may encrypt customer data, resulting in service outage and regulatory breach.”",
          "This structure does more than improve writing — it exposes which treatments are available. You can patch the cause, detect the event, or reduce the effect. Vague risks like “cyber risk” offer none of those options.",
        ],
        visual: {
          kind: "flow",
          title: "One risk statement, four levers",
          steps: [
            { label: "Cause", desc: "The weakness or driver: unpatched internet-facing servers." },
            { label: "Event", desc: "What actually happens: ransomware encrypts customer data." },
            { label: "Effect", desc: "The hit on objectives: outage, notification duties, regulatory breach." },
            { label: "Treatment levers", desc: "Patch the cause, detect the event, cushion the effect — visible only once the chain is written." },
          ],
        },
      },
      {
        heading: "Risk appetite vs tolerance",
        icon: "Gauge",
        body: [
          "Appetite is the qualitative amount of risk the board is willing to pursue in pursuit of strategy — “we accept higher operational risk to ship faster”. Tolerance is the concrete boundary below which variation is acceptable — “zero PII in unencrypted logs, no exceptions”.",
          "When tolerance is breached, the risk stops being theoretical: it becomes an exception requiring a documented decision by the accountable executive.",
        ],
        visual: {
          kind: "compare",
          title: "Direction vs boundary",
          columns: [
            {
              header: "Appetite",
              tone: "grape",
              items: [
                "Qualitative direction set by the board",
                "Tied to strategy: where we will take risk",
                "“We accept more operational risk to ship faster”",
                "Answers: how much risk do we want?",
              ],
            },
            {
              header: "Tolerance",
              tone: "mint",
              items: [
                "A measurable boundary with no wiggle room",
                "Set per objective, data type or process",
                "“Zero personal data in unencrypted logs”",
                "Answers: how much variation can we tolerate?",
              ],
            },
          ],
        },
      },
    ],
    takeaways: [
      "Every risk category must map to an owner and a forum.",
      "Write risks as cause → event → effect so treatments become obvious.",
      "Appetite is qualitative direction; tolerance is a measurable boundary.",
    ],
    glossary: [
      { term: "Risk appetite", definition: "The amount and type of risk an organisation is willing to pursue or retain." },
      { term: "Risk tolerance", definition: "The acceptable variation around objectives, expressed as a measurable threshold." },
      { term: "Risk statement", definition: "A structured description linking cause, event and effect on objectives." },
    ],
    checkpoint: {
      question: "“We accept elevated cloud configuration risk to accelerate product delivery, provided no public storage bucket ever contains personal data.” What does the second half express?",
      options: ["Appetite", "Tolerance", "Treatment", "Residual risk"],
      answerIndex: 1,
      explain:
        "Appetite is the qualitative willingness to take risk; the measurable, no-exception boundary is tolerance.",
    },
    published: true,
  },
  {
    id: "l2e2",
    levelId: "l2",
    week: 5,
    title: "Analysing Risk: Heat Maps, Scores and a Taste of FAIR",
    summary:
      "Likelihood × impact scoring, calibration pitfalls, and when quantitative analysis earns its keep.",
    durationMin: 24,
    xp: 40,
    tags: ["Risk", "Analysis"],
    objectives: [
      "Score risk consistently using likelihood and impact scales",
      "Spot and correct the common biases in qualitative scoring",
      "Explain when quantitative methods such as FAIR are justified",
    ],
    content: [
      {
        heading: "Scoring without fooling yourself",
        icon: "Target",
        body: [
          "The classic approach multiplies a likelihood score (1–5) by an impact score (1–5) to place a risk on a 5×5 matrix. The value is consistency and communication, not precision. Define each scale with observable anchors: likelihood 3 might be “expected to occur once in three years” rather than “possible”.",
          "Impact should be assessed on the dimensions the business cares about: financial loss, customer impact, regulatory sanction, reputation. The highest score across dimensions usually drives placement — but record all of them so treatments can target the right dimension.",
        ],
        bullets: [
          "Anchor every scale with concrete, observable evidence",
          "Score inherent risk (before controls) and residual risk (after controls)",
          "Re-score on trigger events, not just annually",
        ],
        visual: {
          kind: "matrix",
          title: "The 5×5, with zones that mean something",
          rows: ["Impact 5", "Impact 4", "Impact 3", "Impact 2", "Impact 1"],
          cols: ["Likelihood 1", "Likelihood 2", "Likelihood 3", "Likelihood 4", "Likelihood 5"],
          cells: [
            ["Low", "High", "Extreme", "Extreme", "Extreme"],
            ["Low", "Medium", "High", "Extreme", "Extreme"],
            ["Low", "Medium", "Medium", "High", "Extreme"],
            ["Low", "Low", "Medium", "Medium", "High"],
            ["Low", "Low", "Low", "Low", "Low"],
          ],
        },
      },
      {
        heading: "The biases that poison registers",
        body: [
          "Anchoring: last year's score becomes this year's default. Availability: recent incidents get overweighted. Optimism: teams score their own risks lower. Herding: nobody wants to be the outlier in a workshop.",
          "Countermeasures are simple and effective — score independently before discussion, keep historical scores visible so movement must be justified, and have second-line facilitators run the sessions instead of the risk owners themselves.",
        ],
        visual: {
          kind: "grid",
          title: "Four biases, four signatures",
          cells: [
            { icon: "Anchor", heading: "Anchoring", body: "Last year's score becomes this year's default — movement then needs defending." },
            { icon: "Eye", heading: "Availability", body: "The freshest incident gets overweighted while quiet risks drift downward." },
            { icon: "TrendingDown", heading: "Optimism", body: "Teams score their own exposure lower than an outsider would." },
            { icon: "Users", heading: "Herding", body: "Nobody wants the outlier score, so the group converges on “fine”." },
          ],
        },
      },
      {
        heading: "When to go quantitative",
        icon: "Calculator",
        body: [
          "Qualitative scoring breaks down for the top 10 risks where money is actually at stake. FAIR (Factor Analysis of Information Risk) decomposes risk into loss event frequency and loss magnitude, then models ranges instead of points — giving you an expected annualised loss distribution you can compare with insurance premiums and control investments.",
          "You do not need FAIR for all 200 risks. Apply it where decisions are large: major vendors, capex vs control investment, cyber insurance limits.",
        ],
        visual: {
          kind: "flow",
          title: "When FAIR earns its keep",
          steps: [
            { label: "Pick the decision", desc: "Only where real money moves: a major vendor, a control investment, an insurance limit." },
            { label: "Loss event frequency", desc: "How often the harmful event is expected to occur in a year." },
            { label: "Loss magnitude", desc: "Primary and secondary cost per event, modelled as a range rather than a point." },
            { label: "Model the range", desc: "Simulate to an annualised loss distribution instead of a single confident guess." },
            { label: "Compare", desc: "Put the distribution next to the control cost and the premium, then decide." },
          ],
        },
      },
    ],
    takeaways: [
      "Anchor your scales — adjectives alone produce fiction.",
      "Score independently first; workshop second, to defeat herding.",
      "Go quantitative only where the decision justifies the modelling effort.",
    ],
    glossary: [
      { term: "Inherent risk", definition: "Risk before considering the effect of any controls." },
      { term: "Residual risk", definition: "Risk remaining after controls are applied." },
      { term: "FAIR", definition: "Factor Analysis of Information Risk — a quantitative model based on loss event frequency and loss magnitude." },
    ],
    checkpoint: {
      question: "A team scores its own risks in a workshop and everyone converges on the same moderate scores. Which bias is most likely?",
      options: ["Anchoring", "Herding", "Availability", "Survivorship"],
      answerIndex: 1,
      explain:
        "Herding — participants converge on group consensus rather than independent judgement. Score independently before discussing.",
    },
    published: true,
  },
  {
    id: "l2e3",
    levelId: "l2",
    week: 6,
    title: "Treatment, Ownership and Key Risk Indicators",
    summary:
      "Avoid, reduce, transfer, accept — then make the decision visible with owners, KRIs and escalation thresholds.",
    durationMin: 21,
    xp: 40,
    tags: ["Risk", "Treatment", "KRI"],
    objectives: [
      "Select an appropriate treatment for a given risk",
      "Assign ownership with accountability that survives reorganisation",
      "Design KRIs with thresholds that trigger real action",
    ],
    content: [
      {
        heading: "Four treatments, one decision",
        icon: "Route",
        body: [
          "Avoid: stop the activity causing the risk (exit the market, kill the feature). Reduce: lower likelihood or impact with controls. Transfer: shift the financial consequence (insurance, contractual indemnity, outsourcing with SLAs). Accept: consciously retain the risk within appetite, with a named approver and a review date.",
          "Acceptance without an expiry date is the most abused treatment. Every acceptance should name who approved it, on what basis, and when it will be revisited.",
        ],
        visual: {
          kind: "grid",
          title: "Four treatments, four questions",
          cells: [
            { icon: "Ban", heading: "Avoid", body: "Stop the activity creating the risk — exit the market, kill the feature. Ask: is the reward still worth it?" },
            { icon: "Wrench", heading: "Reduce", body: "Lower likelihood or impact with controls that are tested, not assumed. Ask: which control moves the score?" },
            { icon: "Repeat", heading: "Transfer", body: "Shift the financial consequence — insurance, indemnity, SLA-backed outsourcing. Ask: what is genuinely excluded?" },
            { icon: "CheckCircle2", heading: "Accept", body: "Retain inside appetite with a named approver and an expiry date. Ask: who signs, and until when?" },
          ],
        },
      },
      {
        heading: "Ownership that survives change",
        body: [
          "Name roles, not individuals: “Head of Payment Operations” rather than “Ayşe”. Add a deputy. Tie ownership to the process taxonomy so a reorganisation triggers a review rather than a silent gap.",
          "An owner must be able to answer three questions in the meeting: how much exposure do you carry, what have you changed since last quarter, and what decision do you need from this committee?",
        ],
      },
      {
        heading: "KRIs that actually warn you",
        icon: "Activity",
        body: [
          "A KRI is only useful with three numbers: current value, threshold, and the action the threshold triggers. “Phishing click rate 4.2%, amber at 5%, red at 8%; at red, mandatory 30-minute awareness refresher for the affected group plus enhanced filtering.”",
          "Track trends, not snapshots — a stable 6% matters less than a jump from 1% to 6%. And cap your KRI set: 15 indicators with teeth beat 80 nobody reads.",
        ],
        bullets: [
          "Leading KRIs warn before loss; lagging indicators confirm it after",
          "Every KRI needs an owner, a threshold and a defined response",
          "Review thresholds annually against actual loss data",
        ],
        visual: {
          kind: "stats",
          title: "A KRI with teeth",
          items: [
            { value: "4.2%", label: "current phishing click rate", tone: "mint" },
            { value: "5% amber", label: "response: targeted awareness nudge for the affected group", tone: "gold" },
            { value: "8% red", label: "response: 30-minute refresher plus enhanced filtering", tone: "flame" },
          ],
        },
      },
    ],
    takeaways: [
      "Acceptance needs an approver and an expiry date — never both omitted.",
      "Own risks by role and process, not by person's name.",
      "A KRI without a threshold and a response is just a metric.",
    ],
    glossary: [
      { term: "Risk treatment", definition: "The decision to avoid, reduce, transfer or accept a risk." },
      { term: "Risk owner", definition: "The accountable role with authority to accept and fund treatment of a risk." },
      { term: "KRI threshold", definition: "The value that triggers a defined escalation or response action." },
    ],
    checkpoint: {
      question: "A risk is accepted with no named approver and no review date. What is the main governance problem?",
      options: [
        "The score is probably wrong",
        "Accountability is untraceable and the acceptance may persist indefinitely",
        "The treatment should have been 'transfer'",
        "KRIs are required for all accepted risks",
      ],
      answerIndex: 1,
      explain:
        "Silent, permanent acceptance removes accountability. Every acceptance needs a named approver and a scheduled review.",
    },
    published: true,
  },
  {
    id: "l2e4",
    levelId: "l2",
    week: 6,
    title: "Building a Risk Register That People Use",
    summary:
      "Structure, granularity, refresh cadence and the workshop habits that keep a register alive after launch.",
    durationMin: 19,
    xp: 40,
    tags: ["Risk", "Register"],
    objectives: [
      "Design the field structure of a practical risk register",
      "Choose the right granularity and de-duplicate risks",
      "Operationalise a refresh cadence with trigger-based updates",
    ],
    content: [
      {
        heading: "The minimum viable register",
        icon: "ListChecks",
        body: [
          "Every entry needs: ID, title written as cause → event → effect, category, affected objective, owner role, inherent score, controls referenced, residual score, treatment, due date, status, and last review date. Everything else is optional until you have discipline on those fields.",
          "Granularity is the classic failure. One row called “cyber risk” is useless; 400 rows describing every server misconfiguration is unmanageable. Aim for risks an owner can actually influence with a decision or a project.",
        ],
        visual: {
          kind: "compare",
          title: "Ship these fields; defer those temptations",
          columns: [
            {
              header: "Ship these fields",
              tone: "mint",
              items: [
                "ID and a cause → event → effect title",
                "Category and the objective it threatens",
                "Owner role, plus a deputy",
                "Inherent and residual score, controls cited",
                "Treatment, due date, status, last review",
              ],
            },
            {
              header: "Defer these temptations",
              tone: "flame",
              items: [
                "Thirty optional columns nobody completes",
                "Free-text fields that quietly become essays",
                "The same risk rewritten per department",
                "Scores with no scale definition attached",
                "Anything an owner cannot update in ten minutes",
              ],
            },
          ],
        },
      },
      {
        heading: "Keeping it alive",
        body: [
          "A register reviewed once a year is a museum. Mature teams run quarterly full reviews plus trigger-based updates: any incident above a threshold, any major change, any regulatory change touching an obligation, and any breach of appetite.",
          "Make maintenance visible — track days since last review per entry and surface stale items on the dashboard. Staleness is the earliest warning that ownership has quietly evaporated.",
        ],
        bullets: [
          "Quarterly review, plus triggers: incident, change, regulation, appetite breach",
          "Show 'days since last review' prominently",
          "Link every risk to controls and obligations — never store them in isolation",
        ],
        visual: {
          kind: "timeline",
          title: "When the register must change",
          points: [
            { when: "Every quarter", what: "Full review of every entry: score, controls, owner, due date." },
            { when: "Day 0 of an incident", what: "Anything above threshold re-scores the related risks immediately, not next cycle." },
            { when: "At a major change", what: "New system, market or acquisition — re-run the taxonomy across affected rows." },
            { when: "On regulatory change", what: "New or amended obligation → new or re-scored compliance risks." },
            { when: "On appetite breach", what: "Escalate to the board risk committee before the next scheduled review." },
          ],
        },
      },
      {
        heading: "Run the workshop properly",
        icon: "Users",
        body: [
          "Facilitate with second line, not the owner. Score independently first. Push for residual scores that reflect controls you have actually tested — untested controls are assumed absent. Close each session with decisions, not observations: an owner, an action, a date.",
          "You will build a live register step by step in the Level 2 lab.",
        ],
        visual: {
          kind: "flow",
          title: "The workshop, hour by hour",
          steps: [
            { label: "Prepare", desc: "Draft register, agenda and evidence pack circulated three days ahead." },
            { label: "Score independently", desc: "Owners write their numbers before anyone speaks — no groupthink." },
            { label: "Facilitated challenge", desc: "Second line runs the room; untested controls are assumed absent." },
            { label: "Decide", desc: "Owner, action, date — decisions recorded, not observations." },
          ],
        },
      },
    ],
    takeaways: [
      "Minimum viable fields first; optional columns only after discipline exists.",
      "Granularity = risks an owner can influence with a decision.",
      "Untested controls must be assumed ineffective when scoring residual risk.",
    ],
    glossary: [
      { term: "Risk register", definition: "The living record of identified risks, their analysis, owners and treatments." },
      { term: "Trigger review", definition: "An out-of-cycle reassessment caused by an incident, change or regulatory event." },
    ],
    checkpoint: {
      question: "A control is documented but has never been tested. How should residual risk be scored?",
      options: [
        "As if the control works — it is documented",
        "As if the control is absent until it is tested",
        "Split the score in half",
        "Ignore it until the next audit",
      ],
      answerIndex: 1,
      explain:
        "Untested controls get no credit. Treat them as absent — that is what makes testing a business-critical activity.",
    },
    published: true,
  },
  {
    id: "l2e5",
    levelId: "l2",
    week: 7,
    title: "Risk Culture: Why People Bend the Rules",
    summary:
      "Tone in the middle, cultural warning signals, structured challenge and the post-incident autopsy that finds the real cause.",
    durationMin: 22,
    xp: 40,
    tags: ["Risk", "Culture", "Behaviour"],
    objectives: [
      "Distinguish tone at the top, tone in the middle and everyday signals",
      "Read a culture through near-miss, override and remediation indicators",
      "Run a challenge ritual that produces genuine dissent",
      "Facilitate a post-incident culture autopsy that changes the design",
    ],
    content: [
      {
        heading: "Tone at the top is the easy part",
        icon: "Users",
        body: [
          "Culture is not what the chief executive says at the all-hands. It is what a regional manager does at 16:55 on quarter end when the deal needs one override. Values are set at the top, translated by the middle and tested at the coalface — and the middle is where most risk cultures quietly fail, because middle managers absorb both the target and the policy and decide which one carries consequences.",
          "Ask people what happens when someone reports bad news. If the answer is “nothing changes” or “they remember your name”, you have captured the risk culture in one sentence. Ask the same question at three layers and compare the answers: divergence between layers is itself a finding.",
          "Culture also shows up in artefacts: whose shortcuts get celebrated, which exceptions are approved without challenge, and whether the risk function sits in the room as a partner or is invited in after the decision has been taken.",
        ],
        visual: {
          kind: "matrix",
          title: "Three layers, three versions of the same policy",
          rows: ["Tone at the top", "Tone in the middle", "Tone at the coalface"],
          cols: ["What it sounds like", "What it looks like", "What breaks it"],
          cells: [
            [
              "“We never trade safety for speed”",
              "Board minutes record the risk debate, including dissent",
              "A celebrated hero who hit the target by skipping review",
            ],
            [
              "“Hit the number — obviously”",
              "Exceptions approved in team meetings without challenge",
              "Promotion given for results, never for escalation",
            ],
            [
              "“Just this once, I'll sign it”",
              "Overrides logged after the fact rather than before",
              "No safe route to say no to a customer deadline",
            ],
          ],
        },
      },
      {
        heading: "The signals that predict the incident",
        icon: "Radar",
        body: [
          "Culture fails measurably before it fails expensively. The early-warning set is remarkably consistent across industries: near-miss reporting falls because people stop believing it helps, control overrides rise because people work around the barrier, audit findings age past their due dates as remediation loses to delivery, and awareness training becomes a click-through.",
          "Consider the six-months-before dashboard of a mid-sized manufacturer: reports down 42% year on year, approved overrides up more than threefold, and no board-level risk deep-dive for eleven months. Every one of those numbers sat on somebody's monthly pack. None of them was challenged, because each was reported without comparison or comment.",
          "Indicators only warn if someone owns the reaction. Attach a threshold and an action to each culture signal: two consecutive months of falling near-miss reports triggers a facilitated reporting session and a question to the executive sponsor — not a shrug.",
        ],
        visual: {
          kind: "stats",
          title: "Six months before the loss: the dashboard nobody read",
          items: [
            { value: "−42%", label: "near-miss reports versus the prior year", tone: "flame" },
            { value: "3.4×", label: "more approved control overrides", tone: "gold" },
            { value: "11 months", label: "since the last board-level risk deep-dive", tone: "sky" },
          ],
        },
      },
      {
        heading: "Psychological safety and the assigned challenger",
        icon: "ShieldCheck",
        body: [
          "Psychological safety is routinely misread as comfort. It is not about lowering standards; it is about making dissent cheap enough that it happens before the decision rather than after the loss. In teams where a junior cannot say “this control has never been tested”, the organisation discovers that fact during the audit instead.",
          "Structure beats encouragement. Assign a devil's advocate for every major decision and rotate the role so it never becomes one person's job to be difficult, with an explicit mandate to put the two strongest objections in writing. Investment committees and change-approval boards that do this routinely surface assumptions that would otherwise survive all the way to implementation unchallenged.",
          "Pair the role with fairness: the challenger is judged on the quality of the objections raised, never on whether the decision went their way. Otherwise the role dies quietly within three months, and everyone notices why.",
        ],
        visual: {
          kind: "flow",
          title: "A challenge ritual that survives pressure",
          steps: [
            { label: "Pre-read, 3 days out", desc: "Paper circulated with the recommendation, its assumptions and a dissent field." },
            { label: "Challenger opens", desc: "The rotating devil's advocate presents the two strongest objections first, not last." },
            { label: "Owner responds in writing", desc: "Each objection answered or accepted — no oral hand-waves." },
            { label: "Decision and dissent recorded", desc: "Who disagreed, on what basis, and when the decision gets revisited." },
          ],
        },
      },
      {
        heading: "The post-incident culture autopsy",
        body: [
          "After a loss, the tempting story is individual failure: someone skipped a step. The useful story asks why skipping it was the rational choice that Tuesday — a target that could not be met otherwise, an approval process that took nine days, or a manager who had been told that escalation signals weak ownership.",
          "Run the autopsy as a timeline of decisions using the information each person actually had, not the information they should have had. Then include the incentives around them: bonuses, deadlines, staffing levels, and the last three exceptions quietly approved by the same manager. Those are design inputs, not excuses.",
          "Finally, change something structural — the threshold, the routing, the incentive — and publish what changed. Cultures do not reset with an apology; they reset when people see that reporting bad news altered the system rather than the reporter's prospects.",
        ],
        visual: {
          kind: "callout",
          tone: "warn",
          title: "If your autopsy concludes “they should have followed the procedure”",
          body: "You have documented the outcome, not the cause. The question that matters is what made the unsafe choice easier than the safe one — because that same trade-off is still sitting in the process for everyone who comes next.",
        },
      },
    ],
    takeaways: [
      "Culture shows up in overrides and near-misses long before it shows up in losses.",
      "Challenge must be an assigned role with a mandate, not a personality you hope attends.",
      "After an incident, change the design that made the shortcut rational — not the speech.",
    ],
    glossary: [
      { term: "Risk culture", definition: "The shared assumptions about risk that shape everyday behaviour, especially under pressure." },
      { term: "Tone in the middle", definition: "How middle managers translate executive intent into what their teams actually do." },
      { term: "Psychological safety", definition: "A climate where people can raise concerns or bad news without fear of punishment." },
      { term: "Devil's advocate", definition: "A formally assigned, rotating role tasked with presenting the strongest objections to a proposal." },
    ],
    checkpoint: {
      question:
        "Three months after a near miss, near-miss reports have fallen 40% while approved control overrides have tripled. The team reports that everything is stable. What does the pattern suggest?",
      options: [
        "Reporting has improved because genuinely fewer problems are occurring",
        "People have stopped reporting and started working around the control — the culture is the risk",
        "Both KRIs need recalibrating; the movements are measurement noise",
        "Overrides are acceptable precisely because they were approved",
      ],
      answerIndex: 1,
      explain:
        "Falling reports plus rising overrides is the classic signature of silence and workaround: people no longer believe that raising a problem changes anything. Stability is what the numbers look like just before they do not.",
    },
    published: true,
  },
  {
    id: "l2e6",
    levelId: "l2",
    week: 8,
    title: "Risk Reporting and Escalation: Telling the Story Upward",
    summary:
      "Monthly reports, escalation thresholds, board heat maps with narratives and red-amber-green ratings that survive a hard question.",
    durationMin: 23,
    xp: 40,
    tags: ["Risk", "Reporting", "Board"],
    objectives: [
      "Assemble a monthly risk report a committee reads in five minutes",
      "Define escalation thresholds that route issues to the right forum",
      "Write movement narratives for heat maps instead of colour-only slides",
      "Defend red-amber-green ratings against drift into invented amber",
    ],
    content: [
      {
        heading: "What the monthly report actually contains",
        icon: "FileText",
        body: [
          "A risk report is a decision document, not a diary. The structure that survives contact with a busy committee: one short page of movement (what changed since last month and why), the top risks with narrative, appetite status, the KRI dashboard with threshold breaches, open issues and overdue actions — and, in bold, the decisions being requested this month.",
          "Movement beats inventory. The committee rarely needs all 180 register rows; it needs the dozen entries that moved, the three that crossed a threshold and the two where a treatment has slipped. Everything else belongs in the appendix for the one member who reads it in full, and that person exists in every governance body.",
          "Give every risk on the page the same skeleton: current rating, trend arrow, one sentence of cause, the owner's action, and the residual outlook if that action lands. Consistency is what makes month-on-month movement visible instead of arguable.",
        ],
        visual: {
          kind: "grid",
          title: "The one-page skeleton",
          cells: [
            { icon: "Activity", heading: "Movement", body: "What changed since last month, and why — in five sentences." },
            { icon: "Target", heading: "Top risks", body: "The dozen entries carrying narrative: rating, trend, cause, owner action." },
            { icon: "ShieldCheck", heading: "Appetite status", body: "Where exposure sits against board-approved bands, by category." },
            { icon: "Gauge", heading: "KRIs", body: "Breaches and near-breaches only, each with threshold and response." },
            { icon: "Wrench", heading: "Issues & actions", body: "Overdue remediation with the owner's name and the revised date." },
            { icon: "Flag", heading: "Decisions requested", body: "What the committee must approve, fund or accept — stated plainly." },
          ],
        },
      },
      {
        heading: "Escalation paths and thresholds",
        icon: "GitBranch",
        body: [
          "Escalation fails when it depends on judgement in the moment. Write thresholds that route automatically: severity bands by financial loss, regulatory trigger, customer impact and proximity to appetite, each mapped to a forum and a clock. A KRI that goes red reaches the risk committee within two reporting cycles; a regulator's letter reaches the board within 48 hours; an appetite breach does not wait for the next monthly cycle at all.",
          "Name the out-of-hours route as well. Incidents do not respect committee calendars, and “we escalated it the following morning” appears in most post-incident reviews as a finding rather than an explanation.",
          "Rehearse the path annually. Tabletop the routing rather than the technology: an escalation route nobody has walked is an untested control — and by now you know exactly how you should score one of those.",
        ],
        visual: {
          kind: "matrix",
          title: "Threshold → forum → clock",
          rows: [
            "KRI crosses red",
            "Single loss over £100k",
            "Regulator opens an inquiry",
            "Any appetite breach",
            "Customer data exposed",
          ],
          cols: ["Management team", "Risk committee", "Board"],
          cells: [
            ["Yes", "If it persists two months", null],
            ["Yes", "Yes", null],
            ["Yes", "Yes", "Within 48 hours"],
            [null, "Yes", "Yes"],
            ["Immediately", "Yes", "Yes"],
          ],
        },
      },
      {
        heading: "Board-pack heat maps with narratives",
        icon: "BarChart3",
        body: [
          "A heat map without narrative is interior design. The map earns its place only when every marker carries movement: last month's position, the inherent and residual scores, and one line explaining any shift. A risk that moved because a control was finally tested deserves different attention from one that moved because the loss estimate was quietly revised.",
          "Use the map to show concentration rather than volume — where the reds cluster by category, which ones share an owner, which treatments fall due this quarter. Committee questioning changes completely when the map is organised by exposure instead of by department.",
          "Keep the axes stable. Rescaling the grid to make the picture look calmer destroys the comparison that gives it value, and somebody will notice — usually the independent director, usually out loud, usually in the meeting you were hoping to get through quietly.",
        ],
        visual: {
          kind: "compare",
          title: "The pack that gets read vs the pack that gets filed",
          columns: [
            {
              header: "Gets read",
              tone: "mint",
              items: [
                "Movement since last month, with reasons",
                "A narrative under every red and amber",
                "Decisions requested, stated explicitly",
                "One page of story; detail sits in the appendix",
              ],
            },
            {
              header: "Gets filed",
              tone: "flame",
              items: [
                "The same 180 rows, re-exported",
                "Colours with no explanation of movement",
                "“For noting” against every single item",
                "Twelve slides of departmental statistics",
              ],
            },
          ],
        },
      },
      {
        heading: "The honesty problem: red, amber and invented green",
        icon: "Eye",
        body: [
          "Rating honesty is the hardest discipline in the job, because red has consequences. If red triggers a board conversation and a funded action plan, some owners will argue for amber with the persistence of litigators. Prevent it with definitions the board itself approved: red means beyond appetite or tolerance, amber means approaching it, green means inside — and no exceptions without a minuted decision.",
          "Watch for amber drift. A pack where half the estate sits amber for six consecutive months is a red pack that has lost its nerve. Track rating movement over time: a risk that is never upgraded but also never improved has simply stopped being looked at.",
          "The final test is a simple one. Could the owner defend that colour to the independent director with evidence rather than adjectives? If not, the rating is a comfort setting, and the next red will arrive as a surprise to everyone except the people who reported it.",
        ],
        visual: {
          kind: "quote",
          text: "An amber nobody argues about is a red nobody wants to own.",
          attribution: "A risk committee chair, six months into amber drift",
        },
      },
    ],
    takeaways: [
      "Report movement and requested decisions; the appendix can hold the other 168 rows.",
      "Thresholds route automatically — judgement belongs in the content, not the routing.",
      "A colour without a narrative and an ask is decoration; red demands a decision.",
    ],
    glossary: [
      { term: "Escalation threshold", definition: "A predefined condition that routes an issue to a named forum within a defined time." },
      { term: "RAG rating", definition: "Red-amber-green status judged against board-approved definitions of appetite and tolerance." },
      { term: "Board pack", definition: "The pre-circulated set of papers a board or committee formally considers at a meeting." },
      { term: "Movement narrative", definition: "A short explanation of why a risk's rating, owner or outlook changed since the last report." },
    ],
    checkpoint: {
      question:
        "A risk moves from amber to red and appears in the board pack with a single line: “monitoring continues”. What is wrong with that entry?",
      options: [
        "Nothing — the red rating is visible without further comment",
        "Red means beyond appetite: the pack must give the cause, the owner's action and the decision the board is being asked to make",
        "Red risks should be handled operationally and removed from the pack",
        "The rating should have been held at amber until the next reporting cycle",
      ],
      answerIndex: 1,
      explain:
        "A colour with no narrative and no ask is decoration. Red is a claim that the board must decide something — fund it, accept it or change it — and the entry has to say which.",
    },
    published: true,
  },
];
