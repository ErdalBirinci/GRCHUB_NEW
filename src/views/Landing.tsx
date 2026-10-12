import React from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Award,
  BadgeCheck,
  BookOpen,
  Check,
  ChevronDown,
  Dices,
  FlaskConical,
  Flame,
  Gamepad2,
  GraduationCap,
  Play,
  RotateCcw,
  Shield,
  Sparkles,
  Target,
  Trophy,
  Zap,
} from "lucide-react";
import { Button, Logo, Pill, Card, BadgeMedallion, CountUp } from "../components/ui";
import { StoryMission } from "../components/mission/StoryMission";
import { Aurora } from "../components/atmosphere/Aurora";
import { Mascot } from "../components/mascot/Mascot";
import { LEVELS_ALL, TOTAL_LESSONS, TOTAL_MINUTES } from "../data/curriculum";
import { BADGES, RARITY_GRADIENT } from "../data/badges";
import { LABS } from "../data/labs";
import { GAMES } from "../data/games";
import { QUIZ_QUESTIONS } from "../data/quizBank";
import { LIBRARY_DOCS } from "../data/library";
import "../styles/landing.css";

/* ------------------------------------------------------------
   Data
   ------------------------------------------------------------ */

const FRAMEWORKS = [
  "ISO/IEC 27001",
  "NIST CSF 2.0",
  "SOC 2",
  "GDPR",
  "NIS2",
  "DORA",
  "EU AI Act",
  "COSO",
  "ISO 31000",
];

const STEPS = [
  {
    n: "01",
    title: "Learn the concept",
    body: "Short, sharp lessons written by practitioners — no filler, no 40-page PDFs. Every lesson ends with a checkpoint that proves you got it.",
    icon: BookOpen,
    tone: "navy" as const,
  },
  {
    n: "02",
    title: "Practise it for real",
    body: "Labs put you in the driver's seat: build a risk register, run an incident under regulatory clocks, map obligations to controls.",
    icon: FlaskConical,
    tone: "flame" as const,
  },
  {
    n: "03",
    title: "Prove it & get rewarded",
    body: "Pass checkpoints to unlock badges, ranks and certificates — then watch your leaderboard position climb as your streak grows.",
    icon: Trophy,
    tone: "grape" as const,
  },
];

const FEATURES = [
  {
    icon: Zap,
    title: "XP that actually means something",
    body: "Every lesson, quiz, lab and game pays out XP. Daily quests add a bonus so the habit sticks.",
    tone: "flame" as const,
  },
  {
    icon: Flame,
    title: "Streaks & daily quests",
    body: "A 25-XP quest every day and a streak counter that keeps you honest. Miss a day and you feel it.",
    tone: "gold" as const,
  },
  {
    icon: Award,
    title: "12 collectible badges",
    body: "Six rank badges plus six achievement badges across four rarity tiers — common, rare, epic, legendary.",
    tone: "sky" as const,
  },
  {
    icon: GraduationCap,
    title: "Verifiable certificates",
    body: "Finish a level and a numbered certificate is issued instantly, with a credential ID you can share.",
    tone: "mint" as const,
  },
  {
    icon: Gamepad2,
    title: "Mini-game arcade",
    body: "Match frameworks, sort controls, beat the incident-response clock — practice that never feels like practice.",
    tone: "grape" as const,
  },
  {
    icon: Target,
    title: "Leaderboard & ranks",
    body: "Climb from Recruit to GRC Master. Monthly leaderboards put your progress next to the community.",
    tone: "navy" as const,
  },
];

const TESTIMONIALS = [
  {
    quote:
      "I came from a support role with zero GRC background. Six months later I was interviewing for a risk analyst job — and the mock register from the lab became my portfolio piece.",
    name: "Maya Novak",
    role: "Risk Analyst, fintech",
    color: "flame",
  },
  {
    quote:
      "The labs are the difference. Mapping NIS2 Article 21 to controls by hand taught me more than three internal trainings combined.",
    name: "Jonas Bergman",
    role: "Compliance Manager, SaaS",
    color: "sky",
  },
  {
    quote:
      "I run a small GRC team and enrolled everyone. The leaderboard turned compliance training into something people actually finish.",
    name: "Priya Chowdhury",
    role: "Head of GRC, logistics",
    color: "grape",
  },
];

const FAQ = [
  {
    q: "Who is GRCHub for?",
    a: "Anyone who wants a structured path into GRC — career switchers, IT/security people moving into risk, auditors, and early-career compliance professionals. No prior GRC experience required; Level 1 assumes nothing.",
  },
  {
    q: "How much time does it take?",
    a: "The programme is designed for roughly 4–5 hours per week across 24 weeks. Everything is self-paced, so you can push through in three months or take the full six — your streak and progress carry either way.",
  },
  {
    q: "What do I get at the end?",
    a: "Six rank badges and six numbered certificates — one per level — plus the GRC Master credential when you complete the capstone. Certificates carry a credential ID and include a printable version.",
  },
  {
    q: "Is the subscription really monthly?",
    a: "Yes — €49.99 per month, cancel any time. Your progress, badges and certificates stay with your account even if you pause. No annual lock-in, no hidden fees.",
  },
  {
    q: "What makes this different from a video course?",
    a: "Videos are passive. Here you answer, build, sort, sequence and simulate — then get graded and rewarded. Over 60% of the programme's activities are hands-on rather than reading.",
  },
];

/* ------------------------------------------------------------
   Playable demo — the opening chapters of a real story mission,
   embedded through the StoryMission preview API (no store writes,
   no navigation, no signup).
   ------------------------------------------------------------ */

const DEMO_PREVIEW_CHAPTERS = 3;
const DEMO_LAB =
  LABS.find((l) => l.id === "lab-l1-1" && l.story) ?? LABS.find((l) => Boolean(l.story));
const DEMO_STORY = DEMO_LAB?.story;

/** In-page anchor scroll that leaves the HashRouter hash untouched. */
const scrollToId =
  (id: string) =>
  (e: React.MouseEvent): void => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

/* ------------------------------------------------------------
   Page
   ------------------------------------------------------------ */

export const Landing: React.FC = () => {
  const nav = useNavigate();
  const [openFaq, setOpenFaq] = React.useState<number | null>(0);
  const [demoEnded, setDemoEnded] = React.useState(false);
  const [demoKey, setDemoKey] = React.useState(0);

  const heroStats = [
    { v: "24", l: "weeks" },
    { v: `${LEVELS_ALL.length}`, l: "levels" },
    { v: `${TOTAL_LESSONS}`, l: "lessons" },
    { v: `${LABS.length}`, l: "labs" },
    { v: `${GAMES.length}`, l: "mini-games" },
    { v: `${BADGES.length}`, l: "badges" },
  ];

  return (
    <div className="bg-white">
      {/* ================= NAV ================= */}
      <header className="sticky top-0 z-40 glass border-b border-[rgba(11,30,61,0.07)]">
        <div className="max-w-6xl mx-auto px-5 h-[68px] flex items-center gap-8">
          <Link to="/">
            <Logo />
          </Link>
          <nav className="hidden md:flex items-center gap-7 text-[14.5px] font-semibold text-ink-soft">
            <a href="#try" onClick={scrollToId("try")} className="hover:text-flame-600 transition">Try it</a>
            <a href="#journey" onClick={scrollToId("journey")} className="hover:text-flame-600 transition">Journey</a>
            <a href="#practice" onClick={scrollToId("practice")} className="hover:text-flame-600 transition">How it works</a>
            <a href="#rewards" onClick={scrollToId("rewards")} className="hover:text-flame-600 transition">Rewards</a>
            <a href="#pricing" onClick={scrollToId("pricing")} className="hover:text-flame-600 transition">Pricing</a>
          </nav>
          <div className="flex-1" />
          <button
            onClick={() => nav("/login")}
            className="hidden sm:block text-[14.5px] font-semibold text-ink-soft hover:text-ink transition"
          >
            Sign in
          </button>
          <Button size="sm" onClick={() => nav("/signup")}>
            Start free <ArrowRight size={15} />
          </Button>
        </div>
      </header>

      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden bg-navy-900 text-white">
        <div className="absolute inset-0 dotgrid opacity-[0.35]" />
        <Aurora variant="landing" position="absolute" />

        <div className="relative max-w-6xl mx-auto px-5 pt-14 pb-16 md:pt-20 md:pb-24 grid lg:grid-cols-[1.04fr_0.96fr] gap-12 items-center">
          {/* ---- copy ---- */}
          <div>
            <div className="l-rise l-d1">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3.5 py-1.5 text-[12.5px] font-semibold backdrop-blur">
                <Sparkles size={14} className="text-flame-400" />
                The gamified GRC programme
              </span>
            </div>

            <h1 className="l-rise l-d2 mt-5 text-[42px] leading-[1.04] sm:text-[56px] lg:text-[64px] font-bold tracking-[-0.035em] text-white">
              From day one to{" "}
              <span className="relative inline-block">
                <span className="relative z-10 gradient-text-flame">GRC Master</span>
                <span className="absolute left-0 bottom-1 h-3 bg-flame-500/25 rounded-full l-underline" />
              </span>
              <br />
              in 24 weeks.
            </h1>

            <p className="l-rise l-d3 mt-5 text-[17px] leading-relaxed text-navy-100 max-w-xl">
              Governance, risk and compliance — taught through lessons, hands-on labs,
              checkpoint quizzes and mini-games. Earn XP, unlock badges and collect a
              certificate at every level.
            </p>

            <div className="l-rise l-d4 mt-8 flex flex-wrap items-center gap-3">
              <Button size="lg" onClick={() => nav("/signup")}>
                Start your journey <ArrowRight size={18} />
              </Button>
              <Button
                size="lg"
                variant="secondary"
                className="border-white/20 bg-white/10 text-white hover:bg-white/15"
                onClick={scrollToId("journey")}
              >
                See the curriculum
              </Button>
            </div>

            {/* grounded stat panel */}
            <div className="l-rise l-d5 mt-9 max-w-xl rounded-3xl border border-white/10 bg-white/[0.06] px-5 py-4 grid grid-cols-3 sm:grid-cols-6 gap-x-4 gap-y-4">
              {heroStats.map((s) => (
                <div key={s.l}>
                  <p className="text-[24px] font-bold leading-none text-white tabular-nums">
                    {/^\d+$/.test(s.v) ? <CountUp value={Number(s.v)} /> : s.v}
                  </p>
                  <p className="text-[12.5px] text-navy-200 mt-1">{s.l}</p>
                </div>
              ))}
            </div>

            {/* Sage introduces himself as your guide */}
            <div className="l-rise l-d5 mt-8 flex items-center gap-4">
              <Mascot mood="talk" size={86} />
              <p className="text-[14.5px] font-semibold text-navy-100 max-w-[22rem] leading-snug">
                I'm Sage — I'll cheer you on through all 24 weeks.
              </p>
            </div>
          </div>

          {/* ---- visual: level progress mock + reward cards ---- */}
          <div className="l-rise l-d4 relative h-[470px] hidden sm:block">
            <span className="lv-ring" aria-hidden />
            <span className="lv-spark" aria-hidden style={{ left: "8%", top: "16%", animationDelay: "0.4s" }} />
            <span className="lv-spark" aria-hidden style={{ right: "12%", top: "8%", animationDelay: "1.6s" }} />
            <span className="lv-spark" aria-hidden style={{ right: "6%", bottom: "22%", animationDelay: "2.4s" }} />
            <span className="lv-spark" aria-hidden style={{ left: "4%", bottom: "30%", animationDelay: "0.9s" }} />

            <div className="absolute inset-x-2 top-6 rounded-[28px] bg-white text-ink p-6 shadow-pop animate-float">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-flame-600">
                    Level 3 · Week 6
                  </p>
                  <p className="text-[19px] font-bold mt-1">Compliance Intelligence</p>
                </div>
                <BadgeMedallion icon="scroll" colors={RARITY_GRADIENT.rare} size={54} />
              </div>
              <div className="mt-5 space-y-3">
                {[
                  { l: "Obligation mapping", v: 100 },
                  { l: "Control testing", v: 72 },
                  { l: "Regulatory change", v: 28 },
                ].map((r) => (
                  <div key={r.l}>
                    <div className="flex justify-between text-[12.5px] font-semibold mb-1.5">
                      <span className="text-ink-soft">{r.l}</span>
                      <span className="text-ink-mute">{r.v}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-navy-100 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-flame-400 to-flame-600"
                        style={{ width: `${r.v}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              {/* chapter loop — read the brief, make the calls, clear the game */}
              <div className="mt-5 flex items-center gap-2 border-t border-navy-100 pt-4">
                {[
                  { icon: BookOpen, label: "Briefing", done: true },
                  { icon: Target, label: "Decisions", done: true },
                  { icon: Gamepad2, label: "Mini-game", done: false },
                ].map((step, si) => (
                  <div key={step.label} className="flex items-center gap-2">
                    {si > 0 && (
                      <span className="h-px w-4 bg-navy-200" aria-hidden />
                    )}
                    <span
                      className={`grid place-items-center size-7 rounded-full ${
                        step.done ? "bg-mint-100 text-mint-600" : "bg-navy-100 text-ink-mute"
                      }`}
                    >
                      {step.done ? <Check size={14} strokeWidth={3} /> : <step.icon size={13} />}
                    </span>
                    <span
                      className={`text-[11.5px] font-bold ${
                        step.done ? "text-ink-soft" : "text-ink-mute"
                      }`}
                    >
                      {step.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* floating glass chips — badge drop and checkpoint moment */}
            <div
              className="lv-chip left-0 -bottom-14 w-[212px] animate-float"
              style={{ animationDelay: "1.8s" }}
            >
              <BadgeMedallion icon="radar" colors={RARITY_GRADIENT.rare} size={38} />
              <div>
                <p className="text-[13px] font-bold leading-tight text-white">Risk Scout</p>
                <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-mint-400">
                  Badge earned
                </p>
              </div>
            </div>

            <div
              className="lv-chip right-0 -bottom-12 w-[236px] animate-float"
              style={{ animationDelay: "0.8s" }}
            >
              <div className="grid place-items-center size-11 rounded-2xl bg-gradient-to-br from-grape-500 to-flame-500">
                <Zap size={18} className="text-white" />
              </div>
              <div>
                <p className="text-[13px] font-bold leading-tight text-white">Checkpoint swept</p>
                <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-navy-300">
                  +180 XP · combo ×3
                </p>
              </div>
            </div>

            <div className="absolute left-0 bottom-16 w-[240px] rounded-3xl bg-white text-ink p-4 shadow-pop animate-float" style={{ animationDelay: "1.2s" }}>
              <div className="flex items-center gap-3">
                <BadgeMedallion icon="target" colors={RARITY_GRADIENT.epic} size={46} />
                <div>
                  <p className="text-[14px] font-bold leading-tight">Perfect Round</p>
                  <p className="text-[12px] text-ink-mute">9/9 on Risk Checkpoint</p>
                </div>
              </div>
            </div>

            <div className="absolute right-0 bottom-2 w-[220px] rounded-3xl bg-gradient-to-br from-navy-800 to-navy-900 p-4 text-white shadow-navy animate-float" style={{ animationDelay: "0.6s" }}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[12px] text-navy-300">Current streak</p>
                  <p className="text-[22px] font-bold leading-tight">14 days</p>
                </div>
                <Flame size={30} className="text-flame-400" />
              </div>
              <div className="mt-3 flex gap-1">
                {Array.from({ length: 7 }).map((_, i) => (
                  <span
                    key={i}
                    className={`h-1.5 flex-1 rounded-full ${i < 6 ? "bg-flame-500" : "bg-white/20"}`}
                  />
                ))}
              </div>
            </div>

            <div className="absolute -left-6 top-2 rounded-full bg-flame-500 px-4 py-2 text-[14px] font-bold shadow-glow animate-float" style={{ animationDelay: "1.8s" }}>
              +40 XP
            </div>

            {/* Sage is hosted below the stat panel (see left column) — keeping the
                mock dashboard clear so the progress bars stay readable */}
          </div>
        </div>

        {/* framework ticker */}
        <div className="relative border-t border-white/10 py-5 overflow-hidden">
          <div className="flex gap-10 whitespace-nowrap animate-[grc-float_18s_linear_infinite] justify-center flex-wrap px-5">
            {FRAMEWORKS.map((f) => (
              <span key={f} className="text-[13.5px] font-semibold text-navy-300 tracking-wide">
                {f}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ================= LIVE DEMO ================= */}
      {DEMO_LAB && DEMO_STORY && (
        <section id="try" className="relative overflow-hidden bg-navy-950 text-white">
          <div className="absolute inset-0 dotgrid opacity-[0.25]" />
          <div
            className="absolute -top-32 left-1/4 size-[460px] rounded-full blur-[120px] opacity-30"
            style={{ background: "radial-gradient(circle, #7c5cff 0%, transparent 65%)" }}
          />
          <div
            className="absolute -bottom-40 right-0 size-[420px] rounded-full blur-[120px] opacity-30"
            style={{ background: "radial-gradient(circle, #ff7a18 0%, transparent 65%)" }}
          />

          <div className="relative max-w-6xl mx-auto px-5 py-20 md:py-24">
            <div className="max-w-2xl">
              <p className="l-rise text-[12px] font-bold uppercase tracking-[0.18em] text-flame-400">
                Live demo · no signup
              </p>
              <h2 className="l-rise l-d1 mt-3 text-[34px] md:text-[44px] font-bold leading-[1.08] text-white">
                Try a chapter right here — no signup.
              </h2>
              <p className="l-rise l-d2 mt-4 text-[16.5px] leading-relaxed text-navy-200">
                This is the real thing, not a video: play the opening chapters of{" "}
                <span className="font-semibold text-white">“{DEMO_LAB.title}”</span> — read the
                briefing, make the calls, clear the mini-games. Nothing is saved and no account
                is needed.
              </p>
            </div>

            <div className="mt-9 grid lg:grid-cols-[minmax(0,1fr)_300px] gap-5 items-stretch">
              {/* framed mission player — stable height before, during and after play */}
              <div className="mission-embed relative rounded-[28px] border border-white/10 bg-white/[0.04] p-3 sm:p-5 min-h-[780px] backdrop-blur-sm">
                {demoEnded ? (
                  <div className="absolute inset-3 sm:inset-5 grid place-items-center p-2">
                    <Card className="p-7 sm:p-9 max-w-xl text-center relative overflow-hidden">
                      <div className="absolute -top-16 left-1/2 -translate-x-1/2 size-44 rounded-full bg-flame-100 blur-2xl" />
                      <div className="relative">
                        <span className="inline-flex items-center gap-2 rounded-full bg-mint-100 px-3 py-1 text-[12px] font-bold uppercase tracking-[0.14em] text-[#066c4e]">
                          <Check size={13} strokeWidth={3} /> Preview cleared
                        </span>
                        <h3 className="mt-4 text-[26px] sm:text-[30px] font-bold leading-tight text-ink">
                          That was chapters 1–{DEMO_PREVIEW_CHAPTERS} of{" "}
                          {DEMO_STORY.scenes.length}.
                        </h3>
                        <p className="mt-3 text-[15.5px] leading-relaxed text-ink-soft">
                          “{DEMO_LAB.title}” is one of {LABS.length} story missions in the full
                          programme — 24 weeks, {LEVELS_ALL.length} levels, {TOTAL_LESSONS}{" "}
                          lessons, {GAMES.length} mini-games and a certificate at every level.
                          You keep 3 hearts; the real mission adds the final report and a scored
                          debrief.
                        </p>
                        <div className="mt-6 flex flex-col sm:flex-row justify-center gap-3">
                          <Button size="lg" onClick={() => nav("/signup")}>
                            Start free <ArrowRight size={17} />
                          </Button>
                          <Button
                            size="lg"
                            variant="secondary"
                            onClick={scrollToId("pricing")}
                          >
                            See pricing
                          </Button>
                        </div>
                        <button
                          className="mt-4 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-ink-mute hover:text-flame-600 transition"
                          onClick={() => {
                            setDemoKey((k) => k + 1);
                            setDemoEnded(false);
                          }}
                        >
                          <RotateCcw size={14} /> Play the preview again
                        </button>
                      </div>
                    </Card>
                  </div>
                ) : (
                  <StoryMission
                    key={demoKey}
                    lab={DEMO_LAB}
                    story={DEMO_STORY}
                    preview
                    previewChapters={DEMO_PREVIEW_CHAPTERS}
                    onPreviewEnd={() => setDemoEnded(true)}
                  />
                )}
              </div>

              {/* side notes */}
              <aside className="rounded-[28px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm">
                <p className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-flame-400">
                  Good to know
                </p>
                <ul className="mt-4 space-y-3.5 text-[14px] leading-relaxed text-navy-200">
                  {[
                    `First ${DEMO_PREVIEW_CHAPTERS} of ${DEMO_STORY.scenes.length} chapters — dialogue, a decision under pressure and a mini-game.`,
                    "No signup, no email, no trial timer — it runs right in this page.",
                    "Nothing you do here is written to an account or a leaderboard.",
                    `The full mission is one of ${LABS.length} story missions across ${LEVELS_ALL.length} levels and ${Math.round(TOTAL_MINUTES / 60)} hours of content.`,
                    "Wrong calls cost one of your three hearts — just like the real thing.",
                  ].map((t) => (
                    <li key={t} className="flex gap-2.5">
                      <span className="mt-0.5 grid place-items-center size-5 rounded-full bg-flame-500/20 border border-flame-400/40 text-flame-300 shrink-0">
                        <Check size={12} strokeWidth={3} />
                      </span>
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 pt-5 border-t border-white/10">
                  <p className="text-[13px] text-navy-300">
                    Finished all six levels in 24 weeks and you hold the{" "}
                    <span className="font-semibold text-white">GRC Master</span> rank.
                  </p>
                  <Button
                    variant="secondary"
                    className="mt-4 w-full border-white/20 bg-white/10 text-white hover:bg-white/15"
                    onClick={() => nav("/signup")}
                  >
                    <Play size={15} /> Start free
                  </Button>
                </div>
              </aside>
            </div>
          </div>
        </section>
      )}

      {/* ================= HOW IT WORKS ================= */}
      <section id="practice" className="max-w-6xl mx-auto px-5 py-20 md:py-28">
        <div className="max-w-2xl">
          <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-flame-600">
            How it works
          </p>
          <h2 className="mt-3 text-[34px] md:text-[44px] font-bold leading-[1.08] text-ink">
            Learn it. Build it. Prove it.
          </h2>
          <p className="mt-4 text-[16.5px] text-ink-soft leading-relaxed">
            Every topic in GRCHub follows the same loop, so you always know what comes next —
            and always get something you can show for it.
          </p>
        </div>

        <div className="mt-10 grid md:grid-cols-3 gap-5 stagger">
          {STEPS.map((s) => (
            <Card key={s.n} className="p-6 relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300">
              <div
                className={`absolute -right-6 -top-6 size-24 rounded-full opacity-10 group-hover:scale-125 transition-transform duration-500 ${
                  s.tone === "navy" ? "bg-navy-700" : s.tone === "flame" ? "bg-flame-500" : "bg-grape-500"
                }`}
              />
              <span className="text-[13px] font-bold text-flame-600 tracking-[0.14em]">{s.n}</span>
              <div className="mt-4 grid place-items-center size-12 rounded-2xl bg-navy-800 text-flame-400">
                <s.icon size={22} />
              </div>
              <h3 className="mt-4 text-[19px] font-bold">{s.title}</h3>
              <p className="mt-2 text-[14.5px] leading-relaxed text-ink-soft">{s.body}</p>
            </Card>
          ))}
        </div>

        {/* arcade strip — three of the six game modes as tiny mockups */}
        <div className="mt-12 relative overflow-hidden rounded-[28px] bg-navy-900 text-white p-6 md:p-8">
          <div className="absolute inset-0 dotgrid opacity-25" aria-hidden />
          <div className="relative flex flex-wrap items-end justify-between gap-4">
            <div>
              <h3 className="text-[21px] md:text-[25px] font-bold">
                And when it is time to drill — it plays like a game
              </h3>
              <p className="mt-1.5 text-[14.5px] text-navy-300">
                Match, sort, spot, sequence, matrix or blitz: six modes keep recall sharp between
                lessons.
              </p>
            </div>
            <span className="rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-[12.5px] font-bold backdrop-blur">
              35 mini-games · 6 modes
            </span>
          </div>

          <div className="relative mt-6 grid md:grid-cols-3 gap-4">
            {/* match — two columns wired together */}
            <div className="rounded-2xl border border-white/10 bg-navy-800/70 p-4 backdrop-blur transition-transform duration-300 hover:-translate-y-1">
              <div className="flex items-center justify-between text-[10.5px] font-bold uppercase tracking-[0.12em] text-navy-300">
                <span>Match</span>
                <span className="text-mint-400 tabular-nums">4/6 · +60 XP</span>
              </div>
              <p className="mt-2 text-[14.5px] font-bold">Framework Face-Off</p>
              <div className="mt-3 space-y-2">
                {[
                  { l: "ISO 27001", r: "Certifiable standard" },
                  { l: "GDPR", r: "EU law on personal data" },
                  { l: "SOC 2", r: "Attestation report" },
                ].map((pair) => (
                  <div key={pair.l} className="flex items-center gap-2">
                    <span className="rounded-lg border border-white/10 bg-navy-700 px-2 py-1 text-[10.5px] font-semibold whitespace-nowrap">
                      {pair.l}
                    </span>
                    <span
                      className="h-0.5 flex-1 rounded-full bg-gradient-to-r from-flame-500 to-mint-500"
                      aria-hidden
                    />
                    <span className="rounded-lg border border-white/10 bg-navy-700 px-2 py-1 text-[10.5px] font-semibold whitespace-nowrap">
                      {pair.r}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* matrix — a 5×5 heat grid with one cell scored */}
            <div className="rounded-2xl border border-white/10 bg-navy-800/70 p-4 backdrop-blur transition-transform duration-300 hover:-translate-y-1">
              <div className="flex items-center justify-between text-[10.5px] font-bold uppercase tracking-[0.12em] text-navy-300">
                <span>Matrix</span>
                <span className="text-grape-300 tabular-nums">+80 XP</span>
              </div>
              <p className="mt-2 text-[14.5px] font-bold">Heat Seekers</p>
              <div className="mt-3 grid grid-cols-5 gap-1 w-[132px]">
                {Array.from({ length: 25 }, (_, i) => {
                  const r = Math.floor(i / 5);
                  const c = i % 5;
                  const heat = ((r + 1) * (c + 1)) / 25;
                  const scored = i === 11;
                  return (
                    <span
                      key={i}
                      className={`rounded-[4px] ${scored ? "ring-2 ring-white ring-offset-1 ring-offset-navy-800" : ""}`}
                      style={{
                        height: 22,
                        background: `rgba(255, 122, 24, ${(0.1 + heat * 0.8).toFixed(2)})`,
                      }}
                    />
                  );
                })}
              </div>
              <p className="mt-3 text-[11.5px] text-navy-300">
                Place <span className="font-semibold text-white">supplier outage</span> on likelihood
                × impact.
              </p>
            </div>

            {/* blitz — depleting timer with verdict chips */}
            <div className="rounded-2xl border border-white/10 bg-navy-800/70 p-4 backdrop-blur transition-transform duration-300 hover:-translate-y-1">
              <div className="flex items-center justify-between text-[10.5px] font-bold uppercase tracking-[0.12em] text-navy-300">
                <span>Blitz</span>
                <span className="text-flame-400 tabular-nums">0:14 · combo ×3</span>
              </div>
              <p className="mt-2 text-[14.5px] font-bold">Obligation Blitz</p>
              <div className="mt-3 h-1.5 rounded-full bg-navy-700 overflow-hidden">
                <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-flame-400 to-flame-600" />
              </div>
              <div className="mt-3 space-y-1.5">
                <div className="flex items-center gap-2 rounded-lg border border-mint-500/40 bg-mint-500/10 px-2 py-1.5">
                  <Check size={12} className="text-mint-400" strokeWidth={3} />
                  <span className="text-[11px] font-semibold text-white">Notify within 72 hours</span>
                </div>
                <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-navy-700/60 px-2 py-1.5 opacity-70">
                  <span className="size-[10px] rounded-full border border-navy-400" aria-hidden />
                  <span className="text-[11px] font-semibold text-navy-300">Keep it internal</span>
                </div>
                <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-navy-700/60 px-2 py-1.5 opacity-70">
                  <span className="size-[10px] rounded-full border border-navy-400" aria-hidden />
                  <span className="text-[11px] font-semibold text-navy-300">Wait for year-end</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= JOURNEY ================= */}
      <section id="journey" className="bg-canvas border-y border-line">
        <div className="max-w-6xl mx-auto px-5 py-20 md:py-28">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div className="max-w-2xl">
              <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-flame-600">
                The journey
              </p>
              <h2 className="mt-3 text-[34px] md:text-[44px] font-bold leading-[1.08] text-ink">
                Six levels. 24 weeks. One rank.
              </h2>
            </div>
            <Pill tone="navy">≈ {Math.round(TOTAL_MINUTES / 60)} hours of content</Pill>
          </div>

          {/* level map — the whole programme at a glance */}
          <div className="mt-12 lv-map">
            {LEVELS_ALL.map((lvl) => {
              const badge = BADGES.find((b) => b.id === lvl.badgeId);
              return (
                <div key={lvl.id} className="lv-map__node">
                  <span className="lv-map__disc">{lvl.index}</span>
                  <span className="text-[12.5px] font-bold text-ink">{lvl.rank}</span>
                  <span className="lv-map__weeks">
                    weeks {lvl.weeks[0]}–{lvl.weeks[1]}
                  </span>
                  {badge && (
                    <span className="lv-map__rank">{badge.rarity}</span>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-10 space-y-4">
            {LEVELS_ALL.map((lvl, i) => (
              <div
                key={lvl.id}
                className="reveal"
                style={{ animationDelay: `${i * 70}ms`}}
              >
                <Card className="p-5 md:p-6 flex flex-col md:flex-row md:items-center gap-5 hover:shadow-pop transition-shadow">
                  <div className="flex items-center gap-4 md:w-[300px] shrink-0">
                    <BadgeMedallion
                      icon={BADGES.find((b) => b.id === lvl.badgeId)?.icon ?? "shield"}
                      colors={RARITY_GRADIENT[BADGES.find((b) => b.id === lvl.badgeId)?.rarity ?? "common"]}
                      size={58}
                    />
                    <div>
                      <p className="text-[12px] font-bold text-flame-600 tracking-wide">
                        LEVEL {lvl.index} · WEEKS {lvl.weeks[0]}–{lvl.weeks[1]}
                      </p>
                      <h3 className="text-[19px] font-bold leading-tight">{lvl.title}</h3>
                      <p className="text-[13px] text-ink-mute">{lvl.rank}</p>
                    </div>
                  </div>
                  <div className="flex-1">
                    <p className="text-[14.5px] text-ink-soft leading-relaxed">{lvl.description}</p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {lvl.competencies.map((c) => (
                        <Pill key={c} tone="muted">{c}</Pill>
                      ))}
                    </div>
                  </div>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= REWARDS ================= */}
      <section id="rewards" className="max-w-6xl mx-auto px-5 py-20 md:py-28">
        <div className="max-w-2xl">
          <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-flame-600">
            Rewards
          </p>
          <h2 className="mt-3 text-[34px] md:text-[44px] font-bold leading-[1.08] text-ink">
            Progress you can feel — and show.
          </h2>
          <p className="mt-4 text-[16.5px] text-ink-soft leading-relaxed">
            Points, streaks, badges and certificates turn a syllabus into something you want to
            come back to tomorrow.
          </p>
        </div>

        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5 stagger">
          {FEATURES.map((f) => (
            <Card key={f.title} className="p-6 hover:-translate-y-1 transition-transform duration-300">
              <div
                className={`grid place-items-center size-11 rounded-2xl ${
                  f.tone === "flame"
                    ? "bg-flame-100 text-flame-600"
                    : f.tone === "gold"
                      ? "bg-gold-100 text-gold-500"
                      : f.tone === "sky"
                        ? "bg-sky-100 text-sky-500"
                        : f.tone === "mint"
                          ? "bg-mint-100 text-mint-500"
                          : f.tone === "grape"
                            ? "bg-grape-100 text-grape-500"
                            : "bg-navy-100 text-navy-700"
                }`}
              >
                <f.icon size={21} />
              </div>
              <h3 className="mt-4 text-[17.5px] font-bold">{f.title}</h3>
              <p className="mt-1.5 text-[14.5px] leading-relaxed text-ink-soft">{f.body}</p>
            </Card>
          ))}
        </div>

        <div className="mt-8 grid lg:grid-cols-[0.92fr_1.08fr] gap-6">
          {/* certificate preview — what a finished level earns you */}
          <div className="relative">
            <div className="rounded-[26px] bg-navy-900 p-[10px] shadow-pop h-full">
              <div className="relative rounded-[18px] border border-flame-500/50 bg-white p-5 md:p-6 h-full flex flex-col">
                <div
                  className="absolute -top-10 -right-10 size-28 rounded-full blur-[50px] opacity-30"
                  style={{ background: "radial-gradient(circle, #ff7a18, transparent 70%)" }}
                />
                <div className="flex items-center justify-between">
                  <span className="grid place-items-center size-7 rounded-lg bg-navy-800 text-white">
                    <Shield size={14} />
                  </span>
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-flame-600">
                    Certificate of achievement
                  </p>
                </div>
                <p className="mt-5 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-ink-mute">
                  This certifies that
                </p>
                <p className="text-[21px] font-bold tracking-[-0.02em] text-navy-800">Your name here</p>
                <p className="mt-1 text-[12px] text-ink-soft">has completed GRCHub Level — GRC Foundations</p>
                <p className="mt-1.5 text-[15px] font-bold text-flame-600">“GRC Explorer”</p>

                <div className="mt-4 flex items-center gap-3 text-[10.5px] text-ink-mute">
                  <span className="font-bold text-navy-800 text-[12px] tabular-nums">92%</span>
                  <span className="h-4 w-px bg-navy-100" />
                  <span>final score</span>
                  <span className="ml-auto font-mono">GRCHUB-2026-L1-0001</span>
                </div>

                <div className="mt-auto pt-4 flex items-end justify-between">
                  <div>
                    <p className="w-32 border-b border-navy-300 pb-0.5 text-[11px] font-semibold italic text-navy-700">
                      Erdal Birinci
                    </p>
                    <p className="mt-1 text-[9.5px] text-ink-mute">Programme Director, GRCHub</p>
                  </div>
                  <BadgeMedallion icon="crown" colors={RARITY_GRADIENT.legendary} size={38} />
                </div>
              </div>
            </div>
          </div>

          {/* badge shelf */}
          <div className="rounded-[28px] bg-navy-900 p-7 md:p-9 text-white relative overflow-hidden">
          <div className="absolute inset-0 dotgrid opacity-20" />
          <Aurora variant="landing" position="absolute" />
          <div className="relative flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-flame-400">
                Badge shelf
              </p>
              <h3 className="text-[24px] font-bold mt-1">Collect all {BADGES.length}</h3>
            </div>
            <p className="text-[14px] text-navy-300 max-w-md">
              Six rank badges earned by finishing levels, six achievement badges for streaks,
              perfect scores and hands-on work.
            </p>
          </div>
          <div className="relative mt-7 grid grid-cols-3 sm:grid-cols-6 gap-5">
            {BADGES.map((b) => (
              <div key={b.id} className="flex flex-col items-center text-center gap-2">
                <BadgeMedallion icon={b.icon} colors={RARITY_GRADIENT[b.rarity]} size={62} />
                <span className="text-[11.5px] font-semibold leading-tight text-navy-200">
                  {b.name}
                </span>
                <span className="text-[10px] uppercase tracking-wider text-flame-400/80 font-bold">
                  {b.rarity}
                </span>
              </div>
            ))}
          </div>
          </div>
        </div>
      </section>

      {/* ================= TESTIMONIALS ================= */}
      <section className="bg-canvas border-y border-line">
        <div className="max-w-6xl mx-auto px-5 py-20 md:py-24">
          <h2 className="text-[34px] md:text-[42px] font-bold text-center leading-tight">
            Learners who finished the climb
          </h2>

          {/* social proof band — animated figures, no boxes */}
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-y-7 gap-x-4 max-w-3xl mx-auto text-center">
            {[
              { v: 24, label: "weeks of guided curriculum" },
              { v: 35, label: "mini-games across 6 modes" },
              { v: 94, suffix: "%", label: "finish their first level" },
              { v: "4.9", label: "average learner rating" },
            ].map((s) => (
              <div key={s.label}>
                <p className="text-[30px] md:text-[34px] font-bold leading-none text-navy-800">
                  {typeof s.v === "number" ? <CountUp value={s.v} /> : s.v}
                  {s.suffix && <span className="text-flame-600">{s.suffix}</span>}
                </p>
                <p className="mt-2 text-[12.5px] font-semibold text-ink-mute leading-snug">
                  {s.label}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 grid md:grid-cols-3 gap-5 stagger">
            {TESTIMONIALS.map((t) => (
              <Card key={t.name} className="p-6 flex flex-col">
                <div className="flex gap-1 mb-3">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Award key={i} size={15} className="text-flame-500 fill-flame-500" />
                  ))}
                </div>
                <p className="text-[15px] leading-relaxed text-ink-soft flex-1">“{t.quote}”</p>
                <div className="mt-5 flex items-center gap-3">
                  <span
                    className={`grid place-items-center size-10 rounded-full text-white font-bold text-[14px] bg-gradient-to-br ${
                      t.color === "flame"
                        ? "from-flame-400 to-flame-600"
                        : t.color === "sky"
                          ? "from-sky-400 to-sky-500"
                          : "from-grape-400 to-grape-500"
                    }`}
                  >
                    {t.name.split(" ").map((p) => p[0]).join("")}
                  </span>
                  <div>
                    <p className="text-[14.5px] font-bold leading-tight">{t.name}</p>
                    <p className="text-[12.5px] text-ink-mute">{t.role}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ================= PRICING ================= */}
      <section id="pricing" className="max-w-6xl mx-auto px-5 py-20 md:py-28">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-flame-600">
            Pricing
          </p>
          <h2 className="mt-3 text-[34px] md:text-[44px] font-bold leading-[1.08]">
            One plan. Everything included.
          </h2>
          <p className="mt-4 text-[16.5px] text-ink-soft">
            No tiers, no upsells, no “contact sales”. Cancel in two clicks.
          </p>
        </div>

        <div className="mt-10 grid lg:grid-cols-[1.1fr_0.9fr] gap-6 items-stretch">
          <Card className="p-7 md:p-9 relative overflow-hidden ring-1 ring-flame-200/70">
            <span aria-hidden className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-flame-400 via-flame-500 to-gold-500" />
            <div className="absolute -top-16 -right-16 size-56 rounded-full bg-flame-100 blur-2xl" />
            <div className="relative">
              <div className="flex items-center justify-between">
                <Pill tone="flame">GRCHub Monthly</Pill>
                <Pill tone="mint">7-day money-back guarantee</Pill>
              </div>
              <div className="mt-5 flex items-end gap-2">
                <span className="text-[56px] font-bold leading-none tracking-[-0.04em]">€49.99</span>
                <span className="text-[16px] text-ink-mute font-semibold pb-2">/ month</span>
              </div>
              <p className="mt-2 text-[14.5px] text-ink-soft">
                Full access to all six levels, every lab, every game, every certificate and the
                full GRC Library.
              </p>

              <div className="mt-6 grid sm:grid-cols-2 gap-x-6 gap-y-3">
                {[
                  "All 6 levels · 24-week programme",
                  `${TOTAL_LESSONS} practitioner-written lessons`,
                  `${LABS.length} story-mode labs`,
                  `${GAMES.length} mini-games in the arcade`,
                  `${QUIZ_QUESTIONS.length} checkpoint questions with explanations`,
                  `${LIBRARY_DOCS.length} curated library documents`,
                  `${BADGES.length} badges & 6 certificates`,
                  "Leaderboard, streaks & daily quests",
                  "Cancel any time, keep your certificates",
                ].map((f) => (
                  <div key={f} className="flex items-start gap-2.5">
                    <span className="mt-0.5 grid place-items-center size-5 rounded-full bg-mint-100 text-mint-500 shrink-0">
                      <Check size={13} strokeWidth={3} />
                    </span>
                    <span className="text-[14.5px] text-ink-soft">{f}</span>
                  </div>
                ))}
              </div>

              <Button size="lg" className="mt-7 w-full sm:w-auto" onClick={() => nav("/signup")}>
                Start your journey <ArrowRight size={18} />
              </Button>
              <p className="mt-3 text-[13px] text-ink-mute">
                Demo environment — no real charge. Sign in with{" "}
                <span className="font-semibold text-ink-soft">demo@grchub.io</span> /{" "}
                <span className="font-semibold text-ink-soft">demo1234</span>
              </p>
            </div>
          </Card>

          <div className="grid gap-5">
            <Card className="p-6 bg-gradient-to-br from-navy-800 to-navy-900 text-white border-none shadow-navy">
              <div className="flex items-center gap-3">
                <Shield size={22} className="text-flame-400" />
                <h3 className="text-[19px] font-bold">What you walk away with</h3>
              </div>
              <ul className="mt-4 space-y-3 text-[14.5px] text-navy-200">
                <li className="flex gap-2.5">
                  <BadgeCheck size={18} className="text-flame-400 shrink-0 mt-0.5" />A complete risk register, obligation register and board pack you built yourself
                </li>
                <li className="flex gap-2.5">
                  <BadgeCheck size={18} className="text-flame-400 shrink-0 mt-0.5" />
                  Six numbered certificates — one per level — plus the GRC Master credential
                </li>
                <li className="flex gap-2.5">
                  <BadgeCheck size={18} className="text-flame-400 shrink-0 mt-0.5" />
                  A vocabulary and toolset that survives the interview
                </li>
              </ul>
            </Card>

            <Card className="p-6">
              <div className="flex items-center gap-3">
                <Dices size={22} className="text-grape-500" />
                <h3 className="text-[19px] font-bold">Try the arcade first</h3>
              </div>
              <p className="mt-2 text-[14.5px] text-ink-soft">
                Framework Face-Off, Heat-Map Hero, Control Sort and five more — free to explore
                inside your first session.
              </p>
              <Button variant="secondary" className="mt-4" onClick={() => nav("/signup")}>
                Create a free account
              </Button>
            </Card>
          </div>
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <section className="bg-canvas border-t border-line">
        <div className="max-w-3xl mx-auto px-5 py-20 md:py-24">
          <h2 className="text-[34px] md:text-[42px] font-bold text-center">Questions, answered</h2>
          <div className="mt-8 space-y-3">
            {FAQ.map((f, i) => (
              <Card key={f.q} className="overflow-hidden">
                <button
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <span className="text-[16px] font-semibold">{f.q}</span>
                  <ChevronDown
                    size={19}
                    className={`text-ink-mute shrink-0 transition-transform duration-300 ${
                      openFaq === i ? "rotate-180 text-flame-500" : ""
                    }`}
                  />
                </button>
                {/* CSS state transition — always lands on the correct
                    height, even when JS animation loops never advance. */}
                <div
                  className={`grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.2,0.9,0.25,1)] ${
                    openFaq === i ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-5 text-[15px] leading-relaxed text-ink-soft">{f.a}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CTA + FOOTER ================= */}
      <footer className="bg-navy-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 dotgrid opacity-20" />
        <Aurora variant="landing" position="absolute" />
        <div className="relative max-w-6xl mx-auto px-5 py-16 text-center">
          <h2 className="text-[34px] md:text-[46px] font-bold leading-tight max-w-2xl mx-auto">
            Your GRC career starts with one lesson.
          </h2>
          <p className="mt-4 text-[16.5px] text-navy-300 max-w-xl mx-auto">
            Twenty-four weeks from now you'll hold six certificates and a rank to match.
          </p>
          <Button size="lg" className="mt-7" onClick={() => nav("/signup")}>
            Start for €49.99/month <ArrowRight size={18} />
          </Button>

          <div className="mt-14 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
            <Logo light />
            <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-[13.5px] text-navy-300">
              <a href="#journey" onClick={scrollToId("journey")} className="hover:text-white transition">Curriculum</a>
              <a href="#pricing" onClick={scrollToId("pricing")} className="hover:text-white transition">Pricing</a>
              <Link to="/login" className="hover:text-white transition">Sign in</Link>
              <span className="text-navy-400">support@grchub.io</span>
            </div>
            <p className="text-[12.5px] text-navy-400">
              © {new Date().getFullYear()} GRCHub. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};
