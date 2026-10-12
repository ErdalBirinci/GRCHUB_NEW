import type { Lesson } from "../../types";

/** Level 1 — GRC Foundations (Weeks 1–4) */
export const LESSONS_L1: Lesson[] = [
  {
    id: "l1e1",
    levelId: "l1",
    week: 1,
    title: "What GRC Actually Means",
    summary:
      "Governance, risk and compliance as one connected system — and why organisations pay well for people who understand it.",
    durationMin: 18,
    xp: 40,
    tags: ["Basics", "Big picture"],
    objectives: [
      "Define governance, risk and compliance in plain professional language",
      "Explain how the three disciplines reinforce each other",
      "Recognise the business value GRC creates beyond paperwork",
    ],
    content: [
      {
        heading: "Three words, one system",
        icon: "Network",
        body: [
          "Governance answers the question “who decides what, and how are they held accountable?”. It is the structure of boards, mandates, policies and oversight that keeps an organisation pointed at its objectives.",
          "Risk management answers “what could stop us, how likely is it, and what do we do about it?”. Compliance answers “what are we legally and ethically required to do, and can we prove it?”.",
          "Treated separately, the three become overlapping paperwork. Treated as one system, they become the operating nervous system of the organisation: decisions informed by risk, executed within constraints, evidenced continuously.",
        ],
        bullets: [
          "Governance sets direction and accountability",
          "Risk quantifies uncertainty around that direction",
          "Compliance constrains action and proves it afterwards",
        ],
        visual: {
          kind: "grid",
          title: "One system, three jobs",
          cells: [
            { icon: "Landmark", heading: "Governance", body: "Who decides what — mandates, boards, policies, and accountability for the result." },
            { icon: "Radar", heading: "Risk", body: "What could stop us — likelihood, impact, appetite and treatment." },
            { icon: "Scale", heading: "Compliance", body: "What we must do and be able to prove — law, regulation, contract, policy." },
          ],
        },
      },
      {
        heading: "Why the market pays for it",
        body: [
          "Regulators have moved from punishing failure to demanding proof of diligence. GDPR fines, NIS2 personal liability for management, DORA resilience mandates and ISO 27001 certification requirements all push the same message: show your controls or explain your losses.",
          "That shift created a category of professional who can translate between legal text, technical reality and board-level decisions. GRC is not a back-office chore — it is the discipline that lets a company move fast without breaking its licence to operate.",
        ],
        visual: {
          kind: "stats",
          title: "Regulatory pressure, in numbers",
          items: [
            { value: "4%", label: "GDPR ceiling — a fine scaled on worldwide annual turnover", tone: "flame" },
            { value: "€10m", label: "NIS2 fine ceiling for essential entities", tone: "grape" },
            { value: "17 Jan 2025", label: "The day DORA applied across EU financial services", tone: "sky" },
          ],
        },
      },
      {
        heading: "The symptoms of broken GRC",
        icon: "AlertTriangle",
        body: [
          "You can usually spot an organisation with weak GRC before you read a single report: decisions made without documented risk input, policies nobody has opened in two years, audit findings that reappear every cycle, and risk registers maintained by one person who has never spoken to the business.",
          "Recognising these patterns early is half the job. In the coming levels you will learn the frameworks and tools to fix them — but the instinct starts here.",
        ],
        bullets: [
          "Risk registers that mirror the org chart instead of reality",
          "Controls that exist on paper but are never tested",
          "Compliance treated as an annual event, not a continuous state",
        ],
      },
    ],
    takeaways: [
      "GRC is one connected system: direction, uncertainty, constraints.",
      "Regulators now demand evidence, not promises — that is the market driver.",
      "Broken GRC shows up as repeating findings, stale policies and untested controls.",
    ],
    glossary: [
      { term: "Governance", definition: "The system of oversight, accountability and decision rights an organisation uses to pursue its objectives." },
      { term: "Risk", definition: "The effect of uncertainty on objectives — it can be negative (threat) or positive (opportunity)." },
      { term: "Compliance", definition: "Meeting applicable laws, regulations, standards and internal policies, with evidence." },
    ],
    checkpoint: {
      question: "Which statement best describes the relationship between the three GRC disciplines?",
      options: [
        "They are three separate departments that rarely need to talk",
        "They form one system: direction, uncertainty and constraints with shared evidence",
        "Compliance covers everything; risk and governance are subsets of it",
        "Governance only applies to public companies",
      ],
      answerIndex: 1,
      explain:
        "GRC works as one system — governance sets direction, risk quantifies uncertainty, compliance sets the guardrails, and they share the same evidence base.",
    },
    published: true,
  },
  {
    id: "l1e2",
    levelId: "l1",
    week: 1,
    title: "The GRC Landscape: Frameworks, Standards and Laws",
    summary:
      "ISO 27001, NIST CSF, SOC 2, COSO, GDPR, NIS2, DORA and the EU AI Act — what each is for and how they overlap.",
    durationMin: 22,
    xp: 40,
    tags: ["Frameworks", "Regulation"],
    objectives: [
      "Distinguish laws, regulations, standards and frameworks",
      "Map the most common GRC instruments to their purpose",
      "Choose the right starting point for a given organisation",
    ],
    content: [
      {
        heading: "Know what kind of instrument you are holding",
        icon: "Scale",
        body: [
          "A law is mandatory and enforced by the state (GDPR). A standard is voluntary but often becomes mandatory through contract or regulation (ISO 27001). A framework is a voluntary structure of good practice (NIST Cybersecurity Framework). A certification is an independent attestation that you meet a standard.",
          "Confusing these categories is the most common beginner mistake — it leads to arguments about whether something is “required”. Always ask: required by whom, enforced how, and what is the penalty?",
        ],
        visual: {
          kind: "compare",
          title: "Four instruments, four different teeth",
          columns: [
            {
              header: "Law",
              tone: "flame",
              items: [
                "Mandatory for everyone in scope",
                "Enforced by public authorities",
                "Example: GDPR",
                "Breach → fines, liability, licence consequences",
              ],
            },
            {
              header: "Standard",
              tone: "sky",
              items: [
                "Voluntary until someone adopts it",
                "Becomes binding through contract or regulation",
                "Example: ISO/IEC 27001",
                "Proof → certificate after an external audit",
              ],
            },
            {
              header: "Framework",
              tone: "mint",
              items: [
                "Voluntary structure of good practice",
                "Carries no enforcement of its own",
                "Example: NIST CSF 2.0",
                "Value → shared vocabulary and a maturity yardstick",
              ],
            },
            {
              header: "Certification / attestation",
              tone: "gold",
              items: [
                "Independent third-party opinion",
                "Point in time, or over a period",
                "Example: SOC 2 Type II",
                "Output → a report you hand to a customer",
              ],
            },
          ],
        },
      },
      {
        heading: "The core shelf",
        icon: "BookOpen",
        body: [
          "ISO/IEC 27001 is the international certifiable standard for information security management. NIST CSF 2.0 is a flexible, non-certifiable framework organised around govern, identify, protect, detect, respond and recover. SOC 2 is an auditor's attestation report on trust services criteria, dominant in SaaS. ISO 31000 gives risk management principles that apply to any domain. COSO owns internal control (2013) and enterprise risk management (2017).",
          "On the regulatory side: GDPR governs personal data, NIS2 extends cybersecurity duties to essential and important entities, DORA mandates ICT resilience in financial services, and the EU AI Act risk-rates AI systems. PCI DSS applies if you touch cardholder data.",
        ],
        bullets: [
          "Certifiable management systems: ISO 27001, ISO 22301, ISO 42001",
          "Attestation reports: SOC 2 Type I / Type II, ISAE 3402",
          "Voluntary frameworks: NIST CSF, NIST 800-53, CIS Controls, COBIT",
          "Regulations: GDPR, NIS2, DORA, EU AI Act, PCI DSS, SOX",
        ],
      },
      {
        heading: "They overlap — and that is the opportunity",
        body: [
          "A single access-review control can simultaneously satisfy ISO 27001 Annex A.5.18, NIST AC-2, SOC 2 CC6.2 and GDPR Article 32. Professionals who build one control and map it everywhere cut audit effort dramatically; professionals who build four versions of the same control multiply cost.",
          "This idea — control once, evidence everywhere — is the commercial heart of GRC tooling and of this programme.",
        ],
        visual: {
          kind: "matrix",
          title: "One control set, four obligation sets mapped",
          rows: ["Access reviews", "Encryption of data", "Incident response & reporting"],
          cols: ["ISO 27001", "NIST CSF 2.0", "SOC 2", "GDPR"],
          cells: [
            ["Annex A.5.18", "PR.AA-05", "CC6.1 / CC6.2", "Art. 32"],
            ["Annex A.8.24", "PR.DS-01", "CC6.7", "Art. 32"],
            ["Annex A.5.26", "RS.MA-02", "CC7.3", "Art. 33"],
          ],
        },
      },
    ],
    takeaways: [
      "Law vs standard vs framework vs certification: always know the enforcement.",
      "Build a canonical control set and map it to every obligation you face.",
      "Start with what your customers and regulators actually demand.",
    ],
    glossary: [
      { term: "Framework", definition: "A voluntary structure of best practice, e.g. NIST CSF or COBIT." },
      { term: "Standard", definition: "A documented requirement, often certifiable, e.g. ISO 27001." },
      { term: "Attestation", definition: "A third-party opinion on whether controls met a criteria set at a point in time (e.g. SOC 2)." },
    ],
    checkpoint: {
      question: "A customer demands a signed report from an external auditor describing the design and operating effectiveness of your controls over a 12-month period. What are they asking for?",
      options: ["ISO 27001 certificate", "SOC 2 Type II report", "A penetration test", "GDPR Records of Processing"],
      answerIndex: 1,
      explain:
        "A SOC 2 Type II report covers design AND operating effectiveness over a period. Type II is the one that shows controls actually worked over time.",
    },
    published: true,
  },
  {
    id: "l1e3",
    levelId: "l1",
    week: 2,
    title: "The Three Lines Model in Practice",
    summary:
      "Who owns risk, who owns control, who owns assurance — and where GRC professionals actually sit.",
    durationMin: 20,
    xp: 40,
    tags: ["Operating model", "Roles"],
    objectives: [
      "Describe the updated Three Lines Model (IIA, 2020)",
      "Assign ownership correctly across first, second and third line",
      "Identify where GRC roles sit and how they influence each line",
    ],
    content: [
      {
        heading: "From defence-in-depth to value alignment",
        icon: "Layers",
        body: [
          "The Institute of Internal Auditors refreshed the classic three lines of defence into the Three Lines Model in 2020, shifting the emphasis from blocking to enabling value. The intent: governance creates value, risk and control ownership sit with the business (first line), independent risk and compliance oversight sits in the second line, and internal audit provides objective assurance in the third.",
          "The most common failure is dumping ownership into the second line. When risk teams write the controls, the business stops feeling responsible — and controls quietly rot.",
        ],
        bullets: [
          "First line: owns and operates controls in day-to-day processes (sales, engineering, HR, operations)",
          "Second line: sets policy, frameworks and challenge; monitors risk (risk, compliance, security, privacy)",
          "Third line: independent, objective assurance reporting to the audit committee (internal audit)",
        ],
        visual: {
          kind: "pyramid",
          title: "Who owns what, from the top down",
          layers: [
            { label: "Governing body / board", desc: "Owns the model, sets appetite, and holds every layer below it accountable." },
            { label: "Third line — internal audit", desc: "Independent, objective assurance reported straight to the audit committee." },
            { label: "Second line — risk, compliance, security", desc: "Sets policy and framework, monitors exposure, challenges the first line." },
            { label: "First line — the business", desc: "Owns and operates the controls inside sales, engineering, operations and HR." },
          ],
        },
      },
      {
        heading: "Where GRC professionals live",
        body: [
          "GRC roles mostly live in the second line, but the best ones work through the first line rather than around it. You design the framework, write the policy template, then embed with process owners to make controls real. Third line then tests your work objectively.",
          "This creates a healthy tension: first line wants speed, second line wants proof, third line wants independence. A GRC professional's real skill is keeping all three communicating in the same evidence language.",
        ],
      },
      {
        heading: "Escalation paths that actually work",
        icon: "GitBranch",
        body: [
          "Every mature GRC programme defines three routes in writing: operational issues go to process owners with an SLA, material risks go to the risk committee with defined thresholds, and anything crossing the board-approved appetite goes straight to the board risk committee with a named executive owner.",
          "If your escalation path lives only in someone's head, it does not exist. In your first lab of this programme you will build these paths into a real register.",
        ],
        visual: {
          kind: "flow",
          title: "Escalation, end to end",
          steps: [
            { label: "Detect", desc: "A process owner logs the issue and names the control it belongs to." },
            { label: "Test against appetite", desc: "Second line checks the exposure against board-approved thresholds." },
            { label: "Route by severity", desc: "Operational issues stay with an SLA; material risks go to the risk committee." },
            { label: "Escalate hard", desc: "Any appetite breach goes to the board risk committee with a named executive owner." },
            { label: "Close the loop", desc: "Action, owner and date recorded — and the register entry updated the same week." },
          ],
        },
      },
    ],
    takeaways: [
      "The 2020 Three Lines Model is about enabling value, not building walls.",
      "Risk and control ownership must stay in the first line.",
      "Escalation thresholds should be documented, quantified and rehearsed.",
    ],
    glossary: [
      { term: "First line", definition: "The business teams that own and operate controls in their daily processes." },
      { term: "Second line", definition: "Risk, compliance and security functions that set frameworks and challenge the first line." },
      { term: "Third line", definition: "Internal audit — independent, objective assurance to the audit committee." },
    ],
    checkpoint: {
      question: "A control is being operated by the risk team on behalf of the engineering team. Which line is doing the work — and is it correct?",
      options: [
        "Second line doing second-line work — correct",
        "Second line doing first-line work — ownership has drifted",
        "First line, because the control exists — correct",
        "Third line, because testing is involved",
      ],
      answerIndex: 1,
      explain:
        "Owning and operating controls belongs to the first line. When the second line operates them, accountability drifts and the business stops feeling the risk.",
    },
    published: true,
  },
  {
    id: "l1e4",
    levelId: "l1",
    week: 2,
    title: "GRC Vocabulary and Your Career Map",
    summary:
      "The 30 terms every GRC professional must use correctly, plus the roles, certifications and salary bands of the field.",
    durationMin: 16,
    xp: 40,
    tags: ["Vocabulary", "Career"],
    objectives: [
      "Use core GRC terminology accurately in conversation and documents",
      "Differentiate KRI, KPI, control, issue, finding and incident",
      "Choose a certification and role target that fits your background",
    ],
    content: [
      {
        heading: "Terms people get wrong",
        icon: "MessageSquare",
        body: [
          "A risk is the effect of uncertainty on objectives; a threat is a potential cause of that effect; a vulnerability is a weakness a threat can exploit. A control is the action that reduces risk; a finding is the gap discovered during assessment; an issue is the tracked remediation item that follows; an incident is the realised event itself.",
          "Mixing these up makes reports ambiguous. “We found a risk” tells nobody anything — “we found a control gap (finding), tracked as issue OPS-114, which increases the risk of unauthorised access” tells everyone exactly what to do.",
        ],
        bullets: [
          "KRI: leading indicator that risk is moving — e.g. % of servers missing patches",
          "KPI: measure of performance — e.g. % controls tested on schedule",
          "SLA / SLO: agreed or internal target for a service level",
          "Treatment: avoid, reduce, transfer or accept a risk",
        ],
        visual: {
          kind: "callout",
          tone: "info",
          title: "What precision actually sounds like",
          body: "“We found a control gap (finding), tracked as issue OPS-114, which increases the risk of unauthorised access.” One sentence, four terms used correctly — the reader knows the artefact, the tracking item, the exposure and whom to chase. Compare it with “we found a risk”, which sends everyone back to their inbox.",
        },
      },
      {
        heading: "Certifications worth your time",
        body: [
          "For entry level: ISO 27001 Lead Implementer or CISA fundamentals build credibility fast. For mid-career: CISM and CRISC signal management capability; CISSP covers security breadth. For governance and audit: CISA remains the classic, CGEIT covers governance, and the ISO 31000-based risk certifications suit enterprise risk roles.",
          "Certifications open doors; demonstrated work — a real control library, a tested register, a board slide that changed a decision — keeps you in the room.",
        ],
        visual: {
          kind: "quote",
          text: "Certifications open doors; demonstrated work — a real control library, a tested register, a board slide that changed a decision — keeps you in the room.",
          attribution: "The Level 1 field note",
        },
      },
      {
        heading: "Where the roles go",
        icon: "Briefcase",
        body: [
          "Typical ladder: GRC Analyst / Compliance Analyst → GRC Specialist or Risk Analyst → Senior Consultant / Risk Manager → Head of GRC / Chief Risk Officer. Consultancies and Big Four firms accelerate the early years; in-house roles give depth and ownership.",
          "The differentiator at every step is the same: the ability to translate. Legal to technical, technical to executive, executive back to control requirements.",
        ],
        visual: {
          kind: "timeline",
          title: "The ladder, roughly dated",
          points: [
            { when: "Years 0–2", what: "GRC or Compliance Analyst — evidence gathering, control testing, register hygiene." },
            { when: "Years 2–5", what: "GRC Specialist or Risk Analyst — own a domain, run workshops, brief managers." },
            { when: "Years 5–8", what: "Senior Consultant or Risk Manager — programmes, second-line challenge, client rooms." },
            { when: "Years 8+", what: "Head of GRC / Chief Risk Officer — appetite, board reporting, the roadmap." },
          ],
        },
      },
    ],
    takeaways: [
      "Risk ≠ threat ≠ vulnerability ≠ control ≠ finding ≠ issue ≠ incident.",
      "KRI is predictive, KPI measures performance — reports need both.",
      "Certification opens the door; delivered evidence builds the career.",
    ],
    glossary: [
      { term: "KRI", definition: "Key Risk Indicator — a leading signal that risk exposure is changing." },
      { term: "Finding", definition: "A gap identified during an assessment or audit." },
      { term: "Issue", definition: "The tracked remediation item created from a finding, with an owner and due date." },
    ],
    checkpoint: {
      question: "Which pairing is correct?",
      options: [
        "KRI = lagging performance measure; KPI = forward-looking risk signal",
        "KRI = forward-looking risk signal; KPI = performance measure",
        "Both measure the same thing with different names",
        "KRI is only used in financial services",
      ],
      answerIndex: 1,
      explain:
        "KRIs predict movement in risk exposure; KPIs measure how well the organisation is performing. Good dashboards show both.",
    },
    published: true,
  },
  {
    id: "l1e5",
    levelId: "l1",
    week: 3,
    title: "Governance in Practice: Boards, Charters and Accountability",
    summary:
      "Committees, terms of reference, delegated authority and RACI — how a scale-up builds its first audit & risk committee and makes accountability survive real meetings.",
    durationMin: 22,
    xp: 40,
    tags: ["Governance", "Boards", "Accountability"],
    objectives: [
      "Describe how boards, committees and executive layers divide decision rights",
      "Write a terms of reference that grants authority instead of ceremony",
      "Apply delegated authority limits without creating an aggregate blind spot",
      "Assign accountability with RACI so every decision has exactly one A",
    ],
    content: [
      {
        heading: "The first audit & risk committee",
        icon: "Landmark",
        body: [
          "Brightpath, a 420-person payments-infrastructure scale-up heading into Series C, had a board that met four times a year and approved everything in one bundle: strategy, spend, risk appetite and a single hire at a time. What it did not have was a place where risk was argued in detail by anyone empowered to challenge it. At 400-odd staff, that gap stops being untidy and starts being exposure.",
          "The fix was an audit & risk committee: five directors, one independent with audit experience, meeting monthly rather than quarterly, with a standing agenda of appetite status, open findings, regulatory change and incidents. The point is not the org chart. It is that one forum now owns the detail, keeps minutes somebody can audit later, and can be held to them.",
          "Committees only work when they inherit real authority. A committee that can merely “note and comment” becomes a briefing session with wine; a committee with delegated approval limits, the right to set its own agenda and direct access to the second line becomes the place where risk actually gets decided.",
        ],
        visual: {
          kind: "grid",
          title: "Where the decisions sit",
          cells: [
            { icon: "Landmark", heading: "Board", body: "Sets appetite, approves strategy, owns the model. Quarterly, plus exceptional sessions." },
            { icon: "Users", heading: "Audit & risk committee", body: "Monthly deep dives on movement, findings, regulatory change and incidents; approves or recommends within delegation." },
            { icon: "Briefcase", heading: "Executive team", body: "Runs risk day to day, funds treatment, signs exceptions within its limits." },
            { icon: "Wrench", heading: "Risk owners & first line", body: "Operate controls, carry the exposure, escalate breaches with evidence attached." },
          ],
        },
      },
      {
        heading: "Terms of reference that earn their keep",
        icon: "FileText",
        body: [
          "A committee's terms of reference are its operating contract: purpose, membership and chair, meeting frequency, quorum, what it may approve versus only recommend, standing agenda, the right to call the CRO or the head of internal audit, its reporting line to the board, and a scheduled review — usually annual.",
          "The test is what happens on a bad day. If a £600k fraud loss lands on a Tuesday, the terms should say in one line who convenes, who decides and who tells the board. If you need a phone call to work that out, the document is decorative.",
          "Write it with the awkward cases included: what the committee can settle alone, what must go back to the board, how conflicts are handled when a director has an interest, and what happens when management declines a recommendation. Uncomfortable clauses written in advance are the cheap ones.",
        ],
        visual: {
          kind: "compare",
          title: "Terms of reference: working vs decorative",
          columns: [
            {
              header: "Working version",
              tone: "mint",
              items: [
                "States what it can approve and what it must escalate",
                "Sets quorum, notice period and chair rules",
                "Gives direct access to second and third line",
                "Reviewed annually, changes minuted",
              ],
            },
            {
              header: "Decorative version",
              tone: "flame",
              items: [
                "Says “oversee risk” with no thresholds",
                "Silent on what happens when management disagrees",
                "Members added for titles, not for challenge",
                "Last revised at incorporation, never opened since",
              ],
            },
          ],
        },
      },
      {
        heading: "Delegated authority without the bottleneck",
        icon: "KeyRound",
        body: [
          "Delegation is how a board moves at pace without going blind. A typical ladder: a process owner may approve changes up to £100k or within an existing budget line; the executive team up to £250k; anything above that, anything outside appetite, and anything touching a licence condition goes to the board or its committee.",
          "The failure mode is delegation without visibility. Four teams each spend £240k in a year and the board never hears of it, because every decision was technically inside the limit while the aggregate blew through it. Cumulative tracking and a standing “decisions taken under delegation” agenda item close that door.",
          "Publish the ladder. Every manager should state their number without checking, and recognise instantly the moment a decision has just moved up a level. Hidden thresholds produce hesitant organisations; visible ones produce fast ones.",
        ],
        visual: {
          kind: "flow",
          title: "Routing a decision: the £600k question",
          steps: [
            { label: "Under £100k", desc: "Process owner decides and logs it in the spend or risk register." },
            { label: "£100k–£250k", desc: "Executive team approves; reported to the committee's delegation summary." },
            { label: "Above £250k", desc: "Board or delegated audit & risk committee decides on a paper, not in a corridor." },
            { label: "Outside appetite", desc: "Board, whatever the amount — an appetite breach is not a budget question." },
          ],
        },
      },
      {
        heading: "RACI ends arguments before they start",
        body: [
          "Most governance disputes are not disagreements; they are two people who both believe they are the A. RACI settles it on a single page: Responsible (does the work), Accountable (answers for it — exactly one per row), Consulted (input before the decision), Informed (told after it).",
          "Run it against real decisions rather than abstractions: who approves the appetite statement, who signs off the control framework, who accepts a residual risk above £250k, who reports breaches. If a row produces two Accountables, the design is wrong. If a row produces none, you have just found your next incident.",
          "Revisit the matrix whenever the organisation changes shape. Accountability that survives a reorganisation by accident is luck, not governance.",
        ],
        visual: {
          kind: "matrix",
          title: "RACI in the audit & risk committee",
          rows: [
            "Approve the risk appetite statement",
            "Approve risks outside appetite",
            "Sign off the control framework",
            "Report appetite breaches monthly",
          ],
          cols: ["Board", "Audit & risk committee", "Executive (CRO)", "Risk owner"],
          cells: [
            ["A", "R", "C", "I"],
            ["I", "A", "R", "C"],
            ["I", "C", "A", "R"],
            ["I", "I", "A", "R"],
          ],
        },
      },
    ],
    takeaways: [
      "A committee without delegated authority is a briefing, not a governance body.",
      "Spend limits never cover appetite breaches — those escalate regardless of the amount.",
      "One accountable name per decision, or you have found your next incident.",
    ],
    glossary: [
      { term: "Terms of reference", definition: "The document fixing a committee's purpose, membership, authority, cadence and reporting line." },
      { term: "Delegated authority", definition: "The limits within which a board lets others approve decisions without returning to it." },
      { term: "Quorum", definition: "The minimum attendance at which a committee's decisions are valid." },
      { term: "RACI", definition: "A matrix naming who is Responsible, Accountable, Consulted and Informed for each activity." },
    ],
    checkpoint: {
      question:
        "A scale-up spends £90k on a remediation project — inside the department's delegated limit — but the project knowingly breaches the board's stated risk appetite, and nobody tells the audit & risk committee. What is the governance failure?",
      options: [
        "None: spend below £250k is delegated, so the committee need not be informed",
        "The delegation was used correctly, but an appetite breach must escalate regardless of the amount",
        "The board should approve every expenditure item to remove ambiguity",
        "The committee's terms of reference should be rewritten to cover departmental budgets",
      ],
      answerIndex: 1,
      explain:
        "Delegated authority governs money, not appetite. Any breach of a board-approved appetite goes to the board or its risk committee whatever the invoice value — and silence about it is the real failure.",
    },
    published: true,
  },
  {
    id: "l1e6",
    levelId: "l1",
    week: 4,
    title: "Inside a Regulator: How Supervision Actually Works",
    summary:
      "Supervisory cycles, on-site inspections, information requests and the ladder from dialogue to licence — what regulators really do, and why evidence beats adjectives.",
    durationMin: 24,
    xp: 40,
    tags: ["Regulation", "Supervision", "Enforcement"],
    objectives: [
      "Trace the supervisory cycle from authorisation through monitoring to enforcement",
      "Prepare an evidence room and rehearsal for an on-site inspection",
      "Respond to information requests with complete, traceable evidence",
      "Locate your own firm on the enforcement ladder and act accordingly",
    ],
    content: [
      {
        heading: "Supervision is a cycle, not a raid",
        icon: "RefreshCw",
        body: [
          "A regulator's job is to keep a market safe without running every firm itself, so it supervises in layers: authorisation first (may you operate at all?), then ongoing monitoring (are you drifting?), then targeted deep dives (prove this control works), and enforcement only when dialogue has failed. Most supervisors would rather fix you than fine you — a fine is an intervention that did not work.",
          "You will feel the cycle as periodic returns, information requests, themed reviews and on-site inspections. Firms that treat each contact as a one-off scramble burn weeks and answer inconsistently. Firms that maintain a continuous evidence state reply in hours and spend the inspection talking about improvements instead of hunting folders.",
          "Supervisors also compare notes with their peers and with other agencies. Your complaint figures, public breaches and remediation history follow you into the next licence application, so continuity of behaviour matters more than any single response letter.",
        ],
        visual: {
          kind: "flow",
          title: "The supervisory loop",
          steps: [
            { label: "Authorise", desc: "Fit-and-proper checks on owners, capital, controls and the business plan." },
            { label: "Monitor", desc: "Returns, metrics and public signals reviewed for drift outside tolerances." },
            { label: "Request", desc: "Targeted information requests with a deadline and a named supervisor." },
            { label: "Inspect", desc: "On-site examination: documents, systems, walkthroughs and interviews." },
            { label: "Act", desc: "Feedback, findings letter, remediation plan — or escalation when nothing moves." },
          ],
        },
      },
      {
        heading: "Your first on-site inspection",
        icon: "Building2",
        body: [
          "Kestrel Pay, a 90-person payments firm, received its first on-site inspection eight weeks after authorisation. The letter asked for three things: the risk assessment behind the control framework, twelve months of exception approvals, and evidence that the board had received incident reports. Six weeks later those three requests had consumed two full weeks of staff time — because nobody could say where the evidence lived.",
          "Prepare as though the letter were a drill. Build an evidence room (one shared folder, numbered against the request list), name a single coordinator with the authority to pull people out of meetings, and give each control owner fifteen minutes of “what will you say”. Fifteen minutes of rehearsal beats three hours of improvising in front of a supervisor.",
          "On the day: an entrance meeting to confirm scope, walkthroughs of how the process really works rather than how it is documented, interviews with control owners, and an exit meeting where findings are read back to you. Everything said in that exit meeting is going into the letter — treat it as a draft finding, because that is what it is.",
        ],
        visual: {
          kind: "timeline",
          title: "Five days that decide the letter",
          points: [
            { when: "Two weeks before", what: "Evidence room built and numbered against the request list; coordinator named." },
            { when: "Day before", what: "Control owners rehearsed; documented process compared with how work actually happens." },
            { when: "Day 1", what: "Entrance meeting: scope, systems, interview list. Gaps acknowledged early rather than defended." },
            { when: "Days 2–4", what: "Walkthroughs and interviews — answer what was asked, cite the control, show the artefact." },
            { when: "Day 5", what: "Exit meeting: findings read back. Correct the facts; commit to nothing you cannot evidence." },
            { when: "Within 30 days", what: "Management response with owners and dates — weaknesses raised by you, before the letter lands." },
          ],
        },
      },
      {
        heading: "Information requests: answer the question asked",
        icon: "FileText",
        body: [
          "An information request is neither a negotiation nor an exam. The supervisor wants a specific artefact inside a specific window: the approval log for Q3, everyone with production access, the minutes where appetite was approved. Late, partial or quietly re-scoped answers are recorded — and a firm that cannot produce its own records has just demonstrated the very risk the request was probing for.",
          "Answer precisely, attach the evidence, and cite the control or policy that governs it. If the answer is uncomfortable — 40 overdue access reviews, an incident plan last tested in 2022 — send it with the remediation date attached. Supervisors have a well-calibrated allergy to spin and a soft spot for firms that already know their own numbers.",
          "Keep a live request log: reference, owner, due date, status, what was sent. When the next request opens with “further to our request of 14 March”, you will be very glad you did.",
        ],
        visual: {
          kind: "callout",
          tone: "warn",
          title: "The self-inflicted finding",
          body: "A firm answered “no material exceptions” to a request about patching, then produced an internal report during the inspection showing 14% of servers unpatched beyond policy. The patch gap became an issue; the contradiction between the answer and the evidence became a second, sharper issue about the reliability of everything else management had said.",
        },
      },
      {
        heading: "The enforcement ladder",
        icon: "Gavel",
        body: [
          "Enforcement climbs in visible steps. It usually starts with supervisory dialogue, moves to a findings letter with a remediation plan, then to formal requirements or business restrictions, then to a fine — and in the extreme, suspension or withdrawal of the licence. Most firms never leave the first two rungs; those who do typically argued instead of acted.",
          "Two things soften a landing: speed and evidence. Firms that self-report, remediate before the deadline and show that the board was told tend to receive credit for cooperation. Firms that are found to have disclosed one thing in a return and another in an internal report tend to receive the opposite.",
          "Fines are public and scaled to turnover, but the bill arrives elsewhere too: licence conditions, closer scrutiny of senior managers, tougher customer and partner due diligence, and three years of intensified supervision in which every answer is checked twice.",
        ],
        visual: {
          kind: "pyramid",
          title: "From dialogue to licence",
          layers: [
            { label: "Licence suspended or withdrawn", desc: "The last resort — reserved for firms that cannot, or will not, fix the threat." },
            { label: "Public fine", desc: "Scaled to turnover, published, and quoted in every customer questionnaire afterwards." },
            { label: "Formal requirement or restriction", desc: "The regulator dictates what must change and what must stop, by a date." },
            { label: "Findings letter & remediation plan", desc: "Written expectations, owners and deadlines — tracked at every later contact." },
            { label: "Supervisory dialogue", desc: "Where most issues are honestly resolved: named supervisor, real problems, visible progress." },
          ],
        },
      },
    ],
    takeaways: [
      "Most supervisors would rather fix you than fine you — make fixing easy.",
      "A late or partial answer to an information request becomes a finding of its own.",
      "Self-report, remediate early, evidence that the board was told: that is cooperation.",
    ],
    glossary: [
      { term: "Supervisory cycle", definition: "The repeating loop of authorisation, monitoring, information requests, inspection and follow-up a regulator runs over a firm." },
      { term: "Information request", definition: "A formal, dated demand for specific records or explanations, answered under a deadline." },
      { term: "Findings letter", definition: "The regulator's written statement of observed weaknesses, with required remediation and dates." },
      { term: "Enforcement ladder", definition: "The escalation from dialogue through formal requirements and fines to licence action." },
    ],
    checkpoint: {
      question:
        "During an on-site inspection, a supervisor asks for twelve months of exception approvals. You hold them — spread across three teams and a shared mailbox — and the deadline is Friday. What is the best response?",
      options: [
        "Explain that the data is scattered and offer the summary spreadsheet instead",
        "Ask for a short extension, deliver the complete list with control references, and flag the retention weakness as your own observation",
        "Provide only the exceptions that were properly authorised, to keep the answer clean",
        "Decline, because exception records may contain personal data",
      ],
      answerIndex: 1,
      explain:
        "Late, partial or summarised responses become findings in their own right. Buy time honestly, return complete and traceable evidence, and raise the underlying weakness before the supervisor finds it for you.",
    },
    published: true,
  },
];
