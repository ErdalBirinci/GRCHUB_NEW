import React from "react";
import { motion } from "motion/react";
import { Grid3x3, Target } from "lucide-react";
import { cx } from "../../../lib/cn";
import { playSfx } from "../../../lib/audio";
import { useGame, useKept } from "../GameEngine";
import { DragChip } from "../DragDropBoard";
import { useDrag } from "../useDrag";
import { useShake } from "../useShake";
import { roundSecondsFor, type RoundPlan } from "../engine";
import type { LifelineKey } from "../engine";

/* ============================================================
   MatrixPlay — place risks on the 5×5 heat map
   ------------------------------------------------------------
   Heat Seekers

   Each round deals the next risks. Drag the risk card onto the
   cell where its likelihood meets its impact, or just click the
   cell. Cells glow as the card passes over them; a correct
   placement lights the cell and keeps it lit, so by the end the
   board shows the chain of calls you got right.
   ============================================================ */

export interface MatrixPlayProps {
  round: RoundPlan;
  prompt: string;
  risks: { name: string; likelihood: number; impact: number }[];
}

export const MatrixPlay: React.FC<MatrixPlayProps> = ({ round, prompt, risks }) => {
  const g = useGame();
  const [queue] = React.useState(() => risks.slice(round.start, round.start + round.size));
  const [idx, setIdx] = React.useState(0);
  const [placed, setPlaced] = useKept<Record<string, { x: number; y: number }>>(
    "matrix-placed",
    {},
  );
  const [banked, setBanked] = useKept<number>("matrix-banked", 0);
  const [hoverCell, setHoverCell] = React.useState<string | null>(null);
  const [litCells, setLitCells] = React.useState<string[]>([]);
  const [hintCell, setHintCell] = React.useState<string | null>(null);
  const [assisted, setAssisted] = React.useState(false);
  const shake = useShake();
  const totalForRound = round.start + queue.length;

  const current = queue[idx];
  const cellId = (x: number, y: number) => `cell-${x}-${y}`;
  const zoneIds = React.useMemo(
    () => Array.from({ length: 25 }, (_, i) => cellId((i % 5) + 1, 5 - Math.floor(i / 5))),
    [],
  );

  React.useEffect(() => {
    g.startTimer(roundSecondsFor(g.kind, round.boss));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const advance = (nextIdx: number, correctSoFar: number) => {
    if (nextIdx >= queue.length) {
      window.setTimeout(() => g.completeRound(correctSoFar, totalForRound), 620);
    } else {
      window.setTimeout(() => setIdx(nextIdx), 300);
    }
  };

  const place = (x: number, y: number) => {
    if (!current) return;
    const isRight = current.likelihood === x && current.impact === y;
    const nextScore = banked + (isRight ? 1 : 0);
    setPlaced((p) => ({ ...p, [current.name]: { x, y } }));
    setHoverCell(null);
    setHintCell(null);
    if (isRight) {
      setBanked((b) => b + 1);
      setLitCells((c) => [...c, cellId(x, y)]);
      g.registerCorrect({ assisted });
      playSfx("correct");
      g.announce(
        `Correct cell for “${current.name}” — ${nextScore} of ${totalForRound} placed right.`,
      );
    } else {
      g.registerWrong();
      shake.fire(cellId(x, y));
      playSfx("wrong");
      g.announce(
        `Not the right cell for “${current.name}” — ${nextScore} of ${totalForRound} placed right.`,
      );
    }
    setAssisted(false);
    advance(idx + 1, nextScore);
  };

  /* time's up — the risk on the tray counts as a miss */
  React.useEffect(() => {
    if (g.expireTick === 0) return;
    const missed = queue.length - idx;
    g.registerWrong({ timeout: true });
    g.announce(`Time's up — ${missed} risk${missed === 1 ? "" : "s"} left unplaced.`);
    const t = window.setTimeout(() => g.completeRound(banked, totalForRound), 520);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [g.expireTick]);

  /* ---- lifelines ---- */
  const handlerRef = React.useRef<(key: LifelineKey) => boolean>(() => false);
  handlerRef.current = (key) => {
    if (!current) return false;
    if (key === "hint") {
      setHintCell(cellId(current.likelihood, current.impact));
      setAssisted(true);
      g.announce(`Hint: the right cell is lit — likelihood ${current.likelihood}, impact ${current.impact}.`);
      return true;
    }
    return false;
  };
  React.useEffect(() => {
    g.setLifelineHandler((key) => handlerRef.current(key));
    return () => g.setLifelineHandler(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const dragGuard = React.useRef(false);
  const { drag, bind } = useDrag<string>({
    zones: zoneIds,
    magnetism: 22,
    onStart: () => playSfx("tap"),
    onDrop: (step, over) => {
      dragGuard.current = true;
      window.setTimeout(() => {
        dragGuard.current = false;
      }, 90);
      if (!over) return;
      const [, x, y] = over.split("-");
      place(Number(x), Number(y));
    },
  });

  const overCell = drag?.over ?? null;
  const nearCell = drag?.near ?? null;
  const dragging = drag?.item === current?.name;

  const cells: { x: number; y: number }[] = [];
  for (let y = 5; y >= 1; y--) for (let x = 1; x <= 5; x++) cells.push({ x, y });

  const heatTone = (x: number, y: number) => {
    const v = x * y;
    if (v >= 16) return "bg-rose-500/85";
    if (v >= 9) return "bg-flame-500/85";
    if (v >= 4) return "bg-gold-500/70";
    return "bg-mint-400/70";
  };

  return (
    <div>
      <p className="mb-3 flex items-center gap-2 text-[15.5px] text-ink-soft">
        <Grid3x3 size={15} className="text-flame-500" aria-hidden /> {prompt}
      </p>

      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="min-w-[220px] flex-1">
          {current ? (
            <DragChip
              item={current.name}
              drag={drag}
              bind={bind}
              selected={dragging}
              hint={`Likelihood ${current.likelihood} · Impact ${current.impact} — drag me onto the map`}
              ariaLabel={`${current.name} — drag onto the heat map`}
              className="py-3.5"
            >
              {current.name}
            </DragChip>
          ) : (
            <p className="rounded-2xl border border-mint-400 bg-mint-100 px-4 py-3 text-[14.5px] font-bold text-[#066c4e]">
              Board complete — grading the round.
            </p>
          )}
        </div>
        <span className="shrink-0 text-[13px] font-bold text-ink-mute">
          Risk {Math.min(idx + 1, queue.length)}/{queue.length} in this round
        </span>
      </div>

      <div className="grid grid-cols-[auto_1fr] gap-3">
        <div className="flex flex-col justify-between py-1 text-[11px] font-bold text-ink-mute">
          <span>Impact 5</span>
          <span>1</span>
        </div>
        <div className="grid grid-cols-5 gap-1.5">
          {cells.map((c) => {
            const id = cellId(c.x, c.y);
            const who = Object.entries(placed).find(([, v]) => v.x === c.x && v.y === c.y)?.[0];
            const isOver = overCell === id;
            const isNear = nearCell === id;
            const lit = litCells.includes(id);
            const hinted = hintCell === id;
            const hovered = hoverCell === id;
            return (
              <motion.button
                key={id}
                type="button"
                data-drop={id}
                whileTap={{ scale: 0.94 }}
                animate={shake.cls(id) ? { x: [0, -7, 7, -5, 0] } : { x: 0 }}
                transition={{ duration: 0.34 }}
                onClick={() => {
                  if (dragGuard.current) return;
                  if (!current) return;
                  place(c.x, c.y);
                }}
                onPointerEnter={() => setHoverCell(id)}
                onPointerLeave={() => setHoverCell((v) => (v === id ? null : v))}
                aria-label={`Likelihood ${c.x}, impact ${c.y}${who ? ` — ${who}` : ""}`}
                className={cx(
                  "relative aspect-square rounded-lg grid place-items-center text-[10.5px] font-bold text-white transition",
                  heatTone(c.x, c.y),
                  isOver && "cell-live",
                  isNear && "brightness-110",
                  hovered && !isOver && "cell-glow",
                  hinted && "cell-live",
                  lit && "cell-live",
                  who ? "opacity-100" : "hover:brightness-110",
                )}
              >
                {who ? (
                  <span className="text-[9.5px] leading-tight px-0.5">{who}</span>
                ) : isOver ? (
                  <Target size={16} className="drop-shadow" aria-hidden />
                ) : null}
                {who && (
                  <span className="absolute right-0.5 top-0.5 size-1.5 rounded-full bg-white/90" />
                )}
              </motion.button>
            );
          })}
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[12.5px] text-ink-mute">
        <span>Likelihood 1 → 5</span>
        <span className="font-bold text-mint-500">
          {Object.keys(placed).length} placed · {banked} correct so far
        </span>
      </div>

      <div className="mt-2 flex flex-wrap gap-3 text-[11.5px] text-ink-mute">
        {[
          { c: "bg-mint-400", t: "Low" },
          { c: "bg-gold-500", t: "Moderate" },
          { c: "bg-flame-500", t: "High" },
          { c: "bg-rose-500", t: "Critical" },
        ].map((k) => (
          <span key={k.t} className="inline-flex items-center gap-1.5">
            <span className={cx("size-2.5 rounded", k.c)} aria-hidden /> {k.t}
          </span>
        ))}
      </div>
    </div>
  );
};

export default MatrixPlay;
