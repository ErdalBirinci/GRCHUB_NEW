import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence, MotionConfig } from "motion/react";
import {
  ArrowRight,
  Check,
  Clock,
  Compass,
  Lightbulb,
  RefreshCw,
  ShieldCheck,
  Target,
} from "lucide-react";
import { Button, Pill, ProgressBar } from "../components/ui";
import { LEVELS } from "../data/curriculum/levels";
import type { Level } from "../types";
import { cx } from "../lib/cn";
import { formatDate } from "../lib/format";
import "../styles/placement.css";

/* ------------------------------------------------------------
   Persistence — the placement never touches XP or the store;
   the result lives in localStorage only.
   ------------------------------------------------------------ */

const STORAGE_KEY = "grchub.placement.v1";

interface PlacementResult {
  levelId: string;
  score: number;
  total: number;
  at: number;
}

const readResult = (): PlacementResult | null => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<PlacementResult>;
    if (
      typeof parsed.levelId !== "string" ||
      typeof parsed.score !== "number" ||
      typeof parsed.total !== "number" ||
      typeof parsed.at !== "number"
    )
      return null;
    return { levelId: parsed.levelId, score: parsed.score, total: parsed.total, at: parsed.at };
  } catch {
    return null;
  }
};

const writeResult = (r: PlacementResult): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(r));
  } catch {
    /* storage unavailable (private mode) — the result still shows this session */
  }
};

/* ------------------------------------------------------------
   Question bank — original content, one per theme across the
   programme. Difficulty rises gently; nothing is pass/fail.
   ------------------------------------------------------------ */

interface PlacementQuestion {
  topic: string;
  theme: string;
  prompt: string;
  options: string[];
  answer: number;
  explain: string;
}

const QUESTIONS: PlacementQuestion[] = [
  {
    topic: "Risk appetite",
    theme: "Level 2 · Risk Management",
    prompt:
      "A logistics company sets a risk appetite of “no speculation with customer data”, and a tolerance that allows up to 0.5% of transactions per month to be flagged for fraud review. Which statement is correct?",
    options: [
      "Tolerance sets the overall direction; appetite defines the metric.",
      "Appetite is the broad amount of risk the organisation is willing to pursue; tolerance sets the measurable boundary around it.",
      "They are two words for the same concept, used in different reports.",
      "Appetite applies only to financial risk; tolerance applies only to security risk.",
    ],
    answer: 1,
    explain:
      "Appetite describes the overall willingness to take risk; tolerance defines the measurable deviations that are still acceptable.",
  },
  {
    topic: "Frameworks",
    theme: "Level 3 · Compliance Intelligence",
    prompt: "Which statement correctly distinguishes ISO 27001, SOC 2 and GDPR?",
    options: [
      "GDPR is an international standard, SOC 2 is EU law, and ISO 27001 is an auditor's opinion.",
      "All three are certification schemes any company can buy off the shelf and display.",
      "ISO 27001 is a certifiable ISMS standard, SOC 2 is an attestation report on trust services criteria, and GDPR is binding law on personal data.",
      "Achieving ISO 27001 automatically certifies GDPR compliance.",
    ],
    answer: 2,
    explain:
      "ISO 27001 certifies an ISMS, SOC 2 is an auditor's attestation, and GDPR is enforceable law — none of them implies the others.",
  },
  {
    topic: "Three lines",
    theme: "Level 1 · GRC Foundations",
    prompt: "In the three lines model, which statement is accurate?",
    options: [
      "The first line owns and operates risk day-to-day, the second sets the framework and challenges, the third provides independent assurance.",
      "The second line runs day-to-day controls, the first provides independent assurance, and the third approves the budget.",
      "All three lines report directly to the external auditor.",
      "The lines describe seniority — the first line is junior staff, the third line is the executive committee.",
    ],
    answer: 0,
    explain:
      "Line 1 owns and operates controls, line 2 sets frameworks and challenges, line 3 assures independently — typically to the audit committee.",
  },
  {
    topic: "NIS2",
    theme: "Level 3 · Compliance Intelligence",
    prompt: "Under the EU NIS2 Directive, which organisation is most likely in scope?",
    options: [
      "A micro-enterprise bakery selling bread locally with a one-page website.",
      "A private individual's hobby blog with no customers.",
      "A five-person marketing agency with no clients in regulated sectors.",
      "A regional electricity distributor serving around 400,000 households.",
    ],
    answer: 3,
    explain:
      "NIS2 covers energy, transport, health, water, digital infrastructure and more — micro-enterprises are generally out of scope.",
  },
  {
    topic: "Control types",
    theme: "Level 4 · Governance & Controls",
    prompt:
      "A nightly job scans access logs and alerts the security team on unauthorised privilege escalations. What type of control is this?",
    options: [
      "Preventive — it stops the escalation from ever being used.",
      "Detective — it identifies an event after it has occurred.",
      "Corrective — it repairs the systems that were damaged.",
      "Directive — it instructs staff on how to escalate issues.",
    ],
    answer: 1,
    explain:
      "Detective controls find events after the fact (log scans, monitoring); preventive stop them, corrective restore, directive instructs people.",
  },
  {
    topic: "Incident reporting",
    theme: "Level 5 · Audit & Assurance",
    prompt:
      "Under NIS2, what is the expected initial reporting sequence after a significant incident?",
    options: [
      "An early warning within 24 hours, an incident notification within 72 hours, and a final report within one month.",
      "A single final report once the investigation is closed — no fixed deadline.",
      "Notification to the media within 24 hours and to the authority within a week.",
      "Thirty days for the early warning and ninety days for the final report.",
    ],
    answer: 0,
    explain:
      "NIS2 sets a tight clock: 24-hour early warning, 72-hour incident notification, and a final report within one month.",
  },
];

const TOTAL = QUESTIONS.length;

/** Score → recommended entry point in the 24-week programme. */
const recommend = (score: number): Level => {
  if (score <= 2) return LEVELS[0]; // 0–2 → Level 1, GRC Foundations
  if (score <= 4) return LEVELS[1]; // 3–4 → Level 2, Risk Management
  return LEVELS[2]; // 5–6 → Level 3, Compliance Intelligence
};

/* Preview result used by ?stage=result screenshots when nothing is stored. */
const PREVIEW_RESULT: PlacementResult = { levelId: "l2", score: 4, total: TOTAL, at: Date.now() };

const LETTERS = ["A", "B", "C", "D"];

/* ------------------------------------------------------------
   Intro screen
   ------------------------------------------------------------ */

const POINTS: { icon: React.ElementType; title: string; desc: string }[] = [
  {
    icon: Clock,
    title: "Two minutes, start to finish",
    desc: "One question at a time — pick an answer, see a one-line explanation, continue. No timer, no pressure.",
  },
  {
    icon: Target,
    title: "It picks your entry point",
    desc: "Your answers map to where you should begin in the 24-week programme — so you neither repeat what you know nor drown in new material.",
  },
  {
    icon: ShieldCheck,
    title: "Nothing at stake",
    desc: "No XP, no grades, no wrong answers kept on file — retake any time and your latest result simply replaces the old one.",
  },
];

const Intro: React.FC<{ previous: PlacementResult | null; onStart: () => void }> = ({
  previous,
  onStart,
}) => {
  const prevLevel = previous ? (LEVELS.find((l) => l.id === previous.levelId) ?? LEVELS[0]) : null;
  return (
    <div className="animate-rise">
      {previous && prevLevel && (
        <div className="card p-5 mb-5 flex flex-wrap items-center gap-4 justify-between animate-rise">
          <div className="flex items-center gap-3.5 min-w-0">
            <span className="grid place-items-center size-11 rounded-2xl bg-mint-100 text-[#07805c] shrink-0">
              <Check size={20} strokeWidth={3} />
            </span>
            <div className="min-w-0">
              <p className="text-[11.5px] font-bold uppercase tracking-[0.13em] text-ink-mute">
                Previous result
              </p>
              <p className="text-[15.5px] font-bold mt-0.5 truncate">
                Level {prevLevel.index} · {prevLevel.title}
              </p>
              <p className="text-[12.5px] text-ink-mute mt-0.5">
                {previous.score}/{previous.total} correct · {formatDate(previous.at)}
              </p>
            </div>
          </div>
          <Button variant="secondary" size="sm" onClick={onStart}>
            <RefreshCw size={14} /> Retake
          </Button>
        </div>
      )}

      <div className="card p-6 md:p-8">
        <h2 className="text-[20px] font-bold">Why six questions?</h2>
        <p className="text-[14.5px] text-ink-soft mt-1.5">
          The programme spans six levels — from GRC Foundations to programme leadership. A quick
          calibration keeps you from starting two levels too early or too late.
        </p>

        <ul className="mt-5 grid gap-4">
          {POINTS.map(({ icon: Icon, title, desc }) => (
            <li key={title} className="flex items-start gap-3.5">
              <span className="grid place-items-center size-9 rounded-2xl bg-navy-50 text-flame-500 shrink-0">
                <Icon size={17} strokeWidth={2.2} />
              </span>
              <div className="min-w-0">
                <p className="text-[15px] font-bold">{title}</p>
                <p className="text-[13.5px] text-ink-soft leading-relaxed mt-0.5">{desc}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <Button size="lg" onClick={onStart}>
            Start the placement <ArrowRight size={17} />
          </Button>
          <Link
            to="/app"
            className="inline-flex items-center justify-center gap-2 rounded-full px-6 h-14 text-[15px] font-semibold text-ink-soft hover:text-ink hover:bg-navy-50 transition"
          >
            Skip — start from Level 1
          </Link>
        </div>
        <p className="mt-4 text-[12.5px] text-ink-mute">
          Free, side-effect free and stored on this device only — it never affects XP or streaks.
        </p>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------
   Quiz screen — one question at a time
   ------------------------------------------------------------ */

const Quiz: React.FC<{
  index: number;
  picked: number | null;
  submitted: boolean;
  onPick: (i: number) => void;
  onSubmit: () => void;
  onNext: () => void;
  onExit: () => void;
}> = ({ index, picked, submitted, onPick, onSubmit, onNext, onExit }) => {
  const q = QUESTIONS[index];
  const isLast = index + 1 >= TOTAL;
  const continueRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (submitted) continueRef.current?.focus();
  }, [submitted]);

  const progress = ((index + (submitted ? 1 : 0)) / TOTAL) * 100;

  return (
    <motion.div
      key="quiz"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.25 }}
    >
      <div className="flex items-center justify-between mb-3">
        <button
          onClick={onExit}
          className="text-[13.5px] font-semibold text-ink-mute hover:text-flame-600 transition"
        >
          ← Exit
        </button>
        <span className="text-[13.5px] font-bold text-ink-soft" aria-live="polite">
          Question {index + 1} of {TOTAL}
        </span>
      </div>

      <ProgressBar value={progress} className="mb-2.5" />

      {/* neutral per-question rail — filled = answered, flame = current */}
      <div className="flex items-center gap-1.5 mb-5" aria-hidden>
        {QUESTIONS.map((qq, qi) => (
          <span
            key={qq.topic}
            className={cx(
              "h-2 flex-1 rounded-full transition-colors",
              qi < index || (qi === index && submitted)
                ? "bg-navy-300"
                : qi === index
                  ? "bg-flame-500"
                  : "bg-navy-100",
            )}
          />
        ))}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={index}
          initial={{ opacity: 0, x: 28 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -28 }}
          transition={{ duration: 0.22 }}
        >
          <div className="card p-6 md:p-7">
            <div className="flex flex-wrap items-center gap-2 mb-3.5">
              <span className="grid place-items-center size-9 rounded-2xl bg-navy-800 text-white text-[14.5px] font-bold shrink-0">
                {index + 1}
              </span>
              <Pill tone="sky">{q.topic}</Pill>
              <Pill tone="muted">{q.theme}</Pill>
            </div>

            <h2 className="text-[18px] md:text-[20px] font-bold leading-relaxed">{q.prompt}</h2>

            <div className="mt-5 grid gap-2.5">
              {q.options.map((o, oi) => {
                const isAnswer = oi === q.answer;
                return (
                  <button
                    key={o}
                    onClick={() => onPick(oi)}
                    disabled={submitted}
                    aria-pressed={picked === oi && !submitted}
                    className={cx(
                      "w-full text-left rounded-2xl border px-4 py-3.5 text-[15px] transition-all",
                      !submitted
                        ? picked === oi
                          ? "border-flame-400 bg-flame-50 shadow-[0_12px_26px_-20px_rgba(255,122,24,0.9)]"
                          : "border-line hover:border-flame-300 hover:bg-flame-50 hover:-translate-y-[1px]"
                        : isAnswer
                          ? "border-mint-400 bg-mint-100 text-[#066c4e] font-semibold"
                          : picked === oi
                            ? "border-dashed border-navy-200 text-ink-soft"
                            : "border-line text-ink-mute",
                    )}
                  >
                    <span className="flex items-start gap-3">
                      <span className="mt-0.5 size-6 shrink-0 rounded-full border-2 border-current grid place-items-center text-[12px] font-bold">
                        {submitted && isAnswer ? <Check size={13} strokeWidth={3} /> : LETTERS[oi]}
                      </span>
                      <span className="min-w-0">{o}</span>
                      {submitted && picked === oi && !isAnswer && (
                        <span className="mt-1 ml-auto pl-2 shrink-0 text-[11px] font-bold uppercase tracking-[0.1em] text-ink-mute">
                          your pick
                        </span>
                      )}
                    </span>
                  </button>
                );
              })}
            </div>

            {submitted && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                aria-live="polite"
                className="mt-4 rounded-2xl bg-sky-100 px-4 py-3.5 flex gap-3 items-start"
              >
                <Lightbulb size={17} className="text-ink-soft shrink-0 mt-0.5" />
                <p className="text-[14px] leading-relaxed text-ink-soft">
                  <span className="font-bold text-ink">Why: </span>
                  {q.explain}
                </p>
              </motion.div>
            )}

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <p className="text-[12.5px] text-ink-mute">
                {submitted
                  ? "Explanation revealed — continue when you're ready."
                  : "Pick one answer — there's no penalty for guessing."}
              </p>
              {!submitted ? (
                <Button onClick={onSubmit} disabled={picked === null}>
                  Check answer <ArrowRight size={16} />
                </Button>
              ) : (
                <div ref={continueRef} tabIndex={-1} className="rounded-full outline-none">
                  <Button onClick={onNext}>
                    {isLast ? "See my result" : "Continue"} <ArrowRight size={16} />
                  </Button>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
};

/* ------------------------------------------------------------
   Result screen
   ------------------------------------------------------------ */

const ResultScreen: React.FC<{
  result: PlacementResult;
  level: Level;
  onRetake: () => void;
}> = ({ result, level, onRetake }) => {
  const nav = useNavigate();
  const pct = Math.round((result.score / result.total) * 100);

  return (
    <motion.div
      key="result"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.25 }}
    >
      {/* score hero */}
      <div className="relative overflow-hidden rounded-[26px] bg-navy-900 text-white p-7 md:p-9 shadow-navy">
        <div className="absolute inset-0 dotgrid opacity-20" aria-hidden />
        <div
          className="placement-orb placement-orb--flame absolute -top-20 -right-12 size-[280px]"
          aria-hidden
        />
        <div
          className="placement-orb placement-orb--sky absolute -bottom-24 -left-16 size-[260px]"
          aria-hidden
        />
        <div className="relative flex flex-wrap items-center gap-x-9 gap-y-5">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-flame-400">
              Your score
            </p>
            <p className="placement-score text-[52px] md:text-[60px] font-bold leading-none mt-1.5">
              {result.score}
              <span className="text-[26px] md:text-[30px]"> / {result.total}</span>
            </p>
            <p className="text-[13px] text-navy-300 mt-2">{pct}% of the questions correct</p>
          </div>
          <div className="hidden md:block h-16 w-px bg-white/15" aria-hidden />
          <div className="min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-flame-400">
              Recommended start
            </p>
            <p className="text-[23px] md:text-[26px] font-bold mt-1.5">
              Level {level.index} — {level.title}
            </p>
            <p className="text-[13.5px] text-navy-300 mt-1.5">
              {level.rank} · Weeks {level.weeks[0]}–{level.weeks[1]} · {level.tagline}
            </p>
          </div>
        </div>
      </div>

      {/* level card */}
      <div className="card p-6 mt-5">
        <div className="flex flex-wrap items-center gap-2">
          <Pill tone={level.color}>
            <Compass size={12} /> Recommended level
          </Pill>
          <Pill tone="muted">Weeks {level.weeks[0]}–{level.weeks[1]}</Pill>
        </div>
        <h2 className="text-[21px] font-bold mt-3">{level.title}</h2>
        <p className="text-[14.5px] text-ink-soft leading-relaxed mt-1.5">{level.description}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {level.competencies.map((c) => (
            <Pill key={c} tone="muted">
              {c}
            </Pill>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Button size="lg" onClick={() => nav("/app/learn")}>
            Start Level {level.index} <ArrowRight size={17} />
          </Button>
          <Button variant="secondary" size="lg" onClick={onRetake}>
            <RefreshCw size={16} /> Retake
          </Button>
          <Link
            to="/app"
            className="text-[14px] font-bold text-flame-600 hover:underline underline-offset-4"
          >
            Skip — start from Level 1
          </Link>
        </div>
        <p className="mt-4 text-[12.5px] text-ink-mute">
          Result saved on this device ({formatDate(result.at)}). Retaking replaces it — your XP,
          streaks and progress are never affected.
        </p>
      </div>
    </motion.div>
  );
};

/* ------------------------------------------------------------
   Placement
   ------------------------------------------------------------ */

type Stage = "intro" | "quiz" | "result";

export const Placement: React.FC = () => {
  const loc = useLocation();

  /* ?stage=quiz | reveal | result — lets the three states be reviewed
     (and screenshotted) without clicking through. Read synchronously so
     deep links mount the right stage directly — no intro flash, and no
     mount→exit→remount dance that can be caught mid-transition. */
  const stageParam = React.useMemo(
    () => new URLSearchParams(loc.search).get("stage"),
    [loc.search],
  );
  const previewReveal = stageParam === "reveal";

  const [stage, setStage] = React.useState<Stage>(
    stageParam === "quiz" || previewReveal
      ? "quiz"
      : stageParam === "result"
        ? "result"
        : "intro",
  );
  const [index, setIndex] = React.useState(0);
  const [picked, setPicked] = React.useState<number | null>(
    previewReveal ? QUESTIONS[0].answer : null,
  );
  const [submitted, setSubmitted] = React.useState(previewReveal);
  const [answers, setAnswers] = React.useState<boolean[]>([]);
  const [stored, setStored] = React.useState<PlacementResult | null>(
    () => readResult() ?? (stageParam === "result" ? PREVIEW_RESULT : null),
  );

  const start = () => {
    setIndex(0);
    setPicked(null);
    setSubmitted(false);
    setAnswers([]);
    setStage("quiz");
    window.scrollTo({ top: 0 });
  };

  const submit = () => {
    if (picked === null || submitted) return;
    setSubmitted(true);
    setAnswers((a) => [...a, picked === QUESTIONS[index].answer]);
  };

  const next = () => {
    if (index + 1 >= TOTAL) {
      const score = answers.filter(Boolean).length;
      const level = recommend(score);
      const result: PlacementResult = {
        levelId: level.id,
        score,
        total: TOTAL,
        at: Date.now(),
      };
      writeResult(result);
      setStored(result);
      setStage("result");
      window.scrollTo({ top: 0 });
      return;
    }
    setIndex((i) => i + 1);
    setPicked(null);
    setSubmitted(false);
  };

  const resultLevel: Level =
    stage === "result" && stored ? (LEVELS.find((l) => l.id === stored.levelId) ?? LEVELS[0]) : LEVELS[0];

  return (
    <MotionConfig reducedMotion="user">
      <div className="max-w-[780px] mx-auto px-5 py-8 md:py-10">
        {/* page header */}
        <div className="mb-6">
          <Pill tone="grape">
            <Compass size={13} /> Placement test
          </Pill>
          <h1 className="text-[26px] md:text-[30px] font-bold tracking-[-0.03em] mt-2.5">
            {stage === "result" ? "Your result" : "Find your starting level"}
          </h1>
          <p className="text-[14.5px] text-ink-soft mt-1.5">
            {stage === "result"
              ? "Here's where the programme thinks you'll get the most out of week one."
              : "Six questions. Two minutes. One recommendation for your 24-week journey."}
          </p>
        </div>

        <AnimatePresence mode="wait">
          {stage === "intro" && <Intro key="intro" previous={stored} onStart={start} />}
          {stage === "quiz" && (
            <Quiz
              key="quiz"
              index={index}
              picked={picked}
              submitted={submitted}
              onPick={setPicked}
              onSubmit={submit}
              onNext={next}
              onExit={() => setStage("intro")}
            />
          )}
          {stage === "result" && stored && (
            <ResultScreen
              key="result"
              result={stored}
              level={resultLevel}
              onRetake={start}
            />
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
};

export default Placement;
