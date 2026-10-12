import React from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { motion } from "motion/react";
import {
  ArrowRight,
  Building2,
  Check,
  ChevronDown,
  ClipboardList,
  FileText,
  Lightbulb,
  Send,
  TriangleAlert,
  Users,
} from "lucide-react";
import { useStore } from "../store/StoreContext";
import { LABS } from "../data/labs";
import { LEVELS_ALL } from "../data/curriculum";
import { Button, Card, Pill, ProgressBar, textareaCls } from "../components/ui";
import { Celebration } from "../components/Celebration";
import { StoryMission } from "../components/mission/StoryMission";
import type { ActionResult } from "../store/StoreContext";
import { cx } from "../lib/cn";

const words = (s: string) => (s.trim() ? s.trim().split(/\s+/).length : 0);

export const Lab: React.FC = () => {
  const { id } = useParams();
  const nav = useNavigate();
  const { user, submitLab } = useStore();

  const lab = LABS.find((l) => l.id === id);
  const [answers, setAnswers] = React.useState<Record<string, string>>({});
  const [hint, setHint] = React.useState<string | null>(null);
  const [result, setResult] = React.useState<ActionResult | null>(null);
  const [submitted, setSubmitted] = React.useState(false);

  React.useEffect(() => {
    setAnswers({});
    setHint(null);
    setResult(null);
    setSubmitted(false);
    window.scrollTo(0, 0);
  }, [id]);

  if (!user) return null;
  if (!lab) {
    return (
      <Card className="p-8 text-center">
        <p className="font-bold">Lab not found</p>
        <Button className="mt-4" onClick={() => nav("/app/practice")}>
          Back to practice
        </Button>
      </Card>
    );
  }

  const lvl = LEVELS_ALL.find((l) => l.id === lab.levelId)!;

  /* ------------------------------------------------------------
     Story mode — interactive mission engine (preferred)
     ------------------------------------------------------------ */
  if (lab.story) {
    /* DEV-only: #/app/practice/lab/lab-l1-1?stage=play&ch=2 jumps into a chapter */
    const devParams = import.meta.env.DEV
      ? new URLSearchParams(window.location.hash.split("?")[1] ?? "")
      : null;
    const rawStage = devParams?.get("stage");
    const initialStage =
      rawStage === "play" || rawStage === "done" ? (rawStage as "play" | "done") : undefined;
    const initialChapter = Number(devParams?.get("ch") ?? 0) || 0;

    return (
      <div className="max-w-3xl">
        <Link to="/app/practice" className="text-[13.5px] font-semibold text-ink-mute hover:text-flame-600">
          ← Practice
        </Link>

        <div className="mt-4 mb-6">
          <div className="flex flex-wrap gap-2 mb-3">
            <Pill tone="grape">Story mission</Pill>
            <Pill tone="navy">Level {lvl.index}</Pill>
            <Pill>{lab.story.scenes.length} chapters</Pill>
            <Pill>{lab.durationMin} min</Pill>
            <Pill tone="flame">+{lab.xp} XP</Pill>
          </div>
          <h1 className="text-[32px] font-bold tracking-[-0.035em] leading-[1.1]">{lab.title}</h1>
          <p className="mt-3 text-[16.5px] text-ink-soft leading-relaxed">{lab.summary}</p>
        </div>

        <StoryMission
          key={lab.id}
          lab={lab}
          story={lab.story}
          initialStage={initialStage}
          initialChapter={initialChapter}
        />

        <div className="mt-6 flex justify-between">
          <span />
          <button
            onClick={() => nav("/app/practice")}
            className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-ink-soft hover:text-flame-600 transition"
          >
            Back to practice <ArrowRight size={15} />
          </button>
        </div>
      </div>
    );
  }

  const answeredCount = lab.steps.filter((s) => (answers[s.id] ?? "").trim().length > 0).length;
  const ready = answeredCount >= Math.ceil(lab.steps.length * 0.6);

  const send = () => {
    const r = submitLab(lab.id, answers);
    setResult(r);
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="max-w-3xl">
      <Link to="/app/practice" className="text-[13.5px] font-semibold text-ink-mute hover:text-flame-600">
        ← Practice
      </Link>

      {/* header */}
      <div className="mt-4 mb-6">
        <div className="flex flex-wrap gap-2 mb-3">
          <Pill tone="grape">Level {lvl.index} lab</Pill>
          <Pill>{lab.durationMin} min</Pill>
          <Pill tone="flame">+{lab.xp} XP</Pill>
        </div>
        <h1 className="text-[32px] font-bold tracking-[-0.035em] leading-[1.1]">{lab.title}</h1>
        <p className="mt-3 text-[16.5px] text-ink-soft leading-relaxed">{lab.summary}</p>
      </div>

      {/* scenario */}
      <Card className="p-6 mb-6 bg-gradient-to-br from-navy-800 to-navy-900 text-white border-none shadow-navy relative overflow-hidden">
        <div className="absolute inset-0 dotgrid opacity-20" />
        <div className="relative">
          <div className="flex items-center gap-2 mb-3">
            <ClipboardList size={17} className="text-flame-400" />
            <p className="text-[12px] font-bold uppercase tracking-[0.15em] text-flame-400">
              Scenario
            </p>
          </div>

          {/* dossier chips */}
          {(lab.industry || lab.orgSize || lab.stakes) && (
            <div className="flex flex-wrap gap-1.5 mb-3.5">
              {lab.industry && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/12 border border-white/15 px-3 py-1 text-[12px] font-semibold text-navy-100">
                  <Building2 size={12} className="text-flame-300" /> {lab.industry}
                </span>
              )}
              {lab.orgSize && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/12 border border-white/15 px-3 py-1 text-[12px] font-semibold text-navy-100">
                  <Users size={12} className="text-flame-300" /> {lab.orgSize}
                </span>
              )}
              {lab.stakes && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-flame-500/25 border border-flame-400/40 px-3 py-1 text-[12px] font-semibold text-flame-200">
                  <TriangleAlert size={12} /> {lab.stakes}
                </span>
              )}
            </div>
          )}

          <p className="text-[15.5px] leading-relaxed text-navy-100">{lab.scenario}</p>
          <div className="mt-4 flex items-start gap-2.5 rounded-2xl bg-white/10 px-4 py-3">
            <FileText size={16} className="text-flame-400 shrink-0 mt-0.5" />
            <p className="text-[14px] text-navy-100">
              <span className="font-bold text-white">Your deliverable: </span>
              {lab.deliverable}
            </p>
          </div>
        </div>
      </Card>

      {/* progress */}
      <div className="mb-5 flex items-center gap-4">
        <ProgressBar value={(answeredCount / lab.steps.length) * 100} tone="grape" className="flex-1" />
        <span className="text-[13px] font-bold text-ink-soft shrink-0">
          {answeredCount}/{lab.steps.length} steps
        </span>
      </div>

      {submitted && result && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className={cx(
            "mb-5 rounded-2xl px-5 py-4 text-[14.5px] font-semibold",
            result.passed ? "bg-mint-100 text-[#066c4e]" : "bg-gold-100 text-[#8a5a00]",
          )}
        >
          {result.passed
            ? `Deliverable accepted — +${result.xp} XP. The lab is marked complete and added to your portfolio.`
            : `Submitted for review — fill in at least ${Math.ceil(lab.steps.length * 0.6)} steps next time for full XP.`}
        </motion.div>
      )}

      {/* steps */}
      <div className="space-y-4">
        {lab.steps.map((s, i) => {
          const value = answers[s.id] ?? "";
          const count = words(value);
          const ok = count >= s.minWords;
          return (
            <Card key={s.id} className="p-5">
              <div className="flex items-start gap-3">
                <span
                  className={cx(
                    "grid place-items-center size-8 rounded-full text-[13px] font-bold shrink-0",
                    ok ? "bg-mint-500 text-white" : "bg-navy-100 text-navy-600",
                  )}
                >
                  {ok ? <Check size={15} strokeWidth={3} /> : i + 1}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-grape-500 mb-1">
                    Step {i + 1} of {lab.steps.length}
                  </p>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-[16.5px] font-bold">{s.title}</h3>
                    <button
                      onClick={() => setHint(hint === s.id ? null : s.id)}
                      className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-navy-500 hover:text-flame-600 transition"
                    >
                      <Lightbulb size={14} /> Hint
                      <ChevronDown
                        size={13}
                        className={cx("transition-transform", hint === s.id && "rotate-180")}
                      />
                    </button>
                  </div>
                  <p className="text-[14.5px] text-ink-soft leading-relaxed mt-1">{s.brief}</p>

                  {hint === s.id && (
                    <motion.p
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      className="mt-2 rounded-xl bg-navy-50 px-3.5 py-2.5 text-[13.5px] text-navy-600 overflow-hidden"
                    >
                      💡 {s.hint}
                    </motion.p>
                  )}

                  <textarea
                    className={cx(textareaCls, "mt-3", ok && "border-mint-400/70")}
                    rows={4}
                    placeholder={s.placeholder}
                    value={value}
                    onChange={(e) => setAnswers((a) => ({ ...a, [s.id]: e.target.value }))}
                  />
                  <div className="mt-2">
                    <div className="flex justify-between text-[12.5px] mb-1">
                      <span className="text-ink-mute">Aim for {s.minWords}+ words</span>
                      <span className={ok ? "font-bold text-mint-500" : "text-ink-mute"}>
                        {count} words
                      </span>
                    </div>
                    <ProgressBar
                      value={Math.min(100, (count / Math.max(1, s.minWords)) * 100)}
                      tone={ok ? "mint" : "grape"}
                      size="sm"
                    />
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* submit */}
      <Card className="mt-6 p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-[15px] font-bold">Ready to submit?</p>
          <p className="text-[13.5px] text-ink-mute">
            Minimum {Math.ceil(lab.steps.length * 0.6)} of {lab.steps.length} steps for a pass.
          </p>
          <div className="flex items-center gap-1.5 mt-2" aria-hidden>
            {lab.steps.map((s) => (
              <span
                key={s.id}
                className={cx(
                  "size-2.5 rounded-full",
                  (answers[s.id] ?? "").trim().length > 0 ? "bg-grape-500" : "bg-navy-100",
                )}
              />
            ))}
            <span className="text-[12px] font-bold text-ink-soft ml-1.5">
              {answeredCount}/{lab.steps.length} answered
            </span>
          </div>
        </div>
        <Button size="lg" onClick={send} disabled={!ready && !submitted}>
          <Send size={16} /> Submit deliverable
        </Button>
      </Card>

      <div className="mt-6 flex justify-between">
        <span />
        <button
          onClick={() => nav("/app/practice")}
          className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-ink-soft hover:text-flame-600 transition"
        >
          Back to practice <ArrowRight size={15} />
        </button>
      </div>

      <Celebration
        result={result}
        onClose={() => setResult(null)}
        title={result?.passed ? "Deliverable accepted!" : "Submitted"}
      />
    </div>
  );
};
