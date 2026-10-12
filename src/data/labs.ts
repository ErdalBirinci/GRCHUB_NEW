import type { Lab } from "../types";
import { LAB_STORIES } from "./stories";

/**
 * GRCHub hands-on labs — 18 labs, three per level across the 24-week programme.
 * Five steps each, rising word floors, 90 XP on completion.
 * Each lab carries industry / orgSize / stakes dossier chips for the briefing card.
 */
const RAW_LABS: Lab[] = [
  {
    id: "lab-l1-1",
    levelId: "l1",
    title: "Scope a GRC Programme",
    summary:
      "Map a fintech's regulatory landscape, stakeholders and three lines into the scope note every GRC programme starts from.",
    scenario:
      "NordPay is a 240-person fintech in Hamburg offering a buy-now-pay-later wallet to 1.2 million customers in Germany and the Netherlands. Its Series C lead has made an ISO 27001 certificate and a clean GDPR evidence pack conditions of closing, and two enterprise merchants have asked for a SOC 2 report. Until now, security, privacy and risk work has been ad hoc — split between a two-person IT team, Legal and the COO, with no shared inventory of obligations. The CEO has asked you for the first honest map: what applies to NordPay, who owns it, and where the seams are. Get it wrong and the company will chase the wrong certification while a real obligation sits unowned.",
    deliverable:
      "A one-page GRC scope note covering applicable instruments, named stakeholders, the three-lines assignment and the top three unowned gaps.",
    industry: "Consumer fintech",
    orgSize: "240 employees",
    stakes: "Series C closing conditions at risk",
    steps: [
      {
        id: "lab-l1-1-s1",
        title: "Inventory the instruments",
        brief:
          "List every law, regulation, standard and framework that plausibly binds NordPay, tagging each one as law, standard or framework. For each entry add one sentence on why it applies — customer data, sector, customer contract or certification target. Aim for six to eight entries and do not pad the list with instruments you cannot justify.",
        placeholder:
          "GDPR (law) — NordPay processes EU customer personal data to make credit decisions.",
        hint: "Start with obligations forced by law or by customer contracts before adding voluntary good-practice frameworks.",
        minWords: 30,
      },
      {
        id: "lab-l1-1-s2",
        title: "Name the stakeholders",
        brief:
          "Identify eight to ten people or groups with a real stake in the outcome, from the board down to engineering and the external auditor. For each, record what they decide, what they need to see and how often. Include at least one external party such as a regulator, a customer or the certification body.",
        placeholder:
          "Chief Risk Officer — chairs the risk committee — monthly risk report — decides appetite breaches.",
        hint: "Ask of every name: what decision would stop if this person left the room?",
        minWords: 38,
      },
      {
        id: "lab-l1-1-s3",
        title: "Draw the three lines",
        brief:
          "Assign each GRC activity you listed to the first, second or third line under the IIA Three Lines Model (2020). Justify at least four placements, one in each line, and flag any activity that currently sits in the wrong line. Ownership has to end up with the business, not with the risk team.",
        placeholder:
          "Access reviews — first line: system owners run them, the risk team only sets the standard.",
        hint: "If the second line is doing the work instead of setting and challenging it, you have found a misplaced activity.",
        minWords: 46,
      },
      {
        id: "lab-l1-1-s4",
        title: "Expose the gaps",
        brief:
          "Compare your inventory against what NordPay actually has today and write down the three most material gaps — obligations with no owner, controls with no evidence, or stakeholders who do not know their role. For each gap, state the consequence if it is still open at Series C due diligence. Rank them from most to least urgent.",
        placeholder:
          "No records of processing under Art. 30 — the DPO cannot evidence scope — due-diligence blocker.",
        hint: "The gap that blocks a closing condition or a customer contract outranks a gap that only embarrasses you internally.",
        minWords: 56,
      },
      {
        id: "lab-l1-1-s5",
        title: "Write the scope note",
        brief:
          "Pull everything into a one-page scope note with four sections: in-scope entities and systems, applicable instruments, the three-lines assignment, and the top three gaps with proposed owners. Close it with one paragraph on what the GRC programme will and will not cover in its first year. Write for the CEO, not for auditors — clear, specific and free of jargon.",
        placeholder:
          "In scope: NordPay GmbH, the wallet app, the credit-decision engine, all EU customer personal data. Out of scope: the US subsidiary, covered in phase two.",
        hint: "If a sentence would not change any decision, cut it — a scope note nobody reads is a scope note that fails.",
        minWords: 70,
      },
    ],
    xp: 90,
    durationMin: 30,
  },
  {
    id: "lab-l1-2",
    levelId: "l1",
    title: "Interview the Three Lines",
    summary:
      "Interview twelve people across first, second and third line, then turn what you hear into a written picture of how GRC really works.",
    scenario:
      "Sable & Rowe is a 400-person wealth-management boutique in Edinburgh advising 6,400 private clients. After two years of growth by acquisition it has three compliance officers, no shared policy library, and a new chief operating officer who cannot get a straight answer on who actually owns risk. You joined last month as the firm's first GRC analyst, and the COO has asked you to interview twelve people across front-line advisory, the compliance and risk team, internal audit and the executive before anyone writes a process document. You have three weeks, forty-five minutes per interview, and a strong suspicion that the same question gets three different answers depending on who you ask. What you produce becomes the evidence base for the operating-model review that starts in April — get it wrong and you will document folklore instead of reality.",
    deliverable:
      "A twelve-person interview plan with role-specific question sets, plus a two-page synthesis of conflicts, gaps and follow-ups for the COO.",
    industry: "Wealth management",
    orgSize: "400 employees",
    stakes: "Operating-model review starts in April",
    steps: [
      {
        id: "lab-l1-2-s1",
        title: "Map the interviewees",
        brief:
          "List the twelve interviewees by role and line — at least four from the first line, three from the second, two from the third line and the rest from the executive. For each, record why they are on the list, what only they can tell you, and how you will win forty-five minutes in their diary. Drop anyone whose testimony would merely repeat someone else's.",
        placeholder:
          "Head of Advisory, Manchester — first line — owns client risk decisions; only source on how suitability checks really happen.",
        hint: "If two names would tell you the same story, replace one with the person who disagrees with them.",
        minWords: 32,
      },
      {
        id: "lab-l1-2-s2",
        title: "Write the question set",
        brief:
          "Draft eight to ten open questions that work for every interviewee, plus four probes for each role family. Ask about what happens, who decides, where the record lives and what breaks under pressure — never about what the policy says. Include one question that politely invites disagreement: “tell me about the last time this process failed.” Finish with a closing question asking what they assumed you already knew.",
        placeholder:
          "When a client complaint escalates, who decides the response, and where is that decision written down?",
        hint: "Questions starting “what” and “when” get facts; questions starting “why” get justifications — you need both.",
        minWords: 42,
      },
      {
        id: "lab-l1-2-s3",
        title: "Plan the evidence asks",
        brief:
          "For every interviewee, list the artefact you will ask them to send afterwards — a workflow, a spreadsheet, an approval trail, a ticket — so each claim can be checked rather than believed. Note who holds it, what format it arrives in and how long you expect it to take. Anything nobody can produce within a week becomes a documented gap in your synthesis rather than a fact you repeat.",
        placeholder:
          "Compliance officer — latest version of the advice-approval procedure plus the last three exception approvals.",
        hint: "Interviews tell you what people believe; artefacts tell you what happens. Plan to collect both in the same meeting.",
        minWords: 50,
      },
      {
        id: "lab-l1-2-s4",
        title: "Run and record",
        brief:
          "Take structured notes under four headings — roles, decisions, records, friction — and write each answer as a factual sentence, not a quote dump. Within 24 hours send a five-line summary to the interviewee for correction, and flag any claim that contradicts what someone else told you. Keep a running list of unverified claims so the synthesis never presents opinion as fact.",
        placeholder:
          "Claim C-04: second line signs off all adviser hires — contradicted by Head of Advisory (2 Apr); unresolved.",
        hint: "Separate what you were told, what you verified and what you assumed — three columns, every time.",
        minWords: 56,
      },
      {
        id: "lab-l1-2-s5",
        title: "Synthesise for the COO",
        brief:
          "Write the two-page synthesis: how decisions actually flow across the three lines, where the same question got different answers, the ownership gaps that matter, and the five follow-ups you need before the operating-model review. End with a one-paragraph statement of what you could not verify and why. Write it so the COO can act without re-reading your notes, and route the contradiction list to the people who can settle it.",
        placeholder:
          "Finding 1: three compliance officers sign off the same advice file at different stages — no single accountable owner (confirmed in 4 of 4 interviews).",
        hint: "Lead with the contradictions between people, not with summaries of each person — that is where the real picture lives.",
        minWords: 70,
      },
    ],
    xp: 90,
    durationMin: 40,
  },
  {
    id: "lab-l1-3",
    levelId: "l1",
    title: "Write the Obligation Brief",
    summary:
      "Translate a pile of citations and a product checklist into a two-page obligation summary an executive committee can own.",
    scenario:
      "Fenwick Energy is a 700-person supplier of gas and electricity to 480,000 households and small businesses across the north of England, and it is about to launch a smart-metering app that reads half-hourly consumption. The board has asked for a two-page obligation summary before the launch goes to committee: which duties the app creates, who owns each one, and what happens if they are missed. Legal has sent 40 pages of citations, the product team has sent a launch checklist, and nobody has translated either into decisions. You have eight working days and a launch date that marketing has already announced. The summary goes to the executive committee on the 18th, and the launch will not pass without it. Miss the mark and the committee will either delay a launch customers have already been promised, or approve a product the company cannot defend to its regulator.",
    deliverable:
      "A two-page obligation summary: duties grouped by source, plain-language requirement, owner, deadline, evidence and consequence, ending with the top three launch blockers.",
    industry: "Energy supply",
    orgSize: "700 employees",
    stakes: "Smart-meter launch blocked without it",
    steps: [
      {
        id: "lab-l1-3-s1",
        title: "Collect the sources",
        brief:
          "Sort Legal's citations and the product checklist into four piles — statutory duties, licence and regulator conditions, contractual commitments to customers and suppliers, and internal standards Fenwick has already promised to follow. Drop anything that neither binds nor promises anything for this app, with a one-line reason. Aim for a source list of no more than twelve entries, each carrying a reference you can cite in the brief.",
        placeholder:
          "Licence condition — smart-meter data may only pass through approved channels; ref: supply licence, condition 27.",
        hint: "If you cannot say why a source applies to this app, it is background reading, not an obligation.",
        minWords: 34,
      },
      {
        id: "lab-l1-3-s2",
        title: "Translate to duties",
        brief:
          "Rewrite each source as operational duties of ten words or fewer, one duty per line, in language a product manager could act on. Where the source says “appropriate” or “reasonable”, write what it means for this app at Fenwick before moving on. Keep the reference on every line so anything you later cut can still be traced back to its source.",
        placeholder:
          "Half-hourly readings become personal data once linked to an address — handle as customer data in every downstream system.",
        hint: "A duty nobody could pass or fail is not a duty — rewrite it until someone could be marked down for missing it.",
        minWords: 42,
      },
      {
        id: "lab-l1-3-s3",
        title: "Assign owners and lines",
        brief:
          "Give every duty one accountable owner by name and role, then place it in the first, second or third line. Resolve the duties that look like nobody's: where two teams each assume the other holds it, name one and record the other as consulted. Flag any duty whose owner sits outside the company — a supplier or partner — and name the contract term that makes them deliver it.",
        placeholder:
          "D-09 consent wording inside the app — owner: Product Manager (first line); consulted: DPO; no supplier involved.",
        hint: "Owners must be people who can change the product; a committee cannot be an owner.",
        minWords: 48,
      },
      {
        id: "lab-l1-3-s4",
        title: "Set deadlines and consequences",
        brief:
          "For each duty, record when it bites — launch date, first data collection, annual reporting — and the consequence of missing it: regulator enforcement, contract breach, customer redress or board embarrassment. Rank the consequences honestly, including the reputational one marketing would rather not name. Then mark every duty that must be complete before launch as a blocker, with the date it has to be signed off.",
        placeholder:
          "D-04 lawful-basis notice in the app — due before the first reading on 12 June — missing it risks enforcement and a delayed launch.",
        hint: "A deadline that is really a launch dependency belongs in the blocker column even if nobody has said so out loud.",
        minWords: 56,
      },
      {
        id: "lab-l1-3-s5",
        title: "Write the two pages",
        brief:
          "Compose the summary itself: page one is a table of duties — source, plain requirement, owner, deadline, evidence, consequence — grouped by theme; page two holds the top three blockers, the decisions the committee must take, and what is deliberately deferred to phase two. Write every sentence for a reader who knows the business but not the law. Close with one paragraph on how the brief stays current when the regulation or the product changes.",
        placeholder:
          "Blocker 1: no retention schedule for half-hourly readings — decide the 30-day versus 13-month window by 10 June (owner: DPO).",
        hint: "Read the last draft aloud as if you were on the committee: any sentence you would question out loud gets rewritten.",
        minWords: 72,
      },
    ],
    xp: 90,
    durationMin: 50,
  },
  {
    id: "lab-l2-1",
    levelId: "l2",
    title: "Build a Live Risk Register",
    summary:
      "Turn a messy incident list into structured cause→event→effect risks with scores, owners and treatments a risk committee can steer by.",
    scenario:
      "Cartwheel Logistics runs contract warehousing and a warehouse-management SaaS for 90 European shippers from Rotterdam. Last quarter the platform suffered three customer-visible outages, an API key leaked into a public code repository, and a freezer-integration link failed at a client site — yet the only risk record the company owns is a list of fourteen complaint emails in the COO's inbox. Its cyber insurer has warned that renewal in eight weeks will require a current register with named owners. The board has asked you to turn the mess into something they can steer by. Done well, this becomes the baseline for every treatment decision the company makes this year.",
    deliverable:
      "A ten-entry register with cause→event→effect statements, inherent and residual scores, owners and treatments, plus a top-five escalation list for the risk committee.",
    industry: "Logistics SaaS",
    orgSize: "Mid-size, 90 shipper clients",
    stakes: "Cyber insurance renewal in 8 weeks",
    steps: [
      {
        id: "lab-l2-1-s1",
        title: "Rewrite incidents as risks",
        brief:
          "Take the raw complaint list — outages, the leaked API key, the failed integration — and rewrite each one as a cause → event → effect statement that describes uncertainty, not history. Keep to ten entries and merge duplicates so that one risk equals one decision. Reject any statement that names a fix instead of a risk.",
        placeholder:
          "Cause: no key rotation → Event: credentials leak publicly → Effect: attacker reaches customer shipment data.",
        hint: "If your sentence contains the word “should”, it is a control idea — rewrite it as what could happen.",
        minWords: 30,
      },
      {
        id: "lab-l2-1-s2",
        title: "Score inherent risk",
        brief:
          "Score each entry for inherent likelihood and impact on the 5×5 scale before any treatment, and justify each score in one line with evidence such as incident frequency or data sensitivity. Use the full range of the scale — a register where everything is a 3 prioritises nothing. Record the inherent rating next to each entry.",
        placeholder: "R-02 inherent: L4 × I4 = 16 (High) — three customer-visible outages on one service.",
        hint: "Anchor likelihood to how often it has actually happened, and impact to what the CEO would have to explain to a customer.",
        minWords: 38,
      },
      {
        id: "lab-l2-1-s3",
        title: "Choose treatments and controls",
        brief:
          "For each risk, pick exactly one treatment — avoid, mitigate, transfer or accept — and state the concrete control or action that delivers it. Acceptance must be explicit and is only legitimate for scores inside appetite. Write each control so someone could test it later, not as an aspiration.",
        placeholder:
          "R-02 mitigate — automated 90-day key rotation plus alerts when keys appear in public repositories.",
        hint: "Write every control so an auditor could ask “show me” and you could answer within a day.",
        minWords: 46,
      },
      {
        id: "lab-l2-1-s4",
        title: "Score residual and assign owners",
        brief:
          "Score the residual likelihood and impact the treatment will achieve, and explain the reduction in one sentence — no credit for controls that are only planned and unfunded. Give every risk one accountable owner by name and a due date for the treatment. The residual score must be the honest one, not the one that looks best.",
        placeholder:
          "R-02 residual: L2 × I3 = 6 — owner P. Okafor, Head of Platform; rotation live by 30 June.",
        hint: "If you cannot name the owner without checking the org chart twice, the risk is not really owned.",
        minWords: 56,
      },
      {
        id: "lab-l2-1-s5",
        title: "Prioritise and escalate",
        brief:
          "Sort the register by residual score and pick the top five you would put in front of the risk committee. For each, write one escalation line: where it sits, what you need from the committee and by when. Finish with a two-sentence health warning about what the register still cannot tell you.",
        placeholder:
          "R-02 sits at 6 against an appetite of 4 — decision needed on funding automated key scanning by 15 May.",
        hint: "Escalate the decision, not the data: the committee's job is choosing, not reading.",
        minWords: 68,
      },
    ],
    xp: 90,
    durationMin: 35,
  },
  {
    id: "lab-l2-2",
    levelId: "l2",
    title: "Design a KRI Set",
    summary:
      "Build a small set of key risk indicators with numeric thresholds, owners and pre-agreed responses for a SaaS platform.",
    scenario:
      "Beaconly sells a B2B HR-analytics platform used by 410 companies across the EU. Its monthly risk report is a wall of green vanity metrics — uptime, ticket counts, training completion — while last year's near-misses, a stale privileged account and an unpatched third-party SDK, only surfaced after customers noticed. The Chief Security Officer wants indicators that turn noise into early warning and tell the on-call team exactly what to do when a threshold trips. You have been asked to design that set across the platform's four risk domains. A KRI nobody acts on is decoration.",
    deliverable:
      "A five-indicator KRI set with green/amber/red thresholds, owners, data sources, cadence and a pre-agreed response for every red.",
    industry: "HR-analytics SaaS",
    orgSize: "B2B SaaS, 410 clients",
    stakes: "Near-misses surfacing too late",
    steps: [
      {
        id: "lab-l2-2-s1",
        title: "Pick candidate indicators",
        brief:
          "Draft six candidate KRIs across four domains: availability, vulnerability management, access control and third parties. For each, tie it to the specific risk it warns about and note where the data will come from. Reject any indicator that only describes activity rather than exposure.",
        placeholder:
          "Vulnerability management — % of internet-facing systems with critical CVEs older than 15 days (source: scanner).",
        hint: "A useful KRI moves before the loss does; if it changes only after an incident, it is a lagging metric.",
        minWords: 32,
      },
      {
        id: "lab-l2-2-s2",
        title: "Set the thresholds",
        brief:
          "Give each KRI numeric green, amber and red thresholds with units, and justify the red line in one sentence using regulation, appetite or observed loss. Thresholds must be observable straight from the data source — no “low” or “significant”. Where you have no history yet, state what you will use until you do.",
        placeholder:
          "Critical CVEs on internet-facing systems: green ≤ 2, amber 3–5, red ≥ 6 — red where exposure outlives our 7-day patch appetite.",
        hint: "Set red where you would genuinely stop other work to fix it, not where it is merely uncomfortable.",
        minWords: 42,
      },
      {
        id: "lab-l2-2-s3",
        title: "Assign owners and cadence",
        brief:
          "Name one accountable owner per KRI, the team that supplies the data, the reporting frequency and the tool it comes from. Flag any KRI whose data you cannot extract automatically today and say what it will take to fix that. An ownerless KRI becomes a number nobody defends.",
        placeholder:
          "KRI-03 owner: Head of IT Ops; source: IAM console export; weekly; manual until the Q3 automation.",
        hint: "Pick owners by who can actually change the number, not by who presents the slide.",
        minWords: 50,
      },
      {
        id: "lab-l2-2-s4",
        title: "Define the responses",
        brief:
          "For every KRI, write the response that fires at amber and the response that fires at red — the action, the authority that triggers it and the timeframe, all pre-agreed. The red response must be executable without a fresh meeting. Keep each response to two sentences.",
        placeholder:
          "Red: within 4 hours the CISO authorises an emergency change window and freezes new deploys on the affected service.",
        hint: "If the response begins with “discuss”, it will not happen at 3 a.m. — name the person and the action.",
        minWords: 60,
      },
      {
        id: "lab-l2-2-s5",
        title: "Trim for the board",
        brief:
          "Cut the set to the five indicators that deserve board visibility and explain in one line each what decision they inform. Keep the remainder as operational metrics with a different audience. Close by describing how the set will be reviewed: cadence, who attends, and the criteria for retiring or replacing an indicator.",
        placeholder:
          "Board KRI-01: critical CVEs on internet-facing systems — informs whether to fund dedicated remediation sprints.",
        hint: "Board slides want decisions, dashboards want detail — split the set by audience, not by importance.",
        minWords: 72,
      },
    ],
    xp: 90,
    durationMin: 30,
  },
  {
    id: "lab-l2-3",
    levelId: "l2",
    title: "Write the Risk Appetite Statement",
    summary:
      "Turn board unease into testable appetite and tolerance lines with breach rules, owners and escalation the business can use without a lawyer.",
    scenario:
      "Fairhaven Markets runs 210 supermarkets and a loyalty app used by 3.1 million members from its base in Leeds. Two events have shaken the board: a card-skimming incident at 40 stores that went undetected for eleven weeks, and a four-hour app outage on the first Saturday of the Christmas campaign that cost an estimated £600,000 in abandoned baskets. The chair has said she is tired of hearing that risk is “being managed” and wants a written statement of what the company is willing to risk, what it is not, and what happens when a line is crossed. The non-executive committee meets in five weeks. You have been asked to draft it — the first one the company has ever had — and to make it specific enough that store operations and IT can use it without a lawyer in the room.",
    deliverable:
      "A board-ready risk appetite statement: five to eight appetite lines with numeric tolerances, breach triggers, named escalation paths and a review schedule.",
    industry: "Grocery retail",
    orgSize: "210 stores, 3.1m members",
    stakes: "Board losing patience with vague assurance",
    steps: [
      {
        id: "lab-l2-3-s1",
        title: "Frame the domains",
        brief:
          "Choose the five to seven risk domains the board actually decides about — customer data, payment fraud, availability, third parties, regulatory conduct, people — and for each write one sentence on why the board needs a line rather than a paragraph. Exclude domains where no decision would change. The domains you pick become the structure of the statement, so make them match how Fairhaven is run, not how a framework is organised.",
        placeholder:
          "Payment fraud — the board funds detection technology here, so it needs a line it can test after every incident.",
        hint: "Ask of each domain: which decision did we struggle to make last year? That is where appetite is missing.",
        minWords: 34,
      },
      {
        id: "lab-l2-3-s2",
        title: "Write the appetite lines",
        brief:
          "For each domain, write the appetite line as a plain assertion of what the company will and will not accept, and make it testable — a number, a frequency or a hard prohibition. Ban vague words such as “minimal”, “robust” and “appropriate”; where you use one, define it numerically in the same sentence. Each line must be short enough to appear on a slide and survive being read aloud to a sceptical director.",
        placeholder:
          "We accept no unexplained card fraud above 0.05% of monthly card turnover, and zero skimming left undetected for more than 7 days.",
        hint: "If two reasonable people could score the same month differently, the line is not testable yet — add the number.",
        minWords: 44,
      },
      {
        id: "lab-l2-3-s3",
        title: "Set tolerances and triggers",
        brief:
          "Give each appetite line a tolerance band — the range inside which operations may act alone — and the trigger that escalates beyond it: the measure, the threshold, the timeframe and who is notified within hours rather than days. Include a trigger for sustained near-misses, not only losses, since both of this year's events began as signals nobody owned. State explicitly what stops automatically when a trigger fires.",
        placeholder:
          "Availability: tolerance 99.5% monthly; below 99.3% in two months of a quarter triggers CISO notification to the risk committee within 48 hours.",
        hint: "Tolerances must sit inside real operational variance, or teams will learn to ignore the alarm.",
        minWords: 50,
      },
      {
        id: "lab-l2-3-s4",
        title: "Assign owners and breach rules",
        brief:
          "Name one accountable owner per appetite line, the forum that reviews it and the frequency, then write the breach procedure: who declares a breach, who may accept it temporarily, for how long, and where that acceptance is recorded. A breach must produce a dated decision, not a footnote. Include one worked example based on the skimming incident showing what would have been escalated under these rules.",
        placeholder:
          "Breach B-2 declared by Head of Payments 14 Mar: acceptance limited to 30 days, logged in the risk register, expires without renewal.",
        hint: "Write the breach path before the appetite — most statements fail the first time someone has to admit a line was crossed.",
        minWords: 58,
      },
      {
        id: "lab-l2-3-s5",
        title: "Land the statement",
        brief:
          "Assemble the statement: purpose and scope, the appetite lines with tolerances, ownership and escalation, the breach process, and the review cycle with dates. Add a one-page summary the chair can read in three minutes and a short note on what the statement does not cover. Then explain how it will be embedded — which targets, budgets and supplier contracts get checked against it first — and what you will report to the committee in the first quarter after approval.",
        placeholder:
          "Quarter 1 report: five appetite lines, two amber against tolerance, one breach declared and closed — first committee view 9 July.",
        hint: "An appetite statement that changes no target, no budget and no contract is prose; name the three decisions it will alter.",
        minWords: 72,
      },
    ],
    xp: 90,
    durationMin: 45,
  },
  {
    id: "lab-l3-1",
    levelId: "l3",
    title: "From Clause to Control",
    summary:
      "Build an obligation register entry and map GDPR, NIS2 and ISO 27001 duties onto one shared, testable control.",
    scenario:
      "Vitalis Cloud is a 150-person health-tech SaaS in Lyon that hosts patient-scheduling data for 60 clinics in five countries. Its customers now demand proof that the security obligations of GDPR, the NIS2 Directive and ISO/IEC 27001 are covered by real controls rather than asserted in marketing copy. The DPO has asked you to build the first obligation register entry by hand and map it across all three sources to prove the approach before it is toolised. Two legal clauses that say almost the same thing must end up pointing at one control, not two. This is the lab where compliance stops being a document and becomes a system.",
    deliverable:
      "One complete obligation register entry spanning GDPR Art. 32, NIS2 Art. 21 and ISO 27001:2022 Annex A, mapped to a shared control with evidence source and a documented gap.",
    industry: "Health-tech SaaS",
    orgSize: "150 employees",
    stakes: "Customer due diligence at stake",
    steps: [
      {
        id: "lab-l3-1-s1",
        title: "Extract the clause duties",
        brief:
          "Read GDPR Article 32, NIS2 Article 21 and the ISO/IEC 27001:2022 Annex A controls you declare applicable, and rewrite each requirement in plain operational language — one duty per line. Strip the legal wording but keep the reference so every line stays traceable. Aim for eight to twelve duties across the three sources.",
        placeholder:
          "GDPR Art. 32(1)(a) — pseudonymise and encrypt personal data, taking state of the art and cost into account.",
        hint: "Where a sentence contains “appropriate”, write down what “appropriate” means for Vitalis before you map anything.",
        minWords: 32,
      },
      {
        id: "lab-l3-1-s2",
        title: "Build the register entry",
        brief:
          "Create a single obligation register record with these fields: obligation ID, source and reference, plain-language requirement, applicability, accountable owner, evidence expected and review date. Complete every field — “TBD” is a finding waiting to happen. Keep the requirement itself to two sentences at most.",
        placeholder:
          "OBL-014 | GDPR Art. 32(1)(b) | Ongoing confidentiality and integrity of clinic data | Applicable | Owner: CISO | Evidence: access-control policy + review export.",
        hint: "Fill in the owner before the evidence — obligations without names become obligations without outcomes.",
        minWords: 42,
      },
      {
        id: "lab-l3-1-s3",
        title: "Pull in the sibling clauses",
        brief:
          "Find the equivalent duties in NIS2 Article 21 and in the Annex A controls addressing the same risk, and record them as separate register rows with the same field set. Explicitly note where one source is stricter than another, such as an NIS2 measure that GDPR only requires as an “appropriate” measure. Mark the overlaps so they can share a control later.",
        placeholder:
          "OBL-015 | NIS2 Art. 21 | Multi-factor authentication for privileged and remote access — stricter than anything GDPR states explicitly.",
        hint: "When two clauses protect the same interest, keep both rows and let one control carry them — that is where audit effort disappears.",
        minWords: 50,
      },
      {
        id: "lab-l3-1-s4",
        title: "Map to a shared control",
        brief:
          "Design one control that satisfies the obligations you have collected, written as a testable statement: what is done, to what, how often and by whom. Add a control ID, the evidence it produces and the team or tool that produces it. Then list every obligation ID that control satisfies — three sources, one control, one evidence set.",
        placeholder:
          "CTL-07: patient data encrypted at rest with AES-256, keys rotated yearly — evidence: KMS config export + rotation log.",
        hint: "If two obligations need different evidence, they need two controls — do not force the mapping.",
        minWords: 54,
      },
      {
        id: "lab-l3-1-s5",
        title: "Close the gaps",
        brief:
          "Compare the obligations with the controls Vitalis actually runs today and record every mismatch as a gap with severity, remediation, owner and target date. For each gap, write one sentence on the risk of leaving it open and how a clinic customer would view it. Finish with a short note on keeping the mapping current when the regulation changes.",
        placeholder:
          "GAP-03: backups have never been restore-tested — Art. 32(1)(d) requires regular effectiveness testing; owner: Head of Platform; due 30 September.",
        hint: "Rate gaps by whether a customer would still sign, not by how much work they create.",
        minWords: 68,
      },
    ],
    xp: 90,
    durationMin: 40,
  },
  {
    id: "lab-l3-2",
    levelId: "l3",
    title: "Scope the DPIA",
    summary:
      "Decide whether a screening tool needs a full DPIA and write the scoping note that fixes its boundaries, risks and consultation route.",
    scenario:
      "Bundeswerk is a staffing and recruitment group headquartered in Utrecht with 2,500 temporary workers on assignment and a new product: an automated screening tool that ranks applicants for client vacancies by analysing CVs, recorded video answers and online profiles. The works council has asked what the tool does with people's data, the German client whose pilot starts in September wants written assurance, and the DPO has said a full DPIA is probably required but will not sign anything that has not been scoped. Nobody has written the scoping note. You have three weeks to decide the answer, define the boundaries of the assessment and set out the risks it must examine, because the pilot cannot go live without the DPO's signature and the client contract depends on it. Get the scope wrong and the assessment either misses the risk or arrives too late to change the design.",
    deliverable:
      "A DPIA scoping note: necessity verdict, processing boundaries, high-risk criteria met, risk themes, consultation plan and a dated route to sign-off.",
    industry: "Staffing & recruitment",
    orgSize: "2,500 temps on assignment",
    stakes: "Client pilot and contract at risk",
    steps: [
      {
        id: "lab-l3-2-s1",
        title: "Test whether a DPIA is triggered",
        brief:
          "Walk the screening tool against the documented high-risk criteria — systematic evaluation, special-category or inferred data, large scale, vulnerable data subjects, matching or combining datasets, and profiling with legal or similarly significant effects — and record which criteria are met, with a one-line justification each. Then assess necessity: are recorded video answers and external profiles necessary for ranking, or merely convenient? A criterion you cannot evidence is not met.",
        placeholder:
          "Met: systematic evaluation of personal aspects by automated means — the ranking decides who reaches an interview.",
        hint: "One clearly met criterion is enough to trigger the DPIA; list them all anyway, because the regulator will read your reasoning.",
        minWords: 36,
      },
      {
        id: "lab-l3-2-s2",
        title: "Define the processing boundaries",
        brief:
          "Draw the scope: data categories in and out (CV content, video answers, derived scores, profile scrapes), the applicant populations covered, the systems and vendors in the chain, and the proposed retention periods. State explicitly what is excluded — for example manual recruitment already running or decisions the client makes — and why. Name every party: controller, joint controllers if any, and each processor including the model provider.",
        placeholder:
          "In scope: video answers, CV parsing, externally sourced profile data, ranking scores held 6 months. Out of scope: payroll data after hire.",
        hint: "Anything you exclude needs a reason the works council would accept, not a reason that is merely convenient.",
        minWords: 44,
      },
      {
        id: "lab-l3-2-s3",
        title: "Identify the risks to individuals",
        brief:
          "List the risks the assessment must examine, written from the applicant's perspective: what could go wrong for them, how likely and how severe, and the source — training data, proxy variables, opacity, human over-trust, or no route to challenge a decision. Include impacts on opportunities and income, not only data leakage. Separate risks of harm from risks of unlawful processing, because the mitigations for each are different.",
        placeholder:
          "R-03: video scoring penalises non-native speakers — reduced interview chances for protected groups; severity high, likelihood medium.",
        hint: "Ask what a rejected applicant would never be able to prove — invisible scoring errors are the hardest to appeal.",
        minWords: 50,
      },
      {
        id: "lab-l3-2-s4",
        title: "Plan the consultations",
        brief:
          "Set out who must be consulted and in what order: the DPO, the works council under co-determination rules, the client whose pilot precedes launch, and external advisers where you need them. For each, record what you need from them, the question you are putting, and the date their input is required to protect the September pilot. Add how dissenting views will be recorded rather than smoothed over.",
        placeholder:
          "Works council: consulted on ranking criteria and human review — input required by 20 August to protect the pilot date.",
        hint: "Consultation that starts after the design is frozen is theatre — list what could still change because they were asked early.",
        minWords: 56,
      },
      {
        id: "lab-l3-2-s5",
        title: "Recommend and schedule",
        brief:
          "Conclude with a clear verdict: full DPIA required or not, and why; the order in which risks will be assessed; the measures already planned that reduce risk before assessment, including human review of every rejection and an appeal route; the questions the DPIA must still answer; and a timetable to the DPO's signature. Add the review trigger — what change forces the scope to be revisited — and a two-sentence summary for the client's assurance file.",
        placeholder:
          "Verdict: DPIA required (four criteria met). Draft by 5 Sept, DPO sign-off by 26 Sept — pilot cannot open before signature.",
        hint: "End with dates and names — a scoping note without a signature path is advice, not a decision record.",
        minWords: 68,
      },
    ],
    xp: 90,
    durationMin: 45,
  },
  {
    id: "lab-l3-3",
    levelId: "l3",
    title: "Build the Cross-Framework Control Matrix",
    summary:
      "Collapse four rulebooks — ISO 27001, DORA, NIS2 and GDPR — into one control matrix with owners, evidence, coverage ratings and gaps.",
    scenario:
      "Halden Savings Bank is a 1,900-staff mutual savings bank in Leeds serving 1.1 million savers through branches and an app. Three pressures have landed in the same quarter: an ISO/IEC 27001 recertification audit in ten weeks, operational-resilience duties under DORA that its clearing bank now enforces contractually, and two corporate customers asking for a single control matrix that proves NIS2 and GDPR duties are covered rather than asserted. The CISO has stopped maintaining three separate spreadsheets that disagree with each other and wants one matrix as the source of truth, with every duty pointing at a control, an owner and an evidence source. You have six weeks. Miss the recertification and the branch network loses the certification its marketing depends on. Get the matrix right and it also answers the customers' next security questionnaire without another fire drill — the reason the CISO wants it finished before the audit entrance meeting.",
    deliverable:
      "One control matrix covering ISO 27001:2022 Annex A, DORA, NIS2 and GDPR duties: source reference, plain requirement, control ID, owner, evidence, coverage rating and gap.",
    industry: "Mutual savings bank",
    orgSize: "1,900 staff",
    stakes: "ISO recertification audit in 10 weeks",
    steps: [
      {
        id: "lab-l3-3-s1",
        title: "Assemble the duty list",
        brief:
          "Extract the duties from all four sources that plausibly bind Halden — information-security clauses, resilience and third-party duties, incident duties and data-protection obligations — and restate each in plain language with its reference intact. De-duplicate duties that say the same thing while keeping every citation, since each citation is a separate thing the audit will check. Cap the list at 60 duties; beyond that you are recording detail nobody will maintain.",
        placeholder:
          "D-11 | ISO A.5.23 / GDPR Art. 32 | Security of services supplied by IT and cloud providers — one duty, two citations.",
        hint: "Group by the interest protected — access, availability, integrity, disclosure — and the overlaps between sources become obvious.",
        minWords: 38,
      },
      {
        id: "lab-l3-3-s2",
        title: "Design the control set",
        brief:
          "Write the controls as testable statements — what is done, to what, how often, by whom — and give each a stable control ID. Aim for one control carrying several duties wherever the evidence genuinely matches, and force mappings apart where the evidence differs, because a shared control with split evidence is two controls wearing a badge. Note where a duty has no control today rather than inventing one.",
        placeholder:
          "CTL-07: privileged access reviewed quarterly against the approved-role list — carries ISO A.5.18, NIS2 21(e) and the DORA access duty.",
        hint: "Count the duties per control: a matrix of one-to-one mappings documents the spreadsheet, not the system.",
        minWords: 44,
      },
      {
        id: "lab-l3-3-s3",
        title: "Rate coverage and evidence",
        brief:
          "For every duty-control pair, record the evidence the control produces, the system that produces it, how often it appears, and a coverage rating — full, partial or absent — with one line of justification. Test the rating against what exists this month, not what is scheduled. Where coverage is partial, say precisely which fraction of the duty is uncovered, because auditors and customers both ask that follow-up question.",
        placeholder:
          "D-24 coverage: partial — restore tests exist for core banking but not for the app back end (last tested 14 months ago).",
        hint: "Partial coverage is where audit findings hide; write the uncovered fraction in numbers so remediation can be planned.",
        minWords: 52,
      },
      {
        id: "lab-l3-3-s4",
        title: "Name owners and lifecycle",
        brief:
          "Assign each control one accountable owner, its operating frequency, the date of last evidence and the next due date, and mark whether it is automated, manual or dependent on a supplier. Flag every control whose evidence comes from a third party, with the contractual right that lets you obtain it. Then sort the matrix so a reader can filter by source, owner or coverage rating — a matrix nobody can filter is an attachment, not a source of truth.",
        placeholder:
          "CTL-19 owner: Head of Payments Ops; monthly; evidence from the vendor's assurance report — right to receive it in MSA cl. 9.3, expires Nov.",
        hint: "Where a supplier owns the evidence, check your right to see it before promising coverage to an auditor.",
        minWords: 60,
      },
      {
        id: "lab-l3-3-s5",
        title: "Report gaps and govern the matrix",
        brief:
          "Produce the gap view: every absent or partial duty ranked by which source would fail first, with severity, remediation, owner and target date, plus the one-page coverage summary the CISO takes to the entrance meeting. Explain how conflicts are resolved when two sources differ in strictness. Finally, set the maintenance model — who updates the matrix, on what trigger (new control, new source, new supplier), the review cadence and what happens when a citation changes version. Close with the two questions the certification body and the corporate customers will ask first, and your answers.",
        placeholder:
          "Gap G-02: no logging retention standard — NIS2 21(b) expects it, ISO A.8.15 tests it; owner: SOC Lead, due four weeks before the audit.",
        hint: "Answer the auditor's first question in the summary: how do you know this matrix is current, and who says so?",
        minWords: 72,
      },
    ],
    xp: 90,
    durationMin: 60,
  },
  {
    id: "lab-l4-1",
    levelId: "l4",
    title: "Draft Policy + Test Controls",
    summary:
      "Write a governed policy skeleton with scope, roles and review cycle, then design a control test plan with sampling and evidence.",
    scenario:
      "Orbital Freight is a 380-person air-freight forwarder in Cologne whose largest airline customer has asked, ahead of contract renewal, for a signed information-security policy and evidence that five named controls actually operated last quarter. The company has plenty of practice but almost nothing written: two slide decks, an access list in a spreadsheet and one engineer's memory. You have been handed a blank document and a request to prove controls rather than assert them. The deadline is the renewal meeting in six weeks. This lab turns both artefacts into something an auditor would accept without comment.",
    deliverable:
      "An approved-policy skeleton plus a control test plan covering five controls with populations, samples, evidence sources and a deficiency rating template.",
    industry: "Air-freight forwarding",
    orgSize: "380 employees",
    stakes: "Largest customer contract renewal",
    steps: [
      {
        id: "lab-l4-1-s1",
        title: "Build the policy skeleton",
        brief:
          "Draft the structure of an Information Security Policy with the mandatory furniture: document owner, approver, version history, scope, roles and responsibilities, review cycle and references to supporting standards. Write the header block exactly as it would appear on a real controlled document. Keep the body to headings for now — this step is about governance of the document, not its prose.",
        placeholder:
          "Owner: CISO | Approver: Management Board | Version 1.0 | Review: annual, next 1 March 2027 | Classification: internal.",
        hint: "A policy without an owner, an approver and a review date is a memo — auditors check those three first.",
        minWords: 32,
      },
      {
        id: "lab-l4-1-s2",
        title: "Write scope and roles",
        brief:
          "Fill in the scope section: which entities, sites, systems and data types are covered, and — just as important — what is explicitly out of scope and why. Then write the roles as RACI lines for at least four activities, making the business accountable rather than the security team. State how exceptions to the policy are requested and who grants them.",
        placeholder:
          "In scope: Cologne and Leipzig warehouses, the TMS platform, all customer shipment records. Excluded: partner-run customs systems (covered by contract).",
        hint: "Every “out of scope” line needs a reason a customer would accept; “we do not own it” is not a reason.",
        minWords: 42,
      },
      {
        id: "lab-l4-1-s3",
        title: "Select the controls to test",
        brief:
          "Choose five controls the airline customer or the policy actually relies on — for example privileged-access review, backup restoration, joiner-mover-leaver handling, log review and supplier assessment. For each, write the control objective in one sentence: the risk it prevents or detects, and how often it operates. A control must have a frequency, an owner and a record before it is worth testing.",
        placeholder:
          "CTL-11 quarterly privileged-access review — objective: no account keeps admin rights without a current business need.",
        hint: "Test the controls whose failure would hurt most, not the ones with the neatest evidence.",
        minWords: 50,
      },
      {
        id: "lab-l4-1-s4",
        title: "Design the test plan",
        brief:
          "For each control, define the test procedure, the population, the sample size and the period under test, and name the exact evidence you will request. Choose sampling that matches the frequency: a quarterly control covering 80 accounts cannot be tested by picking two. Record what a pass looks like before you look at the data.",
        placeholder:
          "CTL-11 population: 62 privileged accounts at 31 March; sample: all 62 (100%); evidence: signed review export from the IAM tool.",
        hint: "Define the pass criteria first — otherwise you will rationalise whatever sample you happen to get.",
        minWords: 60,
      },
      {
        id: "lab-l4-1-s5",
        title: "Record results and rate deficiencies",
        brief:
          "Complete the results table for all five controls: tested, passed, exceptions found, deficiency rated as design or operating, and severity from observation to material weakness. Give every deficiency a remediation action, a named owner and a date, then write the one-paragraph conclusion you would hand the airline customer. Finish with the follow-up test you will run after remediation.",
        placeholder:
          "CTL-11 — 5 of 62 accounts unreviewed; operating deficiency, moderate; owner: IT Manager; retest 15 October.",
        hint: "Rate deficiencies by exposure, not embarrassment: two unreviewed admin accounts outrank one missing policy clause.",
        minWords: 72,
      },
    ],
    xp: 90,
    durationMin: 40,
  },
  {
    id: "lab-l4-2",
    levelId: "l4",
    title: "Assemble the Audit Evidence Pack",
    summary:
      "Index scattered evidence against every requirement a notified-body auditor can request, so the audit turns on facts, not on where files live.",
    scenario:
      "Cardiax Medical is a 520-person manufacturer of cardiac-monitoring devices in Galway whose notified-body audit is six weeks away, and this year the auditor has also asked for information-security evidence because the monitors now transmit patient data to a companion app. The company has the evidence — access reviews, risk files, supplier assessments, incident logs — spread across three shared drives, two ticketing systems and one quality manager's laptop. Previous audits lost half a day to locating documents, and two minor findings were raised last time for evidence that actually existed but arrived unlabelled. The head of quality wants an index that lets an auditor self-serve, with every item traceable to the requirement it satisfies. You have four weeks to build it and get it reviewed. Done well, the pack shortens the audit, reduces findings and becomes the same pack customers will ask for once the app launches.",
    deliverable:
      "An evidence pack index: numbered entries mapped to requirements, with owner, source system, version, period, review status and retrieval instructions, plus a gap list.",
    industry: "Medical devices",
    orgSize: "520 employees",
    stakes: "Notified-body audit in six weeks",
    steps: [
      {
        id: "lab-l4-2-s1",
        title: "List what must be satisfied",
        brief:
          "Collect every clause, audit criterion and control the auditor can legitimately request — quality-system procedures, the information-security control set, regulatory reporting duties — and turn them into a requirement list with references. One row per requirement, no duplicates, capped at 40. This list is the skeleton of your index: anything an auditor can ask for that is missing from it will arrive as an ad-hoc document request at the worst possible moment.",
        placeholder:
          "R-07 | ISO 27001 A.5.15 + device file 4.2.3 | Access control: policy, latest review evidence, exception log.",
        hint: "Start from what was asked for in the last audit's closing meeting — repeat requests are certain to return.",
        minWords: 36,
      },
      {
        id: "lab-l4-2-s2",
        title: "Inventory and label the evidence",
        brief:
          "Walk the three drives, the ticketing systems and the quality laptop, and list every candidate artefact with its location, owner, date, version and status. Label each as current, superseded, missing or unowned. Expect duplicates that disagree; where two versions exist, keep one and record why the other is retired. Artefacts with no owner become findings — mark them now rather than discovering it during the audit.",
        placeholder:
          "E-22 quarterly access review Q1 — shared drive/InfoSec/Access — owner: IT Manager — current, v3, 14 Apr.",
        hint: "Date and version before location: an auditor forgives a slow retrieval but not an unlabelled file.",
        minWords: 42,
      },
      {
        id: "lab-l4-2-s3",
        title: "Map evidence to requirements",
        brief:
          "Link each artefact to every requirement it satisfies, one-to-many where honest, and rate coverage as complete, partial or missing with a one-line reason. Where evidence exists but does not cover the period under audit — a review that ran twice in a year when quarterly is claimed — mark the shortfall explicitly. Produce the reverse view too: requirements with no artefact at all, which is the list that must be chased this week.",
        placeholder:
          "R-07 partial: review evidence covers Q1 and Q3 only; Q2 and Q4 missing — chase owner by 12 May.",
        hint: "Build the gaps view first — the index exists to make missing evidence visible before the auditor finds it.",
        minWords: 50,
      },
      {
        id: "lab-l4-2-s4",
        title: "Define retrieval and access rules",
        brief:
          "Decide how the auditor receives the pack: repository structure, naming convention, numbering scheme, access rights, and the route for requests that arrive mid-audit, including who responds and within what hours. State what is withheld and why — personal data, third-party confidential material — and how a redacted alternative is offered instead of a flat refusal. Write a retrieval instruction per entry so a stranger can find it without asking anyone.",
        placeholder:
          "Naming: R##_E##_short-description_v#_YYYYMMDD; auditor gets a read-only folder, redactions pre-agreed with Legal.",
        hint: "Agree redactions before the audit starts: an improvised refusal looks like concealment even when it is legitimate.",
        minWords: 58,
      },
      {
        id: "lab-l4-2-s5",
        title: "Dry-run and hand over",
        brief:
          "Run a dry run: ask a colleague who has never seen the pack to retrieve five items at random using only the index, and time them — anything over five minutes gets rewritten. Assign a custodian for the audit period with a deputy, and schedule the daily gap check. Then write the cover note: scope of the pack, period covered, how entries are numbered, known gaps with remediation dates, and who to contact. Close with what happens to the index after the audit so it does not decay into a folder nobody opens.",
        placeholder:
          "Cover note: 41 requirements, 38 covered, 3 partial with remediation dated before 30 June; custodian: Quality Manager (deputy: IT Manager).",
        hint: "If the dry run fails, the index describes your filing rather than the auditor's path — renumber it around their questions.",
        minWords: 70,
      },
    ],
    xp: 90,
    durationMin: 45,
  },
  {
    id: "lab-l4-3",
    levelId: "l4",
    title: "Build the Control Remediation Plan",
    summary:
      "Turn fourteen failed control tests into a sequenced remediation plan with stopgaps, owners, funding asks and independent verification of closure.",
    scenario:
      "Aquilon Water is a 2,200-person regional water utility supplying 1.4 million residents, and its annual control testing has just returned the worst result in five years: of 62 controls tested, 14 failed, including three rated critical — privileged-access removal, backup restoration and chemical-dosing alarm monitoring. The regulator has scheduled an inspection for the autumn, the audit committee wants a remediation plan at its next meeting, and the finance director has already warned that no extra headcount is coming. You have been asked to write the plan that closes the three critical failures without waiting for budget, sequences the rest realistically and shows the committee what each fix will actually change. Ten days until the meeting, and every week of delay on the critical three is a week the regulator could ask about.",
    deliverable:
      "A prioritised remediation plan: findings by severity, root causes, fixes with owners and dates, stopgaps for open criticals, funding asks and a retest schedule.",
    industry: "Water utility",
    orgSize: "2,200 employees",
    stakes: "Regulator inspection in the autumn",
    steps: [
      {
        id: "lab-l4-3-s1",
        title: "Triage the findings",
        brief:
          "Sort the 14 failures into critical, high and moderate by exposure — what an attacker, a system fault or the regulator could reach while the failure stays open — and state the exposure in one sentence per finding. Distinguish design from operating: a control that was never built needs a different fix from one that was built and then skipped. Flag which failures the inspection team will ask about first.",
        placeholder:
          "F-03 privileged-access removal: operating failure — 47 accounts kept access after leavers exited; exposure live, critical.",
        hint: "Rate by what is reachable while the gap is open, not by how bad the control looks in the report.",
        minWords: 38,
      },
      {
        id: "lab-l4-3-s2",
        title: "Find the root causes",
        brief:
          "For each critical and high finding, dig one level below the symptom to the cause — missing owner, broken process step, tooling gap, unclear standard or capacity — and record it in a sentence someone could act on. Where two findings share a cause, link them, because one fix should close both. Reject “human error” as a root cause: it describes the person, not the system that let them act.",
        placeholder:
          "F-03 root cause: the leaver feed stops at the HR exit flag; termination never reaches the IAM system — cause shared with F-07.",
        hint: "Ask “why” until you reach a decision the organisation made or failed to make — that is where remediation lands.",
        minWords: 44,
      },
      {
        id: "lab-l4-3-s3",
        title: "Design fixes and stopgaps",
        brief:
          "Write the permanent fix for each finding as a deliverable with an owner, a date and a completion test, then — for anything open beyond 30 days — a compensating control that reduces exposure now. The stopgap must run this week without new budget: a manual sweep, tightened permissions, alarm thresholds, a logged workaround. Record what each stopgap does not cover so nobody mistakes it for closure.",
        placeholder:
          "F-03 fix: automate leaver deprovisioning via the HRIS feed (owner: IT Ops, due 30 Sep); stopgap: weekly manual sweep of leaver accounts, live now.",
        hint: "A compensating control that needs a purchase order is a plan, not a stopgap — name what runs before the money arrives.",
        minWords: 54,
      },
      {
        id: "lab-l4-3-s4",
        title: "Sequence, resource and fund",
        brief:
          "Place every action on a dated timeline starting this week, respecting dependencies and putting the three criticals inside the first 30 days. Reconcile the effort against the teams you actually have, including the backlog they already carry, and cut scope or extend dates until it fits, stating what moves. Isolate the funding asks that genuinely cannot be met from existing budgets, with cost, consequence of refusal and decision date. Record the delivery risk the plan itself carries if a key person is unavailable.",
        placeholder:
          "Days 1–14: stopgaps live, leaver feed built in-house; day 30: critical three closed and retested — 6 people-weeks from existing teams.",
        hint: "Sequence by exposure closed per week, and admit where capacity forces a date to slip — an optimistic plan loses the committee's trust.",
        minWords: 62,
      },
      {
        id: "lab-l4-3-s5",
        title: "Prove closure and report",
        brief:
          "Define how each fix will be verified: the independent retest, the evidence that closes the finding, who signs it off and when — closure means tested, not implemented. Build the committee pack: status of all 14, what closed since testing, what remains open with reasons, and the three criticals shown with stopgap and retest dates. Finish with the metric you will report monthly, the escalation rule when a date slips, and one paragraph on what these failures say about the control environment that the plan must also address.",
        placeholder:
          "F-03 closure: independent retest of 100% of leavers from the last 60 days, signed by Internal Audit — target 15 Oct; no retest, no closure.",
        hint: "Write the closure test before the fix starts: teams finish work, not verification, when the deadline gets tight.",
        minWords: 72,
      },
    ],
    xp: 90,
    durationMin: 55,
  },
  {
    id: "lab-l5-1",
    levelId: "l5",
    title: "Incident Response Under the Clock",
    summary:
      "Run a ransomware simulation: decide containment, classify severity and build the combined NIS2 and GDPR notification timeline.",
    scenario:
      "At 06:40 on a Tuesday, Kestrel Payments — an Irish payment institution with 90 staff — finds a ransom note on its file servers and evidence that customer identity documents were copied out before encryption began. The VPN appliance was compromised two days earlier, and the attacker is demanding payment within 72 hours while a partner bank is already asking questions. Kestrel is an important entity under NIS2 and processes personal data under GDPR, so two regulatory clocks start at the moment of awareness, not the moment of confirmation. You are the incident commander's deputy and must produce the decisions and the notification plan as the timeline unfolds. The board will judge this response on what you wrote in the first four hours, not the last four days.",
    deliverable:
      "A first-hour containment decision, a severity classification with an awareness timestamp, and one combined NIS2/GDPR notification timeline with owners and content.",
    industry: "Payment institution",
    orgSize: "90 employees",
    stakes: "Two regulatory clocks already running",
    steps: [
      {
        id: "lab-l5-1-s1",
        title: "Decide containment in the first 60 minutes",
        brief:
          "List the containment options available right now — isolate segments, shut down services, block the VPN, preserve forensic images — and choose what you do in the first hour. Justify each choice against three constraints: evidence preservation, customer impact and what the attacker learns from your reaction. Commit to a decision and record who authorised it.",
        placeholder:
          "Isolate the file-server VLAN at 07:05 but keep payment services running — preserves evidence, avoids a second outage (CISO approval logged).",
        hint: "You cannot collect forensics from a machine you have already wiped, and you cannot explain a second outage to customers — decide which risk you are taking.",
        minWords: 34,
      },
      {
        id: "lab-l5-1-s2",
        title: "Classify severity and invoke the plan",
        brief:
          "Assign a severity level using a defined scale and state what triggers it, then record the facts known at that moment: systems affected, data suspected exfiltrated, business services degraded, and your confidence in each statement. Separate confirmed facts from assumptions in two columns — regulators and lawyers will rely on that distinction. Log the exact time you became “aware”, because that timestamp drives everything downstream.",
        placeholder:
          "SEV-1 declared 07:20 | Confirmed: ransom note on FS-01/02 | Suspected: 14 GB of ID-document archive copied.",
        hint: "Write “aware” as the moment you had enough to suspect a significant incident — the clocks start there, not when the investigation finishes.",
        minWords: 44,
      },
      {
        id: "lab-l5-1-s3",
        title: "Build the NIS2 notification timeline",
        brief:
          "Produce the NIS2 reporting schedule with exact deadlines measured from awareness: early warning at 24 hours, incident notification at 72 hours, and the final report within one month. For each submission, list the content required, who signs it and where it goes. Flag the one fact you will not know by hour 24 and how you will phrase it honestly.",
        placeholder:
          "T+18h early warning to the CSIRT: significant incident suspected, no attribution yet, containment underway.",
        hint: "Put the receiving authority, named contact and submission channel in the plan before you need them at 3 a.m.",
        minWords: 52,
      },
      {
        id: "lab-l5-1-s4",
        title: "Run the GDPR decision in parallel",
        brief:
          "Assess the personal-data breach against Articles 33 and 34: decide whether the supervisory authority must be notified within 72 hours, and whether affected customers must be told without undue delay because of the high risk to their rights. Draft the required content for the authority's notification — nature of the breach, categories and approximate numbers of records, likely consequences and measures taken. Record your reasoning even where you decide not to notify.",
        placeholder:
          "Notify the Data Protection Commission before Tue 06:40 + 72h: ~42,000 identity documents exposed; risk of identity fraud; mitigation: forced credential reset.",
        hint: "A documented decision not to notify is defensible; an undocumented decision not to notify is a second breach.",
        minWords: 62,
      },
      {
        id: "lab-l5-1-s5",
        title: "Close with the post-incident review",
        brief:
          "Within two weeks of recovery, run the post-incident review: a factual timeline, the detection gap that gave the attacker two days, what went well and what failed. Convert every lesson into a corrective action with an owner, a due date and a control reference so it lands in the register, not in a document nobody opens. State which evidence is retained, for how long and under what legal hold, then close with a four-sentence statement for the board.",
        placeholder:
          "CA-01: VPN firmware patched within 14 days of vendor release — owner: Infrastructure Lead, due 30 Nov, control CTL-22, retest Q1.",
        hint: "If a lesson has no owner and no date, it is a memory — memories do not survive the next reorganisation.",
        minWords: 74,
      },
    ],
    xp: 90,
    durationMin: 35,
  },
  {
    id: "lab-l5-2",
    levelId: "l5",
    title: "Draft the 72-Hour Notification",
    summary:
      "Fix the awareness clock, make the notify-or-not decisions on the record, and write the regulator, resident and board messages under deadline.",
    scenario:
      "At 17:10 on the Friday of a bank holiday weekend, Larkfield Housing Association — a social landlord in Sheffield with 4,600 homes and 610 staff — discovers that a misconfigured tenant portal has exposed correspondence, rent statements and some support-case notes to anyone holding a link. Access logs suggest the exposure ran for nine days; roughly 12,400 residents are affected, including a handful of domestic-abuse support cases where the content itself is dangerous. The Information Commissioner's 72-hour clock started at discovery, helpline calls will begin the moment the local paper picks it up on Tuesday, and the board wants a single agreed version of what will be told to whom. You are on the response team and must produce the notification decision and the drafts before Monday evening. Get it wrong and Larkfield faces an enforcement notice, a compensation bill and residents who were told too little too late.",
    deliverable:
      "A notification decision record with deadlines, plus the drafted regulator notification, resident notice and board update, each with an owner and a send time.",
    industry: "Social housing",
    orgSize: "610 staff, 4,600 homes",
    stakes: "ICO clock expires Monday 17:10",
    steps: [
      {
        id: "lab-l5-2-s1",
        title: "Fix the facts and the clock",
        brief:
          "Establish the timeline: when the exposure began, when Larkfield became aware, what data categories and roughly how many residents are affected, and what remains unconfirmed. Separate confirmed from suspected in two columns with the source for each fact, and record the awareness timestamp to the minute — every deadline below is measured from it. Mark which facts you must hold before notifying and which you may declare still under investigation.",
        placeholder:
          "Aware: Fri 17:10 (portal log). Confirmed: 12,400 residents, rent statements plus correspondence. Unconfirmed: download activity.",
        hint: "Write “aware” as the moment you had enough to suspect a real risk to residents, not when the ticket was escalated.",
        minWords: 36,
      },
      {
        id: "lab-l5-2-s2",
        title: "Make the notify decisions",
        brief:
          "Work the three decisions in order and record each with reasons: whether the breach is likely to result in a risk to residents (authority notification), whether the content is sensitive enough to require telling individuals without undue delay, and who else must hear it — support services for the affected cases, contractors, insurers, the social-housing regulator. Include any decision not to notify somewhere, and why it is defensible. Put a deadline on every decision, measured from awareness.",
        placeholder:
          "Decision 1: notify the ICO — risk indicated by the rent-plus-correspondence mix; deadline Sat 17:10 + 72h; reasons logged in DR-01.",
        hint: "Where sensitive content changes the answer, say so explicitly — generic correspondence and abuse-support notes carry different risks.",
        minWords: 44,
      },
      {
        id: "lab-l5-2-s3",
        title: "Draft the regulator notification",
        brief:
          "Write the submission itself with every element the authority expects: nature of the breach and the data categories, approximate numbers of residents and records, likely consequences, the measures taken or proposed, and a named point of contact. Where a figure is estimated, label it as an estimate and give its basis. Include the corrective actions already running and a commitment to supplement the notification when the investigation closes — the regulator's second question is always what happens next.",
        placeholder:
          "Nature: unauthorised public access via portal misconfiguration, 9 days, ~12,400 residents; measures: config rolled back, links invalidated, forensic review underway.",
        hint: "Give ranges with confidence, not false precision: an estimate you can defend beats a number you cannot repeat.",
        minWords: 54,
      },
      {
        id: "lab-l5-2-s4",
        title: "Write the resident notice",
        brief:
          "Draft the notice residents will actually read: plain language covering what happened, what information about them was involved, what Larkfield is doing, what they should do, and how to reach a named contact. Give the sensitive support cases a safer channel than a letter to the address on file, and explain that exception in the plan. Set the send order so the most at-risk residents hear first, and prepare helpline answers for the questions the notice will generate.",
        placeholder:
          "Line 1: “Your rent statements and letters to us were briefly visible online; we have secured the portal and reported the incident to the ICO.”",
        hint: "Write it for someone reading on a phone, worried: facts first, actions second, one contact — cut every sentence a lawyer would admire and a resident would not.",
        minWords: 62,
      },
      {
        id: "lab-l5-2-s5",
        title: "Sequence the weekend",
        brief:
          "Build the hour-by-hour plan from Friday evening to Tuesday morning: who drafts, who approves, who submits and at what time, including out-of-hours contacts for the regulator and the board. Add the board update that travels with the submissions, decision log attached. Specify what is retained — logs, screenshots, the decision record — and for how long, and set the date for the follow-up notification that closes the matter. Finish with the two sentences you would give the local paper if it calls on Tuesday, and rehearse them.",
        placeholder:
          "Mon 09:00 ICO submission (Compliance Lead, approved by CEO) · Mon 12:00 resident letters queued · Mon 16:00 board update.",
        hint: "Every submission needs one name against it before the weekend starts; approvals that rely on someone being reachable are not approvals.",
        minWords: 70,
      },
    ],
    xp: 90,
    durationMin: 50,
  },
  {
    id: "lab-l5-3",
    levelId: "l5",
    title: "Design the Risk-Based Audit Programme",
    summary:
      "Build a 12-month internal audit plan from risk, capacity and regulatory expectation, with coverage claims the audit committee can challenge.",
    scenario:
      "Marlowe University is a 6,000-staff research institution with a £480m turnover, EU and defence research contracts, and an audit committee that has just told the vice-chancellor its current plan — last year's list rolled forward with three items changed — is not defensible. External examiners, funders and the Office for Students all expect assurance drawn from risk, and two high-risk areas, research-data handling and the partnerships with eight commercial operators on campus, have not been audited in four years. The new head of internal audit starts in three weeks with a team of four and a budget that will not grow. You have been asked to produce the programme for the coming year: what gets audited, in what order, with what coverage claim, and how the committee will know it is working.",
    deliverable:
      "A 12-month risk-based audit programme: risk universe, transparent scoring, selected engagements with rationale and dates, coverage and capacity claims, and committee measures.",
    industry: "Higher education",
    orgSize: "6,000 staff",
    stakes: "Committee rejects a rolled-forward plan",
    steps: [
      {
        id: "lab-l5-3-s1",
        title: "Build the risk universe",
        brief:
          "Assemble the university's audit universe — 30 to 40 areas drawn from faculties, research offices, finance, estates, IT, HR and the commercial partnerships — and assign each the risk themes that apply: funding compliance, research integrity, data protection, financial control, safety, reputation. Include the two areas nobody has audited in four years and say why they were skipped until now. Reject areas where no meaningful assurance question exists.",
        placeholder:
          "AU-14 research-data handling — themes: funder compliance, data protection, export control — last audited 2021, findings never closed.",
        hint: "Start where money, data and reputation concentrate; a universe built from last year's plan inherits last year's blind spots.",
        minWords: 38,
      },
      {
        id: "lab-l5-3-s2",
        title: "Score and select",
        brief:
          "Score every area on a transparent scale — residual risk, change since last assurance, time since last audit, stakeholder concern, regulatory attention — and weight the factors so the ranking is reproducible. Select the year's engagements from the top of the ranking while reserving slots for mandatory and follow-up work. Give each selected area a one-line rationale in risk terms and each deferred area a one-line reason, so nobody has to relitigate the list in committee.",
        placeholder:
          "Selected: AU-14 (rank 2; funder audit due June; prior findings open) — deferred: AU-03 estates procurement (rank 19, audited 14 months ago).",
        hint: "Publish the weights before you publish the ranking — a selection nobody can reproduce is a selection nobody can defend.",
        minWords: 46,
      },
      {
        id: "lab-l5-3-s3",
        title: "Sequence against capacity",
        brief:
          "Convert the selection into a dated 12-month schedule using realistic effort per engagement — planning, fieldwork, reporting, follow-up — against four auditors and the head's own time. Place mandatory and funder-driven work against its fixed dates first, then fill the year, showing where peak demand exceeds capacity and what you will do about it. Use data-assisted or continuous testing where it buys coverage more cheaply than fieldwork, and state honestly how much of the universe the plan covers.",
        placeholder:
          "Engagements E-01 to E-11: 184 auditor-days demanded against 156 available — resolve by scoping E-07 as a review, not a full audit.",
        hint: "Count reporting and follow-up, not just fieldwork — programmes fail in the last two weeks of March, not the first week of January.",
        minWords: 54,
      },
      {
        id: "lab-l5-3-s4",
        title: "State the coverage claims",
        brief:
          "Define the coverage claim precisely: the percentage of high-risk areas assured this cycle, years since last audit for each high-risk area, and what sits outside assurance with reasons. Confirm the independence arrangements — reporting line to the committee, no audit of anything the head previously owned, external quality assessment due — and how advisory work is kept separate from assurance. Where a promised coverage level cannot be met this year, say so now, with the date it will be.",
        placeholder:
          "Coverage claim: 100% of rank 1–8 within 24 months (baseline 63%); AU-05 uncovered this cycle — two vacancies, revisit in Q1 next year.",
        hint: "Coverage claims are read by regulators: define the denominator before you quote the percentage.",
        minWords: 62,
      },
      {
        id: "lab-l5-3-s5",
        title: "Report and govern the plan",
        brief:
          "Design the committee reporting: a dashboard of plan versus actual with reasons for slippage, finding ageing by severity, overdue actions, and the risk themes that received no assurance this cycle. Set the mid-year review at which the programme can be re-ranked against changed risks, with the triggers that would force it — a merger, a funding suspension, a serious incident. Specify how audit quality is assured and how stakeholder feedback is collected. Close with the two-sentence pitch the head of internal audit will use when the vice-chancellor asks why an area they care about was not audited.",
        placeholder:
          "Dashboard: engagements on plan 8/11, findings open beyond 90 days 4 (2 critical), high-risk coverage 87% — mid-year re-rank if any red indicator trips.",
        hint: "Give the committee a way to change the plan without breaking it: named triggers, one review date, documented decisions.",
        minWords: 72,
      },
    ],
    xp: 90,
    durationMin: 60,
  },
  {
    id: "lab-l6-1",
    levelId: "l6",
    title: "90-Day GRC Roadmap",
    summary:
      "Sequence quick wins and structural work into a defensible 90-day roadmap from a maturity assessment, with owners and effort estimates.",
    scenario:
      "Meridian Mutual is a 1,400-employee health insurer in Vienna with a newly appointed Chief Risk Officer who has just told the supervisory board that its GRC programme scores “initial” in four of six domains. The board has approved funding for one quarter and wants visible movement before it decides on the annual budget. You hold a maturity self-assessment, a backlog of 22 proposed initiatives and three competing executives who each believe their project is the structural one. Your job is to sequence quick wins against structural work so that day 90 shows both. A roadmap that lists everything prioritises nothing.",
    deliverable:
      "A 90-day roadmap with justified maturity scores, initiatives sequenced 30/60/90, named owners, effort estimates and board-ready success measures.",
    industry: "Health insurance",
    orgSize: "1,400 employees",
    stakes: "Annual budget decision on the line",
    steps: [
      {
        id: "lab-l6-1-s1",
        title: "Score the current maturity",
        brief:
          "Score six GRC domains — governance, risk, compliance, controls, audit and reporting — on a five-level maturity scale and justify each score in two sentences with the evidence you would show a supervisor. Apply the same criteria at every level so scores stay comparable across domains. Identify the single lowest-scoring domain, since it will anchor the roadmap.",
        placeholder:
          "Risk — Level 1 (Initial): a register exists but scores are stale and no appetite statement; last updated 7 months ago.",
        hint: "Score what is operating, not what is documented — a policy nobody follows is Level 1 with good handwriting.",
        minWords: 34,
      },
      {
        id: "lab-l6-1-s2",
        title: "Build the initiative backlog",
        brief:
          "Select 10 to 12 candidate initiatives from the backlog of 22, each tagged with its impact on maturity, an effort rating of S/M/L and the dependency it unlocks or needs. Drop or defer the rest with a one-line reason so nobody re-litigates them in week three. Flag which initiatives are regulatory or supervisory must-dos versus internally desirable.",
        placeholder:
          "I-03 board risk appetite statement — impact high, effort M, unlocks KRIs and escalation; supervisory expectation.",
        hint: "Price effort in people-weeks you actually have for the quarter, not in optimism.",
        minWords: 44,
      },
      {
        id: "lab-l6-1-s3",
        title: "Sequence 30 / 60 / 90",
        brief:
          "Place initiatives into days 1–30, 31–60 and 61–90 so the early slots hold visible quick wins and the later slots hold the structural work those wins depend on. Show the dependency chain explicitly — what must finish before what starts. Make sure day 30 already changes something a board member can see.",
        placeholder:
          "Days 1–30: appetite statement drafted, risk register cleaned — quick wins that need no new system.",
        hint: "A quick win that forces rework in day 60 is not a win — sequence foundations before machinery.",
        minWords: 54,
      },
      {
        id: "lab-l6-1-s4",
        title: "Assign owners and capacity",
        brief:
          "Give every initiative one accountable owner with the authority to deliver it, plus the teams and estimated people-weeks it consumes. Reconcile the total against the capacity you really have this quarter and cut or defer until it fits. Record the two or three dependencies most likely to derail the plan and your mitigation for each.",
        placeholder:
          "I-07 owner: Head of Internal Audit (0.4 FTE, 6 people-weeks) — depends on a Finance data export by day 25.",
        hint: "If one owner holds four initiatives, you have not planned — you have wished.",
        minWords: 64,
      },
      {
        id: "lab-l6-1-s5",
        title: "Write the narrative and measures",
        brief:
          "Close with a one-paragraph narrative the CRO can read aloud to the board: where the programme starts, what changes by day 90, and what is deliberately left out. Then define three to five success measures with a baseline and a target, including at least one leading indicator. End with the next decision you need from the board and the date you need it.",
        placeholder:
          "By day 90: register refreshed with owners for 100% of high risks (baseline 41%), appetite statement board-approved.",
        hint: "Choose measures a sceptical director could check independently, and state the baseline before you promise the target.",
        minWords: 76,
      },
    ],
    xp: 90,
    durationMin: 40,
  },
  {
    id: "lab-l6-2",
    levelId: "l6",
    title: "Board Pack in Five Slides",
    summary:
      "Compress raw control and risk data into a five-slide board narrative that ends with explicit decisions requested.",
    scenario:
      "Solara Telecom is a 1,600-person fixed and mobile operator in Lisbon, and under NIS2 its management body must approve the operator's cybersecurity risk-management measures and can be held liable for infringements. You have been handed raw exports — 138 risks, 412 controls, 27 audit findings, three incidents — and a chair who has publicly said she does not want a compliance inventory read aloud. The chief executive wants five slides that end with decisions, not observations. You have five working days and one 30-minute slot on the board agenda. Everything that does not change a decision belongs in the appendix.",
    deliverable:
      "A five-slide board pack — risk position, control health, regulatory and incident picture, programme progress and three explicit decisions requested.",
    industry: "Telecommunications",
    orgSize: "1,600 employees",
    stakes: "Management liability under NIS2",
    steps: [
      {
        id: "lab-l6-2-s1",
        title: "Slide 1 — Position against appetite",
        brief:
          "Take the risk export and produce the opening slide: where the most significant risks sit against board-approved appetite, in one visual and one headline sentence. Show movement since last quarter — improving, deteriorating, new — rather than a static snapshot. Name the two risks that genuinely require a board view, and no more.",
        placeholder:
          "Headline: “Three of eight strategic risks sit outside appetite; two have moved up since Q1.” Chart: appetite line vs residual trend.",
        hint: "The first slide must answer “are we safe?” before anyone studies a chart — put the answer in the headline.",
        minWords: 32,
      },
      {
        id: "lab-l6-2-s2",
        title: "Slide 2 — Control health",
        brief:
          "Summarise control performance: how many critical controls were tested, what passed, what failed, and how old the failures are. Express it as a trend plus a handful of named exceptions, never as a table of 412 rows. Say plainly what the failure rate means for how much of the risk picture the board can trust.",
        placeholder:
          "84% of 96 critical controls tested; 78% passed; 11 failures older than two quarters — confidence in residual scores: qualified.",
        hint: "Age beats count: one control failing for three quarters says more than five failing last week.",
        minWords: 44,
      },
      {
        id: "lab-l6-2-s3",
        title: "Slide 3 — Regulatory and incident picture",
        brief:
          "Condense obligations, deadlines and incidents into one slide: what falls due in the next two quarters, what is already overdue, and what a regulator or data authority already knows about. Include the incident line with notification timeliness measured against the statutory clocks. Flag any matter carrying personal or financial liability for the management body itself.",
        placeholder:
          "NIS2 major-incident report filed at T+68h (deadline T+72h); final report due 4 November — owner: CISO.",
        hint: "Anything that exposes a board member personally goes on the slide, not the appendix — the chair will ask either way.",
        minWords: 54,
      },
      {
        id: "lab-l6-2-s4",
        title: "Slide 4 — Programme progress",
        brief:
          "Show what the GRC programme delivered this quarter against plan: initiatives completed, slipped and not started, with one honest line of reason for every slip. Pair delivery with investment so the board sees cost per outcome. Keep it to five items — the rest goes to the appendix.",
        placeholder:
          "Delivered: obligation register (on plan). Slipped: control-testing automation, +6 weeks, data-access approval pending (owner: CIO).",
        hint: "A slip with an owner and a new date reads as management; a slip without them reads as drift.",
        minWords: 64,
      },
      {
        id: "lab-l6-2-s5",
        title: "Slide 5 — Decisions requested",
        brief:
          "Write the closing slide as three explicit decisions, each with its options, your recommendation, the cost or risk of each option and the date needed. Open the deck with a two-sentence executive summary the chair can read verbatim in the meeting's first minute. End with what happens if the board defers — one sentence, no drama.",
        placeholder:
          "Decision 1: approve €240k for control-testing automation — recommend approve; deferral costs six weeks of assurance coverage.",
        hint: "A decision without an option and a date is a wish — board packs are judged on what they force the board to choose.",
        minWords: 74,
      },
    ],
    xp: 90,
    durationMin: 30,
  },
  {
    id: "lab-l6-3",
    levelId: "l6",
    title: "Design the GRC Operating Model",
    summary:
      "Decide where GRC sits, which activities centralise or stay local, how many people it takes and what it costs — one model the board can approve.",
    scenario:
      "Helio Robotics builds industrial robot arms in Eindhoven, Sheffield and Wrocław and grew from 900 to 3,400 employees in two years through four acquisitions. Each business keeps its own compliance routine: one uses a consultancy, one has a full-time quality manager, two have nothing beyond an HR policy. The chief executive has asked the board to approve a single GRC operating model in six weeks — where the function sits, which activities stay in the businesses and which centralise, how many people it needs and what it will cost — after an automotive customer refused to renew without group-level assurance. Three executives want three different answers: the CFO wants it lean inside finance, the CISO wants a security-led team, and the general counsel wants it under legal. You have been asked to draft the option the CEO can take to the board.",
    deliverable:
      "A one-page operating model with rationale: structure and reporting line, centralised versus embedded activities, roles and headcount, decision rights, phased cost and success measures.",
    industry: "Industrial automation",
    orgSize: "3,400 employees",
    stakes: "Automotive customer contract at risk",
    steps: [
      {
        id: "lab-l6-3-s1",
        title: "Compare the candidate models",
        brief:
          "Write down the three options on the table — centralised under finance, security-led, legal-led — plus, if you believe it is stronger, a hybrid with a small centre of excellence and embedded business partners. For each, give the reporting line, the two things it does better than the others, the two it does worse, and the failure mode that has killed this model elsewhere. Do not recommend yet; make the trade-offs honest enough that the CFO would recognise their own option in your words.",
        placeholder:
          "Security-led: strong technical control ownership; weak on conduct, quality and supplier obligations — failure mode: compliance seen as IT's job.",
        hint: "Write each option as its advocate would, then write its obituary — the comparison only works if both are fair.",
        minWords: 38,
      },
      {
        id: "lab-l6-3-s2",
        title: "Split the activities",
        brief:
          "List the activities the group needs — policy, risk, obligations, control testing, supplier assurance, incident handling, training, audit liaison, quality and product compliance — and place each as centralise, standardise-and-embed, or leave local, with a one-line reason tied to consistency needs and local law. Mark anything currently duplicated across the four businesses and what removing it saves. Activities where nobody is accountable today are the ones the model must create an owner for.",
        placeholder:
          "Centralise: obligation register, incident reporting, group risk appetite. Embed locally: product quality checks, works-council consultation.",
        hint: "Centralise what must be consistent, localise what must be local — when unsure, ask which of the four businesses would do it better.",
        minWords: 48,
      },
      {
        id: "lab-l6-3-s3",
        title: "Size the function and decision rights",
        brief:
          "Turn the activity split into headcount: roles, grade, location, and whether each is new or redeployed, with the assumption behind every number stated. Then define decision rights — who sets standards, who approves exceptions, who can accept risk and at what level, and where disputes between the centre and the businesses escalate. Include the interface with internal audit so second line never marks its own homework, and the interface with each acquisition's quality system.",
        placeholder:
          "Centre: 6 FTE (lead, risk, compliance ×2, assurance ×2) plus 4 embedded partners; exceptions above €50k residual go to the group risk committee.",
        hint: "Size from activities, not from headcount elsewhere in the group — justify every role by the work only it will do.",
        minWords: 56,
      },
      {
        id: "lab-l6-3-s4",
        title: "Cost it and phase it",
        brief:
          "Build the cost picture: people, tooling and consultancy, split between run and one-off, across three years, and show what changes if the budget is cut by a third — which activities disappear and what exposure that creates. Phase the rollout: what must exist before the automotive customer's assurance review, what lands in year one, what waits for integration of the remaining acquisitions. Name the dependencies — data cleanup, ERP consolidation, quality-system migration — and the owner of each.",
        placeholder:
          "Run: €1.1m a year (10 FTE plus tooling); one-off €420k. Phase 1 by week 6: policy set, group risk register, one assurance pack for the customer.",
        hint: "Always model the cut version: a board that can see what a third less money buys will negotiate with the real number, not the first one.",
        minWords: 64,
      },
      {
        id: "lab-l6-3-s5",
        title: "Make the recommendation",
        brief:
          "Write the recommendation the CEO can present: the chosen model in one paragraph, why it beats the alternatives on the two criteria that matter most, the structure drawn simply, the first three hires, the 90-day milestones and the measures that prove it worked — obligations covered, findings closed on time, customer assurance packs produced without heroics. Pre-empt the three objections the executive team will raise, with answers. Close with the board resolution you need approved and the date, plus what you will do if the answer is “start smaller” — because that answer is coming.",
        placeholder:
          "Recommendation: hybrid — a centre of excellence of 6 FTE with 4 embedded partners; day-30 milestone: group policy set and risk register live.",
        hint: "End with a decision you could actually take in the meeting: a resolution, a number and a date, not a request for support.",
        minWords: 72,
      },
    ],
    xp: 90,
    durationMin: 65,
  },
];

/**
 * Every lab gets its story mode attached (interactive mission:
 * briefing → chapters → final report). Labs without a story fall
 * back to the classic five-step text format.
 */
export const LABS: Lab[] = RAW_LABS.map((lab) => ({
  ...lab,
  story: LAB_STORIES[lab.id] ?? lab.story,
}));
