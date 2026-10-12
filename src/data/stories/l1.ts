import type { LabStory } from "../../types";

/* ------------------------------------------------------------
   Level 1 — story-mode missions
   lab-l1-1  NordPay (Hamburg fintech)        classify · inspect · order
   lab-l1-2  Sable & Rowe (Edinburgh wealth)  match · choice · classify
   lab-l1-3  Fenwick Energy (Leeds supplier)  order · inspect · match
   ------------------------------------------------------------ */

const labL11: LabStory = {
  hook:
    "Friday, 17:50, Hamburg: the Series C diligence portal opens in nine days, and NordPay’s entire obligation inventory is a shared-drive folder called GRC_stuff with two owners and no index.",
  characters: [
    { id: "lena", name: "Lena Voss", role: "Chief Executive Officer, NordPay", color: "navy" },
    { id: "tobias", name: "Tobias Rehder", role: "Head of IT", color: "sky" },
    { id: "amara", name: "Amara Osei", role: "Legal Counsel and DPO", color: "grape" },
    { id: "joost", name: "Joost van Dam", role: "Series C lead partner", color: "gold" },
  ],
  scenes: [
    {
      id: "s1",
      kind: "dialogue",
      speakerId: "lena",
      lines: [
        "The Series C lead wants an ISO 27001 certificate and a clean GDPR evidence pack before he releases the closing schedule.",
        "Two enterprise merchants are asking for a SOC 2 report, and until today nobody could tell me which of those actually bind us.",
        "You are our external GRC consultant. By Friday I need the first honest map: what applies to NordPay, who owns it, and where the seams are.",
      ],
    },
    {
      id: "s2",
      kind: "choice",
      speakerId: "lena",
      prompt:
        "The diligence portal opens in nine days and only one workstream can be briefed first. Where do you start?",
      options: [
        "Ask each team to write up what they already do — IT, Legal and the COO each produce a page.",
        "Inventory what actually binds NordPay — law, contract and certification targets — before anyone documents activity.",
        "Draft the ISO 27001 gap assessment first, since the certificate is the hardest item on the list.",
        "Copy a scope-note template from a previous client and fill in the NordPay details.",
      ],
      answer: 1,
      praise: "Correct sequence: you cannot scope activity until you know which obligations are real.",
      oops: "Starting from activity or from a single certification gives you a busy plan that can still miss a binding obligation.",
    },
    {
      id: "s3",
      kind: "classify",
      speakerId: "amara",
      title: "Tag the instruments",
      prompt:
        "Amara has forwarded everything the teams could remember. Sort each one into a law, a certifiable standard, or a voluntary framework.",
      buckets: ["Law", "Standard", "Framework"],
      items: [
        {
          text: "GDPR — governs the personal data of NordPay’s 1.2 million wallet customers",
          bucket: 0,
          hint: "It is a regulation, so it binds NordPay directly as law.",
        },
        {
          text: "German Money Laundering Act (GwG) — customer due diligence on wallet funding",
          bucket: 0,
          hint: "National statute transposed into German law, so it belongs in the law bucket.",
        },
        {
          text: "ISO/IEC 27001 — the certificate the Series C lead requires",
          bucket: 1,
          hint: "A certifiable requirements standard: you either pass the audit or you do not.",
        },
        {
          text: "SOC 2 Trust Services Criteria — requested by two enterprise merchants",
          bucket: 1,
          hint: "An attestation standard auditors test against, demanded here by customer contract.",
        },
        {
          text: "NIST Cybersecurity Framework — a control baseline NordPay may adopt voluntarily",
          bucket: 2,
          hint: "Good-practice guidance with no legal force behind it.",
        },
        {
          text: "COBIT — governance framework for structuring IT oversight",
          bucket: 2,
          hint: "A framework organises how you govern; nothing obliges NordPay to adopt it.",
        },
      ],
    },
    {
      id: "s4",
      kind: "dialogue",
      speakerId: "amara",
      lines: [
        "Before you draft anything: we hold no records of processing activities under Article 30 — not one page.",
        "The credit-decision engine also calls a US model vendor on every application, and that sub-processor has never appeared in a contract.",
        "If the diligence team finds either of those before we do, the clean GDPR evidence pack condition fails on day one.",
      ],
    },
    {
      id: "s5",
      kind: "inspect",
      speakerId: "tobias",
      title: "Review the lines draft",
      prompt:
        "Tobias has drafted a three-lines assignment for the board pack. Click every line that puts ownership in the wrong place.",
      lines: [
        { text: "Line 1 — Engineering runs quarterly access reviews on production systems." },
        {
          text: "Line 1 — The risk team runs those access reviews, because engineering is always heads-down.",
          issue: "Second line is doing first-line work instead of setting the standard and challenging it.",
        },
        { text: "Line 2 — The risk team defines the control standard and reports exceptions to the board." },
        { text: "Line 1 — Product owners sign vendor security assessments before a contract is issued." },
        {
          text: "Line 3 — The certification body designs the control set NordPay will be assessed against.",
          issue: "The assessor cannot design the controls they later audit; that is management’s work.",
        },
        {
          text: "Line 2 — Legal performs customer due-diligence checks on high-risk wallet users.",
          issue: "Customer due diligence is an operational first-line task, not a second-line challenge role.",
        },
        { text: "Line 3 — Co-sourced internal assurance reports annually to the audit committee, independent of management." },
      ],
    },
    {
      id: "s6",
      kind: "order",
      speakerId: "lena",
      title: "Rank the gaps",
      prompt:
        "Lena wants the gaps ranked by the date each one starts hurting — earliest first, and the one with no date at all goes last.",
      items: [
        "No Article 30 record of processing — the GDPR evidence pack is due to the investor on 21 October.",
        "No ISO 27001 control set or Statement of Applicability — due to the investor on 28 October.",
        "No SOC 2 report — the two enterprise merchants set a 30-day clock that expires on 10 November.",
        "No owner for the incident-response playbook — the board reviews it in December.",
        "The policy folder has no version history — untidy, but nobody external has asked for it.",
      ],
      hint: "Every gap carries the date it bites; sort on that date and leave the undated one for last.",
    },
    {
      id: "s7",
      kind: "dialogue",
      speakerId: "joost",
      lines: [
        "Friday at 09:00 my investment committee reads whatever you send — here is the four-section scope-note template we expect.",
        "One page, no appendix: entities and systems, applicable instruments, the three-lines assignment, and your top three gaps with named owners.",
        "Send it to Lena by Thursday 18:00 so she can read it before we speak.",
      ],
    },
    {
      id: "s8",
      kind: "report",
      title: "Write the scope note",
      prompt:
        "Draft the one-page scope note in the template Joost handed you. It is the final deliverable of this mission and is written for the CEO, not for auditors.",
      brief:
        "Pull your inventory, stakeholder list, three-lines assignment and ranked gaps into four sections: in-scope entities and systems, applicable instruments, the three-lines assignment, and the top three gaps with proposed owners. Close with one paragraph on what the GRC programme will and will not cover in its first year. Keep it clear, specific and free of jargon — the CEO reads it once.",
      placeholder:
        "In scope: NordPay GmbH, the wallet app, the credit-decision engine and all EU customer personal data; out of scope: the US subsidiary, covered in phase two.",
      hint: "If a sentence would not change any decision, cut it — a scope note nobody reads fails.",
      minWords: 70,
      modelAnswer:
        "Scope note — NordPay GmbH. In scope: the wallet app, the credit-decision engine and EU customer personal data; out of scope: the US subsidiary, phase two. Applicable instruments: GDPR and the German Money Laundering Act as binding law; ISO 27001 and SOC 2 as certification targets demanded by the investor and merchants; NIST CSF as voluntary guidance. Three lines: Engineering and Product own and evidence controls first line; the risk team sets standards, challenges second line; co-sourced assurance reports to the board third line. Top gaps: no Article 30 record — owner DPO, due 21 October; no ISO control set — owner Head of IT, due 28 October; unowned incident playbook — owner COO, December. Year one covers these three gaps only; everything else waits.",
    },
  ],
};

const labL12: LabStory = {
  hook:
    "Tuesday, 19:05, Edinburgh: twelve interview slots of forty-five minutes must be in diaries before Friday, and the COO’s operating-model review opens on 1 April whether the picture is ready or not.",
  characters: [
    { id: "iona", name: "Iona MacLeod", role: "Chief Operating Officer", color: "navy" },
    { id: "raj", name: "Raj Sandhu", role: "Head of Advisory", color: "flame" },
    { id: "callum", name: "Callum Fraser", role: "Compliance Officer", color: "sky" },
    { id: "nadia", name: "Nadia Hassan", role: "Internal Audit Lead", color: "mint" },
  ],
  scenes: [
    {
      id: "s1",
      kind: "dialogue",
      speakerId: "iona",
      lines: [
        "Three compliance officers, no shared policy library, and three different answers to the question of who owns risk.",
        "Before April’s operating-model review I need evidence, not folklore: twelve interviews across the three lines, starting Monday.",
        "If the contradictions get smoothed over, the review in April will be built on the loudest voice in the room.",
      ],
    },
    {
      id: "s2",
      kind: "choice",
      speakerId: "raj",
      prompt:
        "Raj offers you fifteen minutes between client calls and suggests you interview his two senior advisers instead. Your plan needs forty-five minutes with him.",
      options: [
        "Take the fifteen minutes — the advisers see the process more often anyway.",
        "Counter with forty-five minutes in a slot he picks, booked around the decisions only he can describe.",
        "Drop him from the plan and cover advisory through his two deputies.",
        "Send the full question set by email and mark the interview complete.",
      ],
      answer: 1,
      praise: "You protected the seat that owns client risk decisions — deputies would repeat his line rather than test it.",
      oops: "Fifteen minutes of delegated answers gives you the process as drawn, not as it runs.",
    },
    {
      id: "s3",
      kind: "match",
      speakerId: "iona",
      title: "Match the interviewees",
      prompt:
        "Iona has skimmed your shortlist. Link each interviewee to the line they sit in and the one thing only they can tell you.",
      left: [
        "Head of Advisory",
        "Compliance officer (acquired firm)",
        "Internal audit lead",
        "Wealth planner, Manchester",
        "Chief Operating Officer",
      ],
      right: [
        "Third line — knows which controls were tested and which were assumed.",
        "First line — decides suitability exceptions for clients face to face.",
        "Executive — wants one owner for risk and knows where the bodies are buried.",
        "Second line — signs off advice files and holds the only exception log.",
        "First line — owns the advice process as it actually runs, not as documented.",
      ],
      pairs: [4, 3, 0, 1, 2],
      hint: "First line does the work, second line sets and challenges, third line tests — the executive owns the outcome.",
    },
    {
      id: "s4",
      kind: "dialogue",
      speakerId: "callum",
      lines: [
        "Between the three of us compliance officers, the same advice file gets signed off at three different stages — and each of us keeps a separate procedure.",
        "There is no shared version to point at, only three inboxes and one spreadsheet that predates the last acquisition.",
        "Whoever writes the operating model in April will be writing over that mess whether it has been mapped or not.",
      ],
    },
    {
      id: "s5",
      kind: "choice",
      speakerId: "nadia",
      prompt:
        "In the pilot interview the compliance officer promises the approval procedure ‘is on the shared drive’ but leaves without sending it, and her exception log lives only in her inbox.",
      options: [
        "Record the procedure as verified — she confirmed it exists and described it convincingly.",
        "Log it as unverified, ask for the procedure and the last three exception approvals within the week, and open a gap if nothing arrives.",
        "Write the procedure from her spoken description and cite the interview as your evidence.",
        "Leave it to internal audit — you are only here to write the process document.",
      ],
      answer: 1,
      praise: "That is the rule: an artefact or a documented gap, never a belief carried forward as fact.",
      oops: "A description you accepted today becomes a finding you cannot defend in April.",
    },
    {
      id: "s6",
      kind: "classify",
      speakerId: "nadia",
      title: "Sort your claims",
      prompt:
        "Your notes from week one are full of statements. Sort each into what you were told, what you verified, and what you assumed.",
      buckets: ["Told", "Verified", "Assumed"],
      items: [
        {
          text: "The compliance officer says she signs off every adviser hire — one interview, no artefact seen.",
          bucket: 0,
          hint: "A single testimony is a claim, not a fact, until something proves it.",
        },
        {
          text: "Advice procedure v4 opened live from the compliance share, with three exception approvals attached.",
          bucket: 1,
          hint: "You saw the artefact yourself, so it leaves the realm of hearsay.",
        },
        {
          text: "You assumed the audit committee meets quarterly because the papers arrive in March, June and September.",
          bucket: 2,
          hint: "Nobody told you this — you inferred it, so it must be checked before it enters the synthesis.",
        },
        {
          text: "The Head of Advisory emails you the adviser-hiring workflow, dated 2 April.",
          bucket: 1,
          hint: "A dated artefact sent to you is evidence rather than opinion.",
        },
        {
          text: "The COO states that the Manchester team keeps no records — you have no artefact either way.",
          bucket: 0,
          hint: "That is her belief passing through your notes; it needs its own evidence ask.",
        },
        {
          text: "Advisers hold discretionary limits above £250k — you inferred it from client tiers in the brochure.",
          bucket: 2,
          hint: "You filled the gap yourself, which is exactly what must never reach the COO as fact.",
        },
      ],
    },
    {
      id: "s7",
      kind: "dialogue",
      speakerId: "iona",
      lines: [
        "Send me the two-page synthesis by the 28th; the review pack locks the next morning.",
        "Lead with the contradictions between people — that is the part the executive committee will argue about.",
        "Route the claim list to whoever can settle it, and tell me plainly what you could not verify.",
      ],
    },
    {
      id: "s8",
      kind: "report",
      title: "Synthesise for the COO",
      prompt:
        "Write the two-page synthesis for Iona. It is the final deliverable of this mission and must stand on its own without your raw notes.",
      brief:
        "Cover how decisions actually flow across the three lines, where the same question got different answers, the ownership gaps that matter, and the five follow-ups you need before the operating-model review. End with a one-paragraph statement of what you could not verify and why. Write so the COO can act without re-reading your notes, and route the contradiction list to the people who can settle it.",
      placeholder:
        "Finding 1: three compliance officers sign off the same advice file at different stages — no single accountable owner (confirmed in 4 of 4 interviews).",
      hint: "Lead with the contradictions between people, not with summaries of each person.",
      minWords: 70,
      modelAnswer:
        "Synthesis for the COO. Finding 1: three compliance officers approve the same advice file at different stages, each keeping its own procedure — confirmed in four of four interviews; no single accountable owner. Finding 2: advisers describe suitability overrides as a conversation while second line describes a logged approval; the record is missing, so the real process sits between the two accounts. Finding 3: no shared policy library — two acquired firms run their own documents and version control stops at each inbox. Follow-ups: obtain all three procedure versions, settle the override record with the Head of Advisory, name one policy owner, confirm who signs off adviser hires, verify audit committee cadence. Unverified: the claim that Manchester keeps no records, since no artefact arrived within the week.",
    },
  ],
};

const labL13: LabStory = {
  hook:
    "Wednesday, 08:15, Leeds: a 40-page citation dump, a product launch checklist and eight working days stand between Fenwick Energy’s smart-meter app and an executive committee that has already been promised a date.",
  characters: [
    { id: "priya", name: "Priya Raghavan", role: "General Counsel", color: "navy" },
    { id: "dean", name: "Dean Whitfield", role: "Head of Product, smart-meter app", color: "flame" },
    { id: "elaine", name: "Elaine Crawford", role: "Data Protection Officer", color: "sky" },
    { id: "gordon", name: "Gordon Fairbairn", role: "Chief Operating Officer", color: "gold" },
  ],
  scenes: [
    {
      id: "s1",
      kind: "dialogue",
      speakerId: "priya",
      lines: [
        "The board wants an obligation summary before the launch goes to committee on the 18th, and marketing has already told customers when the app arrives.",
        "Legal has sent forty pages of citations; product has sent a launch checklist; nobody has turned either into a decision.",
        "You have eight working days to translate both into two pages the executive committee can own.",
      ],
    },
    {
      id: "s2",
      kind: "choice",
      speakerId: "dean",
      prompt:
        "Dean wants a first draft on his desk by tomorrow so the launch page can stand as announced. Where do you start?",
      options: [
        "Draft the two-page summary now from the template, then fit the citations in around it.",
        "Sort the citations and the checklist into what actually binds this app, dropping the rest with a one-line reason.",
        "Read all forty pages end to end before choosing any structure, so that nothing is missed.",
        "Ask Legal and product to rewrite their own material in plain English and wait for the rewrites.",
      ],
      answer: 1,
      praise: "Right first move: only sources that bind the app become duties, and dropping the rest is a decision you can defend.",
      oops: "Writing before sorting produces an elegant two pages that cannot be traced back to anything binding.",
    },
    {
      id: "s3",
      kind: "order",
      speakerId: "priya",
      title: "Sequence the pipeline",
      prompt:
        "The committee will ask how forty pages became two. Put the steps of your citation-to-duty pipeline in the order you will run them.",
      items: [
        "Sort every citation and checklist item into statutory duties, licence conditions, customer or supplier contracts, and internal standards.",
        "Drop anything that neither binds nor promises anything for this app, with a one-line reason.",
        "Rewrite each surviving source as a duty of ten words or fewer, in language a product manager can act on.",
        "Resolve vague words like ‘appropriate’ or ‘reasonable’ into what they mean for this specific app.",
        "Keep the source reference on every line so anything later cut can still be traced back.",
      ],
      hint: "Nothing is rewritten until you know it binds, and no line ever loses its reference.",
    },
    {
      id: "s4",
      kind: "dialogue",
      speakerId: "elaine",
      lines: [
        "One thing before you assign owners: the app’s usage analytics have been going to a vendor in the US since the beta test.",
        "Half-hourly readings linked to an address are personal data, and that transfer was never in a contract or a privacy notice.",
        "Nobody on the launch checklist knew, which tells you exactly why the committee wants this summary.",
      ],
    },
    {
      id: "s5",
      kind: "inspect",
      speakerId: "priya",
      title: "Audit the owner table",
      prompt:
        "The draft owner table is heading to the programme board. Click every line that breaks an ownership rule.",
      lines: [
        { text: "D-02 lawful-basis notice in the app — owner: Product Manager (line 1); consulted: DPO." },
        {
          text: "D-05 retention window for half-hourly readings — owner: the Launch Committee.",
          issue: "A committee cannot be an owner; name one person who can be marked down.",
        },
        { text: "D-07 meter data routed through approved channels — owner: Head of Metering Operations (line 1); consulted: compliance." },
        {
          text: "D-09 analytics supplier SLA — owner: Commercial Manager; the supplier’s own policy will cover it.",
          issue: "An owner outside the company only delivers what a contract term obliges them to — name the clause.",
        },
        {
          text: "D-11 security testing before launch — owner: unassigned; product assumes the supplier tests, the supplier assumes product tests.",
          issue: "Two teams each assume the other holds it — name one accountable owner and record the other as consulted.",
        },
        { text: "D-04 register of processing activities — owner: DPO (line 2); consulted: Product." },
        { text: "D-13 customer redress route for billing disputes — owner: Customer Services Manager (line 1); consulted: Legal." },
      ],
    },
    {
      id: "s6",
      kind: "match",
      speakerId: "gordon",
      title: "Match duty to consequence",
      prompt:
        "Gordon wants to know what each miss actually costs. Link every duty to the consequence the committee will feel.",
      left: [
        "D-04 lawful-basis notice missing at first reading",
        "D-11 readings sent through unapproved channels",
        "D-09 analytics supplier SLA unsigned at launch",
        "D-05 no retention schedule for half-hourly readings",
        "D-12 ‘fully encrypted’ launch claim unsupported",
      ],
      right: [
        "Contract breach with the supplier and no remedy for delivery delays",
        "Regulator enforcement for unlawful processing, plus a launch delay",
        "Board embarrassment when the claim cannot be evidenced",
        "Customer redress and deletion demands once readings outlive their purpose",
        "Licence-condition breach — data travelling through channels the supply licence does not allow",
      ],
      pairs: [1, 4, 0, 3, 2],
      hint: "Match on who can punish you: regulator, licence, counterparty, customer, then the board.",
    },
    {
      id: "s7",
      kind: "dialogue",
      speakerId: "priya",
      lines: [
        "Here is the two-page template the executive committee reads: table on page one, blockers and decisions on page two.",
        "It reaches me on the 16th so it can be circulated on the 17th.",
        "Write for readers who know the business but not the law — and name the deferred items so nobody assumes they were forgotten.",
      ],
    },
    {
      id: "s8",
      kind: "report",
      title: "Write the two pages",
      prompt:
        "Compose the obligation summary itself — the final deliverable this mission has been building toward. Submit it as your mission report.",
      brief:
        "Page one is a table of duties — source, plain requirement, owner, deadline, evidence, consequence — grouped by theme; page two holds the top three blockers, the decisions the committee must take, and what is deliberately deferred to phase two. Write every sentence for a reader who knows the business but not the law. Close with one paragraph on how the brief stays current when the regulation or the product changes.",
      placeholder:
        "Blocker 1: no retention schedule for half-hourly readings — decide the 30-day versus 13-month window by 10 June (owner: DPO).",
      hint: "Read the last draft aloud as if you were on the committee: any sentence you would question out loud gets rewritten.",
      minWords: 70,
      modelAnswer:
        "Smart-meter app — obligation summary. Page one, statutory: lawful-basis notice in the app before the first reading on 12 June — owner DPO, evidenced by approved copy in the release; licence: readings pass only through approved channels (supply licence condition 27) — owner Head of Metering Operations, evidenced by the routing review; contract: analytics supplier SLA signed before launch — owner Commercial Manager, evidenced by the executed clause; internal standard: pre-launch security test passed — owner Product Manager, evidenced by the test report. Missing these risks enforcement, licence breach, contractual gap or board embarrassment. Blockers: retention window undecided (10 June), US transfer absent from the privacy notice (5 June), supplier SLA unsigned (8 June). Deferred to phase two: budgeting features and the partner API.",
    },
  ],
};

export const LAB_STORIES_L1: Record<string, LabStory> = {
  "lab-l1-1": labL11,
  "lab-l1-2": labL12,
  "lab-l1-3": labL13,
};
