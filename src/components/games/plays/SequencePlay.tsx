import React from "react";
import { motion } from "motion/react";
import { ArrowDown, ArrowUp, Check, ListOrdered, RotateCcw } from "lucide-react";
import { cx } from "../../../lib/cn";
import { playSfx } from "../../../lib/audio";
import { useGame, useKept } from "../GameEngine";
import { DragChip, DropSlot } from "../DragDropBoard";
import { useDrag } from "../useDrag";
import { useShake } from "../useShake";
import { roundSecondsFor, type RoundPlan } from "../engine";
import type { LifelineKey } from "../engine";

/* ============================================================
   SequencePlay — put the steps in the right order
   ------------------------------------------------------------
   Order of Operations · Response Runway

   Each round deals the next slice of the cycle. Tap a step (or
   drag it) into the tray, then drag placed steps around to
   reorder them — Motion's layout animation does the FLIP, so
   cards glide aside instead of jumping. Earlier rounds stay on
   the board and stay locked, so the whole sequence builds up in
   front of you and the final round is the last stretch of it.
   ============================================================ */

const shuffle = <T,>(arr: T[]): T[] => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

export interface SequencePlayProps {
  round: RoundPlan;
  prompt: string;
  items: string[];
}

export const SequencePlay: React.FC<SequencePlayProps> = ({ round, prompt, items }) => {
  const g = useGame();
  const canonical = items.slice(round.start, round.start + round.size);
  const blockStart = round.start;

  const [pool] = React.useState<string[]>(() => shuffle(canonical));
  const [chosen, setChosen] = React.useState<string[]>([]);
  const [built, setBuilt] = useKept<string[]>("seq-built", []);
  const [banked, setBanked] = useKept<number>("seq-banked", 0);
  const [hintStep, setHintStep] = React.useState<string | null>(null);
  const [assisted, setAssisted] = React.useState(false);
  const [wrongOrder, setWrongOrder] = React.useState(false);
  const shake = useShake();
  const totalForRound = round.start + round.size;

  const slotIds = React.useMemo(
    () => Array.from({ length: built.length + canonical.length }, (_, i) => `slot-${i}`),
    [built.length, canonical.length],
  );

  const settled = chosen.length >= canonical.length;

  React.useEffect(() => {
    g.startTimer(roundSecondsFor(g.kind, round.boss));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const grade = (arrangement: string[]) => {
    const right = arrangement.filter((v, i) => v === canonical[i]).length;
    const correct = banked + right;
    playSfx(right === canonical.length ? "clear" : "wrong");
    if (right === canonical.length) {
      g.announce(`Perfect — every step landed in order.`);
    } else {
      g.announce(`Round complete — ${right} of ${canonical.length} steps in the right place.`);
      setWrongOrder(true);
      shake.fire("tray");
    }
    const nextBuilt = [...built, ...arrangement];
    setBuilt(nextBuilt);
    window.setTimeout(() => g.completeRound(correct, totalForRound), right === canonical.length ? 380 : 700);
  };

  /* time's up: everything still in the pool is a miss */
  React.useEffect(() => {
    if (g.expireTick === 0) return;
    g.registerWrong({ timeout: true });
    g.announce(`Time's up — the remaining steps count as misses.`);
    setWrongOrder(true);
    const t = window.setTimeout(() => grade([...chosen]), 260);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [g.expireTick]);

  const pick = (step: string) => {
    if (settled) return;
    const next = [...chosen, step];
    setChosen(next);
    setHintStep(null);
    setAssisted(false);
    playSfx("tap");
    if (next.length >= canonical.length) {
      grade(next);
    } else {
      g.announce(`${step} placed — ${next.length} of ${canonical.length} in the sequence.`);
    }
  };

  const moveTo = (from: number, to: number) => {
    if (settled || from === to) return;
    const next = [...chosen];
    const [moved] = next.splice(from, 1);
    next.splice(Math.max(0, Math.min(next.length, to)), 0, moved);
    setChosen(next);
    playSfx("tap");
    g.announce(`${moved} moved to position ${Math.max(0, Math.min(next.length, to)) + 1}.`);
  };

  const reorder = (step: string, slotIndex: number) => {
    const from = chosen.indexOf(step);
    if (from < 0) return;
    const local = slotIndex - built.length;
    if (local < 0) return;
    moveTo(from, local);
  };

  /* ---- lifelines ---- */
  const handlerRef = React.useRef<(key: LifelineKey) => boolean>(() => false);
  handlerRef.current = (key) => {
    if (settled) return false;
    if (key === "hint") {
      const nextStep = canonical[chosen.length];
      if (!nextStep) return false;
      setHintStep(nextStep);
      setAssisted(true);
      g.announce(`Hint: “${nextStep}” comes next.`);
      return true;
    }
    if (key === "skip") {
      setAssisted(false);
      g.registerWrong({ silent: true });
      g.announce("Round skipped — the remaining steps count as misses.");
      window.setTimeout(() => grade(chosen), 240);
      return true;
    }
    return false;
  };
  React.useEffect(() => {
    g.setLifelineHandler((key) => handlerRef.current(key));
    return () => g.setLifelineHandler(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* ---- drag: pool → tray, and reorder inside the tray ---- */
  const dragGuard = React.useRef(false);
  const { drag, bind } = useDrag<string>({
    zones: slotIds,
    magnetism: 30,
    onStart: () => playSfx("tap"),
    onDrop: (step, over) => {
      dragGuard.current = true;
      window.setTimeout(() => {
        dragGuard.current = false;
      }, 90);
      if (!over) return;
      const idx = Number(over.replace("slot-", ""));
      if (chosen.includes(step)) reorder(step, idx);
      else if (idx >= built.length + chosen.length) pick(step);
      else pick(step);
    },
  });

  const overSlot = drag?.over ? Number(drag.over.replace("slot-", "")) : null;
  const nearSlot = drag?.near ? Number(drag.near.replace("slot-", "")) : null;
  const draggingStep = drag?.item ?? null;

  const tray = [...built, ...chosen];

  return (
    <div>
      <p className="mb-3 flex items-center gap-2 text-[15.5px] text-ink-soft">
        <ListOrdered size={15} className="text-flame-500" aria-hidden /> {prompt}
      </p>

      {/* ---- the tray ---- */}
      <div
        className={cx(
          "min-h-[104px] rounded-[20px] border-2 border-dashed p-3",
          wrongOrder ? "border-rose-300 bg-rose-100/40" : "border-line bg-navy-50/60",
          shake.cls("tray"),
        )}
      >
        <p className="mb-2 text-[10.5px] font-bold uppercase tracking-[0.16em] text-ink-mute">
          Your sequence · {tray.length}/{items.length}
        </p>
        {tray.length === 0 ? (
          <p className="px-1 py-4 text-[13.5px] text-ink-mute">
            Tap a step below — or drag it up here. Drag placed steps to reorder them.
          </p>
        ) : (
          <ol className="space-y-2">
            {tray.map((step, i) => {
              const locked = i < built.length;
              const live = !locked && chosen.includes(step);
              const isDrag = draggingStep === step && live;
              return (
                <motion.li
                  key={step}
                  layout={!g.reduced}
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  className="relative"
                >
                  {locked ? (
                    <div className="flex items-center gap-3 rounded-xl border border-navy-100 bg-navy-50 px-3.5 py-2.5 text-[14.5px] text-ink-soft">
                      <span className="grid size-6 shrink-0 place-items-center rounded-full bg-navy-200 text-[11.5px] font-bold text-navy-700">
                        {i + 1}
                      </span>
                      <span className="min-w-0 flex-1">{step}</span>
                      <Check size={14} className="shrink-0 text-mint-500" strokeWidth={3} />
                    </div>
                  ) : (
                    <DropSlot
                      id={`slot-${i}`}
                      index={i}
                      over={overSlot === i}
                      near={nearSlot === i}
                      ariaLabel={`Position ${i + 1}: ${step}. Drop another step here to swap.`}
                      className={cx(
                        "cursor-grab",
                        isDrag && "opacity-40",
                        shake.cls("tray") && "border-rose-300",
                        hintStep === step && "border-flame-400 bg-flame-50",
                      )}
                    >
                      <span className="min-w-0 flex-1">{step}</span>
                      <span className="flex shrink-0 gap-1">
                        <button
                          type="button"
                          aria-label={`Move ${step} up`}
                          disabled={i <= built.length}
                          onClick={(e) => {
                            e.stopPropagation();
                            moveTo(i - built.length, i - built.length - 1);
                          }}
                          className="grid size-6 place-items-center rounded-lg border border-line text-ink-mute transition hover:border-flame-300 hover:text-flame-500 disabled:opacity-30"
                        >
                          <ArrowUp size={12} />
                        </button>
                        <button
                          type="button"
                          aria-label={`Move ${step} down`}
                          disabled={i >= tray.length - 1}
                          onClick={(e) => {
                            e.stopPropagation();
                            moveTo(i - built.length, i - built.length + 1);
                          }}
                          className="grid size-6 place-items-center rounded-lg border border-line text-ink-mute transition hover:border-flame-300 hover:text-flame-500 disabled:opacity-30"
                        >
                          <ArrowDown size={12} />
                        </button>
                      </span>
                    </DropSlot>
                  )}
                </motion.li>
              );
            })}
          </ol>
        )}
      </div>

      {/* ---- remaining steps ---- */}
      <div className="mt-3.5">
        <p className="mb-2 text-[10.5px] font-bold uppercase tracking-[0.16em] text-ink-mute">
          Steps to place · {canonical.length - chosen.length} left
        </p>
        <div className="flex flex-wrap gap-2.5">
          {pool
            .filter((p) => !chosen.includes(p))
            .map((step) => (
              <div key={step} className="min-w-[190px] flex-1">
                <DragChip
                  item={step}
                  drag={drag}
                  bind={bind}
                  disabled={settled}
                  onClick={() => {
                    if (dragGuard.current) return;
                    pick(step);
                  }}
                  ariaLabel={`${step} — drag into the sequence or click to append`}
                  className={cx(hintStep === step && "border-flame-400 bg-flame-100 ring-2 ring-flame-300")}
                >
                  {step}
                </DragChip>
              </div>
            ))}
          {canonical.length - chosen.length === 0 && (
            <p className="flex items-center gap-2 text-[14px] font-bold text-mint-500">
              <Check size={15} strokeWidth={3} /> Every step placed
            </p>
          )}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <button
          type="button"
          disabled={chosen.length === 0 || settled}
          onClick={() => {
            setChosen([]);
            playSfx("tap");
            g.announce("Tray cleared for this round — start the stretch again.");
          }}
          className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-ink-mute transition hover:text-flame-600 disabled:opacity-40"
        >
          <RotateCcw size={14} /> Clear this round
        </button>
        <span className="text-[13px] font-bold text-ink-mute">
          {chosen.length}/{canonical.length} placed
          {assisted && <span className="ml-2 text-flame-500">half points</span>}
        </span>
      </div>
    </div>
  );
};

export default SequencePlay;
