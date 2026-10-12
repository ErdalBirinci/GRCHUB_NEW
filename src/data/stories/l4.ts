import type { LabStory } from "../../types";

/* ============================================================
   Level 4 — story-mode missions
   lab-l4-1  Draft Policy + Test Controls      (Orbital Freight)
   lab-l4-2  Assemble the Audit Evidence Pack  (Cardiax Medical)
   lab-l4-3  Build the Control Remediation Plan (Aquilon Water)
   ============================================================ */

/* ------------------------------------------------------------
   lab-l4-1 — Orbital Freight
   ------------------------------------------------------------ */

const labL41: LabStory = {
  hook:
    "07:40 in Cologne, six weeks before the AeroNord renewal meeting: a blank document glows on the boardroom screen while the airline's compliance team waits for something it can sign. Six weeks to turn practice into paper — one governed policy and proof that five controls actually ran last quarter.",
  characters: [
    { id: "ines", name: "Ines Brückner", role: "Head of Information Security, Orbital Freight", color: "navy" },
    { id: "tomas", name: "Tomas Lehmann", role: "IT Operations Manager, Orbital Freight", color: "sky" },
    { id: "miriam", name: "Miriam Sauer", role: "Chief Operating Officer, Orbital Freight", color: "flame" },
    { id: "pierre", name: "Pierre Lambert", role: "Compliance Lead, AeroNord", color: "gold" },
  ],
  scenes: [
    {
      id: "s1",
      kind: "dialogue",
      speakerId: "ines",
      lines: [
        "AeroNord's renewal committee meets in six weeks, and this year the checklist asks for a signed information-security policy plus evidence that five named controls actually operated last quarter.",
        "We have the practice — access lists, backup logs, reviews — but almost none of it is written down where an auditor can find it.",
        "You are the consultant we brought in to close that gap: one controlled document, five tested controls, no assertions.",
      ],
    },
    {
      id: "s2",
      kind: "choice",
      speakerId: "ines",
      prompt:
        "Pierre has forwarded AeroNord's document template, and it demands an owner, an approver and a version before it accepts any content. Your document is empty and the clock is already running — where do you start?",
      options: [
        "Write the policy prose chapter by chapter and add the header later.",
        "Build the controlled header first: owner, approver, version history, review date.",
        "Paste a generic template from the web and swap in our company name.",
        "Wait two weeks for the CISO to return from leave, then start together.",
      ],
      answer: 1,
      praise:
        "Correct: an auditor checks owner, approver and review date before reading a single clause, and AeroNord's template asks for them first.",
      oops:
        "Prose without a controlled header is a draft — nothing in it can be approved, versioned or defended at the renewal meeting.",
    },
    {
      id: "s3",
      kind: "classify",
      speakerId: "ines",
      title: "Sort the policy clauses",
      prompt:
        "Drag each clause into the section of the policy skeleton where it belongs. Ines wants every line placed before anyone writes prose.",
      buckets: ["Controlled-document header", "Scope and applicability", "Roles and exceptions"],
      items: [
        {
          text: "Owner: Head of Information Security. Approver: Management Board. Version 1.0.",
          bucket: 0,
          hint: "Identity and approval belong on the front page of any controlled document.",
        },
        {
          text: "Classification: internal. Next scheduled review: 1 March 2027.",
          bucket: 0,
          hint: "A review date and a classification are header furniture, not body text.",
        },
        {
          text: "In scope: Cologne and Leipzig warehouses, the TMS platform and all customer shipment records.",
          bucket: 1,
          hint: "Scope defines what the policy covers.",
        },
        {
          text: "Out of scope: partner-run customs systems, covered by clauses in the partner agreements.",
          bucket: 1,
          hint: "Exclusions sit next to inclusions, with a reason a customer would accept.",
        },
        {
          text: "RACI: the Operations Director is accountable for access approvals; Security is consulted, not responsible.",
          bucket: 2,
          hint: "Accountability lines are roles, and the business must carry the A.",
        },
        {
          text: "Exceptions: requested in writing to the document owner, granted by the Management Board with an expiry date.",
          bucket: 2,
          hint: "Who requests and who grants an exception is a responsibility, not a scope statement.",
        },
      ],
    },
    {
      id: "s4",
      kind: "dialogue",
      speakerId: "pierre",
      lines: [
        "One change on our side: AeroNord's internal auditor will join the renewal meeting, and she will choose two of your five controls to test in the room.",
        "Whatever you present as evidence has to survive that spot-check — dated, owned and traceable to a record.",
        "Six weeks is still the deadline; nothing about the standard just moved.",
      ],
    },
    {
      id: "s5",
      kind: "inspect",
      speakerId: "tomas",
      title: "Review draft control objectives",
      prompt:
        "Tomas has drafted a control objective register for the controls AeroNord relies on. Read it as the auditor will and click every line that fails the standard.",
      lines: [
        {
          text: "Control objective register v0.4 — Orbital Freight, prepared for AeroNord renewal evidence.",
        },
        {
          text: "CTL-11 quarterly privileged-access review — objective: no account keeps admin rights without a current business need; owner: IT Manager; record: signed IAM export.",
        },
        {
          text: "CTL-12 backup restoration — owner: IT team — objective: restores are probably fine if the jobs show green.",
          issue:
            "The objective must name a testable risk; an opinion about green jobs is not a criterion.",
        },
        {
          text: "CTL-13 joiner-mover-leaver handling — frequency: as needed — objective: leavers lose access promptly.",
          issue: "No frequency and no record means the control cannot be tested at all.",
        },
        {
          text: "CTL-14 monthly log review — owner: Security Analyst — record: reviewed alert log with sign-off.",
        },
        {
          text: "CTL-15 supplier assessment — annual — owner: Procurement Manager — record: signed assessment form v2.",
        },
        {
          text: "CTL-16 firewall rule changes — ad hoc — objective: reduce risk.",
          issue: "The objective states no specific risk, no frequency and no measurable end state.",
        },
      ],
    },
    {
      id: "s6",
      kind: "order",
      speakerId: "ines",
      title: "Build the test plan",
      prompt:
        "AeroNord's auditor asks how you tested before she asks what you found. Put the test-plan steps in the order that keeps the result defensible.",
      items: [
        "Record the pass criteria before anyone looks at the data",
        "Define the population at the period end — every account, job or record in scope",
        "Choose a sample size that matches the control's frequency and risk",
        "Name the exact evidence you will request and from which system",
        "Run the procedure across the stated period under test",
        "Record results and exceptions against the criteria you wrote down first",
      ],
      hint: "Pass criteria come first; otherwise you rationalise whatever sample happens to be in front of you.",
    },
    {
      id: "s7",
      kind: "dialogue",
      speakerId: "miriam",
      lines: [
        "I am approving the skeleton as a controlled document today: owner, approver, scope, roles and a review cycle you can point at.",
        "Attached is the results table AeroNord expects — five controls, pass or fail, every deficiency rated with an owner and a date.",
        "Draft it tonight; Pierre's committee convenes in six weeks and I want one clean paragraph I can read out.",
      ],
    },
    {
      id: "s8",
      kind: "report",
      title: "Control Test Results",
      prompt:
        "Write the results section you will hand AeroNord: five controls, every deficiency rated, and a conclusion the customer can quote.",
      brief:
        "Complete the results table for all five controls: tested, passed, exceptions found, and each deficiency rated as design or operating with a severity from observation to material weakness. Give every deficiency a remediation action, a named owner and a date, then write the one-paragraph conclusion for the airline customer. Close with the follow-up test you will run after remediation.",
      placeholder:
        "CTL-11 — 62 privileged accounts tested; 5 unreviewed; operating deficiency, moderate; owner: IT Manager; retest 15 October.",
      hint: "Rate deficiencies by exposure, not embarrassment: two unreviewed admin accounts outrank one missing policy clause.",
      minWords: 60,
      modelAnswer:
        "All five controls were tested for 1 January to 31 March. Four passed without exception. CTL-11, the quarterly privileged-access review, operated but five of 62 accounts were not reviewed, so we record an operating deficiency of moderate severity: admin rights stayed live without confirmed business need. The IT Manager completes the outstanding reviews by 10 October and retains the signed export as evidence. CTL-13 joiner-mover-leaver handling failed as a design deficiency rated high, because no frequency and no record exist; the control owner publishes a monthly procedure by 30 September. Two evidence-retention observations are logged with owners and dates. We retest CTL-11 and CTL-13 on 15 October, sampling every account opened or left since the original test, and report the result to AeroNord the same week.",
    },
  ],
};

/* ------------------------------------------------------------
   lab-l4-2 — Cardiax Medical
   ------------------------------------------------------------ */

const labL42: LabStory = {
  hook:
    "Four weeks out, the notified-body team lands in Galway with a request list, and everything they will ask for is scattered across three shared drives, two ticketing systems and one quality manager's laptop — none of it labelled. Last audit lost half a day to searching; you have four weeks to make that impossible.",
  characters: [
    { id: "niamh", name: "Niamh Donnelly", role: "Head of Quality, Cardiax Medical", color: "mint" },
    { id: "ravi", name: "Ravi Menon", role: "IT Systems Administrator, Cardiax Medical", color: "sky" },
    { id: "cliona", name: "Clíona Walsh", role: "Regulatory Affairs Manager, Cardiax Medical", color: "grape" },
    { id: "eloise", name: "Éloise Marchand", role: "Lead Auditor, notified body", color: "gold" },
  ],
  scenes: [
    {
      id: "s1",
      kind: "dialogue",
      speakerId: "niamh",
      lines: [
        "The audit opens in six weeks, and this year Éloise's team also wants information-security evidence because the monitors now send patient data to the companion app.",
        "We hold the artefacts — access reviews, risk files, supplier assessments, incident logs — but they live in three drives, two ticketing systems and my laptop.",
        "Last time we lost half a day to hunting, and two minor findings were raised against evidence that existed but arrived unlabelled.",
      ],
    },
    {
      id: "s2",
      kind: "choice",
      speakerId: "niamh",
      prompt:
        "Éloise has sent a preliminary request list, and the drive migration finishes next week. With four weeks on the clock, what do you do first?",
      options: [
        "Copy every plausible file into one folder called Audit and sort it later.",
        "Build the requirement list first: one row per clause the auditor can request.",
        "Ask each team to email you their three best documents.",
        "Index everything after the migration so the files are only touched once.",
      ],
      answer: 1,
      praise:
        "Right: the requirement list is the skeleton, and anything missing from it arrives as an ad-hoc request at the worst possible moment.",
      oops:
        "Copying first produces a folder nobody can navigate, and the audit still starts from the auditor's questions rather than your filing.",
    },
    {
      id: "s3",
      kind: "match",
      speakerId: "niamh",
      title: "Map requests to requirements",
      prompt:
        "Each line on the left is something Éloise said she will ask for. Link it to the requirement row it belongs to in your index.",
      left: [
        "Show me the SOP for design-change control.",
        "I want your latest access review and the exception list.",
        "Walk me through the June companion-app incident.",
        "Who assesses your contract manufacturers, and how often?",
        "Open the risk file and show residual risks for the app.",
      ],
      right: [
        "R-07 — access control (ISO 27001 A.5.15)",
        "R-12 — incident handling and vigilance reporting",
        "R-03 — quality-system procedures (device file 4.2.3)",
        "R-19 — supplier assessment and monitoring",
        "R-24 — risk management file (ISO 14971)",
      ],
      pairs: [2, 0, 1, 3, 4],
      hint: "Translate what the auditor says into the clause reference it belongs to — every request must land on exactly one row.",
    },
    {
      id: "s4",
      kind: "dialogue",
      speakerId: "ravi",
      lines: [
        "Two problems while you map: the second ticketing system is decommissioned on Friday, and six months of supplier-assessment tickets live only there.",
        "The shared drive also holds two versions of the Q3 access review, both marked current and neither with an owner.",
        "If we do not label one and retire the other now, the auditor finds the contradiction before we do.",
      ],
    },
    {
      id: "s5",
      kind: "choice",
      speakerId: "niamh",
      prompt:
        "You are mapping evidence to R-07, and the access review ran twice last year while the standard claims quarterly — Q2 and Q4 have no record at all. What goes in the coverage column?",
      options: [
        "Complete — the signed review exists and satisfies the requirement.",
        "Partial — name the missing periods, the chase owner and a date.",
        "Missing — drop R-07 from the index until evidence appears.",
        "Complete now, and mention the gap in the cover note after the audit.",
      ],
      answer: 1,
      praise:
        "Correct: partial with the shortfall named puts the gap in front of you this week instead of the auditor in week two.",
      oops:
        "Marking it complete hides a known gap, and the reverse view — requirements with no artefact — is the whole point of the index.",
    },
    {
      id: "s6",
      kind: "classify",
      speakerId: "cliona",
      title: "Set retrieval and access rules",
      prompt:
        "Decide how each item reaches the auditor's read-only folder. The rules are agreed before day one, not improvised when she asks.",
      buckets: ["Release as-is", "Redact, then release", "Withhold with a written reason"],
      items: [
        {
          text: "Approved quality-system procedures already issued to notified bodies",
          bucket: 0,
          hint: "Externally issued documents carry no new exposure.",
        },
        {
          text: "Signed management-review minutes covering the audit period",
          bucket: 0,
          hint: "Approved governance records are exactly what the audit is for.",
        },
        {
          text: "Access-review export listing named employees and their account IDs",
          bucket: 1,
          hint: "The evidence is required, but the personal data is not.",
        },
        {
          text: "Incident log entries containing patient device identifiers",
          bucket: 1,
          hint: "Release the record of the event and remove the patient identifiers.",
        },
        {
          text: "External counsel's advice on the June recall decision",
          bucket: 2,
          hint: "Privileged material stays out, with the reason recorded in the index.",
        },
        {
          text: "Contract-manufacturer pricing schedules bound by an NDA",
          bucket: 2,
          hint: "Third-party confidentiality justifies withholding — cite the clause and offer a summary.",
        },
      ],
    },
    {
      id: "s7",
      kind: "dialogue",
      speakerId: "niamh",
      lines: [
        "This is the index template: numbered entries with owner, source system, version, period, review status and retrieval instructions, plus the gap list at the end.",
        "Éloise confirmed four days on site, and she will pull five entries at random to time how long retrieval takes.",
        "You own the pack until the audit closes — custodian is you, deputy is Ravi, and the cover note is the last thing we write.",
      ],
    },
    {
      id: "s8",
      kind: "report",
      title: "Evidence Pack Cover Note",
      prompt:
        "Write the cover note that sits on top of the index: scope, period, numbering, gaps and contacts. The auditor reads it first, so it answers her questions before she asks them.",
      brief:
        "Run the dry run: a colleague who has never seen the pack retrieves five items at random using only the index, and anything over five minutes gets rewritten. Assign a custodian for the audit period with a deputy, and schedule the daily gap check. Then write the cover note covering the pack's scope, the period covered, how entries are numbered, known gaps with remediation dates, who to contact, and what happens to the index after the audit.",
      placeholder:
        "Cover note opening: 41 requirements listed, 38 fully covered, 3 partial with remediation dated before 30 June; custodian Niamh Donnelly, deputy Ravi Menon.",
      hint: "If the dry run fails, the index describes your filing rather than the auditor's path — renumber it around her questions.",
      minWords: 68,
      modelAnswer:
        "This pack indexes 41 requirements the notified-body team can legitimately request: 38 are fully covered and 3 are partial, listed in section 6 with remediation dates before 30 June. Entries are numbered R##_E##_v# and each carries an owner, source system, version, period covered and a retrieval path a stranger can follow unaided. Three known gaps — the Q2 and Q4 access reviews, two supplier reassessments and one missing incident sign-off — have named owners chasing them this week. Retrieval was verified in a dry run on 12 May: five random entries, each under five minutes. Requests arriving mid-audit go to the custodian between 09:00 and 17:00, with the IT administrator as deputy. After the audit the index stays live as the standing evidence register, reviewed quarterly.",
    },
  ],
};

/* ------------------------------------------------------------
   lab-l4-3 — Aquilon Water
   ------------------------------------------------------------ */

const labL43: LabStory = {
  hook:
    "Ten days before the audit committee convenes, the worst control-testing result in five years sits on your screen: 62 controls tested, 14 failed, three of them critical, at a utility serving 1.4 million residents. The regulator has pencilled in an autumn inspection, and the finance director has already closed the wallet.",
  characters: [
    { id: "maria", name: "Maria Feldman", role: "Head of Internal Audit, Aquilon Water", color: "navy" },
    { id: "declan", name: "Declan Moore", role: "IT Operations Manager, Aquilon Water", color: "sky" },
    { id: "gordon", name: "Gordon Hale", role: "Finance Director, Aquilon Water", color: "flame" },
    { id: "aisha", name: "Aisha Karim", role: "Audit Committee Chair", color: "gold" },
  ],
  scenes: [
    {
      id: "s1",
      kind: "dialogue",
      speakerId: "maria",
      lines: [
        "Fourteen of sixty-two controls failed — the worst result in five years — and three are critical: privileged-access removal, backup restoration and chemical-dosing alarm monitoring.",
        "The audit committee wants a remediation plan at its next meeting, ten days from now, and the regulator's inspection follows in the autumn.",
        "Gordon has been clear: no extra headcount, no emergency budget. Write the plan that closes the critical three anyway.",
      ],
    },
    {
      id: "s2",
      kind: "choice",
      speakerId: "aisha",
      prompt:
        "Aisha asks for the raw test results so the committee can set priorities itself. You have one meeting to get this right — what goes in front of her?",
      options: [
        "The full 14-failure register exactly as tested, so the committee sees what we saw.",
        "A triage by exposure: critical, high and moderate with one sentence of exposure each, then the fix plan.",
        "Only the three criticals — spare the committee detail until they are closed.",
        "A narrative explaining why testing was harder this year than last.",
      ],
      answer: 1,
      praise:
        "Correct: the committee sets priorities by exposure, and a triaged list lets it challenge your severity calls in the room.",
      oops:
        "Raw results make the committee do your triage for you, and a partial view invites the question you least want to answer.",
    },
    {
      id: "s3",
      kind: "order",
      speakerId: "maria",
      title: "Triage and root-cause",
      prompt:
        "Fourteen failures and one week to a defensible plan. Put the investigation in the order that takes you from test result to cause.",
      items: [
        "Record whether each failure is design or operating",
        "State the exposure while the gap stays open",
        "Rate severity: critical, high or moderate",
        "Flag the findings the inspection team will ask about first",
        "Ask why until you reach a decision the organisation made or failed to make",
        "Link findings that share one root cause",
      ],
      hint: "Triage decides what gets root-caused first: rate by exposure, then dig.",
    },
    {
      id: "s4",
      kind: "dialogue",
      speakerId: "declan",
      lines: [
        "While you triage: the leaver feed stops at the HR exit flag, so terminations never reach the IAM system — one gap behind the 47 stale accounts and the contractor-group failures.",
        "Backup restoration failed because we never funded a restore environment, not because anyone skipped a step.",
        "One fix closes two findings, but Gordon will only look at tooling with a consequence attached.",
      ],
    },
    {
      id: "s5",
      kind: "inspect",
      speakerId: "declan",
      title: "Audit the remediation register",
      prompt:
        "The draft register is due with the committee pack in a week. Read it as a committee member would and click every line that will not survive scrutiny.",
      lines: [
        {
          text: "Remediation register v0.9 — Aquilon Water — 14 findings from annual control testing.",
        },
        {
          text: "F-03 fix: automate leaver deprovisioning via the HRIS feed — owner: IT Ops — due 30 Sep — completion test: retest 100% of leavers from the last 60 days.",
        },
        {
          text: "F-03 stopgap: deploy a privileged-access management tool once the budget is approved.",
          issue:
            "A stopgap must run this week without new spend — a tool awaiting purchase is a plan, not a control.",
        },
        {
          text: "F-05 root cause: human error — the analyst missed the revocation at exit.",
          issue: "Human error describes a person, not the system that let the revocation be missed.",
        },
        {
          text: "F-09 fix: quarterly backup restoration test — owner: IT Ops — due 15 Oct — completion test: restored set verified against RTO.",
        },
        {
          text: "F-11 stopgap: weekly manual sweep of leaver accounts, logged in the access register — does not cover agency contractors.",
        },
        {
          text: "F-12 fix: recalibrate chemical-dosing alarm thresholds — owner: Controls Engineer — due: TBC.",
          issue: "No date the committee can hold anyone to, and TBC is how findings drift past the inspection.",
        },
      ],
    },
    {
      id: "s6",
      kind: "match",
      speakerId: "gordon",
      title: "Sequence, resource and fund",
      prompt:
        "Every line of the plan carries a consequence. Match each situation on the left to the response that keeps the timeline honest.",
      left: [
        "One IT Ops lead owns two of the three critical fixes",
        "A critical fix needs tooling with no budget line",
        "The teams already carry a full BAU backlog",
        "Exposure has to fall every week from today",
        "A high finding lands after the committee meeting",
      ],
      right: [
        "Reconcile effort against real capacity, then cut scope or extend dates and say what moves",
        "Record the plan's own delivery risk and name a deputy for that person",
        "Put it on the dated timeline with its dependencies and state the exposure that stays open",
        "Isolate a funding ask with cost, consequence of refusal and a decision date",
        "Sequence by exposure closed per week: stopgaps live in week one, criticals closed by day 30",
      ],
      pairs: [1, 3, 0, 4, 2],
      hint: "Match on the decision the plan must record, not on similar wording.",
    },
    {
      id: "s7",
      kind: "dialogue",
      speakerId: "aisha",
      lines: [
        "Here is the committee pack template: status of all 14 findings, what closed since testing, what stays open and why, and the three criticals with stopgap and retest dates.",
        "I meet in ten days and approve nothing that says on track without a date and a name attached.",
        "Bring the retest schedule as well — closure means tested, not implemented.",
      ],
    },
    {
      id: "s8",
      kind: "report",
      title: "Control Remediation Plan",
      prompt:
        "Write the remediation plan for the audit committee: triaged findings, fixes, stopgaps, funding asks and how you will prove closure. Every claim needs an owner, a date and a test.",
      brief:
        "Define how each fix is verified — the independent retest, the evidence that closes the finding, who signs it off and when — and write the closure test before the fix starts. Build the committee pack: status of all 14 findings, what has closed, what remains open with reasons, and the three criticals shown with stopgap and retest dates. Finish with the monthly reporting metric, the escalation rule when a date slips, and one paragraph on what these failures say about the control environment the plan must also address.",
      placeholder:
        "Opening: F-03 privileged-access removal is stopped today by a weekly leaver sweep and closes on 30 September via the HRIS feed, with an independent retest signed by Internal Audit on 15 October.",
      hint: "Write the closure test before the fix starts: teams finish work, not verification, when the deadline gets tight.",
      minWords: 68,
      modelAnswer:
        "All 14 findings are triaged by exposure: 3 critical, 6 high and 5 moderate, each carrying a one-sentence exposure and a design-or-operating label. The critical three close within 30 days. F-03 is contained now by a weekly manual sweep of leaver accounts and fixed by an HRIS-to-IAM feed built in-house by 30 September; F-09 runs restoration tests against a borrowed environment until the test rig is funded; F-12 runs tightened dosing-alarm thresholds under engineer sign-off this week. F-03 and F-05 share one root cause, so a single fix closes both. Closure means tested: Internal Audit retests each fix against a criterion written before the work starts. The committee gets one metric — critical findings open, updated monthly — and any slipped date escalates to the chair within 48 hours.",
    },
  ],
};

export const LAB_STORIES_L4: Record<string, LabStory> = {
  "lab-l4-1": labL41,
  "lab-l4-2": labL42,
  "lab-l4-3": labL43,
};
