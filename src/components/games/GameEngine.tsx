import React from "react";
import { useReducedMotion } from "motion/react";
import { playSfx } from "../../lib/audio";
import {
  FREEZE_SECONDS,
  FINAL_SECONDS,
  LIFELINES,
  type LifelineKey,
  type LifelineSpec,
  type Popup,
  type PopupTone,
  type RoundPlan,
  type Shock,
  type ShockKind,
  multiplierFor,
  pointsFor,
} from "./engine";
import type { GameKind } from "../../types";

/* ============================================================
   Mini-game engine — React runtime
   ------------------------------------------------------------
   One provider per run. It owns everything that makes the games
   feel like games: the score with its combo multiplier, the
   round clock, the lifelines, the floating "+points" popups, the
   screen shocks and the aria-live announcements. The six play
   components only describe what a correct or wrong move is.
   ============================================================ */

export type { Popup, PopupTone, Shock, ShockKind } from "./engine";

export interface LifelineState extends LifelineSpec {
  used: boolean;
}

export interface EngineValue {
  kind: GameKind;
  gameTitle: string;
  rounds: RoundPlan[];
  round: RoundPlan;
  roundIndex: number;
  /** seconds on the clock for the current round (before freeze) */
  roundSeconds: number;
  score: number;
  combo: number;
  bestCombo: number;
  multiplier: number;
  /** bumps every time the multiplier steps up, to replay the slam */
  multSlam: number;
  tally: { correct: number; total: number };
  roundScores: number[];
  roundCorrect: number[];
  roundTotal: number[];
  timer: { total: number; remaining: number; active: boolean };
  paused: boolean;
  finished: boolean;
  /** increments every time the clock runs out — play components react to it */
  expireTick: number;
  popups: Popup[];
  shock: Shock | null;
  lifelines: LifelineState[];
  reduced: boolean;
  /* ---- actions ---- */
  registerCorrect: (opts?: { assisted?: boolean; silent?: boolean }) => number;
  registerWrong: (opts?: { silent?: boolean; timeout?: boolean }) => void;
  setTally: (correct: number, total: number) => void;
  startTimer: (seconds: number) => void;
  stopTimer: () => void;
  addTime: (seconds: number) => void;
  announce: (msg: string) => void;
  pushPopup: (text: string, tone?: PopupTone) => void;
  shockScreen: (kind: ShockKind) => void;
  setPaused: (v: boolean) => void;
  togglePause: () => void;
  useLifeline: (key: LifelineKey) => boolean;
  setLifelineHandler: (fn: ((key: LifelineKey) => boolean) | null) => void;
  completeRound: (correct: number, total: number) => void;
}

const EngineContext = React.createContext<EngineValue | null>(null);

/** Cross-round scratch pad — state a play component needs to keep
 *  while the shell unmounts it between rounds. */
interface Scratch {
  map: Record<string, unknown>;
}
const ScratchContext = React.createContext<Scratch | null>(null);

export const useGame = (): EngineValue => {
  const ctx = React.useContext(EngineContext);
  if (!ctx) throw new Error("useGame must be used inside <GameEngineProvider>");
  return ctx;
};

/**
 * `useKept("seq", [])` behaves like `useState` but survives the
 * round transition: the shell remounts the play component per
 * round, and the built-up sequence / sorted buckets / placed
 * risks have to carry over.
 */
export const useKept = <T,>(key: string, initial: T): [T, (v: T | ((p: T) => T)) => void] => {
  const scratch = React.useContext(ScratchContext);
  const [value, setValue] = React.useState<T>(() => {
    const existing = scratch?.map[key];
    return (existing === undefined ? initial : existing) as T;
  });
  const set = React.useCallback(
    (v: T | ((p: T) => T)) => {
      setValue((prev) => {
        const next = typeof v === "function" ? (v as (p: T) => T)(prev) : v;
        if (scratch) scratch.map[key] = next;
        return next;
      });
    },
    [key, scratch],
  );
  return [value, set];
};

export interface GameEngineProviderProps {
  kind: GameKind;
  gameTitle: string;
  rounds: RoundPlan[];
  /** On the final round, with the final correct/total — fires once. */
  onDone: (correct: number, total: number) => void;
  onStatus: (msg: string) => void;
  children: React.ReactNode;
  /** DEV deep link: start on this 0-based round. */
  initialRound?: number;
}

export const GameEngineProvider: React.FC<GameEngineProviderProps> = ({
  kind,
  gameTitle,
  rounds,
  onDone,
  onStatus,
  children,
  initialRound,
}) => {
  const reduced = useReducedMotion() ?? false;

  const [roundIndex, setRoundIndex] = React.useState(() =>
    Math.max(0, Math.min(initialRound ?? 0, Math.max(0, rounds.length - 1))),
  );
  const round = rounds[Math.min(roundIndex, rounds.length - 1)];

  const [score, setScore] = React.useState(0);
  const scoreRef = React.useRef(0);
  const [combo, setCombo] = React.useState(0);
  const [bestCombo, setBestCombo] = React.useState(0);
  const [multSlam, setMultSlam] = React.useState(0);
  const multRef = React.useRef(1);

  const [tally, setTallyState] = React.useState({ correct: 0, total: 0 });
  const tallyRef = React.useRef({ correct: 0, total: 0 });

  const [roundScores, setRoundScores] = React.useState<number[]>([]);
  const [roundCorrect, setRoundCorrect] = React.useState<number[]>([]);
  const [roundTotal, setRoundTotal] = React.useState<number[]>([]);
  const roundTallyRef = React.useRef({ correct: 0, total: 0 });

  const [timer, setTimer] = React.useState({ total: 20, remaining: 20, active: false });
  const [paused, setPausedState] = React.useState(false);
  const [finished, setFinished] = React.useState(false);
  const [expireTick, setExpireTick] = React.useState(0);
  const [popups, setPopups] = React.useState<Popup[]>([]);
  const [shock, setShock] = React.useState<Shock | null>(null);
  const [lifelines, setLifelines] = React.useState<LifelineState[]>(() =>
    LIFELINES[kind].map((l) => ({ ...l, used: false })),
  );

  const doneRef = React.useRef(false);
  const onDoneRef = React.useRef(onDone);
  onDoneRef.current = onDone;
  const onStatusRef = React.useRef(onStatus);
  onStatusRef.current = onStatus;
  const lifelineHandler = React.useRef<((key: LifelineKey) => boolean) | null>(null);
  const popupId = React.useRef(0);
  const shockId = React.useRef(0);
  const popupTimers = React.useRef<number[]>([]);
  const shockTimer = React.useRef<number | null>(null);
  const lastTickSecond = React.useRef<number>(-1);
  const scratch = React.useRef<Scratch>({ map: {} });

  React.useEffect(
    () => () => {
      popupTimers.current.forEach((t) => window.clearTimeout(t));
      if (shockTimer.current) window.clearTimeout(shockTimer.current);
    },
    [],
  );

  /* ---------------- announcements ---------------- */

  const announce = React.useCallback((msg: string) => {
    onStatusRef.current(msg);
  }, []);

  /* ---------------- popups & shocks ---------------- */

  const pushPopup = React.useCallback((text: string, tone: PopupTone = "flame") => {
    popupId.current += 1;
    const id = popupId.current;
    setPopups((p) => [...p.slice(-4), { id, text, tone }]);
    const t = window.setTimeout(() => {
      setPopups((p) => p.filter((x) => x.id !== id));
    }, 1000);
    popupTimers.current.push(t);
  }, []);

  const shockScreen = React.useCallback((kind: ShockKind) => {
    if (reduced) return;
    shockId.current += 1;
    const id = shockId.current;
    setShock({ id, kind });
    if (shockTimer.current) window.clearTimeout(shockTimer.current);
    shockTimer.current = window.setTimeout(() => {
      setShock((s) => (s && s.id === id ? null : s));
    }, 560);
  }, [reduced]);

  /* ---------------- the clock ---------------- */

  const startTimer = React.useCallback((seconds: number) => {
    lastTickSecond.current = -1;
    setTimer({ total: seconds, remaining: seconds, active: seconds > 0 });
  }, []);

  const stopTimer = React.useCallback(() => {
    setTimer((t) => ({ ...t, active: false }));
  }, []);

  const addTime = React.useCallback((seconds: number) => {
    setTimer((t) => ({
      ...t,
      total: t.total + seconds,
      remaining: t.remaining + seconds,
    }));
  }, []);

  React.useEffect(() => {
    if (!timer.active || paused || finished) return;
    const step = 0.1;
    const h = window.setInterval(() => {
      setTimer((t) => {
        if (!t.active) return t;
        const next = Math.max(0, +(t.remaining - step).toFixed(2));
        const whole = Math.ceil(next);
        if (whole !== lastTickSecond.current) {
          lastTickSecond.current = whole;
          if (whole > 0 && whole <= FINAL_SECONDS) playSfx("tap");
        }
        if (next <= 0) {
          window.clearInterval(h);
          setExpireTick((x) => x + 1);
          return { ...t, remaining: 0, active: false };
        }
        return { ...t, remaining: next };
      });
    }, 100);
    return () => window.clearInterval(h);
  }, [timer.active, paused, finished]);

  /* ---------------- score ---------------- */

  const registerCorrect = React.useCallback(
    (opts?: { assisted?: boolean; silent?: boolean }) => {
      const nextCombo = combo + 1;
      const m = multiplierFor(nextCombo);
      const gained = pointsFor({
        combo: nextCombo,
        boss: round.boss,
        timeLeft: Math.ceil(timer.remaining),
        assisted: opts?.assisted,
      });

      setCombo(nextCombo);
      setBestCombo((b) => Math.max(b, nextCombo));
      setScore((s) => {
        const v = s + gained;
        scoreRef.current = v;
        return v;
      });
      setRoundScores((rs) => {
        const n = [...rs];
        n[round.index] = (n[round.index] ?? 0) + gained;
        return n;
      });
      setTallyState((t) => {
        const v = { ...t, correct: t.correct + 1 };
        tallyRef.current = v;
        return v;
      });

      if (!opts?.silent) {
        playSfx("correct");
        pushPopup(`+${gained}${m > 1 ? ` ${m === 3 ? "×3" : m === 2 ? "×2" : "×1.5"}` : ""}`, m >= 2 ? "flame" : "mint");
      }

      /* a step up in the multiplier is a big moment */
      if (m > multRef.current) {
        multRef.current = m;
        setMultSlam((n) => n + 1);
        if (!opts?.silent && m >= 2) shockScreen("combo");
      }
      return gained;
    },
    [combo, round, timer.remaining, pushPopup, shockScreen],
  );

  const registerWrong = React.useCallback(
    (opts?: { silent?: boolean; timeout?: boolean }) => {
      const had = combo;
      setCombo(0);
      if (!opts?.silent) {
        playSfx(had >= 3 ? "heart" : "wrong");
        if (!opts?.timeout) shockScreen("miss");
        pushPopup(opts?.timeout ? "TIME UP" : "COMBO LOST", "rose");
      }
    },
    [combo, pushPopup, shockScreen],
  );

  const setTally = React.useCallback((correct: number, total: number) => {
    const v = { correct, total };
    tallyRef.current = v;
    setTallyState(v);
  }, []);

  /* ---------------- lifelines ---------------- */

  const setLifelineHandler = React.useCallback((fn: ((key: LifelineKey) => boolean) | null) => {
    lifelineHandler.current = fn;
  }, []);

  const useLifeline = React.useCallback(
    (key: LifelineKey): boolean => {
      const spec = lifelines.find((l) => l.key === key);
      if (!spec || spec.used || finished) return false;
      if (key === "freeze") {
        addTime(FREEZE_SECONDS);
        setLifelines((ls) => ls.map((l) => (l.key === key ? { ...l, used: true } : l)));
        playSfx("powerup");
        pushPopup(`+${FREEZE_SECONDS}s`, "sky");
        announce(`Freeze lifeline spent — ${FREEZE_SECONDS} seconds added to the clock.`);
        return true;
      }
      const ok = lifelineHandler.current?.(key) ?? false;
      if (ok) {
        setLifelines((ls) => ls.map((l) => (l.key === key ? { ...l, used: true } : l)));
        playSfx("powerup");
        announce(`${spec.label} lifeline spent.`);
      }
      return ok;
    },
    [lifelines, finished, addTime, pushPopup, announce],
  );

  /* ---------------- rounds ---------------- */

  const completeRound = React.useCallback(
    (correct: number, total: number) => {
      if (doneRef.current) return;

      const before = roundTallyRef.current;
      const gainedCorrect = Math.max(0, correct - before.correct);
      const gainedTotal = Math.max(0, total - before.total);
      setRoundCorrect((rc) => {
        const n = [...rc];
        n[round.index] = gainedCorrect;
        return n;
      });
      setRoundTotal((rt) => {
        const n = [...rt];
        n[round.index] = gainedTotal;
        return n;
      });
      roundTallyRef.current = { correct, total };
      setTally(correct, total);
      stopTimer();

      if (round.boss) {
        doneRef.current = true;
        setFinished(true);
        if (!reduced) shockScreen("win");
        onDoneRef.current(correct, total);
        return;
      }
      const next = rounds[round.index + 1];
      if (!next) {
        doneRef.current = true;
        setFinished(true);
        if (!reduced) shockScreen("win");
        onDoneRef.current(correct, total);
        return;
      }
      announce(
        `${round.label} clear — ${gainedCorrect} of ${gainedTotal} right. ${next.label} coming up.`,
      );
      setRoundIndex(next.index);
    },
    [round, rounds, setTally, stopTimer, announce, reduced, shockScreen],
  );

  /* announce each round as it starts */
  const announcedRound = React.useRef(-1);
  React.useEffect(() => {
    if (announcedRound.current === round.index) return;
    announcedRound.current = round.index;
    announce(
      round.boss
        ? `Boss round — ${round.label}. Double points and a faster clock.`
        : `${round.label} — ${round.size} to go. Score 70% or higher to win the XP bonus.`,
    );
  }, [round, announce]);

  /* ---------------- pause ---------------- */

  const setPaused = React.useCallback((v: boolean) => setPausedState(v), []);
  const togglePause = React.useCallback(() => {
    setPausedState((p) => !p);
  }, []);

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null;
      const typing =
        el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.isContentEditable);
      if (typing) return;
      if (e.key === "Escape" || e.key === "p" || e.key === "P") {
        if (finished) return;
        e.preventDefault();
        setPausedState((p) => !p);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [finished]);

  const value: EngineValue = {
    kind,
    gameTitle,
    rounds,
    round,
    roundIndex,
    roundSeconds: timer.total,
    score,
    combo,
    bestCombo,
    multiplier: multiplierFor(combo),
    multSlam,
    tally,
    roundScores,
    roundCorrect,
    roundTotal,
    timer,
    paused,
    finished,
    expireTick,
    popups,
    shock,
    lifelines,
    reduced,
    registerCorrect,
    registerWrong,
    setTally,
    startTimer,
    stopTimer,
    addTime,
    announce,
    pushPopup,
    shockScreen,
    setPaused,
    togglePause,
    useLifeline,
    setLifelineHandler,
    completeRound,
  };

  return (
    <ScratchContext.Provider value={scratch.current}>
      <EngineContext.Provider value={value}>{children}</EngineContext.Provider>
    </ScratchContext.Provider>
  );
};
