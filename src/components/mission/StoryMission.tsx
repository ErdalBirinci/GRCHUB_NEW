import React from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import confetti from "canvas-confetti";
import {
  ArrowRight,
  Building2,
  Check,
  ClipboardList,
  Dices,
  Heart,
  ListOrdered,
  Play,
  RotateCcw,
  Sparkles,
  Star,
  TriangleAlert,
  Users,
  Zap,
} from "lucide-react";
import { useStore } from "../../store/StoreContext";
import { Avatar, Button, Card } from "../ui";
import { Celebration } from "../Celebration";
import { SceneView, SCENE_META } from "./scenes";
import { cx } from "../../lib/cn";
import { playSfx } from "../../lib/audio";
import type { ActionResult } from "../../store/StoreContext";
import type { Lab, LabStory } from "../../types";

/** Mission points awarded when a chapter is cleared. */
const POINTS: Record<LabStory["scenes"][number]["kind"], number> = {
  dialogue: 0,
  choice: 15,
  classify: 25,
  match: 25,
  order: 20,
  inspect: 20,
  report: 0,
};

type Stage = "brief" | "play" | "done";

/**
 * StoryMission — the story-mode engine that replaces the classic
 * text-step lab when a lab carries a `story`: cinematic briefing,
 * chapter-by-chapter puzzles and a scored debrief.
 */
export const StoryMission: React.FC<{
  lab: Lab;
  story: LabStory;
  /** DEV-only deep link: `?stage=play&ch=3` jumps straight into a chapter. */
  initialStage?: Stage;
  initialChapter?: number;
  /** Landing-page embed: capped chapters, no store writes, no navigation. */
  preview?: boolean;
  previewChapters?: number;
  onPreviewEnd?: () => void;
}> = ({
  lab,
  story,
  initialStage,
  initialChapter,
  preview = false,
  previewChapters,
  onPreviewEnd,
}) => {
  const nav = useNavigate();
  const { submitLab } = useStore();

  /** Preview embeds only play the first N chapters. */
  const scenes: LabStory["scenes"] = React.useMemo(() => {
    if (!preview || !previewChapters) return story.scenes;
    return story.scenes.slice(0, Math.max(1, Math.min(previewChapters, story.scenes.length)));
  }, [story, preview, previewChapters]);

  /* ---- mid-mission checkpoint (resume where you left off) ---- */
  const ckKey = `grchub.mission.v1.${lab.id}`;
  const [saved] = React.useState<{ idx: number; score: number; mistakes: number } | null>(() => {
    if (preview) return null;
    try {
      const raw = localStorage.getItem(ckKey);
      if (!raw) return null;
      const p = JSON.parse(raw) as { idx?: number; score?: number; mistakes?: number };
      if (typeof p.idx !== "number") return null;
      return { idx: p.idx, score: p.score ?? 0, mistakes: p.mistakes ?? 0 };
    } catch {
      return null;
    }
  });
  const clearCheckpoint = React.useCallback(() => {
    try {
      localStorage.removeItem(ckKey);
    } catch {
      /* ignore */
    }
  }, [ckKey]);

  const [stage, setStage] = React.useState<Stage>(initialStage ?? "brief");
  const [idx, setIdx] = React.useState(() =>
    Math.max(0, Math.min(initialChapter ?? 0, scenes.length - 1)),
  );
  const [solved, setSolved] = React.useState(false);
  const [score, setScore] = React.useState(0);
  const [mistakes, setMistakes] = React.useState(0);
  const [result, setResult] = React.useState<ActionResult | null>(null);
  const [showCelebration, setShowCelebration] = React.useState(false);
  /* game feel */
  const [floatPts, setFloatPts] = React.useState(0);
  const [pulse, setPulse] = React.useState(0);
  const [offerResume, setOfferResume] = React.useState(false);
  const [announce, setAnnounce] = React.useState("");

  const scene = scenes[Math.min(idx, scenes.length - 1)];
  const puzzles = scenes.filter((s) => s.kind !== "dialogue" && s.kind !== "report").length;
  const heartsLeft = Math.max(0, 3 - mistakes);
  const stars = mistakes === 0 ? 3 : mistakes <= 2 ? 2 : 1;
  const reportScene = scenes.find((s) => s.kind === "report");

  /* offer the resume card once, on the briefing screen */
  React.useEffect(() => {
    if (!preview && saved && stage === "brief" && !initialStage) setOfferResume(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* persist progress while playing so a refresh never loses the run */
  React.useEffect(() => {
    if (preview || stage !== "play") return;
    try {
      localStorage.setItem(ckKey, JSON.stringify({ idx, score, mistakes }));
    } catch {
      /* quota — checkpoint is best-effort */
    }
  }, [stage, idx, score, mistakes, preview, ckKey]);

  React.useEffect(() => {
    if (!preview) window.scrollTo({ top: 0, behavior: "smooth" });
  }, [stage, idx, preview]);

  const handleSolve = () => {
    if (solved) return;
    setSolved(true);
    const p = POINTS[scene.kind];
    if (p > 0) {
      setScore((s) => s + p);
      setFloatPts(p);
      playSfx("clear");
      setAnnounce(`Chapter cleared. Plus ${p} points.`);
      confetti({
        particleCount: 46,
        spread: 64,
        startVelocity: 30,
        ticks: 90,
        origin: { x: 0.5, y: 0.72 },
        colors: ["#ff7a18", "#f59e0b", "#7c5cff", "#10b981", "#2f9bff"],
        disableForReducedMotion: true,
      });
    } else {
      playSfx("correct");
      setAnnounce("Scene cleared.");
    }
  };

  const handleMistake = () => {
    const left = Math.max(0, 3 - (mistakes + 1));
    setMistakes((m) => m + 1);
    setPulse((k) => k + 1);
    playSfx(left > 0 ? "wrong" : "heart");
    setAnnounce(
      left > 0 ? `Wrong call. ${left} heart${left === 1 ? "" : "s"} left.` : "Wrong call.",
    );
  };

  const next = () => {
    if (idx + 1 >= scenes.length) {
      if (preview) {
        playSfx("powerup");
        onPreviewEnd?.();
      }
      return;
    }
    playSfx("tap");
    setIdx((i) => i + 1);
    setSolved(false);
  };

  const finish = (text: string) => {
    clearCheckpoint();
    if (preview) {
      playSfx("powerup");
      onPreviewEnd?.();
      return;
    }
    const lastStep = lab.steps[lab.steps.length - 1];
    const r = submitLab(lab.id, lastStep ? { [lastStep.id]: text } : {}, true);
    playSfx("powerup");
    setResult(r);
    setShowCelebration(true);
    setStage("done");
  };

  const replay = () => {
    clearCheckpoint();
    setIdx(0);
    setSolved(false);
    setScore(0);
    setMistakes(0);
    setResult(null);
    setShowCelebration(false);
    setStage("play");
  };

  const resume = () => {
    if (!saved) return;
    playSfx("tap");
    setIdx(Math.min(saved.idx, scenes.length - 1));
    setScore(saved.score);
    setMistakes(saved.mistakes);
    setOfferResume(false);
    setStage("play");
  };

  const discardSaved = () => {
    playSfx("tap");
    clearCheckpoint();
    setOfferResume(false);
  };

  /* ------------------------------------------------------------
     Stage 1 — Mission briefing
     ------------------------------------------------------------ */
  if (stage === "brief") {
    return (
      <Card className="overflow-hidden">
        <div className="relative p-6 sm:p-7 bg-gradient-to-br from-navy-800 to-navy-900 text-white">
          <div className="absolute inset-0 dotgrid opacity-20" />
          <div className="relative">
            <div className="flex items-center gap-2 mb-3">
              <ClipboardList size={17} className="text-flame-400" />
              <p className="text-[12px] font-bold uppercase tracking-[0.15em] text-flame-400">
                Mission briefing
              </p>
            </div>

            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-[20px] sm:text-[23px] font-bold leading-snug text-white"
            >
              {story.hook}
            </motion.h2>

            {(lab.industry || lab.orgSize || lab.stakes) && (
              <div className="flex flex-wrap gap-1.5 mt-4">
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

            {/* contacts */}
            <div className="mt-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-flame-400 mb-2.5">
                Your contacts
              </p>
              <div className="flex flex-wrap gap-x-5 gap-y-3">
                {story.characters.map((c) => (
                  <div key={c.id} className="flex items-center gap-2.5">
                    <Avatar name={c.name} color={c.color} size={38} />
                    <div>
                      <p className="text-[13.5px] font-bold text-white leading-tight">{c.name}</p>
                      <p className="text-[12px] text-navy-200 leading-tight mt-0.5">{c.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* objectives */}
            <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {[
                { icon: ListOrdered, label: "Chapters", value: String(scenes.length) },
                { icon: Dices, label: "Mini-games", value: String(puzzles) },
                { icon: Zap, label: "Reward", value: `+${lab.xp} XP` },
                { icon: Heart, label: "Hearts", value: "3" },
              ].map((t) => {
                const Icon = t.icon;
                return (
                  <div key={t.label} className="rounded-2xl bg-white/8 border border-white/10 px-3.5 py-3">
                    <div className="flex items-center gap-1.5 text-flame-300">
                      <Icon size={13} />
                      <span className="text-[10.5px] font-bold uppercase tracking-[0.12em]">
                        {t.label}
                      </span>
                    </div>
                    <p className="text-[18px] font-bold text-white mt-1">{t.value}</p>
                  </div>
                );
              })}
            </div>

            {/* deliverable */}
            <div className="mt-4 flex items-start gap-2.5 rounded-2xl bg-white/10 px-4 py-3">
              <Sparkles size={16} className="text-flame-400 shrink-0 mt-0.5" />
              <p className="text-[14px] text-navy-100">
                <span className="font-bold text-white">Final deliverable: </span>
                {lab.deliverable}
              </p>
            </div>
          </div>
        </div>

        <div className="p-5 sm:p-6">
          {offerResume && saved && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-4 flex flex-wrap items-center gap-3 rounded-2xl border border-grape-400/60 bg-grape-100/60 px-4 py-3"
            >
              <div className="flex-1 min-w-[190px]">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-grape-500">
                  Progress found
                </p>
                <p className="text-[13.5px] font-semibold text-ink mt-0.5">
                  You left off at chapter {Math.min(saved.idx, scenes.length - 1) + 1} with{" "}
                  {saved.score} points.
                </p>
              </div>
              <Button onClick={resume}>
                <Play size={15} /> Resume
              </Button>
              <Button variant="ghost" onClick={discardSaved}>
                <RotateCcw size={15} /> Start over
              </Button>
            </motion.div>
          )}

          <div className="grid sm:grid-cols-3 gap-3">
            {[
              { n: 1, t: "Decide under pressure", d: "Wrong calls cost a heart." },
              { n: 2, t: "Sort, match & inspect", d: "Clear every mini-game chapter." },
              { n: 3, t: "Deliver your report", d: "Write the final, earn full XP." },
            ].map((s) => (
              <div key={s.n} className="rounded-2xl bg-navy-50 border border-navy-100 px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="grid place-items-center size-6 rounded-full bg-flame-500 text-white text-[12px] font-bold">
                    {s.n}
                  </span>
                  <p className="text-[13.5px] font-bold">{s.t}</p>
                </div>
                <p className="text-[12.5px] text-ink-mute mt-1 ml-8">{s.d}</p>
              </div>
            ))}
          </div>

          <Button
            size="lg"
            className="w-full mt-4"
            onClick={() => {
              playSfx("tap");
              setStage("play");
            }}
          >
            <Play size={17} /> {preview ? "Play the preview" : "Accept mission"}
          </Button>
        </div>
      </Card>
    );
  }

  /* ------------------------------------------------------------
     Stage 3 — Debrief
     ------------------------------------------------------------ */
  if (stage === "done") {
    return (
      <>
        <Card className="p-6 sm:p-8 text-center relative overflow-hidden">
          <div className="absolute inset-0 dotgrid opacity-10" />
          <div className="relative">
            <div className="flex items-center justify-center gap-2 mb-4">
              {[0, 1, 2].map((i) => (
                <motion.span
                  key={i}
                  initial={{ scale: 0, rotate: -20 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 0.1 + i * 0.14, type: "spring", stiffness: 260, damping: 13 }}
                >
                  <Star
                    size={34}
                    className={i < stars ? "text-flame-500" : "text-navy-100"}
                    fill={i < stars ? "currentColor" : "none"}
                    strokeWidth={i < stars ? 0 : 2}
                  />
                </motion.span>
              ))}
            </div>

            <h2 className="text-[27px] font-bold">
              {result?.passed ? "Mission complete!" : "Mission submitted"}
            </h2>
            <p className="text-[14.5px] text-ink-soft mt-1.5">
              {mistakes === 0
                ? "A clean sweep — not a single mistake."
                : `${mistakes} mistake${mistakes > 1 ? "s" : ""} along the way.`}{" "}
              · <span className="font-bold text-grape-500">{score} points</span>
            </p>

            <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {[
                { label: "Score", value: String(score) },
                { label: "Hearts left", value: `${heartsLeft}/3` },
                { label: "Chapters", value: String(scenes.length) },
                { label: "XP earned", value: `+${result?.xp ?? 0}` },
              ].map((s) => (
                <div key={s.label} className="rounded-2xl bg-navy-50 border border-navy-100 px-3 py-3">
                  <p className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-ink-mute">
                    {s.label}
                  </p>
                  <p className="text-[19px] font-bold mt-0.5">{s.value}</p>
                </div>
              ))}
            </div>

            {reportScene?.kind === "report" && (
              <div className="mt-5 text-left rounded-2xl border border-flame-200 bg-flame-50 p-4">
                <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-flame-600 mb-1.5">
                  Model answer · what strong looks like
                </p>
                <p className="text-[14px] leading-relaxed text-ink-soft">{reportScene.modelAnswer}</p>
              </div>
            )}

            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <Button variant="ghost" size="lg" className="flex-1" onClick={replay}>
                <RotateCcw size={16} /> Replay mission
              </Button>
              <Button size="lg" className="flex-1" onClick={() => nav("/app/practice")}>
                Back to practice <ArrowRight size={16} />
              </Button>
            </div>
          </div>
        </Card>

        <Celebration
          result={showCelebration ? result : null}
          onClose={() => setShowCelebration(false)}
          title={result?.passed ? "Mission complete!" : "Submitted"}
        />
      </>
    );
  }

  /* ------------------------------------------------------------
     Stage 2 — Play: HUD + chapter scene + action bar
     ------------------------------------------------------------ */
  const nextIsReport = scenes[idx + 1]?.kind === "report";

  return (
    <div>
      {/* screen-edge pulse on a wrong call */}
      {pulse > 0 && (
        <div key={pulse} aria-hidden className="fixed inset-0 z-30 pointer-events-none edge-pulse" />
      )}

      {/* screen-reader status line */}
      <p aria-live="polite" className="sr-only">
        {announce}
      </p>

      {/* HUD */}
      <div className="sticky top-16 z-20 mb-4">
        <Card className="px-4 py-3">
          <div className="flex items-center gap-3">
            {/* chapter track — one tile per scene, icon shows what's inside */}
            <div className="flex items-center gap-1.5 flex-1 min-w-0" role="list" aria-label="Chapters">
              {scenes.map((s, i) => {
                const Icon = SCENE_META[s.kind].icon;
                const done = i < idx || (i === idx && solved);
                const current = i === idx && !solved;
                return (
                  <span
                    key={s.id}
                    role="listitem"
                    title={`Chapter ${i + 1} · ${SCENE_META[s.kind].label}`}
                    aria-label={`Chapter ${i + 1}: ${SCENE_META[s.kind].label}${
                      done ? " (cleared)" : current ? " (current)" : ""
                    }`}
                    className={cx(
                      "h-6 flex-1 min-w-0 rounded-md grid place-items-center border transition-all duration-300",
                      done
                        ? "bg-flame-500 border-flame-500 text-white"
                        : current
                          ? "bg-flame-100 border-flame-400 text-flame-600 animate-pulse"
                          : "bg-navy-50 border-navy-100 text-navy-300",
                    )}
                  >
                    <Icon size={12} strokeWidth={2.6} />
                  </span>
                );
              })}
            </div>
            <span className="text-[12px] font-bold text-ink-soft shrink-0">
              Ch. {idx + 1}/{scenes.length}
            </span>
            <span className="relative inline-flex items-center gap-1 text-[13.5px] font-bold text-grape-500 shrink-0">
              <Zap size={14} fill="currentColor" /> {score}
              {floatPts > 0 && (
                <span
                  key={`${score}-${idx}`}
                  className="float-points pointer-events-none absolute -top-4 left-1/2 -translate-x-1/2 text-[12px] font-extrabold whitespace-nowrap"
                >
                  +{floatPts}
                </span>
              )}
            </span>
            <span className="flex gap-0.5 shrink-0" title="Focus hearts" aria-label={`${heartsLeft} of 3 hearts left`}>
              {[0, 1, 2].map((i) => (
                <Heart
                  key={i < heartsLeft ? `on-${i}` : `off-${i}-${heartsLeft}`}
                  size={14}
                  fill="currentColor"
                  className={cx(
                    i < heartsLeft ? "text-rose-500" : "text-navy-100",
                    i === heartsLeft && mistakes > 0 && "animate-pop",
                  )}
                />
              ))}
            </span>
          </div>
        </Card>
      </div>

      {/* chapter scene */}
      <AnimatePresence mode="wait">
        <motion.div
          key={scene.id}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.26, ease: [0.2, 0.9, 0.25, 1] }}
        >
          <SceneView
            scene={scene}
            characters={story.characters}
            solved={solved}
            onSolve={handleSolve}
            onMistake={handleMistake}
            onReport={finish}
          />
        </motion.div>
      </AnimatePresence>

      {/* action bar */}
      <div className="mt-4 min-h-[76px]">
        <AnimatePresence mode="wait">
          {scene.kind !== "report" && solved && (
            <motion.div
              key="cleared"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center gap-2.5"
            >
              <p className="inline-flex items-center gap-1.5 text-[13.5px] font-bold text-mint-500">
                <Check size={15} strokeWidth={3} /> Chapter cleared
                {POINTS[scene.kind] > 0 && (
                  <span className="text-grape-500">· +{POINTS[scene.kind]} pts</span>
                )}
              </p>
              <Button size="lg" onClick={next}>
                {nextIsReport ? "Write your report" : "Continue"} <ArrowRight size={16} />
              </Button>
            </motion.div>
          )}
          {scene.kind !== "report" && !solved && (
            <motion.p
              key="hint"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center text-[13.5px] text-ink-mute py-3"
            >
              {scene.kind === "dialogue"
                ? "Click Next to continue the conversation."
                : "Clear the chapter to unlock Continue."}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
