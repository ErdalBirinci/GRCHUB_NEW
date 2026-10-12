import React from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Crown,
  Dices,
  Flame,
  Gauge,
  Gem,
  Lightbulb,
  ListChecks,
  MousePointerClick,
  Play,
  Sparkles,
  Star,
  Target,
  Timer,
  Trophy,
} from "lucide-react";
import { useStore } from "../store/StoreContext";
import { GAMES } from "../data/games";
import { LEVELS_ALL } from "../data/curriculum";
import { QUIZ_QUESTIONS } from "../data/quizBank";
import { Button, Card, ProgressBar } from "../components/ui";
import { playSfx } from "../lib/audio";
import { timeAgo } from "../lib/format";
import type { ActionResult } from "../store/StoreContext";
import { cx } from "../lib/cn";
import { GameShell } from "../components/games/GameShell";
import { buildRounds, itemCountFor, type GameKind, type RoundPlan } from "../components/games/engine";
import { MatchPlay } from "../components/games/plays/MatchPlay";
import { SortPlay } from "../components/games/plays/SortPlay";
import { SequencePlay } from "../components/games/plays/SequencePlay";
import { MatrixPlay } from "../components/games/plays/MatrixPlay";
import { BlitzPlay } from "../components/games/plays/BlitzPlay";
import { SpotPlay } from "../components/games/plays/SpotPlay";
import "../components/games/game-core.css";

/* ============================================================
   Practice → mini-game
   ------------------------------------------------------------
   Intro screen (how to play, personal best, what you'll master)
   then the arcade run itself, which lives in
   components/games/GameShell: HUD with score + combo + clock,
   pointer drag & drop, boss round and the results screen.

   Scoring is unchanged: every play component derives
   correct/total exactly as the flat version did, and the run
   calls recordGame(gameId, correct, total) once, at the end.
   ============================================================ */

type Stage = "intro" | "play" | "done";

/** Human label for the arcade chip on the intro screen. */
const MODE_LABEL: Record<GameKind, string> = {
  match: "drag & match",
  sequence: "drag & order",
  sort: "drag & sort",
  matrix: "drag & map",
  blitz: "timed quiz",
  spot: "swipe & call",
};

/** Chip on the hide */
const HeroChip: React.FC<{
  icon: React.ReactNode;
  label: string;
  value: string;
  accent?: string;
}> = ({ icon, label, value, accent = "text-flame-300" }) => (
  <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-2 backdrop-blur-sm">
    <span className={cx("grid shrink-0 place-items-center", accent)} aria-hidden>
      {icon}
    </span>
    <span className="text-[12.5px] font-bold leading-none text-white">{value}</span>
    <span className="text-[10.5px] font-semibold uppercase tracking-[0.14em] leading-none text-white/55">
      {label}
    </span>
  </span>
);

export const Game: React.FC = () => {
  const { id } = useParams();
  const nav = useNavigate();
  const [params] = useSearchParams();
  const { user, recordGame } = useStore();

  const game = GAMES.find((g) => g.id === id);

  /* ---------- dev deep link: ?autostart=1[&round=2] ---------- */
  const deepLink = React.useMemo(() => {
    if (!import.meta.env.DEV) return { stage: "intro" as Stage, round: 0 };
    const stageParam = params.get("stage");
    const auto =
      params.get("autostart") === "1" ||
      stageParam === "play" ||
      params.get("autostart") === "true";
    const asked = Number(params.get("round"));
    return {
      stage: (auto ? "play" : "intro") as Stage,
      round: Number.isFinite(asked) && asked > 0 ? Math.floor(asked) - 1 : 0,
    };
  }, [params]);

  const [stage, setStage] = React.useState<Stage>(deepLink.stage);
  const [run, setRun] = React.useState(0);
  const [result, setResult] = React.useState<ActionResult | null>(null);
  const [status, setStatus] = React.useState("");
  const [bestBefore, setBestBefore] = React.useState(0);

  React.useEffect(() => {
    setStage(deepLink.stage);
    setResult(null);
    setStatus("");
    window.scrollTo(0, 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  if (!user) return null;
  if (!game) {
    return (
      <Card className="p-8 text-center">
        <p className="font-bold">Game not found</p>
        <Button className="mt-4" onClick={() => nav("/app/practice")}>
          Back to practice
        </Button>
      </Card>
    );
  }

  const lvl = LEVELS_ALL.find((l) => l.id === game.levelId)!;
  const cfg = game.config;
  const kind = cfg.kind;

  /* ---------- rounds in one run ---------- */
  const roundSize = itemCountFor(kind, cfg);
  const rounds = React.useMemo(() => buildRounds(roundSize), [roundSize]);
  const initialRound = Math.max(0, Math.min(deepLink.round, rounds.length - 1));

  /* Focus areas of a blitz, pulled from the question bank it draws from. */
  const blitzTopics =
    cfg.kind === "blitz"
      ? Array.from(
          new Set(
            QUIZ_QUESTIONS.filter((q) => cfg.questionIds.includes(q.id)).map((q) => q.topic),
          ),
        ).slice(0, 3)
      : [];

  /* ---------- intro copy ---------- */

  const steps: string[] =
    cfg.kind === "match"
      ? [
          "Grab a card in the left column — drag it onto its partner, or click both cards.",
          `Clear all ${cfg.pairs.length} pairs. Correct calls in a row build the combo up to ×3.`,
          "A miss drops the combo and shakes the card — the last round is a boss round at double points.",
        ]
      : cfg.kind === "sequence"
        ? [
            "Read the prompt for the round.",
            `Tap the shuffled steps in the order they should happen — or drag them into the tray and reorder.`,
            `Build all ${cfg.items.length} steps. The final stretch is a boss round with a faster clock.`,
          ]
        : cfg.kind === "sort"
          ? [
              "Drag a card off the rail and drop it on a bucket — or click the card, then the bucket.",
              `Assign every card; each call is graded the moment you make it. ${cfg.buckets.join(" · ")}`,
              "Buckets keep what they collect. The last round is a boss round at double points.",
            ]
          : cfg.kind === "matrix"
            ? [
                "Read the risk on the card.",
                "Drag it onto the square where its likelihood meets its impact, 1–5 on each axis — or click the cell.",
                `Place all ${cfg.risks.length} risks. Correct cells stay lit, and the red zone is a boss round.`,
              ]
            : cfg.kind === "blitz"
            ? [
                `One question at a time with ${cfg.secondsPerQuestion}s on the clock — tighter in the boss round.`,
                "Tap an answer before the bar runs out; 50/50 and a +10s freeze are there if you need them.",
                `Bank a point per hit across ${cfg.questionIds.length} questions. Streaks multiply the score.`,
              ]
          : [
                "Read the statement on the card.",
                "Swipe it right for compliant, left for risky — or use the two buttons.",
                `The reasoning appears after every call. All ${cfg.statements.length} statements, the last one on a boss clock.`,
                "A miss drops the combo and re-opens the call.",
            ];

  const tip =
    cfg.kind === "match"
      ? "Sort by category first — law, standard, framework, attestation — then match inside the category. Three quick pairs and the multiplier is already ×2."
      : cfg.kind === "sequence"
        ? "Ask what has to happen before what: identify and analyse always come before treat and monitor. Wrong order? Drag the cards around before the clock bites."
        : cfg.kind === "sort"
          ? "If two buckets feel close, re-read the item and go with what it is fundamentally about. The buckets keep their cards, so build a picture as you go."
          : cfg.kind === "matrix"
            ? "Score the scenario you would defend in a risk committee, not the cell that looks tidy. A lit cell is one you got right."
            : cfg.kind === "blitz"
              ? "Bank the answers you know first — the clock resets for every new question, and a streak is worth more than a lucky guess."
              : "Read for the rule behind the sentence: consent, confidentiality, scope, timing. Swipe decisively — the clock is the boss here.";

  const mastery: string[] =
    cfg.kind === "match"
      ? [
          `Recall what each of the ${cfg.pairs.length} instruments actually is — on sight, not after a pause.`,
          `Tell ${cfg.pairs.slice(0, 2).map((p) => p.left).join(" and ")} apart without re-reading either.`,
          "Stop confusing laws, standards, frameworks and attestations under time pressure.",
        ]
      : cfg.kind === "sequence"
        ? [
            `Rebuild the ${cfg.items.length}-step cycle in the order a working programme runs it.`,
            `Anchor the flow: ${cfg.items[0]} → ${cfg.items[1]} → …`,
            "Explain why the order matters when you brief a stakeholder.",
          ]
        : cfg.kind === "sort"
          ? [
              `Sort ${cfg.items.length} real situations into ${cfg.buckets.join(", ")}.`,
              `Separate the neighbours: ${cfg.buckets.join(" vs ")}.`,
              "Own the vocabulary the rest of the programme builds on.",
            ]
          : cfg.kind === "matrix"
            ? [
                `Place ${cfg.risks.length} named risks at the likelihood × impact their scenarios justify.`,
                "Defend every cell the way you would in a risk committee.",
                "Read a 5×5 heat map and argue the placement out loud.",
              ]
            : cfg.kind === "blitz"
              ? [
                  `Answer ${cfg.questionIds.length} questions with ${cfg.secondsPerQuestion}s on the clock.`,
                  blitzTopics.length
                    ? `Cover ${blitzTopics.join(", ")}.`
                    : "Cover the whole question bank at speed.",
                  "Think on your feet when the board asks.",
                ]
              : [
                  `Judge ${cfg.statements.length} statements as compliant or risky — and say why.`,
                  "Back every call with the rule behind it, not a hunch.",
                  "Spot the flaw in a line that reads perfectly fine.",
                ];

  /* ---------- personal best ---------- */
  const played = user.progress.playedGames[game.id];
  const bestPct = played && roundSize > 0 ? Math.round((played.bestScore / roundSize) * 100) : 0;

  /* The store write happens once per run — the shell's engine calls
     `onDone` a single time, when the boss round completes. */
  const finishedRef = React.useRef(false);

  const startRun = () => {
    playSfx("tap");
    setBestBefore(played?.bestScore ?? 0);
    setResult(null);
    setRun((r) => r + 1);
    setStage("play");
    setStatus(
      `Starting ${game.title} — ${roundSize} moves across ${rounds.length} rounds. Score 70% or higher to win the XP bonus.`,
    );
  };

  const finish = (correct: number, total: number) => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    const r = recordGame(game.id, correct, total);
    setResult({ ...r, passed: r.passed });
    setStage("done");
    const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
    setStatus(
      `Run over — ${correct} of ${total} correct, ${pct} percent. ${
        r.passed
          ? `You passed and banked ${r.xp} XP.`
          : "Below the 70 percent bar — warm-up XP banked."
      }`,
    );
    playSfx("clear");
  };

  React.useEffect(() => {
    if (stage === "play") finishedRef.current = false;
  }, [stage, run]);

  /* ---------- the playable board for one round ---------- */
  const renderRound = (round: RoundPlan): React.ReactNode => {
    switch (cfg.kind) {
      case "match":
        return <MatchPlay round={round} pairs={cfg.pairs} />;
      case "sequence":
        return <SequencePlay round={round} prompt={cfg.prompt} items={cfg.items} />;
      case "sort":
        return <SortPlay round={round} prompt={cfg.prompt} buckets={cfg.buckets} items={cfg.items} />;
      case "matrix":
        return <MatrixPlay round={round} prompt={cfg.prompt} risks={cfg.risks} />;
      case "blitz":
        return (
          <BlitzPlay
            round={round}
            questionIds={cfg.questionIds}
            secondsPerQuestion={cfg.secondsPerQuestion}
          />
        );
      case "spot":
        return <SpotPlay round={round} prompt={cfg.prompt} statements={cfg.statements} />;
      default:
        return null;
    }
  };

  let screen: React.ReactNode = null;

  /* ---------- intro ---------- */
  if (stage === "intro") {
    screen = (
      <div className="max-w-4xl animate-rise">
        <Link
          to="/app/practice"
          className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-ink-mute transition hover:text-flame-600"
        >
          <ArrowLeft size={14} /> Practice arcade
        </Link>

        <Card className="mt-4 relative overflow-hidden">
          {/* ---------- full-bleed hero ---------- */}
          <div className="relative overflow-hidden bg-[radial-gradient(130%_150%_at_88%_-25%,#1b4272_0%,#0b1e3d_48%,#040d1f_100%)] px-5 py-9 sm:px-7 md:px-10 md:py-12">
            <div className="absolute inset-0 dotgrid opacity-[0.3]" />
            <div className="absolute -top-24 right-[4%] size-56 rounded-full bg-flame-500/30 blur-3xl" />
            <div className="absolute -bottom-24 -left-14 size-56 rounded-full bg-grape-500/25 blur-3xl" />

            {/* floating arcade icons */}
            <span
              aria-hidden
              className="hidden md:grid absolute top-8 right-[30%] size-11 place-items-center rounded-2xl border border-white/15 bg-white/10 text-flame-300 animate-float"
              style={{ animationDelay: "0.3s" }}
            >
              <Trophy size={18} />
            </span>
            <span
              aria-hidden
              className="hidden md:grid absolute bottom-16 right-[13%] size-11 place-items-center rounded-2xl border border-white/15 bg-white/10 text-mint-400 animate-float"
              style={{ animationDelay: "1.1s" }}
            >
              <Check size={18} strokeWidth={2.6} />
            </span>
            <span
              aria-hidden
              className="hidden md:grid absolute bottom-24 right-[26%] size-11 place-items-center rounded-2xl border border-white/15 bg-white/10 text-sky-400 animate-float"
              style={{ animationDelay: "1.8s" }}
            >
              <Flame size={18} />
            </span>

            <div className="relative flex items-start gap-4 md:gap-5">
              <span className="grid size-16 md:size-[76px] shrink-0 place-items-center rounded-[24px] bg-gradient-to-br from-flame-400 to-flame-600 text-white shadow-glow">
                <Dices size={34} />
              </span>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-flame-300">
                    Level {lvl.index} · Mini-game
                  </span>
                  <span className="rounded-full border border-white/15 px-3 py-1 text-[11px] font-semibold tracking-[0.06em] text-white/70">
                    {lvl.title}
                  </span>
                </div>
                <h1 className="mt-3 text-[30px] md:text-[40px] font-bold leading-[1.05] tracking-[-0.035em] text-white">
                  {game.title}
                </h1>
                <p className="mt-2.5 max-w-[58ch] text-[15px] md:text-[16px] leading-relaxed text-navy-200">
                  {game.summary}
                </p>
              </div>
            </div>

            <div className="relative mt-6 flex flex-wrap gap-2.5">
              <HeroChip icon={<Flame size={14} />} label="per win" value={`+${game.xp} XP`} />
              <HeroChip
                icon={<Gauge size={14} />}
                label="mode"
                value={MODE_LABEL[kind]}
                accent="text-sky-300"
              />
              <HeroChip
                icon={<Target size={14} />}
                label="to win"
                value="70%"
                accent="text-mint-400"
              />
              <HeroChip
                icon={<ListChecks size={14} />}
                label="rounds"
                value={String(rounds.length)}
                accent="text-grape-300"
              />
              <HeroChip
                icon={<Timer size={14} />}
                label="timed"
                value="yes"
                accent="text-gold-500"
              />
              <HeroChip
                icon={<Crown size={14} />}
                label="boss round"
                value={String(rounds.length)}
                accent="text-grape-300"
              />
            </div>
          </div>

          {/* ---------- body ---------- */}
          <div className="relative grid gap-5 px-5 py-6 sm:px-7 md:grid-cols-[1.08fr_0.92fr] md:px-8 md:py-7">
            {/* how to play */}
            <section className="rounded-[20px] border border-line bg-navy-50 p-5 md:p-6">
              <div className="flex items-center gap-2.5">
                <span className="grid size-8 place-items-center rounded-xl bg-flame-100 text-flame-600">
                  <Play size={14} />
                </span>
                <h2 className="text-[12px] font-bold uppercase tracking-[0.16em] text-navy-600">
                  How to play
                </h2>
              </div>
              <ol className="mt-4 space-y-4">
                {steps.map((s, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-navy-800 text-[12.5px] font-bold text-white">
                      {i + 1}
                    </span>
                    <p className="pt-0.5 text-[14.5px] leading-relaxed text-ink-soft">{s}</p>
                  </li>
                ))}
              </ol>

              {/* arcade mechanics */}
              <div className="mt-5 grid grid-cols-3 gap-2.5">
                {[
                  { icon: Flame, t: "Combo", d: "×2 → ×3" },
                  { icon: Timer, t: "Clock", d: "per round" },
                  { icon: Crown, t: "Boss", d: "double pts" },
                  { icon: MousePointerClick, t: "Drag", d: "or click" },
                  { icon: Gem, d: "+10s", t: "Freeze" },
                  { icon: Sparkles, t: "Shock", d: "on big plays" },
                ].map((m) => {
                  const Icon = m.icon;
                  return (
                    <div
                      key={m.t}
                      className="rounded-2xl border border-line bg-white px-2.5 py-2.5 text-center"
                    >
                      <Icon size={15} className="mx-auto text-flame-500" />
                      <p className="mt-1 text-[12px] font-bold leading-none">{m.t}</p>
                      <p className="mt-0.5 text-[10.5px] font-semibold leading-none text-ink-mute">
                        {m.d}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="mt-5 flex gap-2.5 rounded-2xl border border-line bg-white/70 px-4 py-3">
                <Lightbulb size={15} className="mt-0.5 shrink-0 text-flame-500" />
                <p className="text-[13px] leading-relaxed text-ink-soft">{tip}</p>
              </div>
            </section>

            {/* personal best */}
            <section className="relative overflow-hidden rounded-[20px] border border-white/10 bg-gradient-to-br from-navy-800 to-navy-950 p-5 text-white shadow-navy md:p-6">
              <div className="absolute inset-0 dotgrid opacity-20" />
              <div className="absolute -right-12 -top-14 size-40 rounded-full bg-flame-500/25 blur-2xl" />
              <div className="relative">
                <div className="flex items-center gap-2.5">
                  <span className="grid size-8 place-items-center rounded-xl bg-white/10 text-gold-500">
                    <Star size={15} />
                  </span>
                  <h2 className="text-[12px] font-bold uppercase tracking-[0.16em] text-white/70">
                    Personal best
                  </h2>
                </div>

                {played ? (
                  <>
                    <div className="mt-4 flex items-end gap-3">
                      <p className="text-[46px] font-bold leading-none tracking-[-0.04em] text-flame-400">
                        {played.bestScore}
                      </p>
                      <p className="pb-1.5 text-[14px] font-semibold text-navy-200">
                        / {roundSize} best score
                      </p>
                    </div>
                    <ProgressBar
                      value={(played.bestScore / Math.max(1, roundSize)) * 100}
                      tone="flame"
                      className="mt-3"
                    />
                    <div className="mt-4 grid grid-cols-2 gap-3">
                      <div className="rounded-2xl border border-white/10 bg-white/5 px-3.5 py-3">
                        <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-white/55">
                          Times played
                        </p>
                        <p className="mt-1 text-[19px] font-bold leading-none">{played.plays}</p>
                      </div>
                      <div className="rounded-2xl border border-white/10 bg-white/5 px-3.5 py-3">
                        <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-white/55">
                          Last played
                        </p>
                        <p className="mt-1 text-[19px] font-bold leading-none">
                          {timeAgo(played.at)}
                        </p>
                      </div>
                    </div>
                    <p className="mt-4 text-[13px] leading-relaxed text-navy-200">
                      {bestPct >= 70
                        ? `You have cleared the bar at ${bestPct}% — beat it and keep the streak hot.`
                        : `Your best sits at ${bestPct}%. Clear 70% to take the win and the full XP.`}
                    </p>
                  </>
                ) : (
                  <div className="mt-4 rounded-2xl border border-dashed border-white/25 bg-white/5 px-4 py-7 text-center">
                    <span className="mx-auto grid size-11 place-items-center rounded-full bg-white/10 text-flame-300 animate-float">
                      <Sparkles size={20} />
                    </span>
                    <p className="mt-3 text-[16.5px] font-bold">First run — set the bar</p>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-navy-200">
                      No score on this game yet. Clear {roundSize} moves at 70% and the +{game.xp}{" "}
                      XP is yours.
                    </p>
                  </div>
                )}
              </div>
            </section>
          </div>

          {/* ---------- what you'll master ---------- */}
          <div className="relative px-5 pb-6 sm:px-7 md:px-8 md:pb-7">
            <div className="flex items-center gap-2.5">
              <span className="grid size-8 place-items-center rounded-xl bg-grape-100 text-grape-500">
                <Sparkles size={15} />
              </span>
              <h2 className="text-[12px] font-bold uppercase tracking-[0.16em] text-navy-600">
                What you'll master
              </h2>
            </div>
            <ul className="mt-4 grid gap-3 sm:grid-cols-3">
              {mastery.map((m) => (
                <li key={m} className="flex gap-2.5 rounded-2xl border border-line bg-white p-4">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-mint-100 text-[#066c4e]">
                    <Check size={12} strokeWidth={3} />
                  </span>
                  <p className="text-[13.5px] leading-relaxed text-ink-soft">{m}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* ---------- CTA ---------- */}
          <div className="relative flex flex-col gap-4 border-t border-line bg-navy-50 px-5 py-5 sm:px-7 md:flex-row md:items-center md:justify-between md:px-8">
            <div>
              <p className="text-[14.5px] font-bold text-ink">
                {roundSize} moves · {rounds.length} rounds · {MODE_LABEL[kind]} · Level {lvl.index}
              </p>
              <p className="mt-1 text-[13px] text-ink-mute">
                Clear 70% to bank +{game.xp} XP — a near-miss still pays warm-up XP. The last round
                is a boss round at double points.
              </p>
            </div>
            <Button size="lg" className="w-full md:w-auto" onClick={startRun}>
              <Play size={17} /> Start game <ArrowRight size={16} />
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  /* ---------- play ---------- */
  else {
    screen = (
      <GameShell
        key={run}
        game={game}
        kind={kind}
        levelIndex={lvl.index}
        rounds={rounds}
        bestBefore={bestBefore}
        result={result}
        onStatus={setStatus}
        onDone={finish}
        onReplay={startRun}
        onExit={() => {
          playSfx("tap");
          nav("/app/practice");
        }}
        renderRound={renderRound}
        initialRound={initialRound}
      />
    );
  }

  return (
    <>
      {/* polite live region: score + feedback for screen readers */}
      <div role="status" aria-live="polite" className="sr-only">
        {status}
      </div>
      {screen}
    </>
  );
};
