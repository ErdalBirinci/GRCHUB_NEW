import type { LabStory } from "../../types";

/* ============================================================
   Level-2 story-mode missions — interactive lab narratives.
   Each story keeps the lab's fictional company, stakes and
   subject matter: a risk register, a KRI set, an appetite
   statement. Eight chapters per lab; the last one is the
   written deliverable.
   ============================================================ */

/* ------------------------------------------------------------
   lab-l2-1 — Build a Live Risk Register (Cartwheel Logistics)
   ------------------------------------------------------------ */

const labL21: LabStory = {
  hook:
    "It is 07:40 on a grey Rotterdam Monday and the COO's inbox is projected on the boardroom wall: fourteen complaint emails highlighted in red are the company's entire risk register. The cyber insurer's renewal questionnaire lies beside it, eight weeks from expiry.",
  characters: [
    { id: "sofie", name: "Sofie Marchand", role: "Chief Operating Officer", color: "navy" },
    { id: "peter", name: "Peter Okafor", role: "Head of Platform", color: "sky" },
    { id: "ilse", name: "Ilse Bakker", role: "Chief Financial Officer", color: "gold" },
    { id: "ravi", name: "Ravi Sandhu", role: "Director of Customer Success", color: "flame" },
  ],
  scenes: [
    {
      id: "s1",
      kind: "dialogue",
      speakerId: "sofie",
      lines: [
        "You are looking at the company's entire risk register: fourteen complaint emails in my inbox. The insurer wants current scores and named owners eight weeks from now, or there is no renewal.",
        "The board has asked for something they can steer by — cause, event, effect, a score and an owner. You have until Thursday's committee to turn the mess into it.",
      ],
    },
    {
      id: "s2",
      kind: "choice",
      speakerId: "sofie",
      prompt:
        "Ravi forwards the first complaint: 'The platform crawled for two hours at peak — you should add capacity.' How do you record it?",
      options: [
        "Add 'buy more capacity' to the IT to-do list",
        "Rewrite it as cause → event → effect, keeping the email as evidence",
        "Close it — the outage ended, so the risk is gone",
        "Fold it into one broad platform-reliability risk",
      ],
      answer: 1,
      praise:
        "Correct — you capture the uncertainty and keep the complaint as evidence for it.",
      oops:
        "That records a fix, not a risk, and a broad risk decides nothing.",
    },
    {
      id: "s3",
      kind: "classify",
      title: "Risk, control or complaint",
      prompt:
        "Sort each line pulled from the COO's inbox into a risk, a control idea or a complaint. Two of each kind are hiding in the pile.",
      buckets: [
        "Cause → event → effect risk",
        "Control idea",
        "Complaint, not a risk",
      ],
      items: [
        {
          text: "Cause: no key rotation → Event: credentials leak publicly → Effect: attackers reach customer shipment data.",
          bucket: 0,
          hint: "Uncertainty plus consequence — this is a risk.",
        },
        {
          text: "We should add automated alerts for API keys found in public repositories.",
          bucket: 1,
          hint: "The word 'should' gives it away: this is a fix.",
        },
        {
          text: "The freezer-integration link dropped at the client site and 300 orders were lost.",
          bucket: 2,
          hint: "History with no uncertainty left — rewrite it as what could happen again.",
        },
        {
          text: "Cause: repeated outages with no capacity headroom → Event: platform down over 4 hours → Effect: shippers miss dispatch windows.",
          bucket: 0,
          hint: "One decision, one sentence, stated as a possibility.",
        },
        {
          text: "Introduce a 90-day credential rotation policy reviewed twice a year.",
          bucket: 1,
          hint: "A policy is a control; the risk is what happens without it.",
        },
        {
          text: "Customers say the API is unreliable and support is slow.",
          bucket: 2,
          hint: "No cause and no effect — it is an opinion.",
        },
      ],
    },
    {
      id: "s4",
      kind: "dialogue",
      speakerId: "ilse",
      lines: [
        "The broker came back early: the underwriter wants the register, the top five and named owners inside the renewal pack. Eight weeks was never the whole story.",
        "They also want the leaked API key disclosed in writing, with the treatment already running.",
        "Do not soften it — an exposure disclosed without a testable control is how the premium doubles.",
      ],
    },
    {
      id: "s5",
      kind: "inspect",
      title: "Audit the treatment column",
      prompt:
        "Peter has drafted the treatment column under time pressure. Click every line the committee would reject — controls nobody could test, acceptances outside appetite, owners who are not people.",
      lines: [
        {
          text: "R-01 — Credential leak: mitigate with automated 90-day key rotation plus alerts when keys appear in public repositories. Owner: Peter Okafor, due 30 June.",
        },
        {
          text: "R-02 — Platform outage over 4 hours: mitigate — engineering should harden the deployment process and add better checks. Owner: Peter Okafor, due Q3.",
          issue:
            "Aspiration, not a control — no auditor could ask to see it.",
        },
        {
          text: "R-03 — Freezer-integration link failure: transfer through the service-credit clause in the client contract. Owner: Ilse Bakker, due 15 May.",
        },
        {
          text: "R-04 — Shipment data exposure: accept — data sensitivity is low and the likelihood is remote. Owner: Peter Okafor, due 30 September.",
          issue:
            "Acceptance sits outside appetite for a High inherent score and hides an unfunded control.",
        },
        {
          text: "R-05 — API rate-limit abuse: mitigate with per-tenant rate limits and alerting, live in production. Owner: Peter Okafor, due 24 April.",
        },
        {
          text: "R-06 — SLA credits after outages: mitigate with an SLA monitoring dashboard. Owner: the risk team, reviewed monthly.",
          issue:
            "An owner must be one named person; a team cannot be held to a date.",
        },
        {
          text: "R-07 — Shipper churn after repeated outages: mitigate with a monthly availability report to the top 20 shippers. Owner: Ravi Sandhu, due 30 May.",
        },
      ],
    },
    {
      id: "s6",
      kind: "order",
      title: "Rescore the residual",
      prompt:
        "Before anything reaches the committee, the residual column has to be earned. Put Peter's review sequence in the correct order.",
      items: [
        "Confirm the treatment's control is funded and live — not just planned",
        "Re-score residual likelihood and impact on the 5×5 scale",
        "Write the one-line justification for the reduction",
        "Name one accountable owner and the treatment due date",
        "Flag every residual score still above appetite for escalation",
      ],
      hint: "No reduction is earned by a control that exists only on paper.",
    },
    {
      id: "s7",
      kind: "dialogue",
      speakerId: "sofie",
      lines: [
        "Here is the committee pack: ten entries scored both ways, one treatment, one owner and a due date each, and the top five on the front page.",
        "Thursday at 14:00 you present. Bring the escalation list and a straight answer on what the register still cannot tell us.",
      ],
    },
    {
      id: "s8",
      kind: "report",
      title: "Risk register and escalation list",
      prompt:
        "Submit the register for Thursday's risk committee and the insurer's renewal pack. Write it as the document both audiences will read.",
      brief:
        "Deliver ten entries, each written cause → event → effect with inherent and residual scores, one treatment, one named owner and a due date. Sort by residual score and pick the top five, writing one escalation line each: where it sits against appetite, what you need from the committee and by when. Close with a two-sentence health warning about what the register still cannot tell you.",
      placeholder:
        "R-02 platform outage — inherent L4 × I4 = 16 (High); residual L2 × I3 = 6 once 90-day key rotation is live; owner Peter Okafor, 30 June. Escalation: sits at 6 against an appetite of 4 — committee decision needed on funding key scanning by 15 May.",
      hint: "Escalate the decision, not the data — the committee chooses, it does not read.",
      minWords: 65,
      modelAnswer:
        "Ten entries, each rewritten cause → event → effect: no key rotation → credentials leak publicly → attackers reach shipment data; outage history → platform down over four hours → shippers miss dispatch windows. Inherent scores run 6 to 20, each justified in one line of evidence, so the register prioritises instead of averaging. Treatments are one of avoid, mitigate, transfer or accept, written so an auditor could ask to see them: 90-day key rotation, per-tenant rate limits, service-credit clauses. No residual reduction is claimed for a control that is only planned. The top five escalate as decisions — R-01 at 8, R-02 at 6, against an appetite of 4 — so the committee must fund or accept each by a stated date. Health warning: eight weeks of data cannot reveal low-frequency risks.",
    },
  ],
};

/* ------------------------------------------------------------
   lab-l2-2 — Design a KRI Set (Beaconly)
   ------------------------------------------------------------ */

const labL22: LabStory = {
  hook:
    "Tuesday, 09:12: the projector is warming up for another all-green monthly risk review, and the Chief Security Officer has already stopped believing it. She hands you a blank page and asks for five numbers that move before the loss does.",
  characters: [
    { id: "noor", name: "Noor Haddad", role: "Chief Security Officer", color: "navy" },
    { id: "gil", name: "Gil Serrano", role: "Head of IT Operations", color: "sky" },
    { id: "anja", name: "Anja Kowalski", role: "Head of Platform Engineering", color: "mint" },
    { id: "luc", name: "Luc Moreau", role: "Director of Customer Success", color: "gold" },
  ],
  scenes: [
    {
      id: "s1",
      kind: "dialogue",
      speakerId: "noor",
      lines: [
        "Every month I show the board green: uptime, tickets closed, training done. Last year a stale privileged account and an unpatched SDK only surfaced because customers noticed — the dashboard never did.",
        "You are designing five indicators that move before the loss does, with numeric thresholds, named owners and a response the on-call team can fire without waking me.",
        "Luc in Customer Success already has two renewals asking what we watch before a customer does. That is the question the board will ask too.",
      ],
    },
    {
      id: "s2",
      kind: "choice",
      speakerId: "noor",
      prompt:
        "The current pack leads with 'training completion: 98%'. Noor asks whether it earns a place in the new KRI set — what do you tell her?",
      options: [
        "Keep it — a green metric keeps the board comfortable",
        "Drop it — it measures activity, not exposure",
        "Keep it and rename it to sound riskier",
        "Add a trend arrow and move on",
      ],
      answer: 1,
      praise: "Correct — completion counts effort, so it never warns you in time.",
      oops:
        "Decorating an activity metric still leaves you blind to exposure.",
    },
    {
      id: "s3",
      kind: "match",
      title: "Indicator to exposure",
      prompt:
        "Match each candidate indicator to what it actually warns about. One of them watches workload rather than exposure — find it.",
      left: [
        "Monthly uptime of the tenant reporting API (%)",
        "Share of internet-facing systems with critical CVEs older than 15 days",
        "Privileged accounts unused for 60 days or more",
        "Third-party SDK versions running behind the vendor's patch",
        "Support tickets closed last month",
      ],
      right: [
        "Third parties — inherited code risk shipped inside the product",
        "Availability — risk of tenant-visible outages before customers complain",
        "Activity, not exposure — describes workload, so it warns of nothing",
        "Access control — stale privileges an intruder could inherit",
        "Vulnerability management — exposure outliving the 15-day patch appetite",
      ],
      pairs: [1, 4, 3, 0, 2],
      hint: "Four of these watch exposure; the fifth only watches workload.",
    },
    {
      id: "s4",
      kind: "dialogue",
      speakerId: "gil",
      lines: [
        "While you were drafting, the scanner finished: six internet-facing systems carry critical CVEs, the youngest nineteen days old. On any honest red line, that is already red.",
        "The pack I send on Friday will still say green, because nothing in it measures exposure.",
      ],
    },
    {
      id: "s5",
      kind: "choice",
      speakerId: "noor",
      prompt:
        "Noor needs one accountable owner for the stale-privileged-account KRI. IT Operations, the risk team and Customer Success have all offered — who do you name?",
      options: [
        "The risk team, since it presents the monthly slide",
        "The CSO, because security is ultimately hers",
        "The Head of IT Operations, who can revoke accounts and move the number",
        "Customer Success, because customers raised the issue",
      ],
      answer: 2,
      praise:
        "Right — ownership sits with whoever can change the number, not whoever presents it.",
      oops:
        "That KRI will drift, because an owner who cannot revoke accounts cannot defend the number.",
    },
    {
      id: "s6",
      kind: "classify",
      title: "Sort the responses",
      prompt:
        "Noor has drafted the responses that fire when a KRI trips. Separate what runs at amber, what runs at red, and what would collapse outside office hours.",
      buckets: ["Amber response", "Red response", "Not a response"],
      items: [
        {
          text: "Within 24 hours the vulnerability lead books a remediation sprint and defers non-critical feature work.",
          bucket: 0,
          hint: "A day's clock inside one team — that is amber.",
        },
        {
          text: "Within 4 hours the CSO freezes deploys to the affected service and authorises an emergency change window.",
          bucket: 1,
          hint: "Four hours plus senior authority marks the red line.",
        },
        {
          text: "The team will discuss the trend at the next monthly risk meeting.",
          bucket: 2,
          hint: "A discussion is not an action anyone can take at night.",
        },
        {
          text: "Within 48 hours IT Operations removes the stale privileged account and confirms the clean count.",
          bucket: 0,
          hint: "Two days, one team, no escalation — amber.",
        },
        {
          text: "Within 4 hours the Head of IT Operations disables the privileged tier, forces a credential reset and pages the CSO.",
          bucket: 1,
          hint: "The same four-hour clock plus a page to the top — red.",
        },
        {
          text: "Someone should look into whether the SDK patch is urgent.",
          bucket: 2,
          hint: "'Should look into' names nobody and no clock.",
        },
      ],
    },
    {
      id: "s7",
      kind: "dialogue",
      speakerId: "noor",
      lines: [
        "Take the board template: five indicators, thresholds with units, owners, data source, cadence and a pre-agreed response for every red.",
        "Keep the rest of your candidates as operational metrics with a different audience — the board gets five, the on-call team gets detail.",
        "Anja's platform team supplies the scanner and IAM feeds, so name her wherever the data still has to be pulled by hand.",
      ],
    },
    {
      id: "s8",
      kind: "report",
      title: "Board KRI set",
      prompt:
        "Submit the five-indicator set for Noor's board slot on Tuesday. Every red must be something a named person can execute without a fresh meeting.",
      brief:
        "Deliver five indicators with numeric green, amber and red thresholds, units, data source, reporting cadence and one accountable owner each. For every red, write the response that fires — action, authority and timeframe, executable without a fresh meeting. Close with how the set is reviewed: cadence, who attends, and the criteria for retiring or replacing an indicator.",
      placeholder:
        "KRI-01 — internet-facing systems with critical CVEs older than 15 days: green ≤ 2, amber 3–5, red ≥ 6; scanner, weekly, owner Head of IT Operations. Red: within four hours the CSO freezes deploys on the affected service.",
      hint: "Keep one line per indicator, and make every red response name a person and a clock.",
      minWords: 64,
      modelAnswer:
        "Five board indicators with owner and clock; ticket counts stay operational. KRI-01: internet-facing systems with critical CVEs older than 15 days — green ≤ 2, amber 3–5, red ≥ 6, scanner, weekly, owner Head of IT Operations; at red the CSO freezes deploys within four hours. KRI-02: monthly uptime of the tenant reporting API — green ≥ 99.9%, amber 99.5–99.8%, red below 99.5%, owner Head of Platform; at red an incident is declared within one hour. KRI-03: privileged accounts unused for 60 days — red ≥ 4, owner Head of IT Operations; at red accounts are disabled within four hours. KRI-04: third-party SDKs behind the vendor patch — red ≥ 3, owner Head of Platform Engineering. KRI-05: mean time to restore — red above four hours. Quarterly review: retire any indicator that never moves or informs a decision.",
    },
  ],
};

/* ------------------------------------------------------------
   lab-l2-3 — Write the Risk Appetite Statement (Fairhaven Markets)
   ------------------------------------------------------------ */

const labL23: LabStory = {
  hook:
    "Thursday evening in Leeds, the chair slides two incident files across the table — forty skimmed stores, eleven weeks silent; one four-hour outage, £600,000 gone — and says she will not hear 'being managed' again. The non-executive committee meets in five weeks, and Fairhaven has never written down what it is willing to risk.",
  characters: [
    { id: "elaine", name: "Elaine Sharpe", role: "Chief Financial Officer", color: "navy" },
    { id: "margaret", name: "Margaret Oduya", role: "Chair of the Non-Executive Committee", color: "gold" },
    { id: "rosa", name: "Rosa Iqbal", role: "Chief Information Security Officer", color: "mint" },
    { id: "sean", name: "Sean Halstead", role: "Director of Store Operations", color: "flame" },
  ],
  scenes: [
    {
      id: "s1",
      kind: "dialogue",
      speakerId: "elaine",
      lines: [
        "Two incidents sit in front of the board: forty stores skimmed for eleven weeks without anyone noticing, and a four-hour app outage on the first Saturday of Christmas that cost us about £600,000.",
        "The chair will not hear that risk is 'being managed' again. In five weeks she wants our first appetite statement: what we will risk, what we will not, and what happens when a line is crossed.",
        "Sean's store teams and IT have to apply it without a lawyer in the room, so write it plainly.",
      ],
    },
    {
      id: "s2",
      kind: "choice",
      speakerId: "elaine",
      prompt:
        "Legal's first draft line arrives: 'Fairhaven maintains robust controls to minimise risk to an acceptable level.' The chair will read it aloud on Thursday — what do you do with it?",
      options: [
        "Accept it — it reads well in a board pack",
        "Reject it — two directors could score the month differently, so put a number on it",
        "Strengthen it with the word 'strictly'",
        "Keep it and footnote the definition of 'robust' at the back",
      ],
      answer: 1,
      praise:
        "Correct — a number is what turns a hopeful sentence into a testable line.",
      oops:
        "Vague words survive no interrogation; replace them or define them numerically in the same sentence.",
    },
    {
      id: "s3",
      kind: "order",
      title: "Line drafting order",
      prompt:
        "Margaret wants the drafting method fixed before a single line is written. Put these steps in the order they must happen.",
      items: [
        "Choose the five to seven domains where the board actually decides something",
        "Write the line as a plain assertion of what will and will not be accepted",
        "Add a number, frequency or hard prohibition so the line can be tested",
        "Replace vague words, or define them numerically in the same sentence",
        "Cut the line until it fits one slide and survives being read aloud",
      ],
      hint: "A domain nobody decides about never earns a line.",
    },
    {
      id: "s4",
      kind: "dialogue",
      speakerId: "margaret",
      lines: [
        "Before you finish: our card acquirer has opened a review, and eleven weeks of undetected skimming means a remediation plan in their hands within three weeks.",
        "So the statement cannot arrive as theory — store operations and IT will be working to it before the committee votes.",
        "Bring the skimming incident as a worked example. I want to see exactly which line would have fired and who would have been told.",
      ],
    },
    {
      id: "s5",
      kind: "inspect",
      title: "Review the tolerance table",
      prompt:
        "Elaine circulates draft v0.3 before tomorrow's steering call. Click every line that would fail in practice — vague bands, triggers without a clock, escalation that waits for a meeting.",
      lines: [
        {
          text: "Availability — tolerance: 99.5% monthly uptime for the loyalty app.",
        },
        {
          text: "Trigger: availability below 99.3% in two months of a quarter; the CISO notifies the risk committee within 48 hours.",
        },
        {
          text: "Payment fraud — tolerance: minimal unexplained card fraud across the estate.",
          issue:
            "'Minimal' has no number, so two managers can score the same month differently.",
        },
        {
          text: "Trigger: fraud losses exceed 0.05% of monthly card turnover; the Head of Payments escalates at the next committee meeting.",
          issue:
            "Escalation waits days for a meeting when the brief asks for notification within hours.",
        },
        {
          text: "Skimming detection — tolerance: no point-of-sale malware left undetected for more than 7 days.",
        },
        {
          text: "Trigger: two skimming near-misses in a rolling quarter; the CISO escalates to the risk committee within 48 hours and freezes new payment-terminal rollouts.",
        },
        {
          text: "Third parties — tolerance: critical supplier incidents handled appropriately and documented in the incident process.",
          issue:
            "'Appropriately' defines nothing, so the line cannot be tested.",
        },
      ],
    },
    {
      id: "s6",
      kind: "match",
      title: "Match the breach path",
      prompt:
        "Elaine wants the breach procedure readable without a lawyer. Match each duty to the party that owns it.",
      left: [
        "Declares that an appetite line has been crossed",
        "Grants a temporary acceptance capped at 30 days",
        "Holds the dated record so the acceptance expires",
        "Reviews every line against tolerance each month",
        "Is notified within 48 hours when app availability drops below 99.3%",
      ],
      right: [
        "The risk register — the dated decision lives here",
        "The risk committee — monthly forum where owners defend their lines",
        "The CISO — informed in hours, not days",
        "The named line owner, such as the Head of Payments",
        "The same line owner — acceptance expires after 30 days with no renewal",
      ],
      pairs: [3, 4, 0, 1, 2],
      hint: "One name appears twice: declaring and accepting are the same mandate.",
    },
    {
      id: "s7",
      kind: "dialogue",
      speakerId: "margaret",
      lines: [
        "Use the committee's format: purpose and scope, the appetite lines with tolerances, ownership and escalation, the breach process, and a review cycle with dates.",
        "Add a one-page summary I can read in three minutes, and a short note on what the statement does not cover.",
        "Rosa chairs the monthly line review and the committee sees it quarterly — build that cadence in from page one.",
      ],
    },
    {
      id: "s8",
      kind: "report",
      title: "Risk appetite statement",
      prompt:
        "Submit Fairhaven's first risk appetite statement to the non-executive committee. Store operations and IT must be able to apply it without a lawyer in the room.",
      brief:
        "Assemble the statement: purpose and scope, five to eight appetite lines with numeric tolerances, named owners, breach triggers, escalation paths and a review cycle with dates. Add a one-page summary the chair can read in three minutes and a short note on what the statement does not cover. Then name how it will be embedded — the first targets, budgets and supplier contracts checked against it — and what you will report in the first quarter after approval.",
      placeholder:
        "Availability — we accept no loyalty-app month below 99.5% uptime; below 99.3% in two months of a quarter triggers CISO notification to the risk committee within 48 hours and freezes new rollouts. Owner: CISO, reviewed monthly at the risk committee.",
      hint: "Name the three decisions the statement will change, or it is only prose.",
      minWords: 68,
      modelAnswer:
        "Purpose: trust over trading speed. Five appetite lines: no loyalty-app month below 99.5% uptime; no unexplained card fraud above 0.05% of monthly turnover; no point-of-sale malware undetected beyond 7 days; no critical supplier incident unreviewed for 14 days; no customer-facing critical flaw unpatched beyond 30 days. Each line carries a tolerance the business may act inside — availability 99.5% to 99.8% — and a trigger outside it: below 99.3% twice in a quarter the CISO notifies the risk committee within 48 hours and new rollouts stop automatically. The line owner declares a breach, may accept it for 30 days at most, and logs the dated decision in the risk register where it expires. Worked example: the skimming gap crosses its line on day seven. Reviewed quarterly; first report 9 July.",
    },
  ],
};

export const LAB_STORIES_L2: Record<string, LabStory> = {
  "lab-l2-1": labL21,
  "lab-l2-2": labL22,
  "lab-l2-3": labL23,
};