import type { LabStory } from "../../types";

/* ============================================================
   Level 3 — story-mode missions
   lab-l3-1  From Clause to Control            (Vitalis Cloud)
   lab-l3-2  Scope the DPIA                    (Bundeswerk)
   lab-l3-3  Build the Cross-Framework Matrix  (Halden Savings Bank)
   ============================================================ */

const labL31: LabStory = {
  hook: "Lyon, Tuesday 07:40: the customer due-diligence questionnaire sits open with thirty-one unanswered lines and a Friday deadline that marketing's answers will not survive.",
  characters: [
    { id: "noemie", name: "Noémie Vasseur", role: "Data Protection Officer, Vitalis Cloud", color: "navy" },
    { id: "karim", name: "Karim Benali", role: "Chief Information Security Officer", color: "flame" },
    { id: "tomas", name: "Tomás Ferreira", role: "Head of Platform Engineering", color: "mint" },
    { id: "sophie", name: "Sophie Laurent", role: "Customer Assurance Lead", color: "sky" },
  ],
  scenes: [
    {
      id: "s1",
      kind: "dialogue",
      speakerId: "noemie",
      lines: [
        "Cliniques Rhône-Sud has sent its security questionnaire, and line 12 asks us to prove that GDPR, NIS2 and ISO 27001 duties are covered by named controls — not by a policy link.",
        "Their due-diligence call is Friday at 11:00, and the answer marketing drafted will not survive it.",
        "You are our consultant on this: build the first obligation register entry by hand and prove the approach before we try to toolise it.",
      ],
    },
    {
      id: "s2",
      kind: "choice",
      speakerId: "sophie",
      prompt:
        "Sophie forwards the questionnaire with one line: “they want control-level proof before Friday.” How do you answer line 12 today?",
      options: [
        "Link the ISO 27001 certificate and the security page — the brands cover us.",
        "Paste the policy index and note that encryption and access control are addressed appropriately.",
        "Map each obligation to a named, testable control with an evidence source, and record what is not covered yet as a gap.",
        "Reply that the mapping is scheduled for next quarter and offer a call instead.",
      ],
      answer: 2,
      praise: "That is the answer a due-diligence reviewer can test: obligation, control, evidence, gap.",
      oops: "A certificate and a policy link assert coverage, and the customer is asking you to demonstrate it.",
    },
    {
      id: "s3",
      kind: "classify",
      speakerId: "noemie",
      title: "Sort the Clause Duties",
      prompt:
        "The register starts with duties from three rulebooks. Sort each duty into the source it comes from.",
      buckets: ["GDPR Art. 32", "NIS2 Art. 21", "ISO 27001:2022 Annex A"],
      items: [
        {
          text: "Encrypt clinic data in transit and at rest, weighing state of the art against cost",
          bucket: 0,
          hint: "GDPR words this as an appropriate technical measure under Article 32(1)(a).",
        },
        {
          text: "Enforce multi-factor authentication for privileged and remote access",
          bucket: 1,
          hint: "NIS2 Art. 21(2)(j) states MFA outright where GDPR stays general.",
        },
        {
          text: "Apply a documented cryptography policy to information, including keys and certificates",
          bucket: 2,
          hint: "An Annex A control, numbered rather than described.",
        },
        {
          text: "Test, assess and evaluate the effectiveness of measures on a regular basis",
          bucket: 0,
          hint: "Article 32(1)(d) — restore testing is the classic example.",
        },
        {
          text: "Assess supplier security and write cybersecurity measures into supplier contracts",
          bucket: 1,
          hint: "NIS2 Art. 21(2)(d) covers supply-chain security.",
        },
        {
          text: "Restrict access to systems and data to match business needs",
          bucket: 2,
          hint: "ISO 27001 Annex A.5.15 addresses access control.",
        },
        {
          text: "Keep clinic data confidential, intact and available with resilient processing systems",
          bucket: 0,
          hint: "Article 32(1)(b) requires ongoing confidentiality, integrity and availability of processing systems.",
        },
      ],
    },
    {
      id: "s4",
      kind: "dialogue",
      speakerId: "karim",
      lines: [
        "Change of plan — Cliniques Rhône-Sud's auditor is joining Friday's call and will sample one register row live.",
        "Two clauses you are about to map say almost the same thing, but NIS2 requires multi-factor authentication outright where GDPR only says “appropriate.” Keep both rows.",
        "One control may carry them. Two documents will not.",
      ],
    },
    {
      id: "s5",
      kind: "inspect",
      speakerId: "karim",
      title: "Register Draft Review",
      prompt:
        "Karim's first-pass register draft is on your screen, and the auditor will sample it on Friday. Click every line that is not audit-ready.",
      lines: [
        { text: "OBL-014 | GDPR Art. 32(1)(b) | Ongoing confidentiality and integrity of clinic scheduling data" },
        { text: "Applicability: Applicable — Vitalis hosts scheduling data for 60 clinics in five countries." },
        {
          text: "Accountable owner: TBD",
          issue: "A “TBD” owner is a finding waiting to happen — name the person who acts.",
        },
        {
          text: "Evidence expected: security documentation",
          issue: "Too vague to test — name the artefact and the system that produces it.",
        },
        { text: "OBL-015 | NIS2 Art. 21(2)(j) | Multi-factor authentication for privileged and remote access — stricter than GDPR states." },
        { text: "OBL-016 | ISO 27001 A.8.24 | Cryptography applied to clinic data in transit and at rest." },
        {
          text: "Review date: 2027",
          issue: "A review without a specific day is a review nobody schedules.",
        },
        {
          text: "Control mapping: one obligation, one control — keeps the audit trail simple.",
          issue: "Two clauses protecting the same interest should share one control and one evidence set.",
        },
      ],
    },
    {
      id: "s6",
      kind: "order",
      speakerId: "noemie",
      title: "Sequence the Mapping",
      prompt:
        "The auditor asks how you got from clause to control. Put these steps in the order you would defend them.",
      items: [
        "Extract each clause duty in plain operational language, keeping the reference",
        "Cluster the duties that protect the same interest across the three sources",
        "Write one testable control statement — what, to what, how often, by whom — with a control ID",
        "Attach the evidence source and the team or tool that produces it",
        "List every obligation ID the control satisfies",
      ],
      hint: "Cluster duties before designing the control, or two controls appear where one evidence set would do.",
    },
    {
      id: "s7",
      kind: "dialogue",
      speakerId: "sophie",
      lines: [
        "Friday, 10:40. Sophie opens the register template the auditor will accept and pushes it across the table.",
        "Seven fields, no room for adjectives: obligation, source, requirement, applicability, owner, evidence, review date.",
        "The gap view is the part they will read twice — every mismatch with severity, remediation, owner and target date.",
      ],
    },
    {
      id: "s8",
      kind: "report",
      title: "The Obligation Register Entry",
      prompt:
        "Submit the register entry the auditor will sample on Friday. Cover all three sources, the shared control with its evidence, and at least one documented gap.",
      brief:
        "Produce one complete obligation register entry spanning GDPR Art. 32, NIS2 Art. 21 and ISO/IEC 27001:2022 Annex A, mapped to a shared control as a testable statement with its evidence source. Record every mismatch between those obligations and the controls Vitalis actually runs today as a gap with severity, remediation, owner and target date. For each gap, write one sentence on the risk of leaving it open and how a clinic customer would view it, then close with a short note on keeping the mapping current when a source changes.",
      placeholder:
        "OBL-014 | GDPR Art. 32(1)(b), NIS2 Art. 21(2)(j), ISO 27001 A.8.5 | Named, approved accounts only for remote access to clinic data | Applicable | Owner: CISO | Evidence: quarterly IAM review export.",
      hint: "Rate each gap by whether a clinic customer would still sign, not by how much work it takes to close.",
      minWords: 68,
      modelAnswer:
        "OBL-014 | GDPR Art. 32(1)(b), NIS2 Art. 21(2)(j), ISO 27001 A.8.5 | Privileged and remote access to clinic scheduling data is restricted to named, approved accounts. Applicable; owner: CISO; review: 31 March. Satisfied by CTL-07: privileged access reviewed quarterly against the approved-role list with MFA enforced on every remote entry — evidence: IAM review export and MFA policy configuration, produced by the platform team. One control carries all three citations because the evidence genuinely matches. GAP-03: backups have never been restore-tested, so Art. 32(1)(d) effectiveness testing is unmet — severity high, remediation: scheduled restore test of the scheduling database, owner: Head of Platform, due 30 September. Left open, a clinic customer reads it as unreliable availability; the mapping is reviewed quarterly against each source's version log.",
    },
  ],
};

const labL32: LabStory = {
  hook: "Utrecht, 18:52: the works council's letter asks what the screening tool does with a recorded video answer, and the September pilot date will not move.",
  characters: [
    { id: "renske", name: "Renske de Vries", role: "Data Protection Officer, Bundeswerk", color: "navy" },
    { id: "jonas", name: "Jonas Weber", role: "Product Lead, Screening Platform", color: "flame" },
    { id: "mieke", name: "Mieke Jansen", role: "Works Council Chair", color: "mint" },
    { id: "andreas", name: "Andreas Kohl", role: "Assurance Director, Rheinwerk Personal", color: "gold" },
  ],
  scenes: [
    {
      id: "s1",
      kind: "dialogue",
      speakerId: "renske",
      lines: [
        "The pilot cannot open without my signature, and I will not sign a document nobody has scoped.",
        "You have three weeks: decide whether this tool needs a full DPIA, fix the boundaries of the assessment, and set out the risks it must examine.",
        "Get the scope wrong and we either miss the risk or arrive after the design is frozen.",
      ],
    },
    {
      id: "s2",
      kind: "choice",
      speakerId: "jonas",
      prompt:
        "Jonas, who built the screening tool, suggests answering the works council with the vendor's security whitepaper. The letter is due a reply by Monday.",
      options: [
        "Send the whitepaper — it describes the platform's security controls in detail.",
        "Wait for the DPIA and reply once the assessment is complete in three weeks.",
        "Answer now with a plain-language description of the data flows, confirm the tool is being scoped for a DPIA, and list what is still open.",
        "Explain that the German client's requirements already cover any works council concerns.",
      ],
      answer: 2,
      praise: "Facts plus open questions keeps the co-determination process credible and buys time for the real assessment.",
      oops: "A vendor whitepaper answers a question nobody asked, and three weeks of silence reads as evasion.",
    },
    {
      id: "s3",
      kind: "match",
      speakerId: "renske",
      title: "Match Criteria to Evidence",
      prompt:
        "The DPO will not accept a high-risk criterion that nothing in the tool actually meets. Link each criterion to the evidence in the screening tool that satisfies it.",
      left: [
        "Systematic evaluation of personal aspects by automated means",
        "Processing on a large scale",
        "Matching or combining datasets",
        "Data subjects in a position of vulnerability",
        "Personal data inferred rather than provided",
      ],
      right: [
        "Temporary workers and external applicants ranked for every open vacancy",
        "The rank decides who ever reaches an interview — no human shortlists first",
        "CV parsing combined with scraped public profiles from LinkedIn and forums",
        "Tone and confidence inferred from recorded video answers",
        "Applicants in acute financial distress, many with no digital literacy or recourse",
      ],
      pairs: [1, 0, 2, 4, 3],
      hint: "Start with what the ranking actually does — a criterion you cannot point to real processing for is not met.",
    },
    {
      id: "s4",
      kind: "dialogue",
      speakerId: "jonas",
      lines: [
        "Jonas arrives at 09:15 with a change you did not scope: the video-scoring model moves to a new provider next month, another processor in the chain.",
        "The same morning, Rheinwerk brings its assurance deadline forward to 25 August — a month before the DPO can sign.",
        "Your processing boundaries and your consultation dates just moved.",
      ],
    },
    {
      id: "s5",
      kind: "choice",
      speakerId: "jonas",
      prompt:
        "The vendor delivers its draft risk list: four lines about breach and revenue, one about applicant fairness. Jonas asks you to accept it so the risk section closes today.",
      options: [
        "Accept it — breach risk is the only risk with a measurable cost.",
        "Keep the fairness line, mark the rest out of scope for the pilot.",
        "Rewrite the list from the applicant's perspective — scoring harm, lost opportunity and no route to challenge — and keep harm risks separate from risks of unlawful processing.",
        "Defer the risk list until after sign-off, when the pilot build is further along.",
      ],
      answer: 2,
      praise: "Harm and unlawfulness need different mitigations, and the applicant is the party who cannot appeal what it cannot see.",
      oops: "Narrowing or deferring the risks means the assessment never examines what actually goes wrong for an applicant.",
    },
    {
      id: "s6",
      kind: "classify",
      speakerId: "renske",
      title: "Route the Consultations",
      prompt:
        "The consultation plan decides whether the pilot keeps its date. Sort each action into the party that must own it.",
      buckets: ["Data Protection Officer", "Works Council", "Client & external advisers"],
      items: [
        {
          text: "Confirm the necessity verdict and sign the scoping note",
          bucket: 0,
          hint: "The signature sits with the DPO, so the verdict must be hers to confirm.",
        },
        {
          text: "Consult on ranking criteria and human review under co-determination rules",
          bucket: 1,
          hint: "Co-determination gives the council a say in how performance is assessed.",
        },
        {
          text: "Record the council's objection in writing if it disagrees with the design",
          bucket: 1,
          hint: "Dissent is documented, not smoothed over, and it stays with the same party.",
        },
        {
          text: "Provide written assurance on how applicant data is handled before the pilot",
          bucket: 2,
          hint: "The German client wants this for its own file, ahead of go-live.",
        },
        {
          text: "Advise whether scraped profile data creates a discrimination risk we have missed",
          bucket: 2,
          hint: "External counsel is hired precisely for the question the team cannot answer alone.",
        },
        {
          text: "Approve the retention periods for video answers and ranking scores",
          bucket: 0,
          hint: "Retention of applicant data is a data-protection decision the DPO owns.",
        },
      ],
    },
    {
      id: "s7",
      kind: "dialogue",
      speakerId: "renske",
      lines: [
        "Renske slides the client's assurance template across the table; its last page wants a verdict, dates and a signature route.",
        "Under it she has written one question: what change forces us to reopen the scope?",
        "Send it by Friday and the September pilot keeps its date.",
      ],
    },
    {
      id: "s8",
      kind: "report",
      title: "The DPIA Scoping Note",
      prompt:
        "Write the scoping note Renske will sign. It must fix the boundaries, the risk themes, the consultations and a dated route to sign-off.",
      brief:
        "Conclude with a clear verdict — full DPIA required or not, and why — then the order in which the risks will be assessed. Record the measures already planned that reduce risk before assessment, including human review of every rejection and an appeal route, plus the questions the DPIA must still answer. Give the timetable to the DPO's signature, the review trigger that forces the scope to be revisited, and a two-sentence summary for the client's assurance file.",
      placeholder:
        "Verdict: full DPIA required — four high-risk criteria met, starting with systematic automated evaluation that decides who reaches an interview.",
      hint: "End with dates and names — a scoping note without a signature path is advice, not a decision record.",
      minWords: 68,
      modelAnswer:
        "Verdict: a full DPIA is required — four high-risk criteria are met, led by systematic evaluation by automated means, because the rank decides who reaches an interview. In scope: CV parsing, recorded video answers, externally sourced profile data and ranking scores held six months; out of scope: payroll data after hire and the client's final hiring decision. Assessment order: scoring bias first, then opacity and the missing route to challenge, then retention. Measures reducing risk before assessment: human review of every rejection and a documented appeal route. Works council input is required by 20 August, draft by 5 September, DPO signature by 26 September — the pilot cannot open earlier. Reopen the scope if a new model provider is added or special-category inference begins.",
    },
  ],
};

const labL33: LabStory = {
  hook: "Leeds, Monday morning: three spreadsheets that disagree hang in Priya's office, the ISO entrance meeting is sixty-two days out, and one matrix has to replace all of them.",
  characters: [
    { id: "priya", name: "Priya Nair", role: "Chief Information Security Officer, Halden Savings Bank", color: "navy" },
    { id: "gareth", name: "Gareth Whitfield", role: "Head of Internal Audit", color: "gold" },
    { id: "ellie", name: "Ellie Marsh", role: "SOC Lead", color: "mint" },
    { id: "rachel", name: "Rachel Dunn", role: "Compliance Manager", color: "grape" },
  ],
  scenes: [
    {
      id: "s1",
      kind: "dialogue",
      speakerId: "priya",
      lines: [
        "Three pressures landed in one quarter: ISO recertification in ten weeks, DORA duties our clearing bank now enforces contractually, and two corporate customers asking for a single control matrix.",
        "I have stopped maintaining three spreadsheets that contradict each other.",
        "You have six weeks — one matrix, every duty pointing at a control, an owner and an evidence source, finished before the audit entrance meeting.",
      ],
    },
    {
      id: "s2",
      kind: "choice",
      speakerId: "rachel",
      prompt:
        "A corporate customer's security questionnaire arrives asking for one control matrix covering ISO 27001, DORA, NIS2 and GDPR. The reply is due in ten days.",
      options: [
        "Send the three existing spreadsheets — each covers one framework and they are already written.",
        "Send the ISO 27001 certificate and promise the rest after the audit.",
        "Build one matrix with source, requirement, control, owner, evidence and coverage rating, and answer with its gap view rather than an assurance claim.",
        "Answer only the ISO questions now and reopen the rest after recertification.",
      ],
      answer: 2,
      praise: "One source of truth with a coverage rating answers the questionnaire and the auditor from the same document.",
      oops: "Three spreadsheets that disagree will be reconciled by the customer, not by you.",
    },
    {
      id: "s3",
      kind: "order",
      speakerId: "priya",
      title: "Assemble the Duty List",
      prompt:
        "The auditor will ask how the duty list was built. Put these steps in the order you would defend them.",
      items: [
        "Extract duties from ISO 27001, DORA, NIS2 and GDPR that plausibly bind Halden",
        "Restate each duty in plain language with its citation intact",
        "Group duties by the interest protected — access, availability, integrity, disclosure",
        "De-duplicate duties that say the same thing while keeping every citation",
        "Cap the list at 60 duties and drop detail nobody will maintain",
      ],
      hint: "You cannot spot an overlap between two clauses while they are still written in legal wording.",
    },
    {
      id: "s4",
      kind: "dialogue",
      speakerId: "gareth",
      lines: [
        "Gareth stops you at 14:00: the certification body has moved the entrance meeting forward a week, to day fifty-five.",
        "The clearing bank's DORA evidence request lands the same afternoon, and it wants the same controls you are still writing.",
        "One matrix now has to serve both — there is no time left to maintain two versions.",
      ],
    },
    {
      id: "s5",
      kind: "inspect",
      speakerId: "priya",
      title: "Matrix Extract v0.9",
      prompt:
        "Priya shares the v0.9 extract before it goes anywhere near the auditor. Three rows fail the rating rule — test each against what exists this month — click every flawed line.",
      lines: [
        { text: "Matrix v0.9 — extract (duty | source | control | owner | evidence | coverage)" },
        {
          text: "D-19 | DORA Art. 28 | Critical-function impact analysis | CTL-12 | Head of Operations | BIA refresh | full — last evidenced 14 months ago, next due in two",
          issue: "Coverage is tested against evidence that exists this month, not a due date that has slipped.",
        },
        { text: "D-24 | ISO A.8.13 / NIS2 21(b) | Backup and restore testing | CTL-15 | Platform Lead | Restore-test report | partial — core banking tested, app back end last tested 14 months ago" },
        {
          text: "D-31 | GDPR Art. 33 | Breach notification within 72 hours | no control ID | DPO | Incident register | full",
          issue: "A duty with no control behind it is uncovered, whatever rating sits beside it.",
        },
        { text: "D-37 | NIS2 21(e) / DORA Art. 9 | Vulnerability handling | CTL-21 | SOC Lead | Scanner export | full — automated evidence" },
        {
          text: "D-42 | ISO A.5.19 / GDPR Art. 32 | Supplier security reviews | CTL-09 | Procurement | One supplier's ISO 27001 certificate | full",
          issue: "Evidence covers a single supplier while the duty covers the whole chain — partial at best.",
        },
        { text: "D-46 | DORA Art. 26 | ICT third-party register | CTL-25 | Head of Payments Ops | Vendor register, quarterly | partial — 41 of 58 entries current" },
        { text: "D-08 | ISO A.8.15 / NIS2 21(b) | Logging retention | CTL-18 | SOC Lead | SIEM retention config | full" },
      ],
    },
    {
      id: "s6",
      kind: "match",
      speakerId: "priya",
      title: "Owners and Lifecycle",
      prompt:
        "The CISO wants every control to carry one accountable owner and a realistic evidence route. Link each control to the owner and lifecycle that actually run it.",
      left: [
        "CTL-07: privileged access reviewed quarterly against the approved-role list",
        "CTL-12: critical-function impact analysis refreshed once a year",
        "CTL-15: restore tests run twice a year for core banking and the app",
        "CTL-19: card-fraud thresholds reviewed monthly with the acquiring provider",
        "CTL-21: vulnerabilities patched within SLA, results reported to the board",
      ],
      right: [
        "Head of Payments Ops — monthly, evidence from the acquiring platform's report under MSA cl. 9.3",
        "Head of Operations — manual, annual, evidence is the internal impact analysis",
        "SOC Lead — automated, evidence exported by the vulnerability scanner",
        "CISO — quarterly, evidence is the IAM access-review export",
        "Platform Lead — semiannual, evidence is the restore-test report",
      ],
      pairs: [3, 1, 4, 0, 2],
      hint: "A supplier can produce the evidence, but an internal owner still carries the control — check the contractual right to see it.",
    },
    {
      id: "s7",
      kind: "dialogue",
      speakerId: "priya",
      lines: [
        "Priya prints the one-page coverage summary the certification body expects at the entrance meeting.",
        "The first line is a question she wants answered in your own words: how do you know this matrix is current, and who says so?",
        "Bring the gap view ranked by which source fails first, and the maintenance model that keeps it true.",
      ],
    },
    {
      id: "s8",
      kind: "report",
      title: "The Cross-Framework Control Matrix",
      prompt:
        "Deliver the matrix Priya takes to the entrance meeting. One row per duty, one control per cluster, coverage rated against evidence that exists this month.",
      brief:
        "Produce one matrix covering ISO 27001:2022 Annex A, DORA, NIS2 and GDPR duties, each row carrying source reference, plain requirement, control ID, owner, evidence, coverage rating and gap. Include the gap view — every absent or partial duty ranked by which source would fail first, with severity, remediation, owner and target date — plus the one-page coverage summary for the entrance meeting. Close with how conflicts between sources are resolved, the maintenance model with its triggers and review cadence, and the first two questions the certification body and the corporate customers will ask.",
      placeholder:
        "Coverage: 31 duties full, 17 partial, 6 absent | Top gap G-02: no logging retention standard — NIS2 Art. 21 expects it, ISO A.8.15 tests it; owner: SOC Lead, due four weeks before the audit.",
      hint: "Answer the auditor's first question in the summary: how do you know this matrix is current, and who says so?",
      minWords: 70,
      modelAnswer:
        "Halden's matrix carries 54 duties from ISO 27001:2022, DORA, NIS2 and GDPR against 22 controls. Coverage today: 31 duties full, 17 partial, 6 absent. The highest-ranked gap is G-02, no logging retention standard — NIS2 Art. 21 expects one, ISO A.8.15 tests it; owner: SOC Lead, due four weeks before the audit. Where two sources differ in strictness, the stricter measure is written into the control and both citations are kept, so no duty is quietly downgraded. The matrix is maintained by the compliance team on any new control, source or supplier, reviewed quarterly, with citation versions updated at that review. First auditor question — how do you know this current, and who says so? Each control ID carries a last-evidenced date and Priya signs the quarterly attestation.",
    },
  ],
};

export const LAB_STORIES_L3: Record<string, LabStory> = {
  "lab-l3-1": labL31,
  "lab-l3-2": labL32,
  "lab-l3-3": labL33,
};
