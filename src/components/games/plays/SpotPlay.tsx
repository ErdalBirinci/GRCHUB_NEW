import React from "react";
import { Check, Clock, Gauge, X } from "lucide-react";
import { cx } from "../../../lib/cn";
import { playSfx } from "../../../lib/audio";
import { useGame } from "../GameEngine";
import { useDrag } from "../useDrag";
import { useShake } from "../useShake";
import { roundSecondsFor, type RoundPlan } from "../engine";
import type { LifelineKey } from "../engine";

/* ============================================================
   SpotPlay — compliant practice, or a risk waiting to surface?
   ------------------------------------------------------------
   Red Flag, Green Light · Evidence or Not?

   Swipe the statement right for compliant, left for risky — the
   card leans with your finger and the verdict lights up behind
   it. The two buttons underneath are the click / keyboard path
   and behave exactly the same. The reasoning is revealed after
   every call, so the answer teaches as well as scores.
   ============================================================ */

export interface SpotPlayProps {
  round: RoundPlan;
  prompt: string;
  statements: { text: string; verdict: "compliant" | "risky"; why: string }[];
}

const SWIPE = 110;

export const SpotPlay: React.FC<SpotPlayProps> = ({ round, prompt, statements }) => {
  const g = useGame();
  const [i, setI] = React.useState(0);
  const [picked, setPicked] = React.useState<"compliant" | "risky" | null>(null);
  const correctRef = React.useRef(0);
  const shake = useShake();
  const totalForRound = round.start + statements.length;

  const s = statements[i];
  const seconds = roundSecondsFor(g.kind, round.boss);

  React.useEffect(() => {
    if (!s) return;
    g.startTimer(seconds);
    g.announce(`Statement ${i + 1} of ${totalForRound} — ${correctRef.current} judged right.`);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i, s?.text]);

  const decide = (v: "compliant" | "risky") => {
    if (!s || picked !== null) return;
    setPicked(v);
    const right = v === s.verdict;
    const nextCorrect = correctRef.current + (right ? 1 : 0);
    correctRef.current = nextCorrect;
    if (right) {
      g.registerCorrect();
      playSfx("correct");
    } else {
      g.registerWrong();
      shake.fire(`s${i}`);
      playSfx("wrong");
    }
    g.announce(
      right
        ? `Correct — ${nextCorrect} of ${totalForRound} judged right.`
        : `Not quite — that one is ${s.verdict}. ${nextCorrect} of ${totalForRound} judged right.`,
    );
    window.setTimeout(() => {
      if (i + 1 >= statements.length) {
        g.completeRound(nextCorrect, totalForRound);
      } else {
        setI(i + 1);
        setPicked(null);
      }
    }, right ? 1500 : 2100);
  };

  /* time's up — the statement is a miss */
  React.useEffect(() => {
    if (g.expireTick === 0 || !s) return;
    if (picked !== null) return;
    g.registerWrong({ timeout: true });
    g.announce(`Time's up — that one counted as a miss.`);
    const t = window.setTimeout(() => {
      if (i + 1 >= statements.length) {
        g.completeRound(correctRef.current, totalForRound);
      } else {
        setI(i + 1);
      }
    }, 520);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [g.expireTick]);

  /* ---- lifelines ---- */
  const handlerRef = React.useRef<(key: LifelineKey) => boolean>(() => false);
  handlerRef.current = (key) => {
    if (!s || picked !== null) return false;
    if (key === "skip") {
      g.registerWrong({ silent: true });
      g.announce(`Passed on it — counted as a miss.`);
      const t = window.setTimeout(() => {
        if (i + 1 >= statements.length) {
          g.completeRound(correctRef.current, totalForRound);
        } else {
          setI(i + 1);
        }
      }, 260);
      void t;
      return true;
    }
    return false;
  };
  React.useEffect(() => {
    g.setLifelineHandler((key) => handlerRef.current(key));
    return () => g.setLifelineHandler(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* ---- swipe ---- */
  const { drag, bind } = useDrag<string>({
    onStart: () => playSfx("tap"),
    onDrop: (_item, _over, info) => {
      const dx = info.x - info.ox;
      if (Math.abs(dx) >= SWIPE) decide(dx > 0 ? "compliant" : "risky");
    },
  });
  const dx = drag ? drag.x - drag.ox : 0;
  const lean = Math.min(1, Math.abs(dx) / SWIPE);
  const swing = dx > 30 ? "compliant" : dx < -30 ? "risky" : null;
  const dragging = !!drag;

  if (!s) return null;

  return (
    <div>
      <p className="mb-3 flex items-center gap-2 text-[15.5px] text-ink-soft">
        <Gauge size={15} className="text-flame-500" aria-hidden /> {prompt}
      </p>

      <div className="mb-3 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-grape-100 px-3 py-1 text-[12px] font-bold text-[#5b3ff0]">
          Statement {i + 1}/{statements.length}
        </span>
        <span className="inline-flex items-center gap-1.5 text-[12.5px] font-bold text-ink-mute">
          <Clock size={13} /> {Math.ceil(g.timer.remaining)}s · {correctRef.current} correct
        </span>
      </div>

      <div className="relative select-none">
        {/* verdict wash behind the card */}
        <div
          aria-hidden
          className={cx(
            "pointer-events-none absolute inset-0 rounded-[22px] transition-opacity",
            swing === "compliant" && "bg-mint-400/45",
            swing === "risky" && "bg-rose-500/45",
          )}
          style={{ opacity: lean * 0.9 }}
        />
        <div className="pointer-events-none absolute inset-x-0 top-3 flex justify-between px-4 text-[11px] font-extrabold uppercase tracking-[0.14em]">
          <span
            className={cx(
              "rounded-full px-2.5 py-1 transition-opacity",
              swing === "risky" ? "bg-rose-500 text-white opacity-100" : "bg-white/70 text-rose-500 opacity-40",
            )}
            style={{ opacity: swing === "risky" ? 1 : 0.35 }}
          >
            Risky
          </span>
          <span
            className={cx(
              "rounded-full px-2.5 py-1 transition-opacity",
              swing === "compliant"
                ? "bg-mint-500 text-white"
                : "bg-white/70 text-[#066c4e] opacity-40",
            )}
            style={{ opacity: swing === "compliant" ? 1 : 0.35 }}
          >
            Compliant
          </span>
        </div>

        <div key={i} className="deal-in">
          <div
            {...bind("statement")}
            className={cx(
              "gchip relative cursor-grab rounded-[22px] border bg-white px-5 py-6 shadow-card",
              "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-flame-200",
              picked !== null && picked !== s.verdict && shake.cls(`s${i}`),
              picked === "compliant" && "border-mint-400",
              picked === "risky" && "border-rose-400",
            )}
            style={{
              transform: dragging
                ? `translate3d(${dx}px, ${dyOf(drag)}px, 0) rotate(${dx * 0.03}deg)`
                : undefined,
              cursor: dragging ? "grabbing" : "grab",
              touchAction: "none",
            }}
            role="group"
            aria-label="Statement — swipe right for compliant, left for risky, or use the buttons"
          >
            <p className="text-[16.5px] font-semibold leading-relaxed">“{s.text}”</p>
            <p className="mt-3 text-[12px] font-semibold uppercase tracking-[0.12em] text-ink-mute">
              Swipe right → compliant · left → risky
            </p>
          </div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <button
          type="button"
          disabled={picked !== null}
          onClick={() => decide("compliant")}
          className={cx(
            "rounded-2xl border px-4 py-3.5 font-bold text-[15px] transition",
            "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-mint-200",
            picked !== null && s.verdict === "compliant"
              ? "border-mint-400 bg-mint-100 text-[#066c4e]"
              : picked === "compliant"
                ? "border-rose-400 bg-rose-100 text-[#b0173c]"
                : "border-line bg-white hover:border-mint-400 hover:bg-mint-100/60",
          )}
        >
          <Check size={16} className="mr-1.5 inline" /> Compliant
        </button>
        <button
          type="button"
          disabled={picked !== null}
          onClick={() => decide("risky")}
          className={cx(
            "rounded-2xl border px-4 py-3.5 font-bold text-[15px] transition",
            "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-rose-200",
            picked !== null && s.verdict === "risky"
              ? "border-mint-400 bg-mint-100 text-[#066c4e]"
              : picked === "risky"
                ? "border-rose-400 bg-rose-100 text-[#b0173c]"
                : "border-line bg-white hover:border-rose-400 hover:bg-rose-100/60",
          )}
        >
          <X size={16} className="mr-1.5 inline" /> Risky
        </button>
      </div>

      {picked && (
        <div className="open-in mt-4">
          <div
            className={cx(
              "rounded-2xl px-4 py-3 text-[14.5px] leading-relaxed",
              picked === s.verdict ? "bg-mint-100 text-[#066c4e]" : "bg-sky-100 text-[#0d5f9e]",
            )}
          >
            <strong>{picked === s.verdict ? "Correct. " : "Not quite. "}</strong>
            {s.why}
          </div>
        </div>
      )}
    </div>
  );
};

/** Vertical drift while swiping — a small downward pull reads as "weight". */
const dyOf = (drag: { x: number; y: number; ox: number; oy: number } | null): number => {
  if (!drag) return 0;
  const raw = drag.y - drag.oy;
  return Math.max(-26, Math.min(26, raw)) * 0.4;
};

export default SpotPlay;
