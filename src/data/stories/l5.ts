import type { LabStory } from "../../types";

/* ------------------------------------------------------------
   Level 5 — Story-mode missions
   lab-l5-1  Kestrel Payments      · Incident response under NIS2 + GDPR
   lab-l5-2  Larkfield Housing     · 72-hour notification package
   lab-l5-3  Marlowe University    · Risk-based audit programme
   ------------------------------------------------------------ */

const labL51: LabStory = {
  hook:
    "Tuesday, 06:52: the only lit room in Kestrel Payments' Dublin office is the SOC, where two file servers glow with a countdown nobody started.",
  characters: [
    { id: "niamh", name: "Niamh Corrigan", role: "Chief Information Security Officer", color: "navy" },
    { id: "declan", name: "Declan Foley", role: "Data Protection Officer", color: "mint" },
    { id: "orla", name: "Orla Byrne", role: "Head of Payment Operations", color: "sky" },
    { id: "siobhan", name: "Siobhan Keane", role: "Chief Risk Officer", color: "flame" },
  ],
  scenes: [
    {
      id: "s1",
      kind: "dialogue",
      speakerId: "niamh",
      lines: [
        "06:40 this morning: a ransom note on FS-01 and FS-02, and evidence that our customers' ID documents were copied out before encryption began.",
        "We are an important entity under NIS2 and we process personal data under GDPR, so two clocks start the moment we become aware — not when the investigation closes.",
        "The attacker gives us 72 hours, the partner bank wants answers before their open, and the board will judge the first four hours of this response.",
      ],
    },
    {
      id: "s2",
      kind: "choice",
      speakerId: "niamh",
      prompt:
        "Payment services are still clearing transactions and you have console access to both file servers. What do you authorise in the first 60 minutes?",
      options: [
        "Take all payment services offline until the attacker is fully evicted.",
        "Isolate the file-server segment, block the VPN, image before cleanup, keep payment services running.",
        "Hold all action until forensics confirms how far the attacker has moved.",
        "Meet the attacker's payment demand and buy ourselves 72 hours.",
      ],
      answer: 1,
      praise:
        "Containment that preserves evidence while customers keep transacting is exactly the trade the plan is built on.",
      oops:
        "Waiting for forensic certainty gives the attacker another day, and wiping first leaves you with nothing to explain.",
    },
    {
      id: "s3",
      kind: "classify",
      speakerId: "orla",
      title: "Sort the first-hour actions",
      prompt:
        "The incident channel is full of suggestions from six people at once. Sort each action into when it belongs — or whether it belongs at all.",
      buckets: ["First hour", "Before recovery", "Rule out"],
      items: [
        {
          text: "Block the compromised VPN appliance at the gateway",
          bucket: 0,
          hint: "The entry point closes before anything else.",
        },
        {
          text: "Forensic images of FS-01 and FS-02 before anyone touches them",
          bucket: 0,
          hint: "Evidence collected after cleanup is evidence you no longer have.",
        },
        {
          text: "Internal admin credential reset and session revocation",
          bucket: 0,
          hint: "Stolen sessions do not expire politely.",
        },
        {
          text: "Patch the VPN firmware to the vendor's fixed release",
          bucket: 1,
          hint: "A hardened platform is a precondition for restoring services.",
        },
        {
          text: "Restore the file servers from clean backups and re-test",
          bucket: 1,
          hint: "Recovery only counts once the entry point is closed.",
        },
        {
          text: "Pay the attacker's demand before the 72 hours expire",
          bucket: 2,
          hint: "Payment buys nothing you can enforce and marks you as a payer.",
        },
      ],
    },
    {
      id: "s4",
      kind: "dialogue",
      speakerId: "declan",
      lines: [
        "Three sample ID documents from our archive appeared on a public paste site at 08:12.",
        "That moves us from suspected exfiltration to exposed identity-fraud risk: Article 33 is met and Article 34 is now on the table.",
        "I am calling the DPC out-of-hours contact; your awareness timestamp and severity call, in writing, within the hour.",
      ],
    },
    {
      id: "s5",
      kind: "inspect",
      speakerId: "niamh",
      title: "Audit the NIS2 timeline",
      prompt:
        "The draft NIS2 reporting schedule is pinned in the incident channel. Click every line that would fail a regulator's early review.",
      lines: [
        { text: "Awareness recorded: Tuesday 06:40 — ransom note and copy evidence seen on FS-01/FS-02." },
        {
          text: "Early warning to the national CSIRT: due Thursday 06:40, 48 hours from awareness.",
          issue: "NIS2 sets the early warning at 24 hours — Wednesday 06:40.",
        },
        { text: "Early warning content: significant incident suspected, no attribution claimed, containment underway." },
        { text: "Attribution at hour 24: stated as under investigation; not required for the early warning." },
        {
          text: "Incident notification: due Monday 06:40, signed by the Head of Payment Operations.",
          issue: "The notification falls at 72 hours — Friday 06:40 — and must carry a named accountable executive.",
        },
        { text: "Final report: within one month of the incident notification, covering impact, root cause and mitigation." },
        {
          text: "Submission channel: security-report@kestrel-payments.example, monitored 09:00–17:00 on business days.",
          issue: "A business-hours mailbox is not a channel for a deadline that lands overnight.",
        },
        {
          text: "CSIRT named contact and out-of-hours number recorded, with the approver named for each submission.",
        },
      ],
    },
    {
      id: "s6",
      kind: "order",
      speakerId: "declan",
      title: "Sequence the GDPR calls",
      prompt:
        "The DPC clock runs on its own track beside NIS2. Put the Articles 33 and 34 decision in the order a regulator will read it.",
      items: [
        "Confirm the awareness timestamp: Tuesday 06:40, to the minute",
        "Assess the risk to customers' rights and freedoms from the exposed ID documents",
        "Notify the Data Protection Commission within 72 hours of awareness",
        "Decide whether customers are told without undue delay because the risk is high",
        "Record the reasoning — including any decision not to notify",
      ],
      hint: "An undocumented decision not to notify is a second breach waiting to be found.",
    },
    {
      id: "s7",
      kind: "dialogue",
      speakerId: "siobhan",
      lines: [
        "The board secretary needs the pack in ninety minutes: containment decision, severity call with the awareness timestamp, one combined timeline.",
        "NIS2 and GDPR travel as a single document, with owners and content against every deadline — two versions will be read as two failures.",
        "Write the version the board can sign without calling us back with a question.",
      ],
    },
    {
      id: "s8",
      kind: "report",
      title: "File the response package",
      prompt:
        "Assemble everything you have cleared into one package for the incident commander. It becomes the base for both regulatory submissions and the board update.",
      brief:
        "Give the first-hour containment decision with its authorisation, the severity classification with the exact awareness timestamp, and one combined NIS2/GDPR notification timeline with owners and content. Close it out: the post-incident review with the two-day detection gap, corrective actions carrying owner, date and control reference, evidence retention under legal hold, and a four-sentence statement for the board.",
      placeholder:
        "Containment: file-server VLAN isolated 07:05, VPN blocked, payment services kept running, CISO approval logged. Awareness Tue 06:40, SEV-1 declared 07:20; CSIRT early warning due Wed 06:40, DPC notification due Fri 06:40.",
      hint: "Write it so the timeline can be read aloud at 3 a.m. without anyone asking who owns the next step.",
      minWords: 62,
      modelAnswer:
        "Containment: at 07:05 the file-server VLAN was isolated and the VPN blocked at the gateway, CISO approval logged, payment services kept running, and both file servers imaged before cleanup. Awareness: Tuesday 06:40, SEV-1 declared 07:20. One combined timeline runs from that timestamp — CSIRT early warning by Wednesday 06:40 with no attribution claimed, incident notification and the Article 33 filing to the DPC by Friday 06:40, Article 34 communication issued without undue delay on high risk, final NIS2 report within one month, each with a named owner. The post-incident review lands within two weeks: the two-day VPN detection gap becomes CA-01 — patch within 14 days of vendor release, owner Infrastructure Lead, due 30 November, control CTL-22, retest in Q1 — and evidence is retained under legal hold.",
    },
  ],
};

const labL52: LabStory = {
  hook:
    "Friday, 17:10, Sheffield: a support officer's phone lights up with a stranger's rent statement, and Larkfield Housing Association's seventy-two-hour clock starts mid-conversation.",
  characters: [
    { id: "priya", name: "Priya Nair", role: "Data Protection Officer", color: "navy" },
    { id: "daniel", name: "Daniel Okafor", role: "Head of IT Services", color: "sky" },
    { id: "tom", name: "Tom Ashworth", role: "Supported Services Manager", color: "mint" },
    { id: "margaret", name: "Margaret Boyle", role: "Chief Executive", color: "flame" },
  ],
  scenes: [
    {
      id: "s1",
      kind: "dialogue",
      speakerId: "priya",
      lines: [
        "At 17:10 we confirmed the portal misconfiguration: correspondence, rent statements and support-case notes were reachable by anyone holding a link — for nine days.",
        "Roughly 12,400 residents are affected, some of them in domestic-abuse support cases where the content itself is dangerous.",
        "The ICO clock started at discovery and expires Monday 17:10; the local paper will call on Tuesday and the board wants one agreed version of what goes to whom.",
      ],
    },
    {
      id: "s2",
      kind: "choice",
      speakerId: "priya",
      prompt:
        "It is Friday evening of a bank holiday weekend and the download logs are not ready. What do you set in motion tonight?",
      options: [
        "Patch quietly, watch the logs, and brief the board on Tuesday once the picture is clear.",
        "Send every resident a holding email now, before the notify decisions are made.",
        "Roll back the configuration, invalidate the links, and open the decision record with the 17:10 awareness timestamp.",
        "Wait for the forensic review before treating this as a personal-data breach at all.",
      ],
      answer: 2,
      praise: "Secure the exposure, then write the decisions — that order holds up in a Monday-morning review.",
      oops: "Patching quietly while the clock runs means the decisions get written after the deadline instead of before it.",
    },
    {
      id: "s3",
      kind: "match",
      speakerId: "priya",
      title: "Anchors and deadlines",
      prompt:
        "Every element of the weekend plan hangs off a different anchor. Link each one to the statement that governs it.",
      left: [
        "Awareness — Fri 17:10",
        "ICO notification under Article 33",
        "Notice to affected residents",
        "Domestic-abuse support cases",
        "Download activity — unconfirmed",
      ],
      right: [
        "Due without undue delay where the risk to rights is high",
        "Anchor for every deadline in the plan",
        "Reaches a safer channel than the address on file",
        "Label as an estimate and give its basis",
        "Due Monday 17:10, 72 hours from awareness",
      ],
      pairs: [1, 4, 0, 2, 3],
      hint: "Nothing is dated from the ticket being escalated — everything is dated from the 17:10 awareness moment.",
    },
    {
      id: "s4",
      kind: "dialogue",
      speakerId: "tom",
      lines: [
        "A resident rang the emergency line at 18:40 with the link — she had found her own rent statement and a support note on it.",
        "One of the exposed notes names a refuge address, and that resident is moving tonight as a precaution.",
        "Priya wants the support cases handled channel-first: a named call before any letter, and never to the address on file.",
      ],
    },
    {
      id: "s5",
      kind: "choice",
      speakerId: "daniel",
      prompt:
        "Portal logs confirm roughly 12,400 affected residents, but forensics cannot yet say how many records were downloaded. How do you handle that figure in the ICO submission?",
      options: [
        "Report 12,400 as a confirmed fact with no qualification, so the number reads as solid.",
        "Give approximately 12,400 as an estimate with its portal-log basis, and mark download activity as still under investigation.",
        "Leave the figure out entirely until forensics closes, then send the complete notification.",
        "Round to 12,000 and present it as exact so nobody questions the precision.",
      ],
      answer: 1,
      praise: "An estimate you can defend beats a number you cannot repeat.",
      oops: "False precision or a missing figure both tell the regulator you do not know your own data.",
    },
    {
      id: "s6",
      kind: "classify",
      title: "Sort the resident notice",
      prompt:
        "Three people are drafting the resident notice at once. Decide what belongs in it, what stays out, and what needs a safer channel.",
      buckets: ["In the notice", "Keep out", "Separate channel"],
      items: [
        {
          text: "What happened and the nine days the portal was exposed",
          bucket: 0,
          hint: "Plain language, facts first.",
        },
        {
          text: "Which of their own information was visible, in plain words",
          bucket: 0,
          hint: "Residents need to recognise their own data in the description.",
        },
        {
          text: "One named contact and the ICO reference number",
          bucket: 0,
          hint: "A single contact keeps the helpline answerable.",
        },
        {
          text: "Legal advice on Larkfield's liability and compensation exposure",
          bucket: 1,
          hint: "Drafting-room content never belongs in a resident letter.",
        },
        {
          text: "A letter to support-case residents at the address on file",
          bucket: 2,
          hint: "The address on file may be the address they fled.",
        },
        {
          text: "Internal debate about whether to challenge a future ICO fine",
          bucket: 1,
          hint: "Settle that in the decision record, not in public.",
        },
      ],
    },
    {
      id: "s7",
      kind: "dialogue",
      speakerId: "margaret",
      lines: [
        "Before midnight I want one agreed version: decision record with deadlines, the ICO submission, the resident notice, the board update.",
        "Every line carries one name and one send time — I am not approving anything that says the team.",
        "Give me the weekend sequence and I will sign it; Monday 17:10 does not negotiate.",
      ],
    },
    {
      id: "s8",
      kind: "report",
      title: "Release the notification package",
      prompt:
        "Compile the weekend's outputs into the package the CEO signs tonight. Keep it in the order the board will read it.",
      brief:
        "Provide the decision record — confirmed and suspected facts with their sources, the 17:10 awareness timestamp, and each notify decision with reasons and deadlines measured from it. Then the three drafts: the ICO submission, the plain-language resident notice with a safer channel for support cases, and the board update, each with an owner and a send time. Finish with the hour-by-hour sequence from Friday evening to Tuesday morning, what is retained and for how long, the date of the follow-up notification, and the two sentences for the local paper.",
      placeholder:
        "DR-01 opened Fri 17:10 — notify the ICO, deadline Mon 17:10, owner Compliance Lead, approved by the CEO. Mon 09:00 ICO submission, Mon 12:00 resident letters queued, Mon 16:00 board update.",
      hint: "Put one name and one time against every submission before the weekend starts.",
      minWords: 66,
      modelAnswer:
        "DR-01 opened Friday 17:10: confirmed — 12,400 residents, rent statements, correspondence and support notes exposed for nine days via portal misconfiguration; suspected — download activity, under investigation. Notify the ICO: Article 33 deadline Monday 17:10, submission owner Compliance Lead, approved by the CEO, covering nature, categories, approximate numbers, likely consequences, a named contact, corrective actions and a commitment to supplement. Residents are told under Article 34 without undue delay: plain-language notice from Monday 12:00, most at-risk first, support cases reached by named phone call rather than post to the address on file, one contact in every message. The board update travels Monday 16:00. Press lines rehearsed Monday afternoon; logs, screenshots and the decision record retained for six years, and the follow-up notification is dated when forensics closes.",
    },
  ],
};

const labL53: LabStory = {
  hook:
    "21:40 in Marlowe University's old library: last year's audit plan lies on the committee table with the words rolled forward circled in red, and the new head of internal audit arrives in three weeks.",
  characters: [
    { id: "fiona", name: "Prof. Fiona Hargreaves", role: "Chair of the Audit Committee", color: "navy" },
    { id: "duncan", name: "Duncan Aveling", role: "Acting Head of Internal Audit", color: "sky" },
    { id: "carys", name: "Dr Carys Ellis", role: "Head of Research Services", color: "mint" },
    { id: "helen", name: "Helen Marsh", role: "University Secretary", color: "grape" },
  ],
  scenes: [
    {
      id: "s1",
      kind: "dialogue",
      speakerId: "fiona",
      lines: [
        "The committee has rejected the plan as it stands: last year's list with three items changed is not assurance, and the minutes will say so.",
        "Research-data handling and the eight campus commercial partnerships have gone four years without an audit, and external examiners will ask why.",
        "You have three weeks before the new head starts and four auditors for the whole year — bring me a programme the committee can challenge and still sign.",
      ],
    },
    {
      id: "s2",
      kind: "choice",
      speakerId: "fiona",
      prompt:
        "The enterprise risk register, four years of audit history and the funder correspondence are on the table. Where do you start?",
      options: [
        "Map where money, data and reputation concentrate and build a 30–40 area universe from it.",
        "Roll last year's plan forward and swap out the three items the committee objected to.",
        "Ask each faculty and directorate which area they would most like audited this year.",
        "Audit only the two four-year-old areas and defer ranking work until the new head settles in.",
      ],
      answer: 0,
      praise: "A universe built from risk rather than history is exactly what the committee said it would accept.",
      oops: "Rolling forward, voting on favourites, or rushing at two areas all reproduce last year's blind spots.",
    },
    {
      id: "s3",
      kind: "order",
      speakerId: "duncan",
      title: "Sequence the build",
      prompt:
        "The committee will ask how you got to this list. Put the build steps in the order that makes the ranking reproducible.",
      items: [
        "Assemble the 30–40 area audit universe",
        "Assign risk themes and drop areas with no assurance question",
        "Publish the scoring weights before publishing any ranking",
        "Score every area and rank the universe",
        "Select engagements from the top, reserving mandatory and follow-up slots",
      ],
      hint: "Publish the weights first — a selection nobody can reproduce is a selection nobody can defend.",
    },
    {
      id: "s4",
      kind: "dialogue",
      speakerId: "carys",
      lines: [
        "Two changes since Monday: the funder has fixed its compliance visit for June, so one engagement now has a date you cannot move.",
        "And a food-safety incident at one of the campus operators has landed on the enterprise risk register.",
        "Research-data handling and the commercial partnerships both move up — build a plan that can absorb a re-rank.",
      ],
    },
    {
      id: "s5",
      kind: "inspect",
      speakerId: "duncan",
      title: "Inspect the schedule",
      prompt:
        "Duncan's draft 12-month schedule is circulating for comment. Click every line that would not survive committee scrutiny.",
      lines: [
        { text: "E-01 Research-data handling — Jan–Mar — 24 auditor-days (plan 4, fieldwork 14, report 4, follow-up 2)." },
        {
          text: "E-04 Funder-compliance audit — Oct–Nov, dates pending confirmation.",
          issue: "June is confirmed, so the fixed engagement must be placed before anything else.",
        },
        {
          text: "E-05 Commercial partnerships review — high risk, last audited 2021 — deferred to next cycle.",
          issue: "A deferred high-risk area needs a stated reason and a coverage entry, not a silent slip.",
        },
        {
          text: "Demand 184 auditor-days against 156 available; variance accepted, no rescoping.",
          issue: "Twenty-eight days of overload must be closed by scoping changes, not accepted.",
        },
        { text: "Continuous testing on expenses and procurement transactions: 12 auditor-days instead of 30 fieldwork days." },
        { text: "Reporting and follow-up held separately: 26 auditor-days in reserve across the year." },
        {
          text: "Coverage claim: 60% of high-risk areas assured this cycle.",
          issue: "A coverage percentage needs a defined denominator and the baseline it is measured against.",
        },
      ],
    },
    {
      id: "s6",
      kind: "match",
      speakerId: "fiona",
      title: "Coverage and independence",
      prompt:
        "The clerk checks every claim against the arrangements behind it. Link each statement to the rule it must satisfy.",
      left: [
        "Coverage percentage",
        "A high-risk area not audited this cycle",
        "The head's former finance role",
        "Advisory work accepted from a faculty",
        "External quality assessment",
      ],
      right: [
        "Say it now and name the date it will be covered",
        "Do not audit anything the head previously owned",
        "Quote the percentage only after naming the denominator",
        "Due date confirmed for the audit function itself",
        "Recorded separately and never counted as assurance",
      ],
      pairs: [2, 0, 1, 4, 3],
      hint: "Coverage claims are read by regulators — define what you are measuring before you quote how much.",
    },
    {
      id: "s7",
      kind: "dialogue",
      speakerId: "helen",
      lines: [
        "The clerk has sent the pack format: ten pages, risk universe as an annex, five working days before the March meeting.",
        "She expects the scoring sheet, the coverage claim with its denominator, and the quarterly dashboard alongside it.",
        "Draft to that format and the committee will argue about your risk calls instead of your arithmetic.",
      ],
    },
    {
      id: "s8",
      kind: "report",
      title: "Submit the audit programme",
      prompt:
        "Package the mission as the programme the committee receives. Keep the annexes in the order the clerk expects.",
      brief:
        "Produce the 12-month risk-based programme: the risk universe with themes and last-audit dates, the published scoring weights and ranking, selected engagements with one-line rationales and dates, and deferred areas with reasons. Add the capacity statement in auditor-days, the coverage claim with its denominator and the areas outside assurance, the independence arrangements, and the committee dashboard with mid-year re-rank triggers and the two-sentence pitch for the vice-chancellor.",
      placeholder:
        "AU-14 research-data handling — themes: funder compliance, data protection, export control; rank 2, E-01 Jan–Mar. Coverage claim: 100% of rank 1–8 within 24 months, baseline 63%.",
      hint: "Give the committee one page it can challenge: weights, ranking, capacity, coverage — in that order.",
      minWords: 68,
      modelAnswer:
        "The programme ranks a 34-area universe against published weights — residual risk, change since last assurance, time since last audit, stakeholder concern, regulatory attention. Eleven engagements follow the ranking: research-data handling (E-01, January to March) and the eight commercial partnerships (E-07, scoped as a review) close four-year gaps, with funder compliance anchored in June where the funder fixed it. Demand is 184 auditor-days against 156; E-07 rescoping and continuous testing over expenses and procurement close the gap. Coverage claim: 100% of rank 1–8 within 24 months, baseline 63%; AU-05 sits outside assurance this cycle, named for Q1 next year. The committee dashboard reports plan versus actual, finding ageing, overdue actions and uncovered themes, and re-ranks mid-year on three triggers: merger, funding suspension, serious incident.",
    },
  ],
};

export const LAB_STORIES_L5: Record<string, LabStory> = {
  "lab-l5-1": labL51,
  "lab-l5-2": labL52,
  "lab-l5-3": labL53,
};
