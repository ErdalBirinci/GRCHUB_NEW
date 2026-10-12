import type { Quiz, QuizQuestion } from "../types";

/* ============================================================
   GRCHub quiz bank — 72 scenario-driven questions
   12 questions per level, wired into 6 checkpoint quizzes.
   ============================================================ */

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  /* ---------------- Level 1 — GRC Foundations ---------------- */
  {
    id: "q1-1",
    levelId: "l1",
    topic: "Instrument Types",
    difficulty: "easy",
    prompt:
      "A regulator fines a bank for failing to protect personal data, while a customer separately demands a certificate proving ISO 27001 conformance. Which instrument is the legally binding one enforced by the state?",
    options: [
      "The NIST Cybersecurity Framework",
      "A SOC 2 Type II report",
      "ISO 27001 certification",
      "The GDPR data protection regulation",
    ],
    answerIndex: 3,
    explain:
      "GDPR is a regulation enforceable by public authorities with fines, whereas ISO 27001 is a voluntary standard (often made mandatory by contract), NIST CSF a voluntary framework and SOC 2 an attestation — none of them is enforced by the state.",
  },
  {
    id: "q1-2",
    levelId: "l1",
    topic: "KRI vs KPI",
    difficulty: "easy",
    prompt:
      "A monthly dashboard shows “percentage of servers missing critical patches: 11%, up from 4%”. Leadership asks what kind of indicator this is.",
    options: [
      "An SLA breach against a service provider",
      "A compliance finding awaiting remediation",
      "A KRI signalling rising risk exposure",
      "A KPI measuring control testing performance",
    ],
    answerIndex: 2,
    explain:
      "It is forward-looking and shows exposure changing over time — the definition of a KRI; a KPI would measure programme performance such as the percentage of controls tested on schedule.",
  },
  {
    id: "q1-3",
    levelId: "l1",
    topic: "Three Lines Model",
    difficulty: "easy",
    prompt:
      "In a retailer, store operations staff run daily till reconciliations and internal audit independently tests whether they do so. Which statement is correct?",
    options: [
      "Operations are first line; internal audit is third line",
      "Operations are second line; internal audit is first line",
      "Both are first line because both touch the same process",
      "Operations are third line; internal audit is second line",
    ],
    answerIndex: 0,
    explain:
      "First line owns and operates controls in day-to-day processes, while internal audit provides independent third-line assurance; putting audit in second line (or operations in second line) destroys the independence the model relies on.",
  },
  {
    id: "q1-4",
    levelId: "l1",
    topic: "SOC 2 Reports",
    difficulty: "medium",
    prompt:
      "A SaaS buyer asks for proof that your access controls were not only designed well but actually operated effectively across the last twelve months. What should you provide?",
    options: [
      "A SOC 2 Type I report",
      "An ISO 27001 certificate",
      "A SOC 2 Type II report",
      "The results of an annual penetration test",
    ],
    answerIndex: 2,
    explain:
      "Type II covers design AND operating effectiveness over a period of time; Type I only assesses design at a point in time, and neither a certificate nor a pen test shows controls working month to month.",
  },
  {
    id: "q1-5",
    levelId: "l1",
    topic: "Risk Vocabulary",
    difficulty: "medium",
    prompt:
      "Ransomware crews exploit an unpatched VPN appliance to encrypt customer records, and the company loses revenue and draws regulator enquiries. Which element is the vulnerability?",
    options: [
      "The ransomware crew",
      "The unpatched VPN appliance",
      "The encryption of customer records",
      "The lost revenue and regulator enquiries",
    ],
    answerIndex: 1,
    explain:
      "The vulnerability is the weakness that can be exploited — the unpatched appliance; the crew is the threat, the encryption is the risk event and the lost revenue is the effect on objectives.",
  },
  {
    id: "q1-6",
    levelId: "l1",
    topic: "NIST CSF Functions",
    difficulty: "medium",
    prompt:
      "A CISO updates the programme to NIST CSF 2.0 and must add the function that did not exist in CSF 1.1. Which is it?",
    options: ["Protect", "Detect", "Recover", "Govern"],
    answerIndex: 3,
    explain:
      "CSF 2.0 introduced Govern alongside Identify, Protect, Detect, Respond and Recover to place governance at the centre; Protect, Detect and Recover all existed in version 1.1.",
  },
  {
    id: "q1-7",
    levelId: "l1",
    topic: "COSO Framework",
    difficulty: "medium",
    prompt:
      "A CFO must select the reference framework supporting the company’s assertion on internal control over financial reporting for a SOX audit. Which does she need?",
    options: [
      "COSO Internal Control–Integrated Framework (2013)",
      "ISO 31000:2018",
      "COBIT 2019",
      "NIST SP 800-53",
    ],
    answerIndex: 0,
    explain:
      "COSO 2013 is the accepted reference for internal control over financial reporting in US-listed entities; ISO 31000 covers risk principles, COBIT governs enterprise IT and NIST 800-53 is a security control catalogue.",
  },
  {
    id: "q1-8",
    levelId: "l1",
    topic: "Control Harmonisation",
    difficulty: "hard",
    prompt:
      "Your organisation maintains four near-identical access-review controls — one each for ISO 27001, NIST, SOC 2 and GDPR — tested separately every year with almost the same evidence. What is the best move?",
    options: [
      "Retain all four controls, because each framework must be audited independently",
      "Keep only the strictest framework’s version and drop the others",
      "Automate evidence collection but leave the four control definitions untouched",
      "Build one canonical access-review control mapped to all four obligation sets, tested once with the evidence reused",
    ],
    answerIndex: 3,
    explain:
      "Mapping one tested control to every obligation preserves traceability while cutting duplicated audit effort — control once, evidence everywhere; keeping four versions multiplies cost with no extra assurance, and simply dropping mappings breaks the link to obligations.",
  },
  {
    id: "q1-9",
    levelId: "l1",
    topic: "Instrument Selection",
    difficulty: "hard",
    prompt:
      "A European fintech must (a) prove to enterprise customers that its controls worked over the past year and (b) hold a certificate against a certifiable information security management system. Which combination meets both needs?",
    options: [
      "SOC 2 Type I plus a NIST CSF alignment statement",
      "SOC 2 Type II plus ISO 27001 certification",
      "An ISO 27001 certificate plus a penetration test report",
      "SOC 2 Type II plus COSO ERM adoption",
    ],
    answerIndex: 1,
    explain:
      "SOC 2 Type II is the period-based attestation enterprise buyers expect and ISO 27001 is the certifiable management-system standard; Type I is only a point-in-time design check, a pen test proves nothing about year-round operation, and COSO ERM is not certifiable.",
  },
  {
    id: "q1-10",
    levelId: "l1",
    topic: "Security Objectives",
    difficulty: "easy",
    prompt:
      "Ransomware encrypts a hospital's patient-scheduling system. No data leaves the network, and nothing is altered — but appointments cannot be viewed or booked for three days. Which security objective is primarily harmed?",
    options: [
      "Confidentiality",
      "Integrity",
      "Authenticity",
      "Availability",
    ],
    answerIndex: 3,
    explain:
      "Availability means authorised users can access information and systems when needed; an encryption outage denies access without leaking or altering data, so confidentiality and integrity remain intact.",
  },
  {
    id: "q1-11",
    levelId: "l1",
    topic: "ISMS Scoping",
    difficulty: "medium",
    prompt:
      "A startup begins ISO 27001 work and asks what determines which parts of the company the certification will cover. What is the correct answer?",
    options: [
      "Every subsidiary automatically, wherever it is located",
      "The scope statement: the boundaries and assets within them that the management system governs, justified against the business context",
      "Only the IT department, since security is a technical matter",
      "Whichever assets the certification body selects on audit day",
    ],
    answerIndex: 1,
    explain:
      "ISO 27001 requires a defined scope tied to the organisation's business context and interested parties; picking IT alone or letting the auditor decide ignores that the scope must reflect where information security risks actually sit.",
  },
  {
    id: "q1-12",
    levelId: "l1",
    topic: "Frameworks vs Controls Catalogues",
    difficulty: "hard",
    prompt:
      "A team claims NIST SP 800-53, ISO 27001 and the CIS Controls are interchangeable because 'they all list security controls'. What is the key distinction they have missed?",
    options: [
      "800-53 and CIS are control catalogues you select from, while ISO 27001 is a certifiable management-system standard whose Annex A catalogues sit inside a broader system of clauses, risk treatment and continual improvement",
      "The three documents are in fact identical in structure and only differ in branding",
      "ISO 27001 is a control catalogue, while NIST and CIS are management-system standards",
      "CIS Controls are legally binding in the EU, unlike the other two",
    ],
    answerIndex: 0,
    explain:
      "ISO 27001 specifies management-system requirements — context, leadership, risk treatment, certification — with Annex A as one input, whereas SP 800-53 and CIS are selectable control catalogues; none of them is EU law, so the legal-binding claim is also wrong.",
  },

  /* ---------------- Level 2 — Risk Management ---------------- */
  {
    id: "q2-1",
    levelId: "l2",
    topic: "Risk Statements",
    difficulty: "easy",
    prompt: "Which entry in a risk register is properly written?",
    options: [
      "Cyber risk in the IT department",
      "Password policy weakness",
      "Because unpatched internet-facing servers exist, ransomware may encrypt customer data, resulting in service outage and a regulatory breach",
      "IT department — high",
    ],
    answerIndex: 2,
    explain:
      "Only the cause → event → effect structure makes treatments obvious — patch the cause, detect the event, mitigate the effect; bare category labels give an owner nothing to act on.",
  },
  {
    id: "q2-2",
    levelId: "l2",
    topic: "Appetite vs Tolerance",
    difficulty: "easy",
    prompt:
      "A board states: “We will accept higher operational risk to ship features faster, but no personal data may ever appear in unencrypted application logs.” What is the second sentence?",
    options: ["Risk appetite", "Risk tolerance", "A risk treatment", "Residual risk"],
    answerIndex: 1,
    explain:
      "Tolerance is the measurable, no-exception boundary around an objective, while the first sentence expresses the qualitative willingness to take risk — appetite.",
  },
  {
    id: "q2-3",
    levelId: "l2",
    topic: "Risk Treatment",
    difficulty: "easy",
    prompt:
      "A logistics company buys a policy that reimburses losses if a supplier’s warehouse fire disrupts deliveries. Which treatment is this?",
    options: ["Reduce", "Transfer", "Accept", "Avoid"],
    answerIndex: 1,
    explain:
      "Insurance shifts the financial consequence to a third party, which is transfer; avoid would mean dropping the supplier relationship and reduce would mean adding controls such as fire suppression.",
  },
  {
    id: "q2-4",
    levelId: "l2",
    topic: "Scoring Biases",
    difficulty: "medium",
    prompt:
      "During annual re-scoring, every risk keeps exactly last year’s likelihood score even though two major incidents occurred since and a new control was deployed. Which bias dominates?",
    options: ["Optimism bias", "Availability bias", "Herding", "Anchoring"],
    answerIndex: 3,
    explain:
      "Anchoring is sticking to a prior value — here last year’s score; availability would overweight the recent incidents and push scores up, and herding would appear only in group workshops.",
  },
  {
    id: "q2-5",
    levelId: "l2",
    topic: "KRI Design",
    difficulty: "medium",
    prompt:
      "A risk report lists 80 metrics with no thresholds and no defined responses. A reviewer says “these are not KRIs”. What is missing?",
    options: [
      "A quarterly rather than monthly reporting cadence",
      "Financial values for every metric",
      "More metrics",
      "Thresholds and the action each threshold triggers",
    ],
    answerIndex: 3,
    explain:
      "A KRI needs a current value, a threshold and a defined response; without thresholds and actions these are just metrics, and adding more of them makes the report worse, not better.",
  },
  {
    id: "q2-6",
    levelId: "l2",
    topic: "Risk Ownership",
    difficulty: "medium",
    prompt:
      "A register records the owner of payment fraud risk as “Ayşe” and nothing else. What is the primary weakness?",
    options: [
      "The risk has been scored incorrectly",
      "Ownership should sit with the second line",
      "Ownership is tied to a person rather than an accountable role, so a reorganisation creates a silent gap",
      "Individual names are prohibited in risk registers",
    ],
    answerIndex: 2,
    explain:
      "Ownership should name an accountable role with a deputy, tied to the process taxonomy, so it survives reorganisation; it is not that names are prohibited, and moving ownership to second line would break first-line accountability.",
  },
  {
    id: "q2-7",
    levelId: "l2",
    topic: "Trigger Reviews",
    difficulty: "medium",
    prompt:
      "Six weeks after the quarterly review, a warehouse fire causes a significant loss on a risk scored “low”. When should the entry be re-scored?",
    options: [
      "Immediately, as a trigger-based out-of-cycle reassessment",
      "At the next quarterly review",
      "Only after the incident report is formally closed",
      "Only when the risk appetite statement is next revised",
    ],
    answerIndex: 0,
    explain:
      "Incidents above a defined threshold are classic triggers for immediate reassessment; waiting for the quarterly cycle leaves executives making decisions on stale scores.",
  },
  {
    id: "q2-8",
    levelId: "l2",
    topic: "FAIR Quantitative",
    difficulty: "hard",
    prompt:
      "Using FAIR, an analyst estimates a loss event frequency of 0.4 times per year and a loss magnitude of €5 million per event. Which figure should she compare with an insurance quote?",
    options: [
      "€2 million — the annualised expected loss (0.4 × €5m)",
      "€5 million — the worst-case single loss",
      "€0.4 million — the frequency figure alone",
      "€5.4 million — frequency and magnitude added together",
    ],
    answerIndex: 0,
    explain:
      "FAIR combines loss event frequency with loss magnitude to give an annualised expected loss of €2 million, which is what a premium must be judged against; the single-event magnitude ignores how rarely the event occurs.",
  },
  {
    id: "q2-9",
    levelId: "l2",
    topic: "Register Granularity",
    difficulty: "hard",
    prompt:
      "A new register has one row called “cyber risk”, while another team proposes 400 rows, one per server misconfiguration. What granularity should the facilitator insist on?",
    options: [
      "The single “cyber risk” row, to keep the register short",
      "One row per server configuration, to be exhaustive",
      "One row per control in the control library",
      "Risks an owner can actually influence with a decision or a project",
    ],
    answerIndex: 3,
    explain:
      "Granularity should land where an owner can act — a row no decision can change is noise and inventory-level rows are unmanageable; controls belong in a control library that risks reference, not as register rows.",
  },
  {
    id: "q2-10",
    levelId: "l2",
    topic: "Inherent vs Residual",
    difficulty: "easy",
    prompt:
      "A warehouse fire risk is scored 5×5 before any sprinklers exist. After installing and testing an automatic suppression system, the same scenario is re-scored at 2×4. What do the two scores represent?",
    options: [
      "Inherent risk before controls, then residual risk after the treatment",
      "Residual risk first, then inherent risk once controls are added",
      "Gross risk versus net-of-insurance risk in both cases",
      "Pre-tax and post-tax loss estimates",
    ],
    answerIndex: 0,
    explain:
      "Inherent scoring measures exposure with no controls considered; re-scoring after an effective treatment gives residual risk — reversing the order implies controls create risk, and insurance affects transfer, not the fire scenario itself.",
  },
  {
    id: "q2-11",
    levelId: "l2",
    topic: "Bow-Tie Analysis",
    difficulty: "medium",
    prompt:
      "A risk team maps a chemical-spill scenario with causes on the left, the top event in the centre, consequences on the right, and protective barriers drawn along both sides. Which technique is this, and what is it best at?",
    options: [
      "Monte Carlo simulation — generating a loss distribution",
      "Bow-tie analysis — showing how barriers sit between causes, the event and consequences so gap-owners are visible",
      "Sensitivity analysis — ranking which input moves the outcome most",
      "Benchmarking — comparing scores against peer organisations",
    ],
    answerIndex: 1,
    explain:
      "The bow-tie structure visualises a single scenario's causal chain and the barriers that interrupt it, making ownership of each barrier explicit; the other three techniques produce distributions or comparisons, not barrier maps.",
  },
  {
    id: "q2-12",
    levelId: "l2",
    topic: "Loss Distributions",
    difficulty: "hard",
    prompt:
      "A Monte Carlo model of cyber-loss exposure outputs a distribution where 95% of simulated years show losses below €4 million. How should the CRO use the €4 million figure?",
    options: [
      "As the expected loss, to be added to the annual budget line by line",
      "As a worst case that cannot be exceeded, so all treatments beyond it can be cancelled",
      "As a high-percentile threshold to size risk capacity, capital reserve or insurance limits against the level of loss the firm wants to be able to absorb",
      "As proof that the risk can be formally accepted, since 95% of outcomes are below it",
    ],
    answerIndex: 2,
    explain:
      "A 95th-percentile loss is a tail-exceedance figure used to size capacity and transfer against the losses the firm must survive, not an average or a ceiling; the remaining 5% of simulations are precisely the ones planning must cover.",
  },

  /* ---------------- Level 3 — Compliance Intelligence ---------------- */
  {
    id: "q3-1",
    levelId: "l3",
    topic: "Obligation Registers",
    difficulty: "easy",
    prompt: "What does an obligation register primarily contain?",
    options: [
      "Risks scored on a 5×5 matrix",
      "Applicable legal and regulatory requirements with applicability, owner, mapped controls and evidence links",
      "Test scripts for IT general controls",
      "Vendor contract metadata and renewal dates",
    ],
    answerIndex: 1,
    explain:
      "An obligation register records which rules apply, who owns them and which controls and evidence satisfy them; risk scores belong to the risk register and test scripts to control testing.",
  },
  {
    id: "q3-2",
    levelId: "l3",
    topic: "Obligation Drafting",
    difficulty: "easy",
    prompt: "Which of these is a well-formed, testable compliance obligation?",
    options: [
      "“Keep security up to date”",
      "“Be aware of all applicable laws”",
      "“Notify the competent supervisory authority within 72 hours of becoming aware of a personal data breach”",
      "“The company should take data protection seriously”",
    ],
    answerIndex: 2,
    explain:
      "Only the 72-hour statement (GDPR Article 33) names an actor, a trigger and a measurable deadline; the others are aspirations that cannot be tested or mapped to a control.",
  },
  {
    id: "q3-3",
    levelId: "l3",
    topic: "Control Mapping",
    difficulty: "easy",
    prompt:
      "Why do compliance teams map a single access-review control to ISO 27001, SOC 2, NIST and GDPR requirements at once?",
    options: [
      "Because the frameworks legally require identical control wording",
      "To reduce the number of obligations in scope",
      "To avoid having to perform the control at all",
      "To reuse one tested control as evidence for many obligations and avoid duplicated work",
    ],
    answerIndex: 3,
    explain:
      "Mapping lets one test and one evidence set discharge several obligations — control once, evidence everywhere; the frameworks do not mandate identical wording and mapping never removes an obligation from scope.",
  },
  {
    id: "q3-4",
    levelId: "l3",
    topic: "Monitoring vs Testing",
    difficulty: "medium",
    prompt:
      "Two activities exist: an automated daily scan flagging non-compliant firewall rules, and an annual sample-based review of 25 change tickets by the compliance team. How do they differ?",
    options: [
      "The scan is continuous monitoring; the annual review is periodic compliance testing",
      "Both activities are compliance testing",
      "The scan is testing; the annual review is monitoring",
      "Neither activity produces usable compliance evidence",
    ],
    answerIndex: 0,
    explain:
      "Monitoring is ongoing and automated, catching deviations as they occur, while testing is periodic and sample-based, giving considered assurance over a period; both produce evidence, so saying neither does is wrong.",
  },
  {
    id: "q3-5",
    levelId: "l3",
    topic: "Evidence Quality",
    difficulty: "medium",
    prompt:
      "Two teams submit evidence for the same control. Team A sends an undated screenshot of one user’s access list; Team B sends a system-generated report with date range, parameters and reviewer sign-off. Which is audit-quality evidence?",
    options: [
      "Team B, because evidence must be complete, dated, reproducible and attributable",
      "Team A, because screenshots are quick to verify",
      "Both, as long as they are stored in the same folder",
      "Neither — only interviews count as evidence",
    ],
    answerIndex: 0,
    explain:
      "Evidence must show scope, period, source and reviewer so it can be reperformed; an undated single-item screenshot proves almost nothing about how the control operated over time.",
  },
  {
    id: "q3-6",
    levelId: "l3",
    topic: "Regulatory Change",
    difficulty: "medium",
    prompt:
      "A regulator publishes a final rule amending an obligation your company already tracks. What is the correct next step?",
    options: [
      "Wait until the enforcement date and reassess then",
      "Add a row to the risk register and close it as accepted",
      "Run an impact assessment: confirm applicability, gap the existing controls, assign remediation and update the obligation register",
      "Notify customers that compliance may be affected",
    ],
    answerIndex: 2,
    explain:
      "Regulatory change management runs horizon scanning → impact and gap analysis → remediation → register update, so immediate assessment is right; deferring to the enforcement date throws away the lead time needed to build controls.",
  },
  {
    id: "q3-7",
    levelId: "l3",
    topic: "EU AI Act",
    difficulty: "medium",
    prompt:
      "A retail bank deploys an AI tool that ranks job applicants’ CVs. Under the EU AI Act risk tiers, how is this system classified?",
    options: [
      "Prohibited (unacceptable risk)",
      "High-risk",
      "Limited risk with transparency duties only",
      "Minimal risk",
    ],
    answerIndex: 1,
    explain:
      "AI used in recruitment and selection of natural persons falls under Annex III and is high-risk, triggering conformity assessment and governance duties; transparency-only duties apply to chatbots and deepfakes, not hiring tools.",
  },
  {
    id: "q3-8",
    levelId: "l3",
    topic: "DORA Obligations",
    difficulty: "hard",
    prompt:
      "A bank’s compliance analyst is mapping DORA obligations for its cloud provider arrangement. Which requirement is the correct one to record?",
    options: [
      "Maintain a register of information on all contractual arrangements for ICT third-party service providers",
      "Publish an annual SOC 2 report within 30 days of year end",
      "Encrypt all cardholder data to PCI DSS v4.0",
      "Notify the ICO within 72 hours of a personal data breach",
    ],
    answerIndex: 0,
    explain:
      "DORA requires financial entities to maintain and report a register of information on ICT third-party contractual arrangements; SOC 2 publication, PCI DSS encryption and ICO notification belong to other regimes entirely.",
  },
  {
    id: "q3-9",
    levelId: "l3",
    topic: "Obligation Gaps",
    difficulty: "hard",
    prompt:
      "Obligation O-23 (“notify authorities within 72 hours”) sits in the register with no mapped control, no owner and no test. What does this represent, and what is the correct response?",
    options: [
      "An accepted risk — close it with a note",
      "A duplicate of the incident response obligation — merge and delete it",
      "Nothing; obligations do not need controls until an audit occurs",
      "A control gap: assign an owner, map or create the notification control, test it (for example via a tabletop exercise) and link the evidence",
    ],
    answerIndex: 3,
    explain:
      "An unmapped, unowned, untested obligation is a live control gap that must be owned, controlled and tested; merging it or waiting for an audit leaves the organisation unable to meet a binding deadline when a real breach happens.",
  },
  {
    id: "q3-10",
    levelId: "l3",
    topic: "Lawful Basis",
    difficulty: "easy",
    prompt:
      "A gym signs members up to a monthly billing subscription and processes their name, bank details and contract dates to collect the fee. Which lawful basis fits this processing?",
    options: [
      "Consent, because the member ticked a box at sign-up",
      "Legal obligation, because payment is regulated",
      "Performance of a contract",
      "Legitimate interests, because billing benefits the business",
    ],
    answerIndex: 2,
    explain:
      "Processing needed to perform the contract the data subject is party to rests on contract performance; consent would be wrong here because it must be freely withdrawable, and withdrawal would not stop a fee the contract entitles you to collect.",
  },
  {
    id: "q3-11",
    levelId: "l3",
    topic: "Data Protection Impact Assessments",
    difficulty: "medium",
    prompt:
      "An insurer proposes scoring life-insurance applicants from wearable and shopping data, a new use of existing data. Which obligation is most likely triggered before the project goes live?",
    options: [
      "A mandatory data protection impact assessment, because the processing is likely to result in a high risk to individuals",
      "A personal data breach notification, because new data sources count as an incident",
      "An annual SOC 2 audit, because insurance is a regulated sector",
      "Nothing yet — DPIAs are only needed after an incident reveals a problem",
    ],
    answerIndex: 0,
    explain:
      "Systematic, large-scale evaluation of personal aspects with a significant effect on individuals is a classic DPIA trigger; a breach notification applies only once a breach occurs, and an attestation report is not a privacy control gate.",
  },
  {
    id: "q3-12",
    levelId: "l3",
    topic: "International Transfers",
    difficulty: "hard",
    prompt:
      "A German subsidiary sends employee records to a US parent company. No adequacy decision covers the arrangement. What is the correct compliance path?",
    options: [
      "Rely on the parent company's internal privacy policy alone",
      "Put standard contractual clauses in place and verify, via a transfer impact assessment, that US law does not undermine the protection the clauses promise — adding supplementary measures where it does",
      "Notify the German works council and stop there",
      "Anonymise the records so no personal data leaves the EU",
    ],
    answerIndex: 1,
    explain:
      "Without adequacy, transfers need a recognised safeguard such as SCCs, reinforced by a transfer impact assessment of the destination country's laws and supplementary measures where needed; an internal policy or works-council notice carries no legal transfer basis, and full anonymisation would defeat the purpose of the transfer.",
  },

  /* ---------------- Level 4 — Governance & Controls ---------------- */
  {
    id: "q4-1",
    levelId: "l4",
    topic: "Control Types",
    difficulty: "easy",
    prompt:
      "A SIEM rule alerts the security team when a privileged account downloads 5 GB at 03:00. What type of control is this?",
    options: ["Preventive", "Corrective", "Detective", "Compensating"],
    answerIndex: 2,
    explain:
      "It surfaces an event while it is happening so someone can intervene — detection; a preventive control would have blocked the download and a corrective one acts afterwards to restore.",
  },
  {
    id: "q4-2",
    levelId: "l4",
    topic: "Policy Approval",
    difficulty: "easy",
    prompt:
      "Who should ultimately approve the organisation’s information security policy?",
    options: [
      "The security operations team",
      "The accountable executive or board-level owner, on management’s mandate",
      "The external auditor",
      "The policy author’s line manager",
    ],
    answerIndex: 1,
    explain:
      "Policy derives its authority from the accountable executive or board approving it for management; approval by the team that writes it (or by the auditor who will check it) gives the document no governance standing.",
  },
  {
    id: "q4-3",
    levelId: "l4",
    topic: "Findings vs Issues",
    difficulty: "easy",
    prompt:
      "An audit reports “no MFA on three admin accounts”. Two weeks later a ticket is opened with an owner, due date and remediation plan. What is the second artefact called?",
    options: ["A finding", "An incident", "A KRI", "An issue"],
    answerIndex: 3,
    explain:
      "The finding is the gap the audit identified; once it is tracked with an owner and a due date it becomes an issue, while an incident would be the realised event itself.",
  },
  {
    id: "q4-4",
    levelId: "l4",
    topic: "Compensating Controls",
    difficulty: "medium",
    prompt:
      "A legacy mainframe cannot support MFA, and no upgrade is funded this year. What is the appropriate response?",
    options: [
      "Implement and test a compensating control — for example a restricted network path plus enhanced session monitoring — to bring the risk to an acceptable level",
      "Mark the control as not applicable and close the finding",
      "Transfer the risk by outsourcing the mainframe",
      "Accept the risk indefinitely without approval",
    ],
    answerIndex: 0,
    explain:
      "A compensating control provides equivalent risk reduction where the primary control is infeasible and must be documented, approved and tested; marking it not applicable or silently accepting it leaves the exposure untouched.",
  },
  {
    id: "q4-5",
    levelId: "l4",
    topic: "Key Controls",
    difficulty: "medium",
    prompt:
      "Which control is the strongest candidate to be designated a key control?",
    options: [
      "A quarterly user access review that directly mitigates a significant risk and is relied upon for assurance",
      "A safety notice posted in the staff break room",
      "An internal team-building survey",
      "A backup generator test with no compliance linkage",
    ],
    answerIndex: 0,
    explain:
      "Key controls are those relied upon to address significant risks or key objectives, so they earn testing priority; the others may be worthwhile but do not mitigate a significant risk or feed an assurance conclusion.",
  },
  {
    id: "q4-6",
    levelId: "l4",
    topic: "Testing Methods",
    difficulty: "medium",
    prompt:
      "An auditor concludes a control is effective purely because staff say they perform it. What is the main problem?",
    options: [
      "The control should have been tested by the first line",
      "Staff interviews are never permitted in audits",
      "Inquiry alone is insufficient — it must be corroborated by inspection, observation or reperformance",
      "Effectiveness can only be tested by the external auditor",
    ],
    answerIndex: 2,
    explain:
      "Inquiry gives context but no proof; testing standards require corroboration through inspection of records, observation or reperformance — interviews are permitted, but they cannot stand alone.",
  },
  {
    id: "q4-7",
    levelId: "l4",
    topic: "Remediation Closure",
    difficulty: "medium",
    prompt:
      "The team that remediated a finding asks to validate and close it themselves. Who should validate closure?",
    options: [
      "An independent second-line or third-line reviewer who retests the control",
      "The remediation owner",
      "The external financial auditor, to save time",
      "Automatic closure once the due date passes",
    ],
    answerIndex: 0,
    explain:
      "Closure requires independent retesting to confirm the control now works, so self-validation by the remediating team is a conflict of interest; passing a due date is a scheduling fact, not evidence of remediation.",
  },
  {
    id: "q4-8",
    levelId: "l4",
    topic: "Governance Models",
    difficulty: "hard",
    prompt:
      "In a decentralised company, business units complain that the central risk team writes their controls and signs them off, while the units no longer track their own exposure. What is wrong, and what fixes it?",
    options: [
      "Nothing — central ownership of controls by the risk team is best practice",
      "Move everything to third line for independence",
      "Replace the controls with a single board-approved policy statement",
      "Control ownership has drifted into the second line — move ownership and operation back to first-line process owners while second line sets the framework and challenges",
    ],
    answerIndex: 3,
    explain:
      "The Three Lines Model requires first line to own and operate controls with second line setting standards and challenging; centralising operation in second line destroys accountability, and shifting it to third line would destroy audit’s independence.",
  },
  {
    id: "q4-9",
    levelId: "l4",
    topic: "Design vs Operation",
    difficulty: "hard",
    prompt:
      "Testing a quarterly access review: the process is documented and approved (design is sound), but 4 of 25 sampled accounts had no reviewer sign-off. What is the defensible conclusion?",
    options: [
      "The control is fully effective because it is well designed",
      "The control did not operate as designed for the period — assess whether the deviations are systemic or material and raise a remediation issue",
      "The control is ineffective by definition, because any deviation fails it",
      "The sample was too small to reach any conclusion",
    ],
    answerIndex: 1,
    explain:
      "Design and operating effectiveness are separate conclusions — missing sign-offs mean operation failed, and the deviations must then be evaluated for severity; “any deviation = fail” ignores that judgement, and 25 items is a normal sample size once deviations are analysed.",
  },
  {
    id: "q4-10",
    levelId: "l4",
    topic: "Policy Hierarchy",
    difficulty: "easy",
    prompt:
      "The information security policy says “customer data must be protected in line with its classification”. A document then specifies the mandatory encryption algorithms and key lengths per class. What is the second document?",
    options: [
      "A guideline, because it is written by the security team",
      "A standard, because it states the mandatory, measurable requirements that implement the policy",
      "A procedure, because it lists technical steps",
      "An attitude statement, because only the policy is binding",
    ],
    answerIndex: 1,
    explain:
      "A standard sits directly under the policy and states the specific, auditable requirements that satisfy it; a procedure would describe step-by-step how to perform the task, and a guideline by definition is optional — this document uses ‘mandatory’, so it is neither.",
  },
  {
    id: "q4-11",
    levelId: "l4",
    topic: "Segregation of Duties",
    difficulty: "medium",
    prompt:
      "In the purchase-to-pay process, one analyst can create a new supplier, amend its bank details and approve its first invoice. What is the primary control weakness, and the best response?",
    options: [
      "The invoices are too small to matter — no issue",
      "Fraud risk is accepted because SOX only covers financial reporting",
      "Incompatible duties sit with one person — split the transactions across roles or add an independent approval over supplier master changes",
      "Move the whole process to a third party to remove the conflict",
    ],
    answerIndex: 2,
    explain:
      "One person able to create, redirect and pay a supplier can fabricate a payee and self-approve the payment — classic segregation-of-duties failure; outsourcing just relocates the conflict, and materiality thresholds do not remove the design flaw.",
  },
  {
    id: "q4-12",
    levelId: "l4",
    topic: "Deficiency Severity",
    difficulty: "hard",
    prompt:
      "Testing finds that approver sign-off is missing on 3% of sampled transactions, and compensating review by a manager catches nothing because it samples only 5 items monthly. The auditor concludes a reasonable possibility of a material misstatement would not be prevented or detected. What is the severity classification?",
    options: [
      "A control deficiency, no escalation needed",
      "A material weakness, requiring public disclosure in the audit report",
      "An observation, to be noted in the next planning meeting",
      "A significant deficiency — less severe than a material weakness but important enough to merit those charged with governance",
    ],
    answerIndex: 3,
    explain:
      "‘Reasonable possibility of a material misstatement’ short of ‘probable’ is the definition of a significant deficiency; a material weakness requires the higher ‘probable’ threshold, and a deficiency with a real likelihood of material misstatement is well past a mere observation.",
  },

  /* ---------------- Level 5 — Audit & Assurance ---------------- */
  {
    id: "q5-1",
    levelId: "l5",
    topic: "GDPR Breach Clock",
    difficulty: "easy",
    prompt:
      "A controller becomes aware of a personal data breach likely to result in a risk to individuals. What is the deadline to notify the supervisory authority?",
    options: ["24 hours", "72 hours", "5 working days", "1 month"],
    answerIndex: 1,
    explain:
      "Article 33 GDPR requires notification within 72 hours of becoming aware; 24 hours is the NIS2 early-warning window and one month is not a GDPR notification deadline.",
  },
  {
    id: "q5-2",
    levelId: "l5",
    topic: "Audit Planning",
    difficulty: "easy",
    prompt:
      "What normally determines the internal audit plan for the coming year?",
    options: [
      "A risk assessment of the organisation’s activities",
      "Requests from the audit committee chair alone",
      "Which departments were audited last year",
      "The external auditor’s fee schedule",
    ],
    answerIndex: 0,
    explain:
      "Internal audit plans are risk-based — a periodic assessment of likelihood and impact sets coverage; committee input shapes priorities but rotation or last year’s scope is not the driver.",
  },
  {
    id: "q5-3",
    levelId: "l5",
    topic: "Vendor Tiering",
    difficulty: "easy",
    prompt:
      "A supplier runs the payroll engine for 30,000 employees; if it fails, no salaries can be paid for a month. How should it normally be tiered?",
    options: [
      "Tier 3 — it has no access to customer data",
      "Out of scope — only cloud providers are tiered",
      "Tier 1 / critical — failure would significantly disrupt operations",
      "Tier 2 by default, because all software vendors sit at medium",
    ],
    answerIndex: 2,
    explain:
      "Tiering follows criticality of service and impact of failure, not merely data access; an outage that stops all salary payments is operationally critical and warrants enhanced due diligence.",
  },
  {
    id: "q5-4",
    levelId: "l5",
    topic: "NIS2 Reporting",
    difficulty: "medium",
    prompt:
      "An essential entity under NIS2 suffers a cyber incident. Which reporting sequence is correct?",
    options: [
      "24-hour early warning, 72-hour incident notification, final report within one month of that notification",
      "72-hour early warning, 24-hour notification, final report within one month",
      "Immediate public statement, then a final report within 24 hours",
      "72 hours to the data protection authority only, with no further reports",
    ],
    answerIndex: 0,
    explain:
      "NIS2 (Article 23) sets a 24-hour early warning, notification within 72 hours and a final report within one month; the reversed order is wrong, and reports go to the CSIRT or competent authority, not the data protection authority.",
  },
  {
    id: "q5-5",
    levelId: "l5",
    topic: "Audit Sampling",
    difficulty: "medium",
    prompt:
      "To test whether a control operated consistently across a year of 1,200 change tickets, which selection is most defensible?",
    options: [
      "The 25 tickets the tester personally remembers",
      "The first 25 tickets of the year",
      "Only tickets from the month before the audit",
      "A random or systematic sample drawn from the full population, sized for the assurance needed",
    ],
    answerIndex: 3,
    explain:
      "Random or systematic selection from the complete population avoids selection bias and supports a conclusion about the whole period; convenience samples only prove what was already visible.",
  },
  {
    id: "q5-6",
    levelId: "l5",
    topic: "Workpaper Standards",
    difficulty: "medium",
    prompt:
      "A reviewer returns a workpaper saying “I cannot see how you reached this conclusion”. What standard has been missed?",
    options: [
      "Documentation sufficient for an experienced practitioner to understand the objective, method, evidence and conclusion and reperform the test",
      "Confidentiality of the evidence",
      "Use of electronic rather than paper files",
      "Management’s approval of the workpaper",
    ],
    answerIndex: 0,
    explain:
      "Workpapers must let a competent reviewer retrace and reperform the work — objective, population, sample, exceptions, conclusion; confidentiality, file format and management sign-off do not make a test reviewable.",
  },
  {
    id: "q5-7",
    levelId: "l5",
    topic: "Third-Party Assurance",
    difficulty: "medium",
    prompt:
      "A critical vendor refuses on-site audits but offers its annual SOC 2 Type II report with a signed DPA. What is the best response?",
    options: [
      "Terminate the contract immediately",
      "Accept the Type II report as primary assurance, review its scope and period for gaps, and cover uncovered areas with questionnaires and complementary controls",
      "Rely on the DPA alone, since it allocates all risk",
      "Ask the vendor to self-certify ISO 27001 without an audit",
    ],
    answerIndex: 1,
    explain:
      "Independent attestation plus contractual data-protection terms is proportionate assurance when audit rights are unavailable — provided you check the report’s scope and period; a DPA allocates liability but proves nothing about control operation.",
  },
  {
    id: "q5-8",
    levelId: "l5",
    topic: "Concentration Risk",
    difficulty: "hard",
    prompt:
      "Six critical business services all run in one cloud provider’s single region, and the contracts contain no exit or data-portability terms. What is the primary risk, and the most useful first move?",
    options: [
      "Vendor financial risk — request audited accounts annually",
      "Compliance risk — add the provider to the obligation register only",
      "Credit risk — purchase business interruption insurance",
      "Concentration risk — design a multi-region or multi-provider exit strategy and negotiate exit and portability clauses",
    ],
    answerIndex: 3,
    explain:
      "Dependency on a single provider for many critical services with no exit path is concentration risk, best reduced by exit and portability design plus contractual terms; insurance mitigates loss, not the systemic inability to operate.",
  },
  {
    id: "q5-9",
    levelId: "l5",
    topic: "Dual Breach Clocks",
    difficulty: "hard",
    prompt:
      "A NIS2 essential entity suffers a ransomware event exposing personal data of EU residents. Which deadline set is correct?",
    options: [
      "72 hours to the supervisory authority under GDPR only",
      "72 hours to the CSIRT under NIS2, with no separate GDPR duty for essential entities",
      "A 24-hour early warning to the CSIRT under NIS2 plus, where the breach is likely to result in a risk to individuals, a 72-hour notification to the data protection authority under GDPR",
      "Immediate public disclosure plus a final report within one month only",
    ],
    answerIndex: 2,
    explain:
      "Both regimes run in parallel — NIS2’s 24-hour early warning and GDPR’s 72-hour Article 33 notification are separate obligations with separate recipients; treating them as alternatives means missing one of the clocks.",
  },
  {
    id: "q5-10",
    levelId: "l5",
    topic: "Auditor Independence",
    difficulty: "easy",
    prompt:
      "An internal auditor designed the new vendor-onboarding control last year and is now assigned to test it in this year's audit plan. What should happen?",
    options: [
      "She may test it, since familiarity makes the testing faster",
      "She should test it but exclude the conclusion from the report",
      "Nothing — independence only matters for external auditors",
      "She should reassign the audit or add an independent reviewer, because auditors cannot objectively assurance-test their own prior work",
    ],
    answerIndex: 3,
    explain:
      "Having built the control creates a self-review threat to objectivity, so the engagement must be reassigned or independently reviewed; speed of testing is irrelevant to independence, which applies to internal audit just as much as external.",
  },
  {
    id: "q5-11",
    levelId: "l5",
    topic: "Root Cause Analysis",
    difficulty: "medium",
    prompt:
      "The same access-review finding has appeared in three consecutive audits. Each time the team closed the ticket by obtaining the missing sign-offs, and the finding returned months later. What is wrong with this remediation?",
    options: [
      "The fix treated symptoms, not cause — recurring exceptions signal a design or process weakness that needs a durable fix, not late paperwork",
      "The evidence was stored in the wrong repository",
      "The audits were scoped too narrowly to be valid",
      "Nothing; recurring findings are normal in access management",
    ],
    answerIndex: 0,
    explain:
      "Collecting the missing sign-offs after the fact corrects the record but changes nothing about why reviewers skip the step, so the gap predictably recurs; durable remediation targets the process design and is validated across later cycles.",
  },
  {
    id: "q5-12",
    levelId: "l5",
    topic: "Complementary Controls",
    difficulty: "hard",
    prompt:
      "A bank relies on its cloud provider's SOC 2 Type II report for assurance over the platform. The report's scope lists complementary user entity controls — for example customer-side encryption and access management — but the bank has implemented none of them. What is the consequence?",
    options: [
      "The provider's opinion is invalidated and the report becomes worthless",
      "The assurance is incomplete: the Type II opinion is conditioned on the customer performing those controls, so ignoring them leaves a gap the report never covered",
      "No consequence — complementary controls are vendor-side obligations",
      "The bank must commission its own SOC 2 audit to fix the gap",
    ],
    answerIndex: 1,
    explain:
      "Complementary user entity controls are assumptions the auditor relied on about what the customer does; skipping them means part of the control environment the report appears to cover is in fact unassured — the report itself stays valid, but it no longer supports the conclusion the bank is drawing from it.",
  },

  /* ---------------- Level 6 — GRC Leadership ---------------- */
  {
    id: "q6-1",
    levelId: "l6",
    topic: "Operating Models",
    difficulty: "easy",
    prompt:
      "A company sets GRC standards centrally but embeds risk practitioners inside each business unit who report functionally to the centre. Which operating model is this?",
    options: ["Centralised", "Decentralised", "Federated / hybrid", "Fully outsourced"],
    answerIndex: 2,
    explain:
      "A federated (hybrid) model combines central standards and oversight with embedded local practitioners; a centralised model keeps all GRC staff at headquarters, while a decentralised one lets each unit set its own methods.",
  },
  {
    id: "q6-2",
    levelId: "l6",
    topic: "Board Metrics",
    difficulty: "easy",
    prompt: "Which metric is most appropriate for a board risk slide?",
    options: [
      "Number of policies published this quarter",
      "Trend of top risks against appetite, with movement and drivers explained",
      "Count of tickets closed by the GRC team",
      "Percentage of emails opened in security awareness training",
    ],
    answerIndex: 1,
    explain:
      "Boards need outcome-level, trended risk information measured against appetite in order to decide; activity counts such as policies published or tickets closed show effort, not exposure.",
  },
  {
    id: "q6-3",
    levelId: "l6",
    topic: "Maturity Levels",
    difficulty: "easy",
    prompt:
      "Processes are documented and consistently applied across units, but performance is not yet measured or improved systematically. Which maturity level is this?",
    options: ["Initial / ad hoc", "Managed", "Optimised", "Defined"],
    answerIndex: 3,
    explain:
      "In a five-level model, Defined means standardised and documented across the organisation, sitting below quantitatively managed and optimised; Managed would still be unit-by-unit and Initial largely informal.",
  },
  {
    id: "q6-4",
    levelId: "l6",
    topic: "90-Day Roadmap",
    difficulty: "medium",
    prompt:
      "You start as Head of GRC with no baseline, no register and a mandate to show progress in 90 days. What belongs in the first 30 days?",
    options: [
      "Procure a GRC platform and configure every module",
      "Stakeholder mapping, a risk and obligation baseline, and a few visible quick wins",
      "A full internal audit of every department",
      "Rewrite the entire policy library to a new template",
    ],
    answerIndex: 1,
    explain:
      "The opening phase needs a baseline and relationships, because you cannot prioritise or prove progress without knowing exposure; buying tooling before process is the classic failure, and auditing everything in month one destroys credibility.",
  },
  {
    id: "q6-5",
    levelId: "l6",
    topic: "Risk Prioritisation",
    difficulty: "medium",
    prompt:
      "Five initiatives compete for a limited budget: a regulatory deadline carrying fines, a control gap behind two recent incidents, a tooling upgrade, a training refresh and a policy rewrite. What should drive the order?",
    options: [
      "Risk reduction and regulatory exposure, weighting the hard-deadline obligation and the incident-linked gap above hygiene work",
      "Whichever initiative is cheapest",
      "Whatever the GRC tool vendor demonstrates best",
      "Rotate the choices so every team gets a turn",
    ],
    answerIndex: 0,
    explain:
      "Prioritisation weighs risk reduction, regulatory obligation and feasibility — a statutory deadline and repeat incidents outrank hygiene items; cost-only or vendor-led ordering ignores consequence.",
  },
  {
    id: "q6-6",
    levelId: "l6",
    topic: "GRC Tooling",
    difficulty: "medium",
    prompt:
      "Leadership wants to buy a GRC platform to “fix compliance”. What is the correct sequencing?",
    options: [
      "Buy the tool, then design the processes around its defaults",
      "Define the operating model, control taxonomy and data owners first, then select a tool that fits and automates them",
      "Buy the tool and outsource the programme",
      "Defer tooling until the organisation is fully mature",
    ],
    answerIndex: 1,
    explain:
      "Tooling scales an operating model that already exists, so automating an undefined process just produces expensive chaos; waiting for full maturity is also wrong, since a fitting tool accelerates the journey once the basics are defined.",
  },
  {
    id: "q6-7",
    levelId: "l6",
    topic: "Metric Design",
    difficulty: "medium",
    prompt:
      "“92% of controls tested” is reported without stating the total population, the period or the owner. What is wrong?",
    options: [
      "It should be reported as a ratio rather than a percentage",
      "Control testing should not be measured at all",
      "The metric is undefined — without denominator, period, owner and threshold it cannot be interpreted or acted on",
      "Nothing, because the figure is above 90%",
    ],
    answerIndex: 2,
    explain:
      "A usable metric specifies numerator, denominator, period, owner and threshold — otherwise 92% could hide 200 untested controls; being above 90% or using a different format does not fix a missing definition.",
  },
  {
    id: "q6-8",
    levelId: "l6",
    topic: "Capstone Sequencing",
    difficulty: "hard",
    prompt:
      "In the capstone you must take a new NIS2 obligation all the way to a board report. What is the correct sequence?",
    options: [
      "Report to the board first, then build controls to match",
      "Buy a tool, configure the workflows, then report dashboard usage",
      "Train staff, publish a policy, then assume compliance",
      "Record applicability in the obligation register → map or build controls → test and gather evidence → define KRIs and thresholds → report status and residual risk to the board",
    ],
    answerIndex: 3,
    explain:
      "Value flows from obligation through control, test, evidence and indicator, and only then to reporting; leading with the board report or with tooling produces assertions nobody can substantiate, and policy plus training alone does not evidence a control.",
  },
  {
    id: "q6-9",
    levelId: "l6",
    topic: "KRI Calibration",
    difficulty: "hard",
    prompt:
      "For two quarters the board saw green KRIs, then two major incidents landed. What does this reveal, and what should change?",
    options: [
      "Nothing — major incidents are inherently unpredictable",
      "The KRIs were uncalibrated or lagging: recalibrate thresholds against actual loss data and replace activity metrics with indicators that lead the risk",
      "Report incidents instead of KRIs from now on",
      "Increase reporting from quarterly to weekly",
    ],
    answerIndex: 1,
    explain:
      "Green KRIs preceding real loss mean the indicators or their thresholds were not calibrated against outcomes; more frequent reporting of the same bad metrics, or abandoning KRIs for incident anecdotes, changes nothing.",
  },
  {
    id: "q6-10",
    levelId: "l6",
    topic: "Risk Culture",
    difficulty: "easy",
    prompt:
      "A team lead publicly reams out an analyst who escalated a near-miss, and escalations dry up over the following quarter. As Head of GRC, what does this illustrate?",
    options: [
      "The escalation process is too complex and should be simplified",
      "The analyst was right to escalate and the lead was right to be annoyed",
      "Nothing — near-misses need not be reported at all",
      "Culture eats process: punishing bad news destroys psychological safety, so risks stay invisible until they become incidents",
    ],
    answerIndex: 3,
    explain:
      "People stop reporting what gets them punished, so a single angry reaction suppresses the early warnings the whole programme depends on; the fix is reinforcing the behaviour you want, not designing yet another escalation form.",
  },
  {
    id: "q6-11",
    levelId: "l6",
    topic: "Business Cases",
    difficulty: "medium",
    prompt:
      "The CFO challenges the GRC budget: “What revenue does this bring in?” How should the Head of GRC answer?",
    options: [
      "Promise revenue growth from the GRC programme within the year",
      "Refuse to answer — GRC is beyond financial discussion",
      "Frame the case in the CFO's language: expected-loss reduction, avoided regulatory penalties, lower insurance premiums and audit-efficiency savings, compared with programme cost",
      "Point to the number of frameworks the company is certified against",
    ],
    answerIndex: 2,
    explain:
      "A defensible business case translates control and compliance work into avoided or reduced financial outcomes the CFO already tracks; promising revenue or hiding behind certification counts confuses activity with value and invites the next cut.",
  },
  {
    id: "q6-12",
    levelId: "l6",
    topic: "Professional Ethics",
    difficulty: "hard",
    prompt:
      "Ahead of the annual report, the CFO asks you to reword a ‘significant shortfalls in key controls’ conclusion as ‘minor operational observations’, arguing customers will overreact. What is the correct response?",
    options: [
      "Decline the rewrite, document your position, and escalate through the audit committee if the mischaracterisation stands — GRC leaders must report truthfully, especially when the truth is inconvenient",
      "Comply, since the CFO owns the financial statements",
      "Comply but note your concern privately in an email you never send",
      "Resign immediately without explanation",
    ],
    answerIndex: 0,
    explain:
      "The duty is to report the position accurately to those charged with governance and to escalate on the record; blind compliance enables misstatement and silent resignation leaves the same board unchallenged — the professional path is documented, escalated objection.",
  },
];

/* ============================================================
   Checkpoint quizzes — 12 questions per level, pass at 75%
   ============================================================ */

export const QUIZZES: Quiz[] = [
  {
    id: "quiz-l1",
    levelId: "l1",
    title: "Foundation Checkpoint",
    subtitle:
      "Prove you can tell a framework from a law and a first line from a third.",
    questionIds: ["q1-1", "q1-2", "q1-3", "q1-4", "q1-5", "q1-6", "q1-7", "q1-8", "q1-9", "q1-10", "q1-11", "q1-12"],
    passScore: 0.75,
    xp: 120,
  },
  {
    id: "quiz-l2",
    levelId: "l2",
    title: "Risk Radar Sweep",
    subtitle:
      "Score, treat and register risk the way a practitioner defends it in committee.",
    questionIds: ["q2-1", "q2-2", "q2-3", "q2-4", "q2-5", "q2-6", "q2-7", "q2-8", "q2-9", "q2-10", "q2-11", "q2-12"],
    passScore: 0.75,
    xp: 120,
  },
  {
    id: "quiz-l3",
    levelId: "l3",
    title: "Obligation Decoder",
    subtitle:
      "Turn legal text into owners, controls, tests and evidence before the clock runs out.",
    questionIds: ["q3-1", "q3-2", "q3-3", "q3-4", "q3-5", "q3-6", "q3-7", "q3-8", "q3-9", "q3-10", "q3-11", "q3-12"],
    passScore: 0.75,
    xp: 120,
  },
  {
    id: "quiz-l4",
    levelId: "l4",
    title: "Control Room Trial",
    subtitle:
      "Design, test and remediate controls that survive an auditor’s scrutiny.",
    questionIds: ["q4-1", "q4-2", "q4-3", "q4-4", "q4-5", "q4-6", "q4-7", "q4-8", "q4-9", "q4-10", "q4-11", "q4-12"],
    passScore: 0.75,
    xp: 120,
  },
  {
    id: "quiz-l5",
    levelId: "l5",
    title: "Assurance Under Fire",
    subtitle:
      "Audit with evidence, answer real regulatory clocks and hold third parties to account.",
    questionIds: ["q5-1", "q5-2", "q5-3", "q5-4", "q5-5", "q5-6", "q5-7", "q5-8", "q5-9", "q5-10", "q5-11", "q5-12"],
    passScore: 0.75,
    xp: 120,
  },
  {
    id: "quiz-l6",
    levelId: "l6",
    title: "Leadership Summit",
    subtitle:
      "Choose the operating model, the metrics and the roadmap that earn a board seat.",
    questionIds: ["q6-1", "q6-2", "q6-3", "q6-4", "q6-5", "q6-6", "q6-7", "q6-8", "q6-9", "q6-10", "q6-11", "q6-12"],
    passScore: 0.75,
    xp: 120,
  },
];