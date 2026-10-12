import type { MiniGame } from "../types";

/**
 * GRCHub mini-games — 12 mini-games, two per level.
 * 60 XP per win; configs follow the discriminated `GameConfig` union.
 */
export const GAMES: MiniGame[] = [
  {
    id: "g-l1-1",
    levelId: "l1",
    title: "Framework Face-Off",
    summary:
      "Pair six core GRC instruments with what each one actually is, so you stop confusing laws, standards and attestations.",
    xp: 60,
    config: {
      kind: "match",
      pairs: [
        {
          left: "ISO/IEC 27001",
          right: "Certifiable standard for an information security management system",
        },
        {
          left: "GDPR",
          right: "EU law on personal data, enforced by national supervisory authorities",
        },
        {
          left: "NIST Cybersecurity Framework 2.0",
          right:
            "Voluntary framework organised around govern, identify, protect, detect, respond and recover",
        },
        {
          left: "SOC 2",
          right: "Independent attestation report on trust services criteria, common in SaaS procurement",
        },
        {
          left: "NIS2 Directive",
          right:
            "EU law imposing cybersecurity risk-management duties and 24h/72h incident reporting on essential and important entities",
        },
        {
          left: "ISO 31000",
          right: "Principles and guidelines for risk management that apply to any organisation or domain",
        },
      ],
    },
  },
  {
    id: "g-l1-2",
    levelId: "l1",
    title: "Governance, Risk or Compliance?",
    summary:
      "Sort nine everyday GRC activities into the governance, risk or compliance bucket — the vocabulary the whole programme rests on.",
    xp: 60,
    config: {
      kind: "sort",
      prompt: "Drop each activity into the bucket that matches what it is fundamentally about.",
      buckets: ["Governance", "Risk", "Compliance"],
      items: [
        { label: "The board approves the three-lines structure and names accountable executives", bucket: "Governance" },
        { label: "The audit committee challenges whether oversight and ethics are actually working", bucket: "Governance" },
        { label: "Leadership sets the code of conduct and the tone from the top", bucket: "Governance" },
        { label: "Analysts score the likelihood and impact of a cloud outage and choose a treatment", bucket: "Risk" },
        { label: "A workshop maps the scenarios that could derail a new payment product launch", bucket: "Risk" },
        { label: "Finance models annualised cyber-loss estimates to size the insurance cover", bucket: "Risk" },
        { label: "A team tracks a new data-protection rule and updates the obligation register", bucket: "Compliance" },
        { label: "Legal checks the privacy notice wording required before a product ships", bucket: "Compliance" },
        { label: "Auditors sample change tickets to verify a regulatory deadline was met", bucket: "Compliance" },
      ],
    },
  },
  {
    id: "g-l2-1",
    levelId: "l2",
    title: "Heat Seekers",
    summary:
      "Place six named risks on the 5×5 heat map at the likelihood and impact their scenarios justify.",
    xp: 60,
    config: {
      kind: "matrix",
      prompt:
        "Drag each risk onto the square where it belongs — score what you would defend in a risk committee, not what looks tidy.",
      risks: [
        { name: "Ransomware encrypts the production platform", likelihood: 4, impact: 5 },
        { name: "Customer data exposed by a misconfigured storage bucket", likelihood: 3, impact: 5 },
        { name: "Key SaaS supplier suffers a 48-hour outage", likelihood: 3, impact: 4 },
        { name: "Critical vulnerability left unpatched beyond the 14-day SLA", likelihood: 4, impact: 3 },
        { name: "Departed employee keeps active system access", likelihood: 3, impact: 3 },
        { name: "Regulator fines the company for late breach notification", likelihood: 2, impact: 4 },
      ],
    },
  },
  {
    id: "g-l2-2",
    levelId: "l2",
    title: "Order of Operations",
    summary:
      "Put the six steps of the risk-management cycle back into the order a working programme runs them.",
    xp: 60,
    config: {
      kind: "sequence",
      prompt: "Arrange the six steps in the order GRCHub teaches the risk-management cycle.",
      items: [
        "Identify risks",
        "Analyse likelihood and impact",
        "Evaluate against criteria and appetite",
        "Treat — avoid, mitigate, transfer or accept",
        "Monitor and review",
        "Communicate and consult stakeholders",
      ],
    },
  },
  {
    id: "g-l3-1",
    levelId: "l3",
    title: "Red Flag, Green Light",
    summary:
      "Judge seven real-world statements about personal data and security obligations as compliant or risky — and say why.",
    xp: 60,
    config: {
      kind: "spot",
      prompt: "One line at a time: is this compliant practice, or a risky one waiting to be reported?",
      statements: [
        {
          text: "To open an account, customers tick a single box that accepts the privacy notice, product marketing and partner offers together.",
          verdict: "risky",
          why: "Consent must be specific and granular; bundled take-it-or-leave-it opt-ins are not freely given under GDPR Art. 4(11) and Art. 7.",
        },
        {
          text: "Patient records are encrypted at rest with AES-256, and support staff can only open the files of customers they are assigned to.",
          verdict: "compliant",
          why: "Art. 32(1) appropriate technical measures — encryption plus need-to-know access directly answers the confidentiality and access-control duties.",
        },
        {
          text: "The analytics team left a customer export on a storage bucket that anyone with the link can read.",
          verdict: "risky",
          why: "Publicly readable storage breaches Art. 5(1)(f) and Art. 32 — confidentiality has to be enforced by design, not by the secrecy of a link.",
        },
        {
          text: "A breach is contained at 09:00 and the supervisory authority is notified 71 hours after the company became aware of it, with the reason for the delay documented.",
          verdict: "compliant",
          why: "Art. 33 allows 72 hours from awareness; notifying just inside the deadline with documented reasons is exactly how the rule is meant to work.",
        },
        {
          text: "Support agents keep a shared spreadsheet of customer passwords in plain text so they can log in on the customer's behalf.",
          verdict: "risky",
          why: "Plaintext, shareable credentials defeat Art. 32 and Art. 5(1)(f) — staff should never be able to read a user's password.",
        },
        {
          text: "The privacy notice promises “we never share your data” while an advertising partner receives pseudonymised identifiers under standard contractual clauses.",
          verdict: "risky",
          why: "Transparency under Arts. 12–14 requires accurate, specific information; a false absolute promise breaches lawfulness, fairness and transparency.",
        },
        {
          text: "Every new joiner signs a confidentiality agreement and completes data-protection training before receiving system access.",
          verdict: "compliant",
          why: "Art. 29 limits processing to documented instructions and Art. 32(4) requires staff to follow them — NDA plus training is the organisational measure auditors expect.",
        },
      ],
    },
  },
  {
    id: "g-l3-2",
    levelId: "l3",
    title: "Obligation Blitz",
    summary:
      "A 20-second-per-question blitz on lawful bases, transfer safeguards, AI risk tiers and the duties that land on your register.",
    xp: 60,
    config: {
      kind: "blitz",
      questionIds: ["q3-1", "q3-4", "q3-6", "q3-7", "q3-8", "q3-10", "q3-11", "q3-12"],
      secondsPerQuestion: 20,
    },
  },
  {
    id: "g-l4-1",
    levelId: "l4",
    title: "Control Triage",
    summary: "Sort nine controls into preventive, detective and corrective buckets by their primary purpose.",
    xp: 60,
    config: {
      kind: "sort",
      prompt: "Drop every control into the bucket that matches what it is actually for.",
      buckets: ["Preventive", "Detective", "Corrective"],
      items: [
        { label: "Multi-factor authentication on all privileged accounts", bucket: "Preventive" },
        { label: "Separation of duties in the payment approval workflow", bucket: "Preventive" },
        { label: "Web filtering that blocks known-malicious domains", bucket: "Preventive" },
        { label: "Daily review of privileged-account audit logs", bucket: "Detective" },
        { label: "Quarterly vulnerability scans of production servers", bucket: "Detective" },
        { label: "Automated alerts on unusual bulk data downloads", bucket: "Detective" },
        { label: "Isolating a compromised host via the ransomware playbook", bucket: "Corrective" },
        { label: "Restoring service from verified backups after encryption", bucket: "Corrective" },
        { label: "Root-cause analysis and corrective actions after every major incident", bucket: "Corrective" },
      ],
    },
  },
  {
    id: "g-l4-2",
    levelId: "l4",
    title: "Technique vs Evidence",
    summary:
      "Pair six control-testing techniques with what each one actually proves — so you stop concluding on interviews alone.",
    xp: 60,
    config: {
      kind: "match",
      pairs: [
        {
          left: "Inquiry of the control owner",
          right: "Gathers context and how the process is meant to run — never sufficient alone without corroboration",
        },
        {
          left: "Inspection of records",
          right: "Examines retained artefacts — approvals, tickets, signed reports — to confirm the control left a trace",
        },
        {
          left: "Observation",
          right: "Witnesses the control being performed in real time, such as watching a segregation-of-duties check in action",
        },
        {
          left: "Reperformance",
          right: "Independently repeats the control step and compares results — the strongest form of direct evidence",
        },
        {
          left: "Data analytics over a full population",
          right: "Tests 100% of items for a rule breach instead of sampling, exposing the exceptions a sample would miss",
        },
        {
          left: "Walkthrough of one transaction",
          right: "Traces a single item end-to-end to validate that the control is designed to catch the risk at the right point",
        },
      ],
    },
  },
  {
    id: "g-l5-1",
    levelId: "l5",
    title: "Response Runway",
    summary: "Put the six incident-response phases in the order a mature team executes them under pressure.",
    xp: 60,
    config: {
      kind: "sequence",
      prompt: "Arrange the phases in the order they happen during a real incident.",
      items: [
        "Preparation",
        "Detection and triage",
        "Containment",
        "Eradication",
        "Recovery",
        "Post-incident review",
      ],
    },
  },
  {
    id: "g-l5-2",
    levelId: "l5",
    title: "Evidence or Not?",
    summary:
      "Judge seven audit-evidence and third-party scenarios as defensible practice or an assurance gap waiting to surface in the report.",
    xp: 60,
    config: {
      kind: "spot",
      prompt: "Compliant or risky? Decide fast — then check your reasoning against the auditor's.",
      statements: [
        {
          text: "The tester screenshots one access list, crops out the system header and timestamp, and files it as evidence that the quarterly review ran.",
          verdict: "risky",
          why: "Without system context, date and scope the evidence cannot be reperformed — auditors will treat the control as untested, not tested badly.",
        },
        {
          text: "For a control running daily, the tester pulls a random sample of 40 items from a full-year system export and documents the exceptions found.",
          verdict: "compliant",
          why: "Population-based random sampling with documented exceptions is standard audit practice and supports a conclusion over the whole period.",
        },
        {
          text: "The vendor's SOC 2 report covers January to December, but the contract started in March and the buyer skips reading the auditor's scope letter.",
          verdict: "risky",
          why: "The gap period and any carve-outs in the scope letter leave intervals where nothing is assured — relying on the report blind inherits that gap.",
        },
        {
          text: "A critical supplier refuses audit rights, so the buyer negotiates a contractual right to the vendor's own annual penetration test summary and reviews it each year.",
          verdict: "compliant",
          why: "Where on-site audits are impossible, contracted access to independent test results plus annual review is proportionate ongoing assurance.",
        },
        {
          text: "During fieldwork the auditor asks management to explain a control, then concludes it operated effectively for the year purely on those answers.",
          verdict: "risky",
          why: "Inquiry alone proves nothing about operation — testing standards require corroboration through inspection, observation or reperformance.",
        },
        {
          text: "A failed control is logged as an issue with a named owner, a due date, and closure only after an independent retest confirms the fix works.",
          verdict: "compliant",
          why: "Owner, deadline and independent revalidation is the remediation loop auditors look for; self-closed or untracked findings are the classic audit repeat.",
        },
        {
          text: "The audit team testing last year's access reviews had helped design those same reviews three months before fieldwork began.",
          verdict: "risky",
          why: "Testing your own prior work is a self-review threat to independence — the engagement should be reassigned or independently reviewed.",
        },
      ],
    },
  },
  {
    id: "g-l6-1",
    levelId: "l6",
    title: "Metric to Motion",
    summary: "Match six board-level GRC metrics to the decision each one is supposed to unlock.",
    xp: 60,
    config: {
      kind: "match",
      pairs: [
        {
          left: "Residual risk vs. approved appetite by domain",
          right: "Whether to accept, escalate or fund treatment for a domain sitting outside appetite",
        },
        {
          left: "Critical controls tested and passing",
          right: "Whether the board can rely on the reported risk picture this quarter",
        },
        {
          left: "High-severity audit findings past their due date",
          right: "Whether to hold named owners accountable or re-baseline the remediation dates",
        },
        {
          left: "KRIs sitting in red this quarter",
          right: "Whether to activate a pre-agreed treatment plan before the threshold is crossed again",
        },
        {
          left: "Regulatory obligations falling due in the next two quarters",
          right: "Whether to re-sequence the roadmap or add compliance capacity now",
        },
        {
          left: "GRC programme spend against plan",
          right: "Whether to release the next tranche of funding or descope lower-value initiatives",
        },
      ],
    },
  },
  {
    id: "g-l6-2",
    levelId: "l6",
    title: "Executive Blitz",
    summary:
      "A 20-second-per-question blitz on board metrics, roadmapping and the calls a GRC leader has to make fast.",
    xp: 60,
    config: {
      kind: "blitz",
      questionIds: ["q6-1", "q6-2", "q6-3", "q6-4", "q6-5", "q6-6"],
      secondsPerQuestion: 20,
    },
  },
];
