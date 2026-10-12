import type { Lesson } from "../../types";

/** Level 4 — Governance & Controls (Weeks 13–16) */
export const LESSONS_L4: Lesson[] = [
  {
    id: "l4e1",
    levelId: "l4",
    week: 13,
    title: "The Machinery of Governance",
    summary:
      "Board and committee structures, delegations of authority, risk culture and the three-way communication that keeps decisions accountable.",
    durationMin: 21,
    xp: 40,
    tags: ["Governance", "Operating model"],
    objectives: [
      "Design a board and committee structure matched to the organisation's risk profile",
      "Define a delegation of authority matrix that makes controls testable",
      "Diagnose risk culture and keep three-way communication open",
    ],
    content: [
      {
        heading: "Who sits on what, and decides what",
        icon: "Landmark",
        body: [
          "A governance operating model starts at the top: a board that owns strategy and risk appetite, delegating detailed oversight to committees such as audit, risk, and sometimes technology, privacy or ESG. Each committee runs on a written charter that fixes its mandate, membership, meeting cadence, reporting line and the decisions it may take.",
          "The test of a structure is decision latency. If a breach response spend needs four approvals to reach someone with authority, the model is wrong for the risk profile the board claims to accept.",
        ],
        bullets: [
          "Committees: charter, cadence, membership and decision rights in writing",
          "Board: appetite, strategy, and every breach of appetite",
          "Management: execution within delegated limits",
          "Escalation thresholds defined before the incident, not during it",
        ],
      },
      {
        heading: "Delegations: the invisible constitution",
        icon: "Scale",
        body: [
          "A delegation of authority matrix states who may commit money, sign contracts, approve exceptions and accept risks, up to which limit, and what escalates above it. Without one, authority defaults to whoever is loudest, and a control that reads approved by management becomes untestable.",
          "Good delegations are versioned, published and linked to risk acceptance, because accepting a risk above appetite is itself a delegated act that should require a signature at a defined level. Review them after any reorganisation, whenever the company doubles in size, and at least annually regardless.",
        ],
        visual: {
          kind: "matrix",
          title: "A delegation of authority you can test",
          rows: ["Approve a purchase", "Sign a contract", "Accept a risk", "Approve an exception"],
          cols: ["Team lead", "Department head", "Executive committee", "Board"],
          cells: [
            ["Up to €5k", "Up to €50k", "Up to €500k", "Above €500k"],
            ["Standard template, ≤12 months", "Up to €100k", "Up to €1m", "Above €1m or multi-year terms"],
            [null, "Within appetite, team scope", "Within appetite, division", "Above appetite, with rationale"],
            ["No authority", "Compensating measure, 90-day expiry", "Yes, division-wide", "Board-level acceptance only"],
          ],
        },
      },
      {
        heading: "Culture and three-way communication",
        body: [
          "Risk culture is what people do when nobody is checking: whether a delivery deadline can override a security gate, and whether the person who reports bad news is protected or punished. It is set by incentives and by what leadership actually rewards, not by posters on the wall.",
          "The board sees culture through three channels: downward tone in the decisions it takes and the consequences it enforces, upward operational reporting of issues, KRIs and incidents, and lateral challenge from second line and internal audit. When any channel is blocked — bad news filtered by middle management, or a risk team reporting through the first line it is meant to challenge — governance fails quietly until an incident proves it.",
        ],
      },
    ],
    takeaways: [
      "Governance is decision rights in writing, not an org chart in a slide.",
      "Delegations of authority make controls testable and risk acceptance real.",
      "Culture shows in how bad news travels — keep all three channels open.",
    ],
    glossary: [
      {
        term: "Delegation of authority",
        definition: "A matrix defining who may make which decisions up to which limits, and what must escalate above them.",
      },
      {
        term: "Risk appetite",
        definition: "The amount and type of risk an organisation is willing to accept in pursuit of its objectives.",
      },
      {
        term: "Three-way communication",
        definition: "Downward direction, upward reporting and lateral challenge linking board, management, second line and assurance.",
      },
    ],
    checkpoint: {
      question:
        "A department head accepts a risk that exceeds the board-approved appetite without escalating it. Which part of the governance model failed?",
      options: [
        "The detective control operated by the first line",
        "The delegation of authority and escalation framework",
        "The independence of internal audit",
        "The policy review cycle",
      ],
      answerIndex: 1,
      explain:
        "Risk acceptance above appetite must travel a delegated, escalated path. Bypassing it is a governance failure at the delegation level, not a paperwork slip.",
    },
    published: true,
  },
  {
    id: "l4e2",
    levelId: "l4",
    week: 13,
    title: "Draft, Approve, Publish, Acknowledge: The Policy Lifecycle",
    summary:
      "How policies move from intent to acknowledged practice — review cycles, approvals, training, and exceptions that expire instead of multiplying.",
    durationMin: 19,
    xp: 40,
    tags: ["Policy", "Awareness"],
    objectives: [
      "Move a policy through drafting, approval, publication and acknowledgement",
      "Set review cycles that keep documents current without busywork",
      "Manage exceptions with compensating measures and expiry dates",
    ],
    content: [
      {
        heading: "Three documents, three jobs",
        icon: "FileText",
        body: [
          "A policy states management's intent and the requirements everyone must meet, a standard specifies how those requirements are met in normative terms, and a procedure walks through the steps. Collapsing all three into one 40-page document is why policies fail: nobody reads a manual that pretends to be a rule.",
          "Good drafting rules are simple: short sentences, a named owner, a scope paragraph saying who it applies to, requirement verbs that mean exactly one thing, references to the standards and procedures underneath, version history and an approval block. Write for the reader who must comply, not only for the lawyer who must defend it.",
        ],
        bullets: [
          "Policy: what and why; standard: how; procedure: steps",
          "One requirement verb per sentence — must means must",
          "Scope paragraph up front: entities, systems and roles covered",
          "Owner named on the document itself",
        ],
        visual: {
          kind: "compare",
          title: "Three documents, three jobs",
          columns: [
            {
              header: "Policy",
              tone: "navy",
              items: [
                "States management intent",
                "Mandatory verbs: must, must not",
                "Owner: a named executive",
                "Approved by committee or board",
                "Reviewed annually or on trigger",
              ],
            },
            {
              header: "Standard",
              tone: "mint",
              items: [
                "Specifies the how, in normative terms",
                "Versioned and directly testable",
                "Owner: the control owner",
                "Cites the policy it serves",
                "Maps to one or more controls",
              ],
            },
            {
              header: "Procedure",
              tone: "gold",
              items: [
                "Walks the steps, in order",
                "Audience: the people doing the work",
                "Owner: the process lead",
                "Updated when tooling changes",
                "Produces the evidence of performance",
              ],
            },
          ],
        },
      },
      {
        heading: "Approve, publish, acknowledge, train",
        icon: "Send",
        body: [
          "Approval is a governance act: owners draft, a committee or named executive approves, and the record of who approved which version and when is retained. ISO 27001 clause 5.1 and SOC 2 criteria CC1.3 both expect top management to have authorised and communicated the framework, so a missing approval record is a finding waiting to happen.",
          "Publication means distribution plus acknowledgement: one authoritative home instead of five copies in folders, a read-and-acknowledge receipt per employee, and role-based training for anyone whose duties changed. An unacknowledged policy is, for assurance purposes, an unpublished one.",
        ],
        visual: {
          kind: "flow",
          title: "From draft to acknowledged practice",
          steps: [
            { label: "Draft", desc: "Owner writes to the template: scope, requirements, references, version history." },
            { label: "Review", desc: "Legal, security and affected functions comment against a deadline." },
            { label: "Approve", desc: "Named authority signs; the approval record is retained with that version." },
            { label: "Publish", desc: "One authoritative home; the five stray copies elsewhere are retired." },
            { label: "Acknowledge", desc: "Read-and-acknowledge receipt per employee, chased and escalated to completion." },
            { label: "Train", desc: "Role-based training for anyone whose duties actually changed." },
          ],
        },
      },
      {
        heading: "Review cycles and exceptions that expire",
        body: [
          "Review cycles should be scheduled and risk-based: critical policies such as security, privacy and incident response annually, everything else every two years, plus a triggered review after a major incident, a regulatory change or a reorganisation. Every review ends in a decision — re-approve unchanged, revise, or retire — and that decision is recorded with its date.",
          "Exceptions are where policies quietly rot. An exception request states scope, reason, compensating measure, owner and expiry date, is approved at the level the delegation of authority requires, and is tracked centrally with the policy. An exception with no expiry is not an exception — it is a silent rewrite of the policy.",
        ],
      },
    ],
    takeaways: [
      "Policy, standard and procedure are three documents with three jobs.",
      "Acknowledgement and training are part of publication, not afterthoughts.",
      "Exceptions need owners, compensating measures and expiry dates.",
    ],
    glossary: [
      {
        term: "Policy",
        definition: "A top-level document stating management's intent and mandatory requirements, approved by a named authority.",
      },
      {
        term: "Standard",
        definition: "A normative, versioned document specifying how a policy requirement must be met.",
      },
      {
        term: "Exception",
        definition: "A time-bound, approved deviation from a policy requirement, accompanied by compensating measures.",
      },
    ],
    checkpoint: {
      question:
        "Several employees never completed the acknowledgement for the revised Information Security Policy. What does that mean?",
      options: [
        "The policy is invalid until 100 percent acknowledgement is reached",
        "Communication is incomplete — acknowledgement is the evidence that the policy was delivered",
        "Only staff in the IT department need to acknowledge it",
        "Re-sending the announcement email closes the gap",
      ],
      answerIndex: 1,
      explain:
        "Assurance relies on acknowledgement evidence. Non-response is a process gap to be chased, escalated and reported — not a reason to declare the policy void.",
    },
    published: true,
  },
  {
    id: "l4e3",
    levelId: "l4",
    week: 14,
    title: "Anatomy of a Control",
    summary:
      "Preventive, detective and corrective; automated or manual; key or not — plus compensating controls and the difference between design and operating effectiveness.",
    durationMin: 23,
    xp: 40,
    tags: ["Control design", "Assurance"],
    objectives: [
      "Classify controls by function, automation and importance",
      "Choose compensating controls when a primary control cannot operate",
      "Explain design versus operating effectiveness with the right evidence",
    ],
    content: [
      {
        heading: "Three functions, two timings",
        icon: "ShieldCheck",
        body: [
          "By function, preventive controls stop the unwanted event, detective controls find it while or after it happens, and corrective controls limit damage and restore service. A mature control set for a high risk usually needs all three, because prevention alone assumes you are never wrong.",
          "Examples make the split concrete: multi-factor authentication is preventive, a SIEM alert on impossible travel is detective, and a tested backup restore is corrective. By automation, automated controls are consistent and testable at scale but fail silently when configuration drifts, so they need configuration monitoring. Manual controls flex with judgement but depend on people showing up, so they need evidence of performance every cycle.",
          "By importance, a key control is one whose failure could materially prevent an objective or breach a regulatory requirement. That rating is what puts it in the key control matrix and on the quarterly testing list instead of in the annual backlog.",
        ],
        bullets: [
          "Preventive stops it, detective finds it, corrective repairs it",
          "Automated: monitor the configuration; manual: capture performance evidence",
          "Key control: failure could breach an objective or a regulation",
          "Rate importance by risk, not by how easy testing is",
        ],
        visual: {
          kind: "grid",
          title: "The three functions, with what each one costs you if it is missing",
          cells: [
            {
              icon: "Shield",
              heading: "Preventive",
              body: "Stops the event: multi-factor authentication at the door, segregation of duties, change approval before deployment.",
            },
            {
              icon: "Search",
              heading: "Detective",
              body: "Finds it in time: a SIEM alert on impossible travel, a reconciliation, a quarterly access review.",
            },
            {
              icon: "RefreshCw",
              heading: "Corrective",
              body: "Limits damage and restores: a tested backup restore, a revocation runbook, the post-incident fix.",
            },
            {
              icon: "Star",
              heading: "Key control",
              body: "Failure could breach an objective or a regulation — which is what earns it the quarterly testing slot.",
            },
          ],
        },
      },
      {
        heading: "Compensating controls: the honest workaround",
        icon: "Wrench",
        body: [
          "When a required control cannot be implemented — a legacy system cannot enforce multi-factor authentication, or a subsidiary misses a deadline — a compensating control provides equivalent risk reduction. Strict device certificates plus session monitoring on the jump host might offset the missing MFA, but only if the residual risk is genuinely comparable.",
          "To count, a compensating control must be documented, demonstrably as effective for that specific risk as the original, testable, and owned by a named role. It also carries a revisit date tied to retiring the underlying gap; auditors accept workarounds, but auditors do not accept silence.",
        ],
        visual: {
          kind: "callout",
          tone: "warn",
          title: "The workaround auditors reject",
          body: "A compensating control with no owner, no revisit date and no test result is a wish with a reference number. If you cannot show it reduces the same risk to a comparable level — with evidence, for that specific gap — then you have documented the exposure rather than closed it.",
        },
      },
      {
        heading: "Design vs operation: two different questions",
        body: [
          "Design effectiveness asks whether the control, as described, would prevent or detect the risk if it operated as written, and a walkthrough answers that by following one instance through the control's logic. Operating effectiveness asks whether it actually operated, by the person specified, throughout the period, and sampling answers that.",
          "This is exactly the line between a SOC 2 Type I and a Type II report: design at a point in time versus operation across a period. A procedure that requires a review but never says who reviews, what they check or when fails on design even if people perform it punctually.",
        ],
      },
    ],
    takeaways: [
      "High risks need preventive, detective and corrective coverage.",
      "Compensating controls must be documented, equivalent, testable and time-bound.",
      "Design is proven by walkthrough; operation is proven by sampling over time.",
    ],
    glossary: [
      {
        term: "Preventive control",
        definition: "A control that acts before an unwanted event to stop it occurring.",
      },
      {
        term: "Compensating control",
        definition: "An alternative, time-bound control providing equivalent risk reduction where the primary control cannot operate.",
      },
      {
        term: "Design effectiveness",
        definition: "Whether a control, as documented, would achieve its objective if operated as written.",
      },
    ],
    checkpoint: {
      question:
        "During a walkthrough you find the quarterly access review is performed and signed, but the written procedure only requires exporting the report — it never requires checking entitlements. What have you found?",
      options: [
        "An operating failure, because the reviewer skipped a required step",
        "A design deficiency, because the control as written cannot achieve its objective",
        "Nothing wrong, because the control is performed and evidenced",
        "A scope issue that matters only for SOC 2 Type I",
      ],
      answerIndex: 1,
      explain:
        "If the written procedure never requires checking entitlements, operating it perfectly still cannot reduce the risk. Fix the design first, then retest for operation.",
    },
    published: true,
  },
  {
    id: "l4e4",
    levelId: "l4",
    week: 14,
    title: "Test, Find, Fix, Close",
    summary:
      "Test plans and sampling that hold up, findings converted into tracked issues, root cause analysis that stops recurrence, and remediation followed to verified closure.",
    durationMin: 22,
    xp: 40,
    tags: ["Testing", "Remediation"],
    objectives: [
      "Write a test plan with pass and fail criteria fixed before testing begins",
      "Classify findings and convert them into tracked issues with owners",
      "Run root cause analysis and track remediation to verified closure",
    ],
    content: [
      {
        heading: "A test plan you can defend",
        icon: "ClipboardCheck",
        body: [
          "A test plan fixes scope, criteria, method and sample before anyone looks at the evidence. Scope names the controls and the period, criteria state what pass and fail mean in advance, method chooses between inquiry, observation, inspection and re-performance, and sample defines size and selection basis.",
          "Sampling follows population and risk: a high-volume monthly control justifies a random sample of around twenty-five instances, while a quarterly control may let you test the whole population instead. Whatever the size, select systematically, document any substitution, and record exceptions precisely with what happened, when, how many, and what it means.",
        ],
        bullets: [
          "Pass and fail criteria written before testing starts",
          "Inquiry alone is never sufficient — inspect or re-perform",
          "Sample selection documented so anyone can reproduce it",
          "Exceptions quantified: count, population, period, impact",
        ],
      },
      {
        heading: "Findings, issues, root causes",
        body: [
          "A finding is the observation; the issue is the remediation item it spawns, carrying an owner, a severity, a due date and an acceptance path. Severity follows impact and likelihood of recurrence: high for a failed control over a key risk or anything with regulatory exposure, medium where a compensating control still holds, low for hygiene.",
          "Root cause analysis asks why until it reaches the real origin, and each origin demands a different fix. A control that was never designed needs design work, one that exists only in someone's head needs documentation, one documented but not performed needs ownership or automation, and one performed but unevidenced needs evidence capture built in.",
          "Treating symptoms is how the same item shows up in three consecutive audit reports. Recurrence is a defect in your remediation process, not bad luck.",
        ],
        visual: {
          kind: "flow",
          title: "From observation to verified closure",
          steps: [
            { label: "Test", desc: "Criteria fixed in advance; sample selected systematically; exceptions quantified." },
            { label: "Classify", desc: "Severity from impact and likelihood of recurrence, not from how loudly it was raised." },
            { label: "Diagnose", desc: "Ask why until the origin shows: design, documentation, ownership or evidence capture." },
            { label: "Remediate", desc: "An issue with an owner, a plan and a date — or a risk accepted at the right level." },
            { label: "Verify", desc: "Re-test over a period long enough to prove operation, approved independently of the fix." },
          ],
        },
      },
      {
        heading: "Closure without cheating",
        icon: "CheckCheck",
        body: [
          "An issue closes when remediation is implemented and verified: re-test the control over a period long enough to show it operates, attach the evidence, and have someone independent of the fix approve the closure. The issue owner alone cannot sign off their own work, because self-certification is how repeat findings are born.",
          "Track ageing and recurrence in the committee pack: open issues by severity and days past due, remediation completed versus plan, and repeat findings as a share of the total. A programme where issues close on the due date and reappear the next cycle is managing dates rather than risk.",
        ],
        visual: {
          kind: "stats",
          title: "What the committee pack should show",
          items: [
            { value: "38", label: "open issues, 9 of them past due", tone: "flame" },
            { value: "84%", label: "remediation completed versus plan", tone: "sky" },
            { value: "3", label: "repeat findings this cycle", tone: "gold" },
            { value: "11 days", label: "median days past due across the book", tone: "mint" },
          ],
        },
      },
    ],
    takeaways: [
      "Fix pass criteria and sampling basis before testing, never after.",
      "Every finding becomes an issue with an owner, a severity and a date.",
      "Closure requires independent verification and a re-test, not a promise.",
    ],
    glossary: [
      {
        term: "Test plan",
        definition: "The documented scope, criteria, method and sampling basis for testing a set of controls.",
      },
      {
        term: "Root cause",
        definition: "The underlying reason a control failed, which if left unaddressed would cause recurrence.",
      },
      {
        term: "Remediation",
        definition: "The actions that correct a finding, tracked with an owner and a due date through to verified closure.",
      },
    ],
    checkpoint: {
      question:
        "An issue owner marks a remediation complete on its due date, but nobody re-tested the control. How should the issue be treated?",
      options: [
        "Closed — the owner confirmed the fix",
        "Open — remediation is not verified until a re-test evidences it",
        "Closed, with a note appended to the issue record",
        "Handed to internal audit to close on the owner's behalf",
      ],
      answerIndex: 1,
      explain:
        "Unverified remediation is a leading cause of repeat findings. Closure requires evidence from a re-test, ideally approved independently of the person who made the fix.",
    },
    published: true,
  },
  {
    id: "l4e5",
    levelId: "l4",
    week: 15,
    title: "Control Libraries: Mapping ISO 27001 Annex A, NIST 800-53 and CIS",
    summary:
      "Build one canonical control library, crosswalk it to several external frameworks without duplicating a single control, and version it so last year's evidence still resolves.",
    durationMin: 24,
    xp: 40,
    tags: ["Control library", "Frameworks", "Crosswalks"],
    objectives: [
      "Structure a canonical control record with a stable ID, owner, frequency and evidence source",
      "Crosswalk internal controls to ISO 27001 Annex A, NIST 800-53 and CIS without duplication",
      "Assign ownership roles and a risk-based testing frequency to every control",
      "Version and deprecate controls so mappings and historical evidence survive change",
    ],
    content: [
      {
        heading: "One library, many dialects",
        icon: "Library",
        body: [
          "A control library is the spine of the programme: the single place where a control is defined once, owned, tested and evidenced. Libraries die when they are built framework-first — an ISO column, a SOC 2 column, a NIST column — because that multiplies every control by the number of customers who ask about it. Build canonically instead: controls describe what the organisation does, and frameworks are references pointed at them.",
          "The scenario is familiar. A 400-person SaaS company is pursuing ISO 27001 to close enterprise deals, already produces a SOC 2 Type II report every year, and keeps receiving CIS Safeguards questionnaires from prospects. Three vocabularies, one reality. Each canonical control carries an internal ID that never changes, a statement in the company's own words, an owner role, a testing frequency, an evidence source and a mapping list.",
          "Format matters more than it looks. CTL-014: access rights are reviewed quarterly by the resource owner, with exceptions remediated within ten business days — that statement can be passed or failed. Access is managed appropriately cannot be, and every framework built on top of it inherits the ambiguity.",
        ],
        bullets: [
          "Canonical first: frameworks are mapped onto controls, never the other way round",
          "IDs are permanent; wording may change underneath them",
          "Every record answers: who owns it, how often, what evidence, which frameworks",
          "A control nobody can test is a paragraph, not a control",
        ],
        visual: {
          kind: "grid",
          title: "What every control record carries",
          cells: [
            {
              icon: "Hash",
              heading: "Stable ID",
              body: "CTL-014 never changes, even when the wording is rewritten or the framework reference moves.",
            },
            {
              icon: "FileText",
              heading: "Statement",
              body: "What happens, who does it, how often, and what counts as an exception.",
            },
            {
              icon: "Users",
              heading: "Owner role",
              body: "A role rather than a person, with a named deputy for the week they change jobs.",
            },
            {
              icon: "Timer",
              heading: "Frequency",
              body: "Continuous, monthly, quarterly or annual — driven by risk and volatility, not habit.",
            },
            {
              icon: "Database",
              heading: "Evidence",
              body: "The artefact, where it lands, who captures it and how long it is retained.",
            },
            {
              icon: "Link2",
              heading: "Mappings",
              body: "External references as many-to-many links: Annex A, 800-53 families, CIS Safeguards.",
            },
          ],
        },
      },
      {
        heading: "Crosswalks: three dialects, one sentence",
        icon: "Link2",
        body: [
          "The three sources are structured differently, and that difference is the entire job. ISO 27001:2022's Annex A presents 93 controls across four themes — organisational, people, physical and technological. The NIST 800-53 catalogue runs to roughly a thousand controls in families such as Access Control, Audit and Accountability and Incident Response, written for tailoring rather than certification. CIS Controls v8 gives 18 prioritised controls with 153 safeguards, ordered into implementation groups so a small team can start at the basics.",
          "Crosswalking means mapping each internal control to each external reference — many-to-many, never one-to-one by default. One quarterly access review satisfies ISO Annex A.5.18, the AC-2 review requirements in 800-53 and CIS control 6 at once, because the underlying activity is identical. Published crosswalks are legitimate starting points, but you validate them against your own wording: two controls that look alike often differ in scope, frequency or the population they cover.",
          "Gaps and overlaps fall out of the map for free. A row where no internal control lands is a gap; a column where three internal controls pile onto one reference is duplication asking to be retired. Run that analysis once a year and the library gets smaller and stronger, which is the opposite of what most organisations report about their framework estate.",
        ],
        visual: {
          kind: "matrix",
          title: "One crosswalk row, three dialects",
          rows: [
            "CTL-014 quarterly access review",
            "CTL-027 encryption of stored data",
            "CTL-041 incident classification",
            "CTL-055 supplier security review",
          ],
          cols: ["ISO 27001:2022 Annex A", "NIST 800-53", "CIS Controls v8"],
          cells: [
            ["A.5.18 access rights", "AC-2 account management", "Control 6 — access control"],
            ["A.8.24 use of cryptography", "SC-28 protection of data at rest", "Control 3 — data protection"],
            ["A.5.24 incident management", "IR-4 incident handling", "Control 17 — incident response"],
            ["A.5.19 supplier agreements", "SA-9 external system services", "Control 15 — service providers"],
          ],
        },
      },
      {
        heading: "Ownership, frequency and the duplicate hunt",
        icon: "Repeat",
        body: [
          "Ownership is where libraries decay. Every control names an owner role, and those roles must reconcile to a RACI or an org chart, or within two reorganisations half the library points at departments that no longer exist. The owner's duties are concrete: run the control, produce the evidence, and raise an exception the moment it cannot run as written.",
          "Frequency follows risk and volatility, exactly as the testing cadence discipline requires. Automated controls ride on configuration monitoring, manual key controls over high risks are tested every cycle, everything else annually, and any control touched by a significant change is re-tested after go-live. A control whose supporting system is being rewritten needs a shorter leash than one untouched for three years.",
          "Duplicates are the tax you pay for framework-first thinking, and the signs are obvious: two controls with near-identical wording, three evidence schedules feeding the same artefact, or one activity performed twice because two owners each believe it is theirs. Retire one, preserve the mappings, and record the deprecation with a successor ID so nobody's report quietly breaks.",
        ],
        visual: {
          kind: "stats",
          title: "What a healthy library looks like",
          items: [
            { value: "212", label: "canonical controls serving four external frameworks", tone: "mint" },
            { value: "1 : 4.6", label: "average external references per control", tone: "sky" },
            { value: "17", label: "controls retired last cycle as duplicates", tone: "gold" },
            { value: "0", label: "controls without a named owner role", tone: "flame" },
          ],
        },
      },
      {
        heading: "Versioning without breaking yesterday's evidence",
        icon: "GitBranch",
        body: [
          "A library that never changes is a library nobody believes, but every edit risks invalidating evidence already collected. Version it the way code is versioned: a change log, distinct versions for wording changes, and a working rule that evidence collected under version N stays valid for version N even after the next version ships — unless the change altered what good looks like.",
          "Substantive changes are the ones that raise the bar: a quarterly review becoming monthly, a new required field, an extension of scope. Those trigger re-mapping to external references, a notification to affected owners with a date attached, and re-testing at the next cycle. Editorial changes — clarity, cross-references, fixing a wrong owner title — are logged and invalidate nothing.",
          "Deprecation deserves the same ceremony. Mark a control retired rather than deleting it, point its mappings at a successor, and keep it readable so last year's workpapers still resolve. Auditors read old libraries constantly, and a control that vanished without trace looks exactly like evidence someone would prefer they did not find.",
        ],
        visual: {
          kind: "flow",
          title: "Change control for the library",
          steps: [
            { label: "Propose", desc: "Anyone raises a change with a reason, the affected controls and the mappings in scope." },
            { label: "Classify", desc: "Editorial or substantive — the label decides whether evidence survives." },
            { label: "Review", desc: "Framework owner and control owners check frequency, wording and evidence impact." },
            { label: "Publish", desc: "New version with a changelog entry; owners notified with a date, not a surprise." },
            { label: "Retire", desc: "Superseded controls are marked deprecated with a successor ID — never deleted." },
          ],
        },
      },
    ],
    takeaways: [
      "Build controls canonically; treat every framework as a mapping target.",
      "One control, many references — the crosswalk exposes both gaps and duplicates.",
      "Owners are roles with duties, and frequency follows risk and volatility.",
      "Version substantively, deprecate with a successor, and never delete a control an auditor might read.",
    ],
    glossary: [
      {
        term: "Crosswalk",
        definition:
          "The documented, many-to-many mapping between internal control definitions and the control references of one or more external frameworks.",
      },
      {
        term: "Control library",
        definition:
          "The single authoritative register of the organisation's controls, each with an ID, statement, owner role, testing frequency, evidence source and framework mappings.",
      },
      {
        term: "Deprecation",
        definition:
          "Retiring a control from active use while preserving its record, mappings and successor link so historical evidence remains traceable.",
      },
      {
        term: "Safeguard",
        definition:
          "A CIS Controls sub-requirement that operationalises one of the 18 top-level controls, grouped into implementation groups by priority.",
      },
    ],
    checkpoint: {
      question:
        "The library contains three controls that all describe encrypting stored data — one per framework — each with its own test and its own evidence. What is the correct fix?",
      options: [
        "Keep them: separate controls make framework-specific reporting easier",
        "Consolidate into one canonical control carrying three framework mappings, and retire the duplicates with successor links",
        "Delete the two controls mapped to the fewest frameworks",
        "Attach all evidence to the ISO control and note the other two as covered by reference",
      ],
      answerIndex: 1,
      explain:
        "Duplicate controls mean duplicate testing, duplicate evidence and three chances to disagree with yourself. One canonical control with many-to-many mappings keeps reporting consistent and turns the next framework into a mapping exercise rather than a rebuild.",
    },
    published: true,
  },
  {
    id: "l4e6",
    levelId: "l4",
    week: 16,
    title: "The Assurance Cycle: RCSA, Self-Assessments and Attestations",
    summary:
      "Design an annual risk and control self-assessment people believe, challenge it with sampling, word the attestation so it means something, and feed the results into the register and the audit plan.",
    durationMin: 23,
    xp: 40,
    tags: ["RCSA", "Attestation", "Assurance"],
    objectives: [
      "Scope and run an annual risk and control self-assessment across the first line",
      "Sample self-assessed controls so ratings can be challenged with evidence rather than opinion",
      "Draft attestation wording that is specific about scope, period and basis of belief",
      "Feed assessment results into the risk register and the risk-based audit plan",
    ],
    content: [
      {
        heading: "Designing the RCSA",
        icon: "ClipboardCheck",
        body: [
          "A risk and control self-assessment is the annual ritual in which the first line rates its own risks and the controls over them. Designed well, it refreshes the risk register inside nine weeks; designed badly, it produces a spreadsheet where every rating is effective and nobody on the committee believes a single cell. The design decisions are scope, participants, rating scale and the evidence each rating must cite.",
          "Scope follows materiality: every significant process at least annually, with the highest risks assessed twice. Participants are process owners and their deputies — the compliance team facilitates and challenges but never rates, because a facilitator who also scores has nobody left to disagree with them. The rating scale is fixed in advance: inherent risk before controls, control effectiveness as effective, partially effective or ineffective, residual risk landing afterwards.",
          "The evidence rule is what separates an assessment from a mood survey. Every effective rating cites a control test, a metric or an artefact reviewed within the current cycle, and ratings that arrive without that support are recorded as not assessed — a far more honest number for the committee than a wall of unexplained green.",
        ],
        bullets: [
          "Scope by materiality: significant processes annually, top risks twice",
          "First line rates, second line facilitates and challenges, nobody does both",
          "Inherent → control effectiveness → residual, on a scale fixed before launch",
          "No evidence, no effectiveness: unbacked ratings become not assessed",
        ],
        visual: {
          kind: "timeline",
          title: "The annual cycle, quarter by quarter",
          points: [
            {
              when: "Q1",
              what: "Scope and launch: process inventory confirmed, participants briefed, materiality thresholds applied.",
            },
            {
              when: "Q2",
              what: "First line rates inherent risk, control effectiveness and residual risk, each rating citing evidence.",
            },
            {
              when: "Q3",
              what: "Second line samples and re-performs, runs calibration sessions and escalates disagreements.",
            },
            {
              when: "Q4",
              what: "Reporting and close: register refreshed, audit plan re-based, next cycle's scope adjusted.",
            },
          ],
        },
      },
      {
        heading: "Sampling and second-line challenge",
        icon: "Search",
        body: [
          "Self-assessment without challenge is self-grading, so the second line samples. Take a risk-weighted slice — every ineffective and partially effective rating, plus a random share of the effectives covering the highest risks — and re-perform rather than re-ask. Where the sample disagrees with the self-rating, the disagreement itself becomes data: either the control is weaker than believed, or the rating scale has been read two different ways.",
          "Calibration sessions do the rest of the work. Process owners sit together, present a handful of borderline ratings, and second line holds the line on definitions. This is where the organisation finally agrees what partially effective means — usually in a two-hour meeting that saves three months of reporting in which every team used the word differently.",
          "Keep a record of overruled ratings and who overruled them. An assessment where the second line never disagrees with the first is not independent challenge; it is a rubber stamp with a project plan, and the audit committee should be told the difference in plain language.",
        ],
        visual: {
          kind: "compare",
          title: "Three lines, three jobs inside one cycle",
          columns: [
            {
              header: "First line",
              tone: "sky",
              items: [
                "Owns and rates the risks and their controls",
                "Cites evidence for every effectiveness rating",
                "Proposes remediation for its own gaps",
                "Cannot self-certify its way out of a finding",
              ],
            },
            {
              header: "Second line",
              tone: "mint",
              items: [
                "Sets the scale and facilitates — does not rate",
                "Samples and re-performs a risk-weighted slice",
                "Calibrates borderline ratings across processes",
                "Challenges and escalates what it cannot resolve",
              ],
            },
            {
              header: "Third line",
              tone: "grape",
              items: [
                "Builds a risk-based plan from, but not reliant on, the results",
                "Tests independently of both prior lines",
                "Never treats a self-rating as assurance",
                "Reports residual blind spots to the board",
              ],
            },
          ],
        },
      },
      {
        heading: "Attestation wording: a signature with a memory",
        icon: "UserCheck",
        body: [
          "An attestation is a formal statement by a named person that something is true, and the wording decides what they just signed up for. I attest that all controls in my area are effective invites an investigation into every control they own. I attest that I have reviewed the control test results listed in Appendix A for Q3 and that, to the best of my knowledge, no known exceptions are omitted is specific about scope, period and basis.",
          "Liability follows the sign-off. Senior managers making attestations about financial or regulatory conditions can face personal consequences, which is why drafts go through legal and why the supporting pack must exist before the request goes out. Sending an attestation with no evidence attached trains people to agree blindly, which is precisely the failure an investigator looks for afterwards.",
          "Operational hygiene keeps campaigns honest: one named owner per attestation, a scope list generated from the system of record rather than typed by hand, reminders at day seven and fourteen, escalation to the manager's manager at day twenty-one, and a hard deadline. Completion below 95 percent is reported by name to the committee — anonymous attestation is an oxymoron.",
        ],
        visual: {
          kind: "quote",
          text: "An attestation is not a formality — it is a statement someone will be asked to defend, under their own name, on a date nobody chose.",
          attribution: "The rule of thumb every audit committee eventually learns",
        },
      },
      {
        heading: "Feeding results into the register and the audit plan",
        icon: "Repeat",
        body: [
          "The cycle earns its keep when its output moves something. Every control rated ineffective or partially effective becomes either a remediation item with an owner and a due date, or a formally accepted risk signed at the level the delegation of authority requires. There is no third option, because noted is where issues go to be forgotten by the next reporting round.",
          "Residual ratings that exceed appetite trigger a register update: the risk's score, trend and control summary change, and where a risk has moved materially, the treatment plan is revisited rather than inherited. Repeat weaknesses — rated ineffective in two consecutive cycles — are flagged separately, because recurrence is a signal about your remediation process, not merely about the control.",
          "The risk-based audit plan then re-bases on the results: high residual risk with weak or untested controls rises to the top, low-risk areas with stable effective ratings fall away, and the plan's rationale cites the assessment as one input among several. When internal audit can point there, the self-assessment stops being compliance theatre and becomes the programme's nervous system.",
        ],
        visual: {
          kind: "matrix",
          title: "Where each result lands",
          rows: [
            "Control rated ineffective",
            "Residual risk above appetite",
            "Repeat weakness across two cycles",
            "New or materially changed risk",
          ],
          cols: ["Risk register", "Audit plan", "Committee pack"],
          cells: [
            ["Linked remediation item or accepted risk", "Raised: high residual with weak control", "Open issues by severity and days past due"],
            ["Re-scored, with trend and treatment updated", "Mandatory coverage in this cycle", "Appetite breach flagged with a named owner"],
            ["Recurrence flagged; root cause reopened", "Priority sample for second-line challenge", "Repeat findings as a share of the total"],
            ["Added with inherent score and control set", "Baseline testing written into the plan", "Watch item, first rating due next cycle"],
          ],
        },
      },
    ],
    takeaways: [
      "An unsupported effectiveness rating is recorded as not assessed, full stop.",
      "Second line samples and challenges; a cycle with no disagreements is a rubber stamp.",
      "Attestation wording fixes scope, period and basis — draft it before anyone is asked to sign.",
      "Every rating moves something: the register, the audit plan or a committee flag.",
    ],
    glossary: [
      {
        term: "RCSA",
        definition:
          "Risk and control self-assessment: the periodic, first-line assessment of inherent risk, control effectiveness and residual risk across scoped processes.",
      },
      {
        term: "Inherent risk",
        definition:
          "The level of risk before the effect of controls is considered, used as the baseline against which control strength is judged.",
      },
      {
        term: "Calibration",
        definition:
          "A facilitated session in which raters apply the rating scale to shared cases so that a label such as partially effective means the same thing everywhere.",
      },
      {
        term: "Second-line challenge",
        definition:
          "The independent review of first-line ratings by the risk function, combining sampling, re-performance and escalation of disagreements.",
      },
    ],
    checkpoint: {
      question:
        "Every process owner has rated all of their controls effective for the second year running, and no evidence links were attached. What should the second line do?",
      options: [
        "Accept the ratings — consistent results across a year suggest a mature control environment",
        "Record the unbacked ratings as not assessed, sample the highest-risk processes by re-performing controls, and enforce the evidence rule in the next cycle's design",
        "Report 100 percent effectiveness to the committee and note the missing evidence as a minor observation",
        "Ask each owner to confirm their ratings by reply e-mail, which closes the documentation gap",
      ],
      answerIndex: 1,
      explain:
        "Consistency without evidence is the signature of a blank exercise, not maturity. Reclassifying those ratings as not assessed and re-performing a risk-weighted sample restores signal immediately, while the design fix stops the same ambiguity returning next year.",
    },
    published: true,
  },
];
