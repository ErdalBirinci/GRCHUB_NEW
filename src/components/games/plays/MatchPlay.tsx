import React from "react";
import { Check, Link2, X } from "lucide-react";
import { motion } from "motion/react";
import { cx } from "../../../lib/cn";
import { playSfx } from "../../../lib/audio";
import { useGame, useKept } from "../GameEngine";
import { DragChip } from "../DragDropBoard";
import { useDrag } from "../useDrag";
import { useShake } from "../useShake";
import { roundSecondsFor, type RoundPlan } from "../engine";
import type { LifelineKey } from "../engine";

/* ============================================================
   MatchPlay — pair a term with what it actually is
   ------------------------------------------------------------
   Framework Face-Off · Technique vs Evidence · Metric to Motion

   Grab a card in the left column and drop it on its partner,
   or click one then click the other (that is also the keyboard
   path). A landed pair locks with a points popup; a miss shakes
   the card, drops the combo and gives the pick back. While a
   card is picked, a live connector line snaps to the card under
   the cursor — the magnetic hover.
   ============================================================ */

const shuffle = <T,>(arr: T[]): T[] => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

export interface MatchPlayProps {
  round: RoundPlan;
  pairs: { left: string; right: string }[];
}

export const MatchPlay: React.FC<MatchPlayProps> = ({ round, pairs }) => {
  const g = useGame();
  const slice = pairs.slice(round.start, round.start + round.size);
  const zoneIds = React.useMemo(() => slice.map((_, i) => `right-${i}`), [slice]);

  const [rights] = React.useState<string[]>(() => shuffle(slice.map((p) => p.right)));
  const [sel, setSel] = React.useState<string | null>(null);
  const [matched, setMatched] = React.useState<string[]>([]);
  const [banked, setBanked] = useKept<number>("match-banked", 0);
  const [hintLeft, setHintLeft] = React.useState<string | null>(null);
  const [assisted, setAssisted] = React.useState(false);
  const [armedRight, setArmedRight] = React.useState<number | null>(null);
  const shake = useShake();
  const totalForRound = round.start + slice.length;

  const rightIndex = (label: string) => rights.indexOf(label);
  const settled = matched.length >= slice.length;

  /* ---- the clock ---- */
  React.useEffect(() => {
    g.startTimer(roundSecondsFor(g.kind, round.boss));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* ---- run out of time: whatever is unmatched is a miss ---- */
  React.useEffect(() => {
    if (g.expireTick === 0) return;
    const missed = slice.length - matched.length;
    g.registerWrong({ timeout: true });
    g.announce(`Time's up — ${missed} pair${missed === 1 ? "" : "s"} left unmatched.`);
    const t = window.setTimeout(
      () => g.completeRound(banked + matched.length, totalForRound),
      520,
    );
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [g.expireTick]);

  /* ---- lifelines ---- */
  const handlerRef = React.useRef<(key: LifelineKey) => boolean>(() => false);
  handlerRef.current = (key) => {
    if (settled) return false;
    if (key === "hint") {
      const pending = slice.filter((p) => !matched.includes(p.left));
      if (pending.length === 0) return false;
      setHintLeft(pending[0].left);
      setAssisted(true);
      g.announce(`Hint: “${pending[0].left}” pairs with “${pending[0].right}”.`);
      return true;
    }
    if (key === "skip") {
      const pending = slice.filter((p) => !matched.includes(p.left));
      if (pending.length === 0) return false;
      const lost = pending[0];
      g.registerWrong({ silent: true });
      setMatched((m) => [...m, lost.left]);
      setSel(null);
      g.announce(`Skipped “${lost.left}” — it counts as a miss.`);
      window.setTimeout(
        () => g.completeRound(banked + matched.length + 1, totalForRound),
        320,
      );
      return true;
    }
    return false;
  };
  React.useEffect(() => {
    g.setLifelineHandler((key) => handlerRef.current(key));
    return () => g.setLifelineHandler(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* ---- grading ---- */
  const attempt = (rightLabel: string) => {
    if (settled) return;
    const left = sel;
    if (!left) return;
    const pair = slice.find((p) => p.left === left)!;
    const right = pair.right === rightLabel;
    if (right) {
      const nextMatched = [...matched, left];
      setMatched(nextMatched);
      setBanked((b) => b + 1);
      setSel(null);
      setHintLeft(null);
      setAssisted(false);
      g.registerCorrect();
      g.announce(`Matched “${left}”. ${nextMatched.length} of ${slice.length} pairs cleared.`);
      if (nextMatched.length >= slice.length) {
        const correct = banked + nextMatched.length;
        window.setTimeout(() => g.completeRound(correct, totalForRound), 460);
      }
    } else {
      shake.fire(rightLabel);
      g.registerWrong();
      playSfx("wrong");
      g.announce(`“${rightLabel}” doesn't match “${left}” — combo reset, try again.`);
    }
  };

  const pick = (left: string) => {
    if (settled || matched.includes(left)) return;
    setSel((s) => (s === left ? null : left));
    playSfx("tap");
    g.announce(`${left} selected — now pick its match on the right.`);
  };

  /* ---- pointer drag ---- */
  const dragGuard = React.useRef(false);
  const { drag, bind } = useDrag<string>({
    zones: zoneIds,
    magnetism: 34,
    onStart: (left) => pick(left),
    onDrop: (left, over) => {
      dragGuard.current = true;
      window.setTimeout(() => {
        dragGuard.current = false;
      }, 80);
      if (!over) return;
      const idx = Number(over.replace("right-", ""));
      attempt(rights[idx]);
    },
  });

  /* ---- the magnetic connector ---- */
  const boardRef = React.useRef<HTMLDivElement>(null);
  const [line, setLine] = React.useState<{ x1: number; y1: number; x2: number; y2: number } | null>(
    null,
  );
  const hoverRight = drag?.over ? Number(drag.over.replace("right-", "")) : armedRight;

  React.useEffect(() => {
    if (!sel || hoverRight === null || hoverRight === undefined) {
      setLine(null);
      return;
    }
    const leftIdx = slice.findIndex((p) => p.left === sel);
    const compute = () => {
      const board = boardRef.current;
      if (!board) return;
      const a = board.querySelector<HTMLElement>(`[data-left="${leftIdx}"]`);
      const b = board.querySelector<HTMLElement>(`[data-right="${hoverRight}"]`);
      if (!a || !b) {
        setLine(null);
        return;
      }
      const br = board.getBoundingClientRect();
      const ar = a.getBoundingClientRect();
      const brr = b.getBoundingClientRect();
      setLine({
        x1: ar.right - br.left - 6,
        y1: ar.top + ar.height / 2 - br.top,
        x2: brr.left - br.left + 6,
        y2: brr.top + brr.height / 2 - br.top,
      });
    };
    compute();
    const h = window.setInterval(compute, 70);
    return () => window.clearInterval(h);
  }, [sel, hoverRight, slice]);

  const overIdx = drag?.over ? Number(drag.over.replace("right-", "")) : null;
  const nearIdx = drag?.near ? Number(drag.near.replace("right-", "")) : null;

  return (
    <div ref={boardRef} className="relative">
      {line && (
        <svg
          aria-hidden
          className="pointer-events-none absolute inset-0 z-10 h-full w-full overflow-visible"
        >
          <defs>
            <linearGradient id="grc-match-link" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#ff7a18" stopOpacity="0.15" />
              <stop offset="50%" stopColor="#ffb169" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#ff7a18" stopOpacity="0.15" />
            </linearGradient>
          </defs>
          <line
            x1={line.x1}
            y1={line.y1}
            x2={line.x2}
            y2={line.y2}
            stroke="url(#grc-match-link)"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <circle cx={line.x2} cy={line.y2} r="6" fill="#ff7a18" />
        </svg>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        {/* ---- terms ---- */}
        <div className="space-y-2.5">
          <p className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-ink-mute">
            Instrument
          </p>
          {slice.map((p, i) => {
            const done = matched.includes(p.left);
            return (
              <div key={p.left} data-left={i}>
                <DragChip
                  item={p.left}
                  drag={drag}
                  bind={bind}
                  disabled={done}
                  selected={sel === p.left}
                  onClick={() => {
                    if (dragGuard.current) return;
                    pick(p.left);
                  }}
                  ariaLabel={`${p.left} — drag or click to pair it`}
                  className={cx(
                    done && "border-mint-400 bg-mint-100 text-[#066c4e]",
                    hintLeft === p.left && "border-flame-400 bg-flame-100 ring-2 ring-flame-300",
                  )}
                >
                  <span className="flex items-center gap-2">
                    {done && <Check size={15} strokeWidth={3} className="text-[#066c4e]" />}
                    <span className="min-w-0 flex-1">{p.left}</span>
                  </span>
                </DragChip>
              </div>
            );
          })}
        </div>

        {/* ---- descriptions ---- */}
        <div className="space-y-2.5">
          <p className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-ink-mute">
            What it actually is
          </p>
          {rights.map((label, j) => {
            const pair = slice.find((p) => p.right === label)!;
            const done = matched.includes(pair.left);
            const isOver = overIdx === j;
            const isNear = nearIdx === j;
            const armed = !!sel && armedRight === j;
            return (
              <motion.button
                key={label}
                type="button"
                data-right={j}
                data-drop={`right-${j}`}
                disabled={done}
                animate={
                  shake.cls(label) === "shake-b" || shake.cls(label) === "shake-a"
                    ? { x: [0, -7, 7, -5, 0] }
                    : { x: 0 }
                }
                transition={{ duration: 0.34 }}
                onClick={() => {
                  if (dragGuard.current) return;
                  if (!sel) {
                    setArmedRight(j);
                    g.announce("Pick a term on the left first, then drop it here.");
                    playSfx("tap");
                    return;
                  }
                  attempt(label);
                }}
                onPointerEnter={() => setArmedRight(j)}
                onPointerLeave={() => setArmedRight((v) => (v === j ? null : v))}
                className={cx(
                  "w-full rounded-2xl border px-4 py-3 text-left text-[14.5px] leading-relaxed transition-colors",
                  "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-200",
                  done
                    ? "border-mint-400 bg-mint-100 text-[#066c4e]"
                    : shake.cls(label)
                      ? "border-rose-400 bg-rose-100 text-rose-500"
                      : "border-line bg-white hover:border-sky-300 hover:bg-sky-50",
                  hintLeft === pair.left && !done && "border-flame-400 bg-flame-100",
                  isOver && "border-flame-400 bg-flame-50",
                  isNear && "border-flame-300",
                  armed && !done && "border-sky-400 bg-sky-50",
                )}
                style={{
                  transform: isOver ? "scale(1.03)" : undefined,
                  transition: "transform 160ms cubic-bezier(0.2,0.9,0.25,1)",
                }}
              >
                <span className="flex items-start gap-2">
                  <Link2
                    size={14}
                    className={cx(
                      "mt-1 shrink-0",
                      isOver ? "text-flame-500" : done ? "text-[#066c4e]" : "text-ink-mute",
                    )}
                    aria-hidden
                  />
                  {label}
                </span>
                {matched.includes(pair.left) && (
                  <span className="mt-1 block text-[12px] font-bold text-[#066c4e]">
                    Paired with {pair.left}
                  </span>
                )}
              </motion.button>
            );
          })}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between text-[13px] font-semibold text-ink-mute">
        <span className="inline-flex items-center gap-1.5">
          {settled ? (
            <>
              <Check size={14} className="text-mint-500" strokeWidth={3} /> Round cleared
            </>
          ) : (
            <>
              <X size={14} className="text-flame-500" />
              {matched.length}/{slice.length} pairs · drag a card or click both sides
            </>
          )}
        </span>
        {sel && <span className="text-flame-600">Carrying: {sel}</span>}
      </div>
    </div>
  );
};

export default MatchPlay;
