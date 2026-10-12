import React from "react";
import { Check, LayoutGrid } from "lucide-react";
import { cx } from "../../../lib/cn";
import { playSfx } from "../../../lib/audio";
import { useGame, useKept } from "../GameEngine";
import { DragChip, DropZone } from "../DragDropBoard";
import { useDrag } from "../useDrag";
import { useShake } from "../useShake";
import { roundSecondsFor, type RoundPlan } from "../engine";
import type { LifelineKey } from "../engine";

/* ============================================================
   SortPlay — drop each item into the bucket it belongs to
   ------------------------------------------------------------
   Governance, Risk or Compliance? · Control Triage

   Grab a card off the top rail and drop it on a bucket — the
   bucket swells under the chip and the chip snaps in. Click a
   card then click a bucket works too (and is the keyboard
   path). Every call is graded the moment it is made, and the
   buckets keep what they collected across the whole run.
   ============================================================ */

export interface SortPlayProps {
  round: RoundPlan;
  prompt: string;
  buckets: string[];
  items: { label: string; bucket: string }[];
}

const BUCKET_TONE = [
  { chip: "bg-sky-100 text-[#0d6fc4]", dot: "bg-sky-500" },
  { chip: "bg-grape-100 text-[#5b3ff0]", dot: "bg-grape-500" },
  { chip: "bg-flame-100 text-flame-700", dot: "bg-flame-500" },
  { chip: "bg-gold-100 text-[#9a6700]", dot: "bg-gold-500" },
];

export const SortPlay: React.FC<SortPlayProps> = ({ round, prompt, buckets, items }) => {
  const g = useGame();
  const slice = items.slice(round.start, round.start + round.size);
  const zoneIds = React.useMemo(() => buckets.map((b) => `bucket-${b}`), [buckets]);

  const [assign, setAssign] = useKept<Record<string, string>>("sort-assign", {});
  const [banked, setBanked] = useKept<number>("sort-banked", 0);
  const [selected, setSelected] = React.useState<string | null>(null);
  const [hintBucket, setHintBucket] = React.useState<string | null>(null);
  const [assisted, setAssisted] = React.useState(false);
  const [lit, setLit] = React.useState<string | null>(null);
  const shake = useShake();
  const totalForRound = round.start + slice.length;

  const pending = slice.filter((it) => !assign[it.label]);
  const settled = pending.length === 0;
  const allAssigned = items.filter((it) => assign[it.label]).length;

  React.useEffect(() => {
    g.startTimer(roundSecondsFor(g.kind, round.boss));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* time's up — whatever is still on the rail counts as a miss */
  React.useEffect(() => {
    if (g.expireTick === 0) return;
    const missed = slice.filter((it) => !assign[it.label]).length;
    g.registerWrong({ timeout: true });
    g.announce(`Time's up — ${missed} item${missed === 1 ? "" : "s"} left unsorted.`);
    const t = window.setTimeout(() => g.completeRound(banked, totalForRound), 520);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [g.expireTick]);

  const assignTo = (label: string, bucket: string) => {
    if (assign[label]) return;
    const item = items.find((i) => i.label === label);
    if (!item) return;
    const right = item.bucket === bucket;
    setAssign((a) => ({ ...a, [label]: bucket }));
    setSelected(null);
    setHintBucket(null);

    if (right) {
      g.registerCorrect({ assisted });
      setBanked((b) => b + 1);
      setLit(bucket);
      window.setTimeout(() => setLit(null), 700);
      playSfx("correct");
    } else {
      g.registerWrong();
      shake.fire(label);
      playSfx("wrong");
    }
    setAssisted(false);

    const next = { ...assign, [label]: bucket };
    const placedInRound = slice.filter((it) => next[it.label]).length;
    g.announce(
      right
        ? `Right bucket — ${placedInRound} of ${slice.length} assigned.`
        : `“${label}” doesn't belong in ${bucket} — ${placedInRound} of ${slice.length} assigned.`,
    );

    if (placedInRound >= slice.length) {
      const correct = banked + slice.filter((it) => next[it.label] === it.bucket).length;
      window.setTimeout(() => g.completeRound(correct, totalForRound), 620);
    }
  };

  /* ---- lifelines ---- */
  const handlerRef = React.useRef<(key: LifelineKey) => boolean>(() => false);
  handlerRef.current = (key) => {
    if (settled) return false;
    if (key === "hint") {
      if (pending.length === 0) return false;
      setHintBucket(pending[0].bucket);
      setAssisted(true);
      g.announce(`Hint: this one belongs in ${pending[0].bucket}.`);
      return true;
    }
    if (key === "skip") {
      if (pending.length === 0) return false;
      const lost = pending[0];
      g.registerWrong({ silent: true });
      const next = { ...assign, [lost.label]: "__skipped__" };
      setAssign(next);
      setSelected(null);
      g.announce(`Skipped “${lost.label}” — it counts as a miss.`);
      const placed = slice.filter((it) => next[it.label]).length;
      if (placed >= slice.length) {
        window.setTimeout(() => g.completeRound(banked, totalForRound), 320);
      }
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
    magnetism: 40,
    onStart: (label) => {
      setSelected(label);
      playSfx("tap");
    },
    onDrop: (label, over) => {
      dragGuard.current = true;
      window.setTimeout(() => {
        dragGuard.current = false;
      }, 90);
      if (!over) return;
      assignTo(label, over.replace("bucket-", ""));
    },
  });

  const overZone = drag?.over ?? null;
  const nearZone = drag?.near ?? null;

  return (
    <div>
      <p className="mb-3 flex items-center gap-2 text-[15.5px] text-ink-soft">
        <LayoutGrid size={15} className="text-flame-500" aria-hidden /> {prompt}
      </p>

      {/* ---- the rail of cards to sort ---- */}
      <div className="rounded-[20px] border border-line bg-navy-50/60 p-3">
        <p className="mb-2 text-[10.5px] font-bold uppercase tracking-[0.16em] text-ink-mute">
          To sort · {pending.length} left
        </p>
        {pending.length === 0 ? (
          <p className="flex items-center gap-2 px-1 py-3 text-[14px] font-bold text-mint-500">
            <Check size={15} strokeWidth={3} /> Rail clear — round graded
          </p>
        ) : (
          <div className="flex flex-col gap-2.5">
            {pending.map((it) => (
              <DragChip
                key={it.label}
                item={it.label}
                drag={drag}
                bind={bind}
                selected={selected === it.label}
                className={shake.cls(it.label)}
                onClick={() => {
                  if (dragGuard.current) return;
                  setSelected((s) => (s === it.label ? null : it.label));
                  playSfx("tap");
                  g.announce(`${it.label} selected — now choose its bucket.`);
                }}
                ariaLabel={`${it.label} — drag to a bucket or click to select`}
              >
                {it.label}
              </DragChip>
            ))}
          </div>
        )}
      </div>

      {/* ---- buckets ---- */}
      <div className="mt-3.5 grid gap-3 sm:grid-cols-3">
        {buckets.map((b, bi) => {
          const tone = BUCKET_TONE[bi % BUCKET_TONE.length];
          const held = items.filter((it) => assign[it.label] === b);
          const isOver = overZone === `bucket-${b}`;
          const isNear = nearZone === `bucket-${b}`;
          const armed = !!selected && hintBucket !== b;
          return (
            <DropZone
              key={b}
              id={`bucket-${b}`}
              over={isOver}
              near={isNear}
              armed={armed}
              lit={hintBucket === b || lit === b}
              ariaLabel={`${b} bucket — ${held.length} items`}
              onClick={() => {
                if (!selected) {
                  g.announce("Select a card on the rail first, then drop it here.");
                  return;
                }
                assignTo(selected, b);
              }}
              className={cx(held.length > 0 && "border-solid border-navy-200 bg-white")}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={cx(
                    "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11.5px] font-bold",
                    tone.chip,
                  )}
                >
                  <span className={cx("size-1.5 rounded-full", tone.dot)} aria-hidden />
                  {b}
                </span>
                <span className="text-[12px] font-bold text-ink-mute">{held.length}</span>
              </div>
              <div className="mt-2.5 space-y-1.5">
                {held.length === 0 && (
                  <p className="text-[12.5px] text-ink-mute">Drop cards here</p>
                )}
                {held.map((it) => {
                  const right = it.bucket === b;
                  return (
                    <div
                      key={it.label}
                      className={cx(
                        "gsettle rounded-xl border px-2.5 py-2 text-[12.5px] font-semibold leading-snug",
                        right
                          ? "border-mint-400/70 bg-mint-100 text-[#066c4e]"
                          : "border-rose-300 bg-rose-100 text-[#b0173c]",
                      )}
                    >
                      {it.label}
                    </div>
                  );
                })}
              </div>
            </DropZone>
          );
        })}
      </div>

      <p className="mt-3.5 text-[13px] font-semibold text-ink-mute">
        {allAssigned}/{items.length} sorted in this run · {settled ? "round graded" : "grading as you go"}
      </p>
    </div>
  );
};

export default SortPlay;
