import React from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowRight,
  Check,
  ChevronDown,
  FileSearch,
  LayoutGrid,
  Lightbulb,
  Link2,
  ListOrdered,
  MessageSquare,
  Send,
  Split,
  X,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Avatar, Button, Card, ProgressBar, textareaCls } from "../ui";
import { Mascot } from "../mascot/Mascot";
import { cx } from "../../lib/cn";
import type { StoryCharacter, StoryScene } from "../../types";
import "../../styles/content-visuals.css";

/* ------------------------------------------------------------
   Scene metadata — kicker chips rendered above every scene
   ------------------------------------------------------------ */

export const SCENE_META: Record<
  StoryScene["kind"],
  { label: string; icon: LucideIcon; chip: string }
> = {
  dialogue: { label: "Story", icon: MessageSquare, chip: "bg-sky-100 text-navy-700" },
  choice: { label: "Decision", icon: Split, chip: "bg-gold-100 text-[#8a5a00]" },
  classify: { label: "Classify", icon: LayoutGrid, chip: "bg-grape-100 text-grape-500" },
  match: { label: "Match", icon: Link2, chip: "bg-mint-100 text-[#066c4e]" },
  order: { label: "Sequence", icon: ListOrdered, chip: "bg-flame-100 text-flame-700" },
  inspect: { label: "Inspection", icon: FileSearch, chip: "bg-navy-100 text-navy-700" },
  report: { label: "Final report", icon: Send, chip: "bg-flame-100 text-flame-700" },
};

/* ------------------------------------------------------------
   Helpers
   ------------------------------------------------------------ */

const shuffle = <T,>(arr: T[]): T[] => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

const countWords = (s: string) => (s.trim() ? s.trim().split(/\s+/).length : 0);

/** Toggle between two identical animation classes to restart the shake. */
const useShake = () => {
  const [shake, setShake] = React.useState<{ key: string; tick: number }>({ key: "", tick: 0 });
  const triggerShake = React.useCallback(
    (key: string) => setShake((s) => ({ key, tick: s.tick + 1 })),
    [],
  );
  const shakeCls = React.useCallback(
    (key: string) => (shake.key === key ? (shake.tick % 2 === 1 ? "shake-a" : "shake-b") : ""),
    [shake],
  );
  return { triggerShake, shakeCls };
};

const PAIR_TONES = [
  "bg-sky-100 border-sky-400",
  "bg-grape-100 border-grape-400",
  "bg-flame-100 border-flame-400",
  "bg-gold-100 border-gold-500",
  "bg-mint-100 border-mint-400",
];

/* ------------------------------------------------------------
   Reduced-motion + typewriter helpers
   ------------------------------------------------------------ */

const useReducedMotion = (): boolean => {
  const [reduced, setReduced] = React.useState(
    () =>
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  React.useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);
  return reduced;
};

/**
 * Per-line reveal for dialogue: characters stream in fast (~95 chars/s)
 * and the caller can finish the line instantly. Reduced motion shows
 * the whole line straight away.
 */
const useTypewriter = (text: string) => {
  const reduced = useReducedMotion();
  const [count, setCount] = React.useState(() => (reduced ? text.length : 0));

  const finish = React.useCallback(() => setCount(text.length), [text.length]);

  React.useEffect(() => {
    if (reduced) {
      setCount(text.length);
      return;
    }
    setCount(0);
    let raf = 0;
    let start = 0;
    const speed = 95; // characters per second
    const step = (now: number) => {
      if (!start) start = now;
      const t = (now - start) / 1000;
      const n = Math.min(text.length, Math.floor(t * speed));
      setCount(n);
      if (t * speed < text.length) raf = window.requestAnimationFrame(step);
    };
    raf = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(raf);
  }, [text, reduced]);

  return { shown: text.slice(0, count), done: count >= text.length, finish };
};

/** CSS-only sparkles scattered around a burst point (no new deps). */
const SPARKLE_SPOTS = [
  { left: "4%", top: "-14px", delay: "0ms", size: 15 },
  { left: "78%", top: "-20px", delay: "70ms", size: 12 },
  { left: "-2%", top: "58%", delay: "140ms", size: 10 },
  { left: "86%", top: "64%", delay: "90ms", size: 13 },
];

const SparkleBurst: React.FC<{ active: boolean }> = ({ active }) => {
  if (!active) return null;
  return (
    <span aria-hidden className="absolute inset-0 pointer-events-none overflow-visible">
      {SPARKLE_SPOTS.map((s, i) => (
        <span
          key={i}
          className="cv-sparkle"
          style={{
            left: s.left,
            top: s.top,
            width: s.size,
            height: s.size,
            animationDelay: s.delay,
          }}
        />
      ))}
    </span>
  );
};

/* ------------------------------------------------------------
   Shared scene chrome
   ------------------------------------------------------------ */

type SceneHandlers = {
  solved: boolean;
  onSolve: () => void;
  onMistake: () => void;
  onReport: (text: string) => void;
};

type DialogueScene = Extract<StoryScene, { kind: "dialogue" }>;
type ChoiceScene = Extract<StoryScene, { kind: "choice" }>;
type ClassifyScene = Extract<StoryScene, { kind: "classify" }>;
type MatchScene = Extract<StoryScene, { kind: "match" }>;
type OrderScene = Extract<StoryScene, { kind: "order" }>;
type InspectScene = Extract<StoryScene, { kind: "inspect" }>;
type ReportScene = Extract<StoryScene, { kind: "report" }>;

const SceneHead: React.FC<{
  kind: StoryScene["kind"];
  title?: string;
  character?: StoryCharacter;
  solved?: boolean;
}> = ({ kind, title, character, solved = false }) => {
  const meta = SCENE_META[kind];
  const Icon = meta.icon;
  return (
    <div className="flex items-start justify-between gap-3 mb-4">
      <div className="min-w-0">
        <span
          className={cx(
            "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em]",
            meta.chip,
          )}
        >
          <Icon size={12} /> {meta.label}
        </span>
        {title && <h3 className="text-[19px] font-bold mt-2.5 leading-tight">{title}</h3>}
      </div>
      <div className="flex items-center gap-2.5 shrink-0">
        {character && (
          <>
            <div className="text-right">
              <span className={cx("cv-nameplate", solved && "cv-nameplate--solved")}>
                {character.name}
              </span>
              <p className="text-[11.5px] text-ink-mute leading-tight mt-1">{character.role}</p>
            </div>
            <Avatar name={character.name} color={character.color} size={38} />
          </>
        )}
        {solved && (
          <span className="hidden sm:block" title="Scene cleared">
            <Mascot mood="cheer" size={42} />
          </span>
        )}
      </div>
    </div>
  );
};

const ClearedNote: React.FC<{ text?: string }> = ({ text }) => (
  <motion.div
    initial={{ opacity: 0, y: 6 }}
    animate={{ opacity: 1, y: 0 }}
    className="mt-4 rounded-xl bg-mint-100 px-4 py-3 text-[13.5px] font-semibold text-[#066c4e] flex items-start gap-2"
  >
    <Check size={16} className="shrink-0 mt-0.5" strokeWidth={3} />
    <span>{text}</span>
  </motion.div>
);

const OopsNote: React.FC<{ text: string }> = ({ text }) => (
  <motion.div
    initial={{ opacity: 0, y: 6 }}
    animate={{ opacity: 1, y: 0 }}
    className="mt-4 rounded-xl bg-rose-100 px-4 py-3 text-[13.5px] font-semibold text-[#b0173c] flex items-start gap-2"
  >
    <X size={16} className="shrink-0 mt-0.5" strokeWidth={3} />
    <span>{text}</span>
  </motion.div>
);

const HintLine: React.FC<{ hint: string }> = ({ hint }) => (
  <p className="mt-3 inline-flex items-start gap-1.5 text-[13px] text-navy-500 font-medium">
    <Lightbulb size={14} className="shrink-0 mt-0.5 text-gold-500" />
    <span>{hint}</span>
  </p>
);

/* ------------------------------------------------------------
   Dialogue — advance the conversation line by line
   ------------------------------------------------------------ */

const DialogueView: React.FC<
  { scene: DialogueScene; character?: StoryCharacter } & SceneHandlers
> = ({ scene, character, solved, onSolve }) => {
  const [line, setLine] = React.useState(0);
  const last = line >= scene.lines.length - 1;
  const { shown, done, finish } = useTypewriter(scene.lines[line]);

  React.useEffect(() => {
    if (last && !solved) onSolve();
  }, [last, solved, onSolve]);

  return (
    <Card className="p-5 sm:p-6">
      <SceneHead kind="dialogue" character={character} solved={solved} />
      <button
        type="button"
        onClick={finish}
        aria-label={done ? undefined : "Reveal this line instantly"}
        className={cx(
          "w-full rounded-3xl rounded-tl-lg border px-5 py-6 min-h-[112px] flex items-center text-left transition",
          "bg-navy-50 border-navy-100 hover:border-flame-300 focus-visible:border-flame-400",
        )}
      >
        <span className="text-[16.5px] leading-relaxed text-navy-800 font-medium">
          {shown}
          {!done && <span className="cv-caret" aria-hidden />}
        </span>
      </button>
      <div className="mt-4 flex items-center justify-between">
        <span className="text-[12px] font-semibold text-ink-mute">
          {line + 1} / {scene.lines.length}
        </span>
        {!last ? (
          <Button onClick={() => setLine((l) => l + 1)}>
            Next <ArrowRight size={15} />
          </Button>
        ) : (
          <span className="inline-flex items-center gap-1.5 text-[13px] font-bold text-mint-500">
            <Check size={15} strokeWidth={3} /> Scene cleared
          </span>
        )}
      </div>
    </Card>
  );
};

/* ------------------------------------------------------------
   Choice — pick the right action
   ------------------------------------------------------------ */

const ChoiceView: React.FC<{ scene: ChoiceScene; character?: StoryCharacter } & SceneHandlers> = ({
  scene,
  character,
  solved,
  onSolve,
  onMistake,
}) => {
  const [wrong, setWrong] = React.useState<number[]>([]);
  const [picked, setPicked] = React.useState<number | null>(null);
  const [note, setNote] = React.useState<string | null>(null);
  const { triggerShake, shakeCls } = useShake();

  const pick = (i: number) => {
    if (solved || wrong.includes(i)) return;
    if (i === scene.answer) {
      setPicked(i);
      setNote(null);
      onSolve();
    } else {
      setWrong((w) => [...w, i]);
      setNote(scene.oops);
      triggerShake(`opt-${i}`);
      onMistake();
    }
  };

  return (
    <Card className="p-5 sm:p-6">
      <SceneHead kind="choice" character={character} solved={solved} />
      <p className="text-[15.5px] text-ink-soft leading-relaxed">{scene.prompt}</p>

      <div className="mt-4 space-y-2.5">
        {scene.options.map((opt, i) => {
          const chosen = picked === i;
          const isWrong = wrong.includes(i);
          const disabled = solved || isWrong;
          return (
            <button
              key={i}
              onClick={() => pick(i)}
              disabled={disabled}
              className={cx(
                "cv-choice relative w-full text-left flex items-start gap-3 rounded-2xl border px-4 py-3.5",
                shakeCls(`opt-${i}`),
                chosen
                  ? "cv-choice--correct border-mint-400 bg-mint-100/70 text-[#066c4e] font-semibold"
                  : isWrong
                    ? "cv-choice--wrong border-rose-500/50 bg-rose-100/70 opacity-75"
                    : "border-navy-100 bg-white hover:border-flame-300 hover:bg-flame-50",
              )}
            >
              {chosen && <SparkleBurst active />}
              <span
                className={cx(
                  "grid place-items-center size-6 rounded-full text-[12px] font-bold shrink-0 mt-0.5",
                  chosen
                    ? "bg-mint-500 text-white"
                    : isWrong
                      ? "bg-rose-500 text-white"
                      : "bg-navy-100 text-navy-600",
                )}
              >
                {chosen ? (
                  <Check size={13} strokeWidth={3} />
                ) : isWrong ? (
                  <X size={13} strokeWidth={3} />
                ) : (
                  String.fromCharCode(65 + i)
                )}
              </span>
              <span className="text-[14.5px] leading-snug font-medium text-ink">{opt}</span>
            </button>
          );
        })}
      </div>

      {solved && picked !== null && <ClearedNote text={scene.praise} />}
      {!solved && note && <OopsNote text={note} />}
    </Card>
  );
};

/* ------------------------------------------------------------
   Classify — sort chips into the right buckets
   ------------------------------------------------------------ */

const ClassifyView: React.FC<{ scene: ClassifyScene; character?: StoryCharacter } & SceneHandlers> =
  ({ scene, character, solved, onSolve, onMistake }) => {
    const [sel, setSel] = React.useState<number | null>(null);
    const [placed, setPlaced] = React.useState<Record<number, number>>({});
    const [note, setNote] = React.useState<string | null>(null);
    const { triggerShake, shakeCls } = useShake();

    const remaining = scene.items.map((_, i) => i).filter((i) => placed[i] === undefined);
    const total = scene.items.length;

    React.useEffect(() => {
      if (!solved && Object.keys(placed).length === total && total > 0) onSolve();
    }, [placed, solved, total, onSolve]);

    const place = (bucket: number) => {
      if (solved || sel === null) return;
      const item = scene.items[sel];
      if (item.bucket === bucket) {
        setPlaced((p) => ({ ...p, [sel!]: bucket }));
        setSel(null);
        setNote(null);
      } else {
        triggerShake(`bucket-${bucket}`);
        setNote(item.hint);
        onMistake();
      }
    };

    const unplace = (itemIdx: number) => {
      if (solved) return;
      setPlaced((p) => {
        const next = { ...p };
        delete next[itemIdx];
        return next;
      });
      setNote(null);
    };

    const cols =
      scene.buckets.length === 2 ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1 sm:grid-cols-3";

    return (
      <Card className="p-5 sm:p-6">
        <SceneHead kind="classify" title={scene.title} character={character} solved={solved} />
        <p className="text-[14.5px] text-ink-soft leading-relaxed">{scene.prompt}</p>

        {/* tray */}
        <div className="mt-4 rounded-2xl bg-navy-50 border border-navy-100 p-3.5">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-navy-500 mb-2.5">
            Items · {remaining.length} left to sort
          </p>
          <div className="flex flex-wrap gap-2 min-h-[38px]">
            {remaining.map((i) => (
              <button
                key={i}
                onClick={() => setSel((s) => (s === i ? null : i))}
                disabled={solved}
                data-picked={sel === i}
                className={cx(
                  "cv-scene-chip rounded-full border px-3.5 py-1.5 text-[13px] font-semibold",
                  sel === i
                    ? "border-flame-400 bg-white text-flame-700"
                    : "border-navy-200 bg-white text-ink hover:border-flame-300",
                )}
              >
                {scene.items[i].text}
              </button>
            ))}
            {remaining.length === 0 && (
              <p className="text-[13px] text-ink-mute py-1.5">Everything is sorted.</p>
            )}
          </div>
        </div>

        {/* buckets */}
        <div className={cx("grid gap-3 mt-3", cols)}>
          {scene.buckets.map((bucket, bi) => {
            const mine = Object.entries(placed)
              .filter(([, b]) => b === bi)
              .map(([idx]) => Number(idx));
            return (
              <div
                key={bucket}
                onClick={() => place(bi)}
                data-armed={sel !== null && !solved}
                className={cx(
                  "cv-bucket rounded-2xl border-2 border-dashed p-3 min-h-[124px] cursor-pointer",
                  shakeCls(`bucket-${bi}`),
                  sel !== null && !solved
                    ? "border-grape-400 bg-grape-100/40"
                    : "border-navy-100 bg-white",
                )}
              >
                <div className="flex items-center justify-between mb-2.5">
                  <span className="text-[12.5px] font-bold text-navy-700">{bucket}</span>
                  <span className="text-[11px] font-bold text-ink-mute">{mine.length}</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {mine.map((idx) => (
                    <button
                      key={idx}
                      onClick={(e) => {
                        e.stopPropagation();
                        unplace(idx);
                      }}
                      disabled={solved}
                      className={cx(
                        "cv-placed cv-scene-chip inline-flex items-center gap-1 rounded-full border bg-white px-2.5 py-1 text-[12px] font-semibold",
                        solved ? "border-mint-400 text-[#066c4e]" : "border-navy-200 hover:border-flame-300",
                      )}
                    >
                      {solved && <Check size={11} strokeWidth={3} />}
                      {scene.items[idx].text}
                    </button>
                  ))}
                  {mine.length === 0 && (
                    <span className="text-[12px] text-ink-mute">Tap an item, then a bucket</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {solved ? (
          <ClearedNote text="Every item landed in the right place." />
        ) : (
          note && <OopsNote text={note} />
        )}
      </Card>
    );
  };

/* ------------------------------------------------------------
   Match — link the left column to the right column
   ------------------------------------------------------------ */

const MatchView: React.FC<{ scene: MatchScene; character?: StoryCharacter } & SceneHandlers> = ({
  scene,
  character,
  solved,
  onSolve,
  onMistake,
}) => {
  const rOrder = React.useMemo(() => shuffle(scene.right.map((_, i) => i)), [scene.id]);
  const [selL, setSelL] = React.useState<number | null>(null);
  const [selR, setSelR] = React.useState<number | null>(null);
  const [matched, setMatched] = React.useState<number[]>([]);
  const [wrongPair, setWrongPair] = React.useState<string | null>(null);
  const [note, setNote] = React.useState<string | null>(null);
  const { triggerShake, shakeCls } = useShake();

  React.useEffect(() => {
    if (selL === null || selR === null || solved) return;
    if (scene.pairs[selL] === selR) {
      const next = [...matched, selL];
      setMatched(next);
      setSelL(null);
      setSelR(null);
      setNote(null);
      if (next.length === scene.left.length) onSolve();
    } else {
      setWrongPair(`w-${selL}-${selR}`);
      setNote(scene.hint);
      triggerShake(`w-${selL}-${selR}`);
      setSelL(null);
      setSelR(null);
      onMistake();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selL, selR]);

  const matchedR = new Set(matched.map((i) => scene.pairs[i]));

  return (
    <Card className="p-5 sm:p-6">
      <SceneHead kind="match" title={scene.title} character={character} solved={solved} />
      <p className="text-[14.5px] text-ink-soft leading-relaxed">{scene.prompt}</p>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="space-y-2.5">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-navy-500">
            {scene.left.length} entries
          </p>
          {scene.left.map((l, i) => {
            const done = matched.includes(i);
            const tone = PAIR_TONES[i % PAIR_TONES.length];
            return (
              <button
                key={i}
                onClick={() => !solved && !done && setSelL(selL === i ? null : i)}
                disabled={solved || done}
                className={cx(
                  "cv-scene-chip w-full text-left rounded-xl border px-3 py-2.5 text-[13.5px] font-semibold",
                  wrongPair !== null && Number(wrongPair.split("-")[1]) === i
                    ? shakeCls(wrongPair)
                    : "",
                  done
                    ? tone
                    : selL === i
                      ? "border-flame-400 bg-white"
                      : "border-navy-100 bg-white hover:border-flame-300",
                )}
              >
                {l}
              </button>
            );
          })}
        </div>
        <div className="space-y-2.5">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-navy-500">
            {scene.right.length} matches
          </p>
          {rOrder.map((r) => {
            const done = matchedR.has(r);
            const doneIdx = matched.find((i) => scene.pairs[i] === r);
            const tone = doneIdx !== undefined ? PAIR_TONES[doneIdx % PAIR_TONES.length] : "";
            return (
              <button
                key={r}
                onClick={() => !solved && !done && setSelR(selR === r ? null : r)}
                disabled={solved || done}
                className={cx(
                  "cv-scene-chip w-full text-left rounded-xl border px-3 py-2.5 text-[13.5px] font-semibold",
                  wrongPair !== null && Number(wrongPair.split("-")[2]) === r
                    ? shakeCls(wrongPair)
                    : "",
                  done
                    ? tone
                    : selR === r
                      ? "border-flame-400 bg-white"
                      : "border-navy-100 bg-white hover:border-flame-300",
                )}
              >
                {scene.right[r]}
              </button>
            );
          })}
        </div>
      </div>

      {solved ? (
        <ClearedNote text="All pairs linked correctly." />
      ) : (
        <>
          {note && <OopsNote text={note} />}
          {!note && <HintLine hint={scene.hint} />}
        </>
      )}
    </Card>
  );
};

/* ------------------------------------------------------------
   Order — click items into the correct sequence
   ------------------------------------------------------------ */

const OrderView: React.FC<{ scene: OrderScene; character?: StoryCharacter } & SceneHandlers> = ({
  scene,
  character,
  solved,
  onSolve,
  onMistake,
}) => {
  const poolOrder = React.useMemo(() => shuffle(scene.items.map((_, i) => i)), [scene.id]);
  const [seq, setSeq] = React.useState<number[]>([]);
  const [note, setNote] = React.useState<string | null>(null);
  const [wrongNow, setWrongNow] = React.useState(false);
  const { triggerShake, shakeCls } = useShake();

  React.useEffect(() => {
    if (solved || seq.length !== scene.items.length) return;
    const ok = seq.every((v, i) => v === i);
    if (ok) {
      onSolve();
      return;
    }
    setWrongNow(true);
    setNote(scene.hint);
    triggerShake("seq");
    onMistake();
    const t = window.setTimeout(() => {
      setSeq([]);
      setWrongNow(false);
      setNote(null);
    }, 1500);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seq]);

  const pool = poolOrder.filter((i) => !seq.includes(i));

  return (
    <Card className="p-5 sm:p-6">
      <SceneHead kind="order" title={scene.title} character={character} solved={solved} />
      <p className="text-[14.5px] text-ink-soft leading-relaxed">{scene.prompt}</p>

      {/* sequence so far */}
      <div className={cx("mt-4 rounded-2xl bg-navy-50 border border-navy-100 p-3.5", shakeCls("seq"))}>
        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-navy-500 mb-2.5">
          Your sequence
        </p>
        <div className="space-y-1.5 min-h-[44px]">
          {seq.length === 0 && (
            <p className="text-[13px] text-ink-mute py-1.5">
              Click the items below in the order they should happen.
            </p>
          )}
          {seq.map((itemIdx, pos) => (
            <button
              key={itemIdx}
              onClick={() => !solved && setSeq((s) => s.filter((x) => x !== itemIdx))}
              disabled={solved}
              className={cx(
                "cv-placed cv-scene-chip w-full flex items-center gap-3 rounded-xl border bg-white px-3 py-2 text-left",
                wrongNow ? "border-rose-500/60" : "border-navy-100 hover:border-flame-300",
              )}
            >
              <span
                className={cx(
                  "grid place-items-center size-6 rounded-full text-[12px] font-bold shrink-0",
                  wrongNow ? "bg-rose-500 text-white" : "bg-flame-500 text-white",
                )}
              >
                {pos + 1}
              </span>
              <span className="text-[13.5px] font-medium text-ink">{scene.items[itemIdx]}</span>
            </button>
          ))}
        </div>
      </div>

      {/* pool */}
      <div className="mt-3 flex flex-wrap gap-2">
        {pool.map((i) => (
          <motion.button
            key={i}
            layout
            onClick={() => !solved && setSeq((s) => [...s, i])}
            disabled={solved}
            className="cv-scene-chip rounded-full border border-navy-200 bg-white px-3.5 py-1.5 text-[13px] font-semibold hover:border-flame-300 hover:bg-flame-50"
          >
            {scene.items[i]}
          </motion.button>
        ))}
        {pool.length === 0 && !solved && (
          <p className="text-[13px] text-ink-mute">Checking your sequence…</p>
        )}
      </div>

      {solved ? (
        <ClearedNote text="Sequence confirmed — the order holds." />
      ) : (
        note && <OopsNote text={note} />
      )}
    </Card>
  );
};

/* ------------------------------------------------------------
   Inspect — find the flawed lines in a document
   ------------------------------------------------------------ */

const InspectView: React.FC<{ scene: InspectScene; character?: StoryCharacter } & SceneHandlers> =
  ({ scene, character, solved, onSolve, onMistake }) => {
    const [found, setFound] = React.useState<number[]>([]);
    const [note, setNote] = React.useState<string | null>(null);
    const { triggerShake, shakeCls } = useShake();

    const issues = scene.lines
      .map((l, i) => (l.issue !== undefined ? i : -1))
      .filter((i) => i >= 0);

    React.useEffect(() => {
      if (!solved && issues.length > 0 && found.length === issues.length) onSolve();
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [found]);

    const scan = (i: number) => {
      if (solved || found.includes(i)) return;
      if (scene.lines[i].issue !== undefined) {
        setFound((f) => [...f, i]);
        setNote(null);
      } else {
        triggerShake(`line-${i}`);
        setNote("That line is clean — keep scanning.");
        onMistake();
      }
    };

    const file = `${scene.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}.pdf`;

    return (
      <Card className="p-5 sm:p-6">
        <SceneHead kind="inspect" title={scene.title} character={character} solved={solved} />
        <p className="text-[14.5px] text-ink-soft leading-relaxed">{scene.prompt}</p>

        <div className="mt-4 rounded-2xl border border-navy-100 bg-white overflow-hidden shadow-card">
          <div className="flex items-center gap-2 px-4 py-2.5 bg-navy-50 border-b border-navy-100">
            <span className="flex gap-1.5" aria-hidden>
              <span className="size-2.5 rounded-full bg-rose-500" />
              <span className="size-2.5 rounded-full bg-gold-500" />
              <span className="size-2.5 rounded-full bg-mint-500" />
            </span>
            <p className="text-[12px] font-semibold text-ink-mute truncate">{file}</p>
            <span className="ml-auto text-[11.5px] font-bold text-navy-600 shrink-0">
              {found.length}/{issues.length} issues
            </span>
          </div>
          <div className="divide-y divide-[#e4eaf3]">
            {scene.lines.map((l, i) => {
              const isFound = found.includes(i);
              return (
                <button
                  key={i}
                  onClick={() => scan(i)}
                  disabled={solved || isFound}
                  className={cx(
                    "cv-scene-line w-full text-left flex gap-3 px-4 py-3",
                    shakeCls(`line-${i}`),
                    isFound ? "bg-mint-100/50" : "hover:bg-navy-50",
                  )}
                >
                  <span className="text-[11.5px] font-mono text-ink-mute pt-1 shrink-0 w-5 text-right">
                    {i + 1}
                  </span>
                  <span className="flex-1 min-w-0">
                    <span
                      className={cx(
                        "block text-[13.5px] leading-relaxed",
                        isFound ? "text-[#066c4e] font-medium" : "text-ink-soft",
                      )}
                    >
                      {l.text}
                    </span>
                    {isFound && (
                      <motion.span
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-1.5 inline-flex items-start gap-1.5 text-[12.5px] font-semibold text-[#066c4e]"
                      >
                        <Check size={13} className="shrink-0 mt-0.5" strokeWidth={3} />
                        {l.issue}
                      </motion.span>
                    )}
                  </span>
                  {isFound && (
                    <span className="grid place-items-center size-6 rounded-full bg-mint-500 text-white shrink-0 self-center">
                      <Check size={13} strokeWidth={3} />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {solved ? (
          <ClearedNote text="Every flaw logged — the document is cleaned up." />
        ) : (
          note && <OopsNote text={note} />
        )}
      </Card>
    );
  };

/* ------------------------------------------------------------
   Report — final written deliverable, submits the mission
   ------------------------------------------------------------ */

const ReportView: React.FC<{ scene: ReportScene } & SceneHandlers> = ({ scene, onReport }) => {
  const [text, setText] = React.useState("");
  const [hintOpen, setHintOpen] = React.useState(false);
  const count = countWords(text);
  const ok = count >= scene.minWords;

  return (
    <Card className="p-5 sm:p-6">
      <SceneHead kind="report" title={scene.title} />
      <p className="text-[14.5px] text-ink-soft leading-relaxed">{scene.prompt}</p>

      <div className="mt-4 cv-terminal p-4">
        <span className="cv-terminal__scan" aria-hidden />
        <div className="relative">
          <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-flame-400 mb-1.5">
            Your deliverable
          </p>
          <p className="text-[14.5px] leading-relaxed text-navy-100">{scene.brief}</p>
        </div>
      </div>

      <textarea
        className={cx(textareaCls, "mt-4", ok && "border-mint-400/70")}
        rows={6}
        placeholder={scene.placeholder}
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <div className="mt-2">
        <div className="flex justify-between text-[12.5px] mb-1">
          <span className="text-ink-mute">Aim for {scene.minWords}+ words</span>
          <span className={ok ? "font-bold text-mint-500" : "text-ink-mute"}>{count} words</span>
        </div>
        <ProgressBar
          value={Math.min(100, (count / Math.max(1, scene.minWords)) * 100)}
          tone={ok ? "mint" : "flame"}
          size="sm"
        />
      </div>

      <div className="mt-3 flex items-center justify-between gap-3">
        <button
          onClick={() => setHintOpen((h) => !h)}
          className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-navy-500 hover:text-flame-600 transition"
        >
          <Lightbulb size={14} /> Hint
          <ChevronDown
            size={13}
            className={cx("transition-transform", hintOpen && "rotate-180")}
          />
        </button>
        <span className="text-[12.5px] text-ink-mute">
          Transmitting completes the mission
        </span>
      </div>

      {hintOpen && (
        <motion.p
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="mt-2 rounded-xl bg-navy-50 px-3.5 py-2.5 text-[13.5px] text-navy-600 overflow-hidden"
        >
          💡 {scene.hint}
        </motion.p>
      )}

      <Button size="lg" className="w-full mt-4" disabled={!ok} onClick={() => onReport(text)}>
        <Send size={16} /> Transmit mission report
      </Button>
    </Card>
  );
};

/* ------------------------------------------------------------
   Dispatcher
   ------------------------------------------------------------ */

export const SceneView: React.FC<
  { scene: StoryScene; characters: StoryCharacter[] } & SceneHandlers
> = ({ scene, characters, ...handlers }) => {
  const character =
    "speakerId" in scene && scene.speakerId
      ? characters.find((c) => c.id === scene.speakerId)
      : undefined;

  switch (scene.kind) {
    case "dialogue":
      return <DialogueView scene={scene} character={character} {...handlers} />;
    case "choice":
      return <ChoiceView scene={scene} character={character} {...handlers} />;
    case "classify":
      return <ClassifyView scene={scene} character={character} {...handlers} />;
    case "match":
      return <MatchView scene={scene} character={character} {...handlers} />;
    case "order":
      return <OrderView scene={scene} character={character} {...handlers} />;
    case "inspect":
      return <InspectView scene={scene} character={character} {...handlers} />;
    case "report":
      return <ReportView scene={scene} {...handlers} />;
    default:
      return null;
  }
};
