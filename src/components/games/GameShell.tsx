import React from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { Gem, Pause, Play, Sparkles, Target } from "lucide-react";
import { cx } from "../../lib/cn";
import { playSfx } from "../../lib/audio";
import { Button, Card } from "../ui";
import type { ActionResult } from "../../store/StoreContext";
import type { GameKind, MiniGame } from "../../types";
import { GameEngineProvider, useGame } from "./GameEngine";
import { Hud } from "./Hud";
import { BossBadge, BossIntro, BossStrip, BossVignette } from "./BossRound";
import { GameResults } from "./Results";
import { PASS_MARK, roundSecondsFor, type RoundPlan } from "./engine";

/* ============================================================
   GameShell — the cabinet every mini-game runs inside
   ------------------------------------------------------------
   Owns the arcade HUD (score, combo, clock, round chips), the
   round transitions, the boss-round atmosphere, the lifelines
   and the pause state. The play components render into it round
   by round; when the boss round lands it swaps to the results
   screen. The store write (recordGame) happens exactly once,
   driven by the engine when the final round completes.
   ============================================================ */

export interface GameShellProps {
  game: MiniGame;
  kind: GameKind;
  levelIndex: number;
  rounds: RoundPlan[];
  /** Personal best score before this run, for the NEW BEST flare. */
  bestBefore: number;
  /** Non-null once `recordGame` has been called. */
  result: ActionResult | null;
  onStatus: (msg: string) => void;
  onDone: (correct: number, total: number) => void;
  onReplay: () => void;
  onExit: () => void;
  renderRound: (round: RoundPlan) => React.ReactNode;
  /** DEV deep link: start the run on this 0-based round. */
  initialRound?: number;
}

type Phase = { kind: "boss"; round: RoundPlan } | { kind: "slam"; round: RoundPlan } | null;

/* ------------------------------------------------------------
   Round transition overlay — "ROUND 2/3" slam-in
   ------------------------------------------------------------ */

const RoundBanner: React.FC<{ round: RoundPlan }> = ({ round }) => (
  <div className="absolute inset-0 z-20 grid place-items-center bg-[rgba(4,13,31,0.84)] px-6 text-center backdrop-blur-[3px]">
    <div className="slam-in">
      {round.boss && (
        <div className="mb-3 flex justify-center">
          <BossBadge />
        </div>
      )}
      <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-flame-300">
        {round.boss ? "Final round" : "Next up"}
      </p>
      <p className="mt-1.5 text-[42px] font-bold leading-none tracking-[-0.04em] text-white">
        Round {round.index + 1}
        <span className="text-white/45">/{round.count}</span>
      </p>
      <p className="mt-2 text-[14px] font-semibold text-navy-200">
        {round.boss ? "Double points · faster clock" : `${round.size} to clear`}
      </p>
      <BossStrip className="mx-auto mt-4 w-40" />
    </div>
  </div>
);

/* ------------------------------------------------------------
   Bottom action row — lifelines + pause
   ------------------------------------------------------------ */

const ActionRow: React.FC = () => {
  const g = useGame();
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-navy-50 px-4 py-3 sm:px-5">
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-ink-mute">
          Lifelines
        </span>
        {g.lifelines.map((l) => (
          <button
            key={l.key}
            type="button"
            disabled={l.used || g.finished}
            onClick={() => {
              const ok = g.useLifeline(l.key);
              if (!ok) playSfx("wrong");
            }}
            title={l.used ? l.spent : l.label}
            className={cx(
              "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[12.5px] font-bold transition",
              "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-flame-200",
              l.used
                ? "border-line bg-white text-ink-mute line-through opacity-60"
                : "border-flame-300 bg-white text-flame-600 hover:border-flame-400 hover:bg-flame-50",
            )}
          >
            {l.key === "freeze" ? (
              <Gem size={13} />
            ) : l.key === "fifty" ? (
              <Sparkles size={13} />
            ) : (
              <Target size={13} />
            )}
            {l.label}
          </button>
        ))}
      </div>

      <Button
        variant="secondary"
        size="sm"
        onClick={() => {
          playSfx("tap");
          g.togglePause();
        }}
        disabled={g.finished}
        aria-keyshortcuts="Escape P"
      >
        {g.paused ? <Play size={14} /> : <Pause size={14} />}
        {g.paused ? "Resume" : "Pause"}
      </Button>
    </div>
  );
};

/* ------------------------------------------------------------
   Play surface — board, boss intro, transitions, pause
   ------------------------------------------------------------ */

const PlaySurface: React.FC<{ renderRound: (round: RoundPlan) => React.ReactNode }> = ({
  renderRound,
}) => {
  const g = useGame();
  const [phase, setPhase] = React.useState<Phase>(null);

  /* Round intro: boss rounds get the full warning first, then
     every round gets its slam-in banner before the board mounts
     (and before the play component starts the round clock). */
  React.useEffect(() => {
    const round = g.round;
    const timers: number[] = [];
    if (round.boss) {
      g.shockScreen("boss");
      setPhase({ kind: "boss", round });
      timers.push(
        window.setTimeout(() => setPhase({ kind: "slam", round }), 1500),
        window.setTimeout(() => setPhase(null), 1500 + 950),
      );
    } else {
      setPhase({ kind: "slam", round });
      timers.push(window.setTimeout(() => setPhase(null), 950));
    }
    return () => timers.forEach((t) => window.clearTimeout(t));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [g.roundIndex]);

  /* Auto-pause when the tab goes away, so nobody loses a round
     to a notification they never saw. */
  React.useEffect(() => {
    const onVisibility = () => {
      if (document.hidden) g.setPaused(true);
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="relative min-h-[520px] xl:min-h-[620px]">
      {/* the board — remounted per round, so the CSS slide always replays
          (CSS animations fire on mount even where a JS animation frame
          never gets scheduled, e.g. a hidden tab or a headless capture). */}
      {phase === null && (
        <div key={g.roundIndex} className="round-enter px-4 py-5 sm:px-6">
          {renderRound(g.round)}
        </div>
      )}

      {/* boss atmosphere while the boss round is live */}
      <BossVignette show={g.round.boss && !g.finished} />

      {/* boss round warning — plain conditional render: the entrance is
          CSS-driven, so a stalled animation frame can never leave the
          overlay (or the board behind it) stuck on screen. */}
      {phase?.kind === "boss" && (
        <div className="absolute inset-0 z-30 bg-[radial-gradient(120%_100%_at_50%_40%,#160b33_0%,#040d1f_78%)]">
          <BossIntro
            kind={g.kind}
            roundLabel={g.round.label}
            seconds={roundSecondsFor(g.kind, true)}
          />
        </div>
      )}

      {/* round banner */}
      {phase?.kind === "slam" && <RoundBanner key={phase.round.index} round={phase.round} />}

      {/* pause */}
      <AnimatePresence>
        {g.paused && !g.finished && (
          <motion.div
            key="paused"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-30 grid place-items-center bg-[rgba(4,13,31,0.8)] px-6 text-center backdrop-blur-sm"
          >
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-flame-300">
                Paused
              </p>
              <p className="mt-2 text-[30px] font-bold leading-none text-white">Timer frozen</p>
              <p className="mx-auto mt-2 max-w-[38ch] text-[14px] text-navy-200">
                The clock stops with you. Press Escape or P — or the button — to jump back in.
              </p>
              <Button className="mt-5" onClick={() => g.setPaused(false)}>
                <Play size={16} /> Resume
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

/* ------------------------------------------------------------
   Shell
   ------------------------------------------------------------ */

export const GameShell: React.FC<GameShellProps> = ({
  game,
  kind,
  levelIndex,
  rounds,
  bestBefore,
  result,
  onStatus,
  onDone,
  onReplay,
  onExit,
  renderRound,
  initialRound,
}) => (
  <GameEngineProvider
    kind={kind}
    gameTitle={game.title}
    rounds={rounds}
    onDone={onDone}
    onStatus={onStatus}
    initialRound={initialRound}
  >
    <ShellBody
      game={game}
      levelIndex={levelIndex}
      bestBefore={bestBefore}
      result={result}
      onReplay={onReplay}
      onExit={onExit}
      renderRound={renderRound}
    />
  </GameEngineProvider>
);

const ShellBody: React.FC<{
  game: MiniGame;
  levelIndex: number;
  bestBefore: number;
  result: ActionResult | null;
  onReplay: () => void;
  onExit: () => void;
  renderRound: (round: RoundPlan) => React.ReactNode;
}> = ({ game, levelIndex, bestBefore, result, onReplay, onExit, renderRound }) => {
  const g = useGame();
  const finished = g.finished || result !== null;
  const shaking = !!g.shock && !g.reduced && !finished;

  return (
    <div className={cx("gshock-host mx-auto w-full max-w-4xl xl:max-w-5xl", shaking && "gshock-shake")}>
      {/* full-bleed flash on a big moment */}
      {g.shock && !g.reduced && (
        <div key={g.shock.id} className={cx("gshock", `gshock--${g.shock.kind}`)} aria-hidden />
      )}

      {finished ? (
        result ? (
          <GameResults
            gameTitle={game.title}
            gameXp={game.xp}
            result={result}
            score={g.score}
            bestCombo={g.bestCombo}
            tally={g.tally}
            roundScores={g.roundScores}
            roundCorrect={g.roundCorrect}
            roundTotal={g.roundTotal}
            roundCount={g.rounds.length}
            newBest={g.tally.correct > bestBefore}
            bestBefore={bestBefore}
            onReplay={onReplay}
            onExit={onExit}
          />
        ) : (
          <Card className="p-8 text-center">
            <p className="font-bold">Grading your run…</p>
          </Card>
        )
      ) : (
        <div className="mx-auto w-full max-w-4xl xl:max-w-5xl">
          <div className="mb-4 flex items-center justify-between gap-3">
            <Link
              to="/app/practice"
              className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-ink-mute transition hover:text-flame-600"
            >
              ← Exit
            </Link>
            <div className="flex min-w-0 items-center gap-2">
              {g.round.boss ? (
                <BossBadge />
              ) : (
                <span className="rounded-full bg-navy-100 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-navy-600">
                  Level {levelIndex} · {g.kind} mode
                </span>
              )}
              <span className="truncate text-[13.5px] font-bold text-ink-soft">{game.title}</span>
            </div>
          </div>

          <Card className="overflow-hidden">
            <Hud
              score={g.score}
              combo={g.combo}
              multiplier={g.multiplier}
              bestCombo={g.bestCombo}
              multSlam={g.multSlam}
              rounds={g.rounds}
              roundIndex={g.roundIndex}
              timer={g.timer}
              popups={g.popups}
              reduced={g.reduced}
              tally={g.tally}
            />
            <PlaySurface renderRound={renderRound} />
            <ActionRow />
          </Card>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[13px] text-ink-mute">
            <span className="inline-flex items-center gap-1.5">
              <Target size={14} /> Score {Math.round(PASS_MARK * 100)}% or higher to win the XP bonus
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Sparkles size={14} /> Chain correct moves for ×2 and ×3 · the last round is a boss
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default GameShell;
