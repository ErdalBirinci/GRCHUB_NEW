import type { Lesson } from "../../types";

/** Level 5 — Audit & Assurance (Weeks 17–20) */
export const LESSONS_L5: Lesson[] = [
  {
    id: "l5e1",
    levelId: "l5",
    week: 17,
    title: "The Internal Audit Lifecycle, End to End",
    summary:
      "How a risk-based audit plan turns into fieldwork, findings and follow-up — and the difference between an audit, an assurance review and a quick sanity check.",
    durationMin: 22,
    xp: 40,
    tags: ["Internal audit", "Lifecycle"],
    objectives: [
      "Describe the five phases of the audit lifecycle from planning to follow-up",
      "Build a risk-based annual plan that targets where exposure actually sits",
      "Distinguish audit, assurance and review by rigour and assurance level",
    ],
    content: [
      {
        heading: "Plan like the year depends on it",
        icon: "Calendar",
        body: [
          "Every audit year starts with a plan, and the quality of that plan decides whether the whole function is worth its salary. Risk-based planning means reading the enterprise risk register, the strategy, last year's findings and the regulator's letters, then asking where exposure is highest and controls are thinnest. The output is a coverage map: which processes get a full audit this year, which get a lighter review, and which are consciously left alone.",
          "Rotating through the audit universe alphabetically feels fair but audits the wrong things — payroll twice while the new payments platform goes untouched. Good plans weight inherent risk, control maturity and change: a first-year acquisition, a new product line or a looming regulation deadline all push an area up the queue. The IIA's Global Internal Audit Standards (2024) require the plan to align with organisational objectives and be approved by the audit committee, so treat it as a contract rather than a formality.",
        ],
        bullets: [
          "Read the risk register, strategy, prior findings and regulator correspondence",
          "Weight by exposure, control maturity and recent change",
          "Reserve capacity for emerging risks and whistleblow referrals",
          "Record what you are deliberately not auditing — and why",
        ],
        visual: {
          kind: "flow",
          title: "The audit year in five phases",
          steps: [
            {
              label: "Risk-based plan",
              desc: "Read the register, strategy and prior findings; decide what gets audited — and what does not",
            },
            {
              label: "Entrance & scope",
              desc: "Scope memo, timeline and contacts agreed before a single test is run",
            },
            {
              label: "Fieldwork",
              desc: "Walkthroughs, sampling and testing recorded in workpapers a stranger could re-run",
            },
            {
              label: "Report & rating",
              desc: "Condition, criteria, cause, consequence, recommendation — with severity and an owner",
            },
            {
              label: "Follow-up",
              desc: "Retest the fix, track overdues to the committee, close only on fresh evidence",
            },
          ],
        },
      },
      {
        heading: "Launch, walk through, and ask the awkward questions",
        body: [
          "An engagement opens with an entrance meeting: scope, criteria, timeline, contacts and how communication will work. A short scope memo agreed with the process owner prevents the classic dispute three weeks later about what was and was not in bounds. The rule of engagement is simple — no surprises for management before the report lands.",
          "Fieldwork starts with walkthroughs: follow one transaction end to end to see whether the control is designed to do what the policy claims. Then you test it — samples, inspection, observation, reperformance — and record every step in workpapers so a stranger could re-run your test and reach the same conclusion. Potential findings are raised with management as they emerge, because a finding nobody can dispute at issuance is one that gets fixed.",
        ],
        bullets: [
          "Entrance meeting and signed scope memo",
          "Walkthroughs to confirm control design",
          "Testing against stated criteria, evidenced in workpapers",
          "Continuous contact — findings discussed before they are written",
        ],
      },
      {
        heading: "Report it, rate it, press on it",
        icon: "Scale",
        body: [
          "Reporting turns testing into action: each finding carries the condition, the criteria, the cause, the risk consequence and a recommendation, usually rated by severity. Management responds with an action plan, a named owner and a due date, and the report is issued to the process owner and the audit committee. Ratings that everyone ignores are worse than no ratings at all, so tie severity to escalation rules.",
          "Follow-up is where audits earn their reputation. Internal audit validates remediation with retesting rather than taking a manager's word, tracks overdue issues to the audit committee, and closes items only when the control has demonstrably operated. An issue that reappears in three consecutive cycles is not a finding — it is a governance failure.",
          "Assurance sits on a spectrum. An audit is systematic, independent and evidence-based testing against criteria, giving robust (reasonable) assurance. An assurance review is narrower — limited scope, less testing, often self-assessed by the first or second line — and delivers limited assurance. A readiness check before certification or a management self-assessment is cheaper and faster, but it will not carry the same weight with a regulator or an auditor.",
        ],
        bullets: [
          "Audit: independent, full testing, reported to the audit committee",
          "Assurance review: narrower scope, lighter testing, limited assurance",
          "Self-assessment or readiness check: useful signal, weakest assurance",
        ],
        visual: {
          kind: "compare",
          title: "Three ways to say “we're fine”",
          columns: [
            {
              header: "Audit",
              tone: "navy",
              items: [
                "Independent of the activity being tested",
                "Full sampling, inspection and reperformance",
                "Reasonable (robust) assurance",
                "Reported upward to the audit committee",
              ],
            },
            {
              header: "Assurance review",
              tone: "sky",
              items: [
                "Narrower scope against defined criteria",
                "Lighter, judgement-based testing",
                "Limited assurance — partial coverage",
                "Often run by second line or a specialist",
              ],
            },
            {
              header: "Self-assessment",
              tone: "mint",
              items: [
                "Run by the people doing the work",
                "No independent testing of any kind",
                "Weakest signal — a starting point",
                "Fine for coverage, never for opinion",
              ],
            },
          ],
        },
      },
    ],
    takeaways: [
      "Plan against risk and prior findings — never against an alphabetical rotation.",
      "No surprises: discuss potential findings with management before issuance.",
      "Assurance is a spectrum — know how much weight your opinion will carry.",
    ],
    glossary: [
      {
        term: "Walkthrough",
        definition: "Tracing a transaction through a process to confirm a control is designed to work as described.",
      },
      {
        term: "Assurance",
        definition: "A practitioner's confident expression that a subject matter meets agreed criteria, ranging from limited to reasonable.",
      },
      {
        term: "Finding",
        definition: "A documented gap between criteria and condition, with cause, consequence and recommendation.",
      },
    ],
    checkpoint: {
      question: "Which engagement delivers the highest level of assurance over access management?",
      options: [
        "A management self-assessment questionnaire",
        "An internal audit with full control testing, sampling and evidence",
        "A readiness review before certification",
        "An annual employee policy attestation",
      ],
      answerIndex: 1,
      explain:
        "Independent, evidence-based testing with sampling gives robust assurance. Self-assessments, readiness checks and attestations are assertions by the first line — useful signals, but limited assurance at best.",
    },
    published: true,
  },
  {
    id: "l5e2",
    levelId: "l5",
    week: 17,
    title: "Evidence, Workpapers and the ‘Prove It’ Economy",
    summary:
      "What auditors accept as evidence, how sampling actually works, and how to build an audit-ready culture that does not grind the business to a halt.",
    durationMin: 20,
    xp: 40,
    tags: ["Evidence", "Audit readiness"],
    objectives: [
      "Rank evidence by reliability and pick the right type for each control test",
      "Apply sampling basics — population, selection, exceptions — without superstition",
      "Design an audit-ready evidence routine that keeps delivery moving",
    ],
    content: [
      {
        heading: "Not all proof is created equal",
        icon: "Layers",
        body: [
          "Audit evidence must be sufficient (enough of it) and reliable (trustworthy), and reliability follows a clear hierarchy. System-generated exports, immutable logs and third-party reports outrank internal spreadsheets, which outrank screenshots, which outrank a manager saying “yes, we do that”. An SSO access export with reviewer, timestamp and outcome beats a polished screenshot every time, because screenshots are trivially editable and carry no metadata.",
          "Human assertions still have a place — attestations, interviews and confirmations can corroborate a control, especially for controls that leave no digital trace. But assertions alone rarely satisfy a demanding audit or a regulator. When the evidence is weak, the finding is not “missing evidence” — it is that the control cannot be shown to have operated at all.",
        ],
        bullets: [
          "Strongest: third-party reports (SOC 2, ISO certificates), system exports with timestamps",
          "Solid: immutable log streams, ticketing audit trails, signed attestations",
          "Weak: screenshots, manual spreadsheets, verbal confirmations",
          "Always corroborate an assertion with something a system produced",
        ],
        visual: {
          kind: "pyramid",
          title: "Evidence reliability — strongest at the top",
          layers: [
            {
              label: "Third-party & system evidence",
              desc: "SOC 2 reports, ISO certificates, timestamped exports carrying reviewer identity",
            },
            {
              label: "Immutable system records",
              desc: "Log streams, ticket trails and change history nobody can quietly edit",
            },
            {
              label: "Signed assertions",
              desc: "Attestations, interviews and confirmations — corroboration, not proof of operation",
            },
            {
              label: "Screenshots & spreadsheets",
              desc: "Editable and context-free; last resort, always paired with something stronger",
            },
            {
              label: "Verbal assurance",
              desc: "“Yes, we do that” — a lead to follow, not evidence that it happened",
            },
          ],
        },
      },
      {
        heading: "Sampling without superstition",
        icon: "Shuffle",
        body: [
          "Nobody tests every access grant of the year, so auditors sample — and the discipline is in the setup. Define the population first (what exactly are you testing, over what period), decide how selection will work (random, systematic or stratified), then test each item and project the exceptions across the population. A single deviation in a small sample usually triggers expansion, not panic.",
          "The practitioner's trap is testing whatever list someone hands you. If you cannot reconstruct the complete population — the real system export, not a curated spreadsheet — the sample is built on sand, and “unable to determine population” is itself a finding. Document why the sample size was reasonable; auditors defend it, and control owners should know the rationale too.",
        ],
        bullets: [
          "Population first, sample second — always from a system of record",
          "Stratify to hit high-risk items: large values, privileged users, new joiners",
          "Record every exception and its root cause, not just a pass rate",
          "Retest after remediation — a closed issue needs fresh evidence",
        ],
        visual: {
          kind: "flow",
          title: "How a sample is built",
          steps: [
            {
              label: "Population",
              desc: "The complete set, pulled from a system of record — never a curated spreadsheet",
            },
            {
              label: "Selection method",
              desc: "Random, systematic or stratified — chosen before anything is picked",
            },
            {
              label: "Stratify for risk",
              desc: "Large values, privileged users and new joiners always make the cut",
            },
            {
              label: "Test each item",
              desc: "Record the result and every exception, with its root cause",
            },
            {
              label: "Project & expand",
              desc: "One deviation in a small sample triggers a bigger sample, not panic",
            },
          ],
        },
      },
      {
        heading: "Audit-ready as a habit, not a fire drill",
        body: [
          "The most expensive evidence is the evidence you scramble for. When an audit starts, organisations lose weeks of engineering and legal time reconstructing access reviews, policy approvals and vendor assessments that happened — somewhere — last year. Audit readiness is the practice of capturing evidence at the moment the control operates, then storing it where auditors can reach it without a formal request.",
          "That means automation wherever possible: scheduled exports from the identity provider, ticket records that carry the approval chain, and a shared evidence locker mapped to your control library. It also means culture — treating auditors as partners rather than police, giving them a single point of contact, a pre-agreed evidence calendar and a written request list up front.",
          "The business does not slow down when the routine is light and predictable. It slows down when 40 ad-hoc requests arrive in one week because nobody planned. Well-run teams spend hours per audit; poorly run teams spend days per manager, every single cycle.",
        ],
        bullets: [
          "Evidence calendar agreed before fieldwork opens",
          "Automate collection — exports beat manual screenshots",
          "One evidence coordinator, one written request list",
          "Feed audit feedback back into control design",
        ],
      },
    ],
    takeaways: [
      "Reliability ranks: system-generated, third-party, then human assertion.",
      "Sampling is a documented judgement — know your population and your rationale.",
      "Readiness is automation plus routine; the last-minute scramble is the real cost.",
    ],
    glossary: [
      {
        term: "Workpaper",
        definition: "The auditor's documented record of procedures, evidence and conclusions, sufficient for a stranger to reperform the test.",
      },
      {
        term: "Population",
        definition: "The complete set of items a test draws from, such as all access grants in a period.",
      },
      {
        term: "Attestation",
        definition: "A signed statement by a responsible person that a control was performed — evidence, but the least reliable kind on its own.",
      },
    ],
    checkpoint: {
      question:
        "Which item gives the strongest evidence that the quarterly access review actually happened?",
      options: [
        "An email from the IT manager confirming it was done",
        "A screenshot of one user's access profile",
        "The system export showing every reviewer, date and outcome for all accounts",
        "A CIO attestation that the process is effective",
      ],
      answerIndex: 2,
      explain:
        "A complete, system-generated export with reviewer identity, timestamps and outcomes is sufficient and reliable evidence. Emails, screenshots and attestations are assertions — supporting evidence, not proof of operation.",
    },
    published: true,
  },
  {
    id: "l5e3",
    levelId: "l5",
    week: 18,
    title: "When the Phone Rings: Incident Response Under Regulatory Clocks",
    summary:
      "Preparation through post-incident review — plus NIS2's 24-hour, 72-hour and one-month clocks, GDPR's 72-hour rule, and who is allowed to decide what at 03:00.",
    durationMin: 24,
    xp: 40,
    tags: ["Incident response", "Regulation"],
    objectives: [
      "Walk the incident lifecycle from preparation through post-incident review",
      "Apply NIS2 and GDPR reporting deadlines to a live incident timeline",
      "Assign decision rights across CISO, DPO, legal and communications in advance",
    ],
    content: [
      {
        heading: "The first hour decides the next month",
        icon: "Siren",
        body: [
          "Incident response starts long before anything breaks: a written plan, a severity taxonomy, an on-call rota, a named incident commander and pre-vetted retainers for forensics and counsel. Playbooks for the realistic scenarios — ransomware, business email compromise, data leak, DDoS — exist so nobody is designing strategy under pressure. Organisations that skip tabletop exercises discover their contact tree has four disconnected numbers during the actual crisis.",
          "Detection is the second half of preparation. Alerts from the SIEM or EDR, abuse mailboxes, help-desk reports and researcher disclosures all feed triage, where the job is to classify quickly: incident or noise, severity one or three, contain now or monitor. Keep crisis management — executive decisions about reputation, continuity and customers — distinct from technical incident response, because conflating them stalls both.",
        ],
        bullets: [
          "Severity matrix and escalation thresholds agreed in advance",
          "Incident commander role with authority to wake people up",
          "Retainers for forensics, legal and communications signed before you need them",
          "Tabletop at least annually — ransomware and data-exfiltration scenarios first",
        ],
        visual: {
          kind: "callout",
          tone: "warn",
          title: "Rehearse the boring parts",
          body: "A plan nobody has drilled is a document, not a capability. Walk the contact tree, time the escalation, and make the incident commander practise saying “you, now”. Teams that skip the tabletop meet their four dead phone numbers at 03:00.",
        },
      },
      {
        heading: "Contain, eradicate, recover — while the clock ticks",
        icon: "Timer",
        body: [
          "Containment stops the bleeding: isolate hosts, disable accounts, block indicators, or fail over. Eradication removes the cause — malware, persistence mechanisms, compromised credentials — and recovery restores service with heightened monitoring until confidence returns. Follow a recognised model such as NIST SP 800-61, and preserve evidence: image before you wipe, because destroyed forensic artefacts turn a manageable incident into an uninsurable one.",
          "Regulators do not wait for your recovery. Under NIS2 Article 23, an essential or important entity must send an early warning within 24 hours of becoming aware of a significant incident — even a simple yes/no on whether it looks malicious. A full notification follows within 72 hours with an initial assessment of severity, impact and indicators, and a final report within one month.",
          "GDPR runs its own clock: Article 33 requires notifying the supervisory authority within 72 hours of becoming aware of a personal data breach, and if you miss it, you must document the reasons for the delay. When the breach is likely to result in high risk to individuals, Article 34 adds a duty to tell affected people without undue delay. Two clocks, one incident — start both at detection, not when legal returns from holiday.",
        ],
        bullets: [
          "NIS2: early warning ≤ 24h, notification ≤ 72h, final report ≤ 1 month",
          "GDPR: authority notification ≤ 72h, plus data subjects when risk is high",
          "Document the awareness moment — that is when every clock starts",
          "Preserve evidence before remediation destroys it",
        ],
        visual: {
          kind: "timeline",
          title: "Two clocks, one incident",
          points: [
            {
              when: "T+0 — awareness",
              what: "Record the moment you became aware; every clock starts here, not at legal's return",
            },
            { when: "T+24h", what: "NIS2 early warning — yes or no on suspected malicious activity" },
            {
              when: "T+72h",
              what: "NIS2 notification with initial assessment; GDPR notification to the authority",
            },
            {
              when: "Without undue delay",
              what: "GDPR: tell affected people when the risk to their rights and freedoms is high",
            },
            { when: "T+1 month", what: "NIS2 final report — causes, impact and mitigation taken" },
          ],
        },
      },
      {
        heading: "Who decides what — and what we learn",
        body: [
          "Roles must be assigned before the pager goes off. The CISO owns technical decisions: containment, eradication and recovery, and the forensic investigation. The DPO owns the data protection assessment, the supervisory authority relationship and whether individuals must be notified. Legal advises on privilege, liability and contractual duties, while communications or PR owns every word that leaves the building — nobody else speaks to press, customers or staff.",
          "The incident commander coordinates and keeps the timeline; the executive team handles business decisions such as shutdown, ransom posture and customer restitution. Mixing these lines produces the classic disaster: an engineer tweeting details while legal is still scoping. Write the roles into the plan, then rehearse them in the tabletop until the handoffs are boring.",
          "The last phase is the one people skip: a blameless post-incident review. Reconstruct the timeline, ask why detection was slow or the blast radius was wide, convert every lesson into a backlog item with an owner, and update the playbook and risk register. The metric that matters is not how fast you closed the ticket — it is whether the same incident can happen the same way again.",
        ],
        bullets: [
          "CISO: technical containment and forensics",
          "DPO: GDPR assessment, authority and data-subject notification",
          "Legal: liability, privilege, contractual obligations",
          "PR / communications: the single voice outside the building",
        ],
        visual: {
          kind: "grid",
          title: "Who owns what at 03:00",
          cells: [
            {
              icon: "ShieldCheck",
              heading: "CISO",
              body: "Containment, eradication, recovery and the forensic investigation.",
            },
            {
              icon: "UserCog",
              heading: "DPO",
              body: "The data protection assessment, the authority, and telling affected people.",
            },
            {
              icon: "Scale",
              heading: "Legal",
              body: "Privilege, liability and contractual duties — advice, not announcements.",
            },
            {
              icon: "Megaphone",
              heading: "Communications",
              body: "The single voice to press, customers and staff. Nobody else speaks.",
            },
          ],
        },
      },
    ],
    takeaways: [
      "Prepare roles, playbooks and retainers now — 03:00 is the wrong time to improvise.",
      "NIS2 runs 24h / 72h / 1 month; GDPR runs 72h from awareness — start documenting at detection.",
      "A blameless post-incident review with owned actions is what closes the loop.",
    ],
    glossary: [
      {
        term: "Post-incident review",
        definition: "A blameless analysis of an incident's timeline and causes that produces owned improvements to controls and playbooks.",
      },
      {
        term: "Containment",
        definition: "Actions that limit an incident's spread — isolating systems, disabling accounts, blocking indicators — before eradication.",
      },
      {
        term: "DPO",
        definition: "Data Protection Officer — the GDPR role that advises on compliance, monitors performance and liaises with the supervisory authority.",
      },
    ],
    checkpoint: {
      question:
        "A NIS2 essential entity becomes aware of a significant incident at 09:00 on Monday. What is the deadline for the first regulatory contact?",
      options: [
        "09:00 Tuesday — early warning within 24 hours",
        "09:00 Thursday — notification within 72 hours",
        "Within one month — the final report",
        "Only when the investigation is complete",
      ],
      answerIndex: 0,
      explain:
        "NIS2 splits reporting into three stages: an early warning within 24 hours (including whether the incident is suspected to be malicious), a notification within 72 hours with an initial assessment, and a final report within one month.",
    },
    published: true,
  },
  {
    id: "l5e4",
    levelId: "l5",
    week: 18,
    title: "Third-Party Risk: Trust, Then Verify — Repeatedly",
    summary:
      "Tiering, due diligence, contractual safeguards that survive an incident, continuous monitoring, and why concentration and fourth-party risk quietly break programmes.",
    durationMin: 22,
    xp: 40,
    tags: ["Vendor risk", "Supply chain"],
    objectives: [
      "Tier suppliers by criticality and apply proportionate due diligence",
      "Specify contractual safeguards: DPAs, audit rights, SLAs and exit terms",
      "Detect concentration and fourth-party exposure and monitor vendors continuously",
    ],
    content: [
      {
        heading: "Not every supplier deserves the same scrutiny",
        icon: "Layers",
        body: [
          "Tiering is the discipline of spending your diligence effort where the blast radius is largest. Score vendors on data sensitivity, business criticality, substitutability and their own access to your environment: a payroll processor holding employee data is Tier 1, a marketing template vendor is Tier 3. DORA makes this concrete for financial entities by rating ICT third parties on how much a failure would affect operational resilience, continuity or financial stability.",
          "Due diligence then scales with the tier. Tier 1 means a full security questionnaire, current ISO 27001 certificate and SOC 2 report, penetration test summary, financial health, incident history and disclosed sub-processors; Tier 3 might be a short self-assessment and standard terms. The classic anti-patterns are a one-size-fits-all questionnaire that buries critical vendors in noise, and a single assessment at onboarding that nobody revisits for three years.",
        ],
        bullets: [
          "Tier by data, criticality and substitutability — document the criteria",
          "Tier 1: certificate + SOC 2 + questionnaire + sub-processor disclosure",
          "Refresh annually, and immediately on trigger events (breach, M&A, ownership change)",
          "Route exceptions through a risk-acceptance process with a named owner",
        ],
        visual: {
          kind: "matrix",
          title: "Diligence depth by tier",
          rows: ["Tier 1 — critical", "Tier 2 — significant", "Tier 3 — low"],
          cols: ["Evidence required", "Access & data", "Refresh"],
          cells: [
            [
              "ISO 27001 certificate + SOC 2 + full questionnaire + pen-test summary",
              "Personal or payment data, standing access to your environment",
              "Annual, plus immediately on any trigger event",
            ],
            [
              "Certificate or SOC 2 plus a shortened questionnaire",
              "Personal data, limited or time-boxed access",
              "Every two years, plus on trigger events",
            ],
            [
              "Self-assessment or the supplier's standard terms",
              "No sensitive data, no access to your systems",
              "At renewal, unless something changes",
            ],
          ],
        },
      },
      {
        heading: "Contracts are controls with a signature",
        body: [
          "A contract clause is only a control if it is specific, testable and tracked. A Data Processing Agreement under GDPR Article 28 is the baseline for any processor: processing instructions, confidentiality, security measures, sub-processor authorisation, breach notification timelines, and deletion or return of data at the end of the engagement. Add audit rights — the right to inspect, or to accept a current third-party report in lieu — plus security-specific SLAs with remedies, not just uptime percentages.",
          "Most teams sign with procurement and never look again, and the commitments drift into a PDF nobody opens. Treat contractual obligations like regulatory obligations: record them in the obligations register, assign owners, and test them — do they really notify you within 24 hours? Does the deletion certificate arrive when the contract ends? A clause that is never verified is a wish.",
        ],
        bullets: [
          "GDPR Article 28 DPA: instructions, sub-processors, breach notice, deletion",
          "Audit rights or report-in-lieu with a currency requirement",
          "Security SLA: patching and notification windows with financial remedies",
          "Exit terms: data return, certified deletion, transition assistance",
        ],
        visual: {
          kind: "quote",
          text: "If nobody has ever tested the clause, you don't have a control — you have a document.",
        },
      },
      {
        heading: "Monitor forever, and map the graph",
        icon: "Network",
        body: [
          "Annual PDF reviews are too slow for internet-speed risk. Continuous monitoring combines reassessment triggers with live signals: security rating services, vendor SOC feeds, certificate expiry watch, financial distress alerts and dark-web credential exposure for the accounts vendors hold in your systems. The goal is to learn about a vendor's problem before their marketing team emails you about it.",
          "Two structural risks get missed by almost every programme. Concentration risk appears when many relationships depend on one provider — several “independent” SaaS products running on the same cloud region, or three vendors sharing one managed security provider — so a single outage cascades across the portfolio. Fourth-party risk is the supplier's supply chain: your payroll SaaS depends on a sub-processor you never assessed and cannot terminate.",
          "Map your Tier 1 vendors onto one page and look for the clusters. Require sub-processor disclosure and contractual flow-down of your security terms, test “what if this vendor is down for 72 hours” as a scenario, and keep an exit plan for anything you could not replace in a month. Assurance only works when it follows the whole chain, not the first name on the contract.",
        ],
        bullets: [
          "One-page concentration map of Tier 1 vendors",
          "Scenario-test the top five for a 72-hour failure",
          "Require sub-processor lists and flow-down of your clauses",
          "Exit plan with data retrieval tested, not assumed",
        ],
      },
    ],
    takeaways: [
      "Tier first: scrutiny proportional to blast radius, refreshed on triggers.",
      "The contract is a control — register clauses, assign owners, test them.",
      "Assess once is a myth: monitor continuously and follow the chain to fourth parties.",
    ],
    glossary: [
      {
        term: "Fourth party",
        definition: "A vendor's own supplier (sub-processor) that handles your data or supports a service you rely on.",
      },
      {
        term: "Concentration risk",
        definition: "Exposure created by depending on a small number of shared providers, so one failure hits many relationships at once.",
      },
      {
        term: "DPA",
        definition: "Data Processing Agreement — the GDPR Article 28 contract that governs how a processor may handle personal data.",
      },
    ],
    checkpoint: {
      question:
        "During diligence you discover that your SaaS vendors, insurer and bank all route incident response through the same managed security provider. Which risk does this describe?",
      options: [
        "Obsolescence risk — the technology will age out",
        "Concentration risk — one provider's failure cascades across every relationship",
        "Compliance risk — GDPR forbids shared providers",
        "Reputational risk — auditors dislike outsourcing",
      ],
      answerIndex: 1,
      explain:
        "Shared dependencies mean a single provider failure or breach propagates across supposedly independent relationships. That is concentration risk (compounded here by fourth-party exposure), and it is managed by mapping clusters and scenario-testing them.",
    },
    published: true,
  },
  {
    id: "l5e5",
    levelId: "l5",
    week: 19,
    title: "Findings, Ratings and Reports That Actually Get Fixed",
    summary:
      "Severity scales that mean something, management responses you can believe, and the tracking discipline that stops the same finding coming back next year.",
    durationMin: 22,
    xp: 40,
    tags: ["Audit findings", "Remediation", "Reporting"],
    objectives: [
      "Apply a published severity scale consistently, with escalation rules tied to each level",
      "Test a management response for root cause, single ownership, dates and closure evidence",
      "Design a remediation tracker with ageing buckets and an overdue escalation ladder",
      "Judge the function on outcomes — repeat findings, closure quality, ageing — not activity",
    ],
    content: [
      {
        heading: "A rating scale is a promise, not a sticker",
        icon: "Scale",
        body: [
          "Severity ratings are the language of escalation, so they must be defined before fieldwork starts, in writing, and shared with the people who will receive them. Impact and likelihood set the level, but the rating really answers one question: what happens next — who is told, by when, and what gets forced to move. A scale only the audit team understands is a scoring system, not a management tool.",
          "Take the word auditors and regulators use hardest: material weakness. It signals a gap so serious that the people relying on the controls cannot rely on them at all — in financial-reporting terms, a reasonable possibility that a significant problem would go undetected. Outside formal reporting the phrase stays useful: it tells the room the answer is not “fix it when you can”. Your own scale needs the same anchor — critical findings reach the audit committee on a 30-day clock, high findings go to the steering group, medium and low stay with the process owner.",
        ],
        bullets: [
          "Publish the scale before fieldwork — ratings negotiated after testing always drift downward",
          "Anchor each level to consequence: regulatory breach, financial loss, control failure",
          "Tie every level to a named escalation path and a clock",
          "Downgrades only with written rationale from someone who did not write the finding",
        ],
        visual: {
          kind: "compare",
          title: "One report, four different conversations",
          columns: [
            {
              header: "Critical",
              tone: "flame",
              items: [
                "Exposure well beyond appetite or a regulatory breach",
                "The process cannot be relied on at all",
                "Audit committee, 30-day action clock",
                "Named executive owner, not a team",
              ],
            },
            {
              header: "High",
              tone: "gold",
              items: [
                "Material gap with real loss or deal potential",
                "Controls operating inconsistently",
                "Steering group reviews it monthly",
                "Owner at director level",
              ],
            },
            {
              header: "Medium",
              tone: "sky",
              items: [
                "Localised gap with compensating controls",
                "Improvement needed, risk contained",
                "Line management tracks it",
                "Due within the quarter",
              ],
            },
            {
              header: "Low",
              tone: "mint",
              items: [
                "Documentation or efficiency weakness",
                "No credible loss scenario",
                "Logged and trended, not chased",
                "Fix at the next process review",
              ],
            },
          ],
        },
      },
      {
        heading: "Symptoms, causes and responses you can believe",
        icon: "Wrench",
        body: [
          "The COO read the draft report over lunch and came back with four responses beginning “the team will be reminded”. That is symptom treatment. A missed quarterly access review is not caused by a forgetful reviewer; it is caused by a system with no enforced deadline, no backup reviewer and no consequence. Ask why the gap was possible, then why that was possible, and stop when the answer is a decision somebody actually made.",
          "Structure helps: every finding states condition, criteria, cause, consequence and recommendation in that order, so the reader sees the logic before the ask. The management response then carries four obligations — accept or dispute with evidence, name one accountable person rather than a department, attach a date the owner agreed to, and describe the change plus how it will be evidenced. A response with no capacity behind it is a diary entry.",
        ],
        bullets: [
          "One owner: a name, not “the platform team”",
          "A date agreed with the person who will do the work",
          "The change described, plus the proof that will close it",
          "Disputes welcome — with counter-evidence, not opinion",
        ],
        visual: {
          kind: "flow",
          title: "Anatomy of a finding that survives challenge",
          steps: [
            {
              label: "Condition",
              desc: "What is actually happening, evidenced — three of twelve systems had no Q2 review",
            },
            {
              label: "Criteria",
              desc: "What was required — policy clause, standard, regulation or contract",
            },
            {
              label: "Cause",
              desc: "Why it was possible — no enforced deadline, no backup owner",
            },
            {
              label: "Consequence",
              desc: "What it exposes — stale privileged access, audit and regulatory fallout",
            },
            {
              label: "Recommendation",
              desc: "The fix, sized and testable — system-enforced review with escalation",
            },
          ],
        },
      },
      {
        heading: "Tracking: owners, dates and the overdue ladder",
        body: [
          "A tracker is not a spreadsheet of statuses; it is a contract. Each item carries the finding, severity, owner, agreed action, due date, closure evidence and status inside an ageing bucket — 0–30, 31–60, 61–90, 90+. Report it monthly in the same format every month, because the moment the format changes people stop reading it. Closure means internal audit retested the control and saw fresh evidence, not that the owner ticked a box.",
          "The escalation ladder only works if it was agreed before anything went overdue. In this scenario the COO signed the rules in Q1: 30 days overdue escalates to the owner's director, 60 days to the steering group, 90 days to the audit committee with the ageing chart attached. That is why the red flags in month four read as the system speaking rather than an ambush — and the hostile conversation became “why did nobody act”, which is the correct conversation.",
        ],
        bullets: [
          "Ageing buckets reported the same way every month",
          "Escalation thresholds signed off while nothing is overdue",
          "Closure requires retest and fresh evidence",
          "Repeat findings flagged automatically and reported to the committee",
        ],
        visual: {
          kind: "timeline",
          title: "The overdue ladder, agreed in advance",
          points: [
            {
              when: "At issuance",
              what: "Owner, action, due date and closure evidence signed off",
            },
            {
              when: "Monthly",
              what: "Status update in the same format, with evidence of progress",
            },
            {
              when: "30 days overdue",
              what: "Escalation to the owner's director, new date agreed",
            },
            {
              when: "60 days overdue",
              what: "Steering group reviews; the risk is resourced or formally re-accepted",
            },
            {
              when: "90 days overdue",
              what: "Audit committee, ageing chart attached, repeat-finding flag raised",
            },
          ],
        },
      },
      {
        heading: "Measure the function like the business measures it",
        body: [
          "Activity metrics flatter everyone: audits completed, policies published, training delivered. Outcome metrics are ruder. Count repeat findings, median days from issuance to verified closure, the share of actions closed by their original date, and the ageing profile of what is left. When the same access-review finding appears in three consecutive cycles, no tally of audits delivered will convince a COO the function earns its cost — and he would be right.",
          "Work backwards from what the business feels: fewer findings each cycle on stable scope, higher pass rates in second-line testing, shorter external audit hours because your controls carry weight, and deals unblocked by evidence you hand over the same day. Target numbers give the programme teeth — repeat findings under ten per cent, median closure inside 75 days, nothing critical past its 30-day clock. Report those beside the activity count and let the trend do the arguing.",
        ],
        bullets: [
          "Repeat-finding rate by process — the single best verdict on the function",
          "Median days to verified closure, and share closed on the original date",
          "Ageing profile: anything past 90 days is a governance story",
          "External audit reliance and deal-cycle evidence requests as downstream proof",
        ],
        visual: {
          kind: "stats",
          title: "The four numbers a COO respects",
          items: [
            {
              value: "<10%",
              label: "repeat-finding rate — the verdict on whether fixes held",
              tone: "mint",
            },
            {
              value: "≤75 days",
              label: "median from finding to verified closure, not promised closure",
              tone: "sky",
            },
            {
              value: "0",
              label: "critical findings past their 30-day clock",
              tone: "flame",
            },
            {
              value: "14 → 6",
              label: "findings per cycle on stable scope — the trend that funds the function",
              tone: "gold",
            },
          ],
        },
      },
    ],
    takeaways: [
      "Define severity and its escalation path before fieldwork — a rating is a decision trigger, not a label.",
      "A believable response names one owner, one date and the evidence that closes it.",
      "Report ageing, retests and repeat findings monthly; outcomes earn the budget, not activity.",
    ],
    glossary: [
      {
        term: "Material weakness",
        definition:
          "A control gap serious enough that those relying on the controls cannot rely on them — the loudest signal a control environment can send.",
      },
      {
        term: "Root cause",
        definition:
          "The decision or design flaw that allowed a finding to occur, reached by asking why the gap was possible.",
      },
      {
        term: "Management response",
        definition:
          "The owner's formal reply to a finding: accepted or disputed, with the action, a named owner, a due date and closure evidence.",
      },
      {
        term: "Remediation ageing",
        definition:
          "How long an open finding has been outstanding, bucketed (0–30, 31–60 and so on) to drive escalation.",
      },
    ],
    checkpoint: {
      question:
        "The COO disputes a high finding: “We retrained the team in March — the reviewer simply forgot the Q2 review.” Which response should audit accept?",
      options: [
        "Close the finding — completed training counts as remediation",
        "Accept the dispute and downgrade the finding to low",
        "Require a quarter-end retest showing the review ran, with a system-enforced deadline and backup owner added",
        "Escalate immediately to the audit committee as a refusal to remediate",
      ],
      answerIndex: 2,
      explain:
        "Retraining treats the symptom — a person forgetting — while the cause is a process with no enforced deadline or fallback. Remediation is accepted only when a retest with fresh evidence shows the control now operates, so that option fixes the cause and closes on evidence.",
    },
    published: true,
  },
  {
    id: "l5e6",
    levelId: "l5",
    week: 20,
    title: "External Assurance: SOC 2, ISO 27001 and How Auditors Sample",
    summary:
      "Type I versus Type II windows, how certification bodies test your controls, what non-conformities really mean — and how to prepare a team without gaming the test.",
    durationMin: 24,
    xp: 40,
    tags: ["SOC 2", "ISO 27001", "Certification"],
    objectives: [
      "Distinguish a SOC 2 Type I from a Type II by what is tested and over which window",
      "Predict how an external auditor selects samples and handles deviations across a period",
      "Interpret major and minor non-conformities, observations and scope exclusions",
      "Plan the certification calendar and prepare evidence without backdating or window-stuffing",
    ],
    content: [
      {
        heading: "Point in time, or over a window",
        icon: "FileCheck",
        body: [
          "A SOC 2 report answers one of two questions. Type I asks whether your controls were suitably designed at a single date — a photograph of the control environment. Type II asks the harder question: did they actually operate, across a period — typically three to twelve months, with six to twelve the usual choice. Enterprise buyers increasingly treat Type II as the entry ticket, because anyone can look configured on one Monday morning.",
          "ISO 27001 certification works differently: it certifies a management system — scope, leadership, planning, support, operation, evaluation and improvement — against the standard's requirements, through a two-stage audit by a certification body. The certificate carries a scope statement, and scope is where organisations quietly cheat: three data centres listed, the messy subsidiary omitted. Read the scope before you celebrate, and remember the certificate says the system is sound, not that every control is perfect.",
        ],
        bullets: [
          "Type I: design at a point in time — fast, and silent about operation",
          "Type II: operating effectiveness across a chosen window; exceptions appear in the report",
          "ISO 27001: a certified management system, with the scope printed on the certificate",
          "A Type II with a couple of exceptions is normal; a pattern of them is a sales problem",
        ],
        visual: {
          kind: "compare",
          title: "Two reports, two questions",
          columns: [
            {
              header: "SOC 2 Type I",
              tone: "sky",
              items: [
                "Design at one date",
                "Configuration and intent",
                "Issued quickly, often first",
                "Evidences nothing about day-to-day operation",
              ],
            },
            {
              header: "SOC 2 Type II",
              tone: "grape",
              items: [
                "Operation across a chosen window",
                "Samples taken throughout the period",
                "Exceptions disclosed against each control",
                "The report enterprise buyers ask for",
              ],
            },
          ],
        },
      },
      {
        heading: "How auditors sample — and how to prepare honestly",
        icon: "Search",
        body: [
          "External auditors work exactly as you do, only with a deadline: they define the population — every access review, change ticket and backup run inside the window — risk-rank the controls, then select samples across the period rather than from the convenient end. Low-risk controls get a light touch; anything touching privileged access or financial data gets density. One exception does not sink a report; it gets documented, and if exceptions cluster the sample expands and the conclusion hardens.",
          "Take a SaaS company's first Type II: the window opens in July, and by September someone notices the access reviews for July and August never ran. That is an exception in the report, disclosed with cause, remediation and retest date — not a rounding error. Preparing means running your own sample in month two, freezing the evidence routine and closing known gaps early. It does not mean approving 400 tickets in the final week: auditors read timestamps, and clustered activity is itself a finding.",
        ],
        bullets: [
          "Define populations from systems of record before the window opens",
          "Run a mock sample mid-window and fix what it exposes",
          "Timestamps tell the truth — backdated or clustered activity gets flagged",
          "Log known exceptions yourself, with cause, fix and retest date",
        ],
        visual: {
          kind: "flow",
          title: "The external auditor's test, step by step",
          steps: [
            {
              label: "Population",
              desc: "Every instance of the control inside the window, pulled from source systems",
            },
            {
              label: "Risk ranking",
              desc: "Testing density scaled to what the control actually protects",
            },
            {
              label: "Selection",
              desc: "Samples spread across the period, including the inconvenient months",
            },
            {
              label: "Operating test",
              desc: "Did it run, by the right person, with the right evidence — every time",
            },
            {
              label: "Exception",
              desc: "Any miss is documented, explained, and may widen the sample",
            },
          ],
        },
      },
      {
        heading: "Reading the verdict: majors, minors and observations",
        body: [
          "Certification and audit reports grade their disappointments. In ISO terms a major non-conformity means a requirement of the management system is not met — systematically, not by accident — and certification stops until it is fixed and verified. A minor non-conformity is an isolated lapse that leaves the system intact. An observation is not a breach at all; it is advice. Confusing the three is how teams panic over a remark and shrug at a structural hole.",
          "In a SOC 2 report the equivalent is an exception against a control, alongside management's response — and careful readers also check scope limitations, the complementary user entity controls you must operate yourself, and any subservice organisations carved out of the opinion. None of that is a surprise if you lived in the evidence. The organisations that get hurt meet their auditor for the first time at the closing meeting.",
        ],
        bullets: [
          "Major: a systemic requirement failure — certification stops until it closes",
          "Minor: an isolated lapse — fix and prove it before surveillance",
          "Observation: advice, not a breach — record it and decide deliberately",
          "Scope exclusions and carve-outs say as much as the opinion does",
        ],
        visual: {
          kind: "grid",
          title: "Four verdicts, four responses",
          cells: [
            {
              icon: "AlertTriangle",
              heading: "Major non-conformity",
              body: "Systemic requirement failure. Certification withheld until root cause, fix and verification are proven.",
            },
            {
              icon: "Flag",
              heading: "Minor non-conformity",
              body: "Isolated lapse. Correct it before the surveillance audit and evidence the fix.",
            },
            {
              icon: "MessageSquare",
              heading: "Observation",
              body: "Improvement advice, not a breach. Log it, then accept or decline with rationale.",
            },
            {
              icon: "FileText",
              heading: "Scope exclusion",
              body: "What the certificate or opinion does not cover. Read it before quoting the result.",
            },
          ],
        },
      },
      {
        heading: "Impartiality and the certification calendar",
        body: [
          "Independence rules exist because a certification body that sells you advice cannot credibly judge you. The line is blunt: whoever designs and builds your management system cannot then certify it, and auditors may not audit their own recent work. A consultancy offering to implement your ISMS and then “help” through the certification audit is selling a conflict; treat any blur between building and judging as a red flag and check who is accredited to do what.",
          "Plan the calendar like a programme, because it runs for years: readiness and Stage 1, then Stage 2 and the certification decision, then surveillance audits roughly annually, with recertification every three years. Book the body months ahead, assume a non-conformity or two in year one, and leave buffer between Stage 2 and the customer deadline you are chasing. The rule that prepares teams best is simple — everything an auditor might request already exists, dated when it actually happened.",
        ],
        bullets: [
          "Stage 1 → Stage 2 → annual surveillance → three-year recertification",
          "The body certifies; consultants prepare — never both for the same client",
          "Book months ahead and budget time to close non-conformities",
          "Evidence exists before they ask, carrying the dates it actually happened",
        ],
        visual: {
          kind: "timeline",
          title: "The certification road, from kickoff to renewal",
          points: [
            {
              when: "Months 0–2",
              what: "Scope, gap assessment, documentation, readiness review (Stage 1)",
            },
            {
              when: "Months 2–4",
              what: "Stage 2 implementation audit and the certification decision",
            },
            {
              when: "Month 12",
              what: "First surveillance audit — minor findings closed and verified",
            },
            {
              when: "Month 24",
              what: "Second surveillance; system and scope changes reviewed",
            },
            {
              when: "Month 36",
              what: "Recertification audit — the cycle is re-earned, not assumed",
            },
          ],
        },
      },
    ],
    takeaways: [
      "Type II is operation over a window; Type I is design on a date — know which one the customer is really asking for.",
      "External auditors sample across the period; clustered timestamps are their favourite tell.",
      "Majors block, minors fix, observations advise — and the certifying body must stay independent of the builder.",
      "Build the calendar years ahead; evidence that exists before the request is the only honest preparation.",
    ],
    glossary: [
      {
        term: "SOC 2 Type II",
        definition:
          "An independent report on whether controls operated effectively over a defined period, with exceptions disclosed.",
      },
      {
        term: "Operating effectiveness",
        definition:
          "Evidence that a control performed as designed, consistently, across the period under test.",
      },
      {
        term: "Non-conformity",
        definition:
          "A formal failure to meet a requirement — major when systemic, minor when an isolated lapse.",
      },
      {
        term: "Surveillance audit",
        definition:
          "The periodic check between certification cycles that keeps a certificate valid.",
      },
    ],
    checkpoint: {
      question:
        "Your first SOC 2 Type II covers January to June. Testing finds the quarterly access review never ran in March. What is the accurate conclusion?",
      options: [
        "The audit failed — no report will be issued",
        "A Type II exception: the control did not operate for part of the window, disclosed with management's response",
        "A major non-conformity — certification must be withdrawn",
        "Nothing material, because the control worked in the other months",
      ],
      answerIndex: 1,
      explain:
        "Type II reports are issued with exceptions; each one records that the control did not operate as designed for part of the window, alongside cause and remediation. It is not a failed audit — that framing confuses a report with certification — and “worked most months” is precisely what the exception quantifies.",
    },
    published: true,
  },
];
