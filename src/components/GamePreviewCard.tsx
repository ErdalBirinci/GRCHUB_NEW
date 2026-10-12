import React from "react";
import { Dices, FlaskConical, Target, Timer } from "lucide-react";
import { Card } from "./ui";
import { GAMES } from "../data/games";
import { cx } from "../lib/cn";

/**
 * Mini-game preview — a tiny, faithful mock of what the drill actually
 * looks like, chosen to match the current level's game `kind`. It reuses
 * the same visual language as the landing arcade strip (dark navy panel,
 * monospace-ish stat line) so the promise on the marketing page matches
 * the product. Purely decorative: no real game state, no interaction
 * beyond the card's hover.
 */
const MOCKS: Record<
  string,
  { label: string; stat: string; statTone: string; body: React.ReactNode }
> = {
  match: {
    label: "Match",
    stat: "+60 XP",
    statTone: "text-mint-400",
    body: (
      <div className="mt-2 space-y-1.5">
        {[
          { l: "ISO 27001", r: "Certifiable standard" },
          { l: "GDPR", r: "EU law on personal data" },
        ].map((p) => (
          <div key={p.l} className="flex items-center gap-1.5">
            <span className="rounded border border-white/10 bg-navy-700 px-1.5 py-0.5 text-[9.5px] font-semibold whitespace-nowrap">
              {p.l}
            </span>
            <span className="h-0.5 flex-1 rounded-full bg-gradient-to-r from-flame-500 to-mint-500" />
            <span className="rounded border border-white/10 bg-navy-700 px-1.5 py-0.5 text-[9.5px] font-semibold whitespace-nowrap">
              {p.r}
            </span>
          </div>
        ))}
      </div>
    ),
  },
  matrix: {
    label: "Matrix",
    stat: "+80 XP",
    statTone: "text-grape-300",
    body: (
      <div className="mt-2 grid grid-cols-5 gap-0.5 w-[84px]">
        {Array.from({ length: 25 }, (_, i) => {
          const heat = ((Math.floor(i / 5) + 1) * ((i % 5) + 1)) / 25;
          return (
            <span
              key={i}
              className={cx("rounded-[3px]", i === 11 && "ring-2 ring-white ring-offset-1 ring-offset-navy-800")}
              style={{ height: 14, background: `rgba(255,122,24,${(0.1 + heat * 0.8).toFixed(2)})` }}
            />
          );
        })}
      </div>
    ),
  },
  blitz: {
    label: "Blitz",
    stat: "0:14 · combo ×3",
    statTone: "text-flame-400",
    body: (
      <div className="mt-2 space-y-1">
        <div className="h-1 rounded-full bg-navy-700 overflow-hidden">
          <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-flame-400 to-flame-600" />
        </div>
        <div className="flex items-center gap-1.5 rounded border border-mint-500/40 bg-mint-500/10 px-1.5 py-1">
          <span className="text-[9.5px] font-semibold text-white">Notify within 72 hours</span>
        </div>
      </div>
    ),
  },
  sort: {
    label: "Sort",
    stat: "+50 XP",
    statTone: "text-sky-300",
    body: (
      <div className="mt-2 flex flex-wrap gap-1">
        {["Governance", "Risk", "Compliance"].map((b, i) => (
          <span
            key={b}
            className={cx(
              "rounded border px-1.5 py-0.5 text-[9.5px] font-semibold",
              i === 0 ? "border-sky-400/50 bg-sky-500/15 text-white" : "border-white/10 bg-navy-700 text-navy-300",
            )}
          >
            {b}
          </span>
        ))}
      </div>
    ),
  },
  sequence: {
    label: "Order",
    stat: "+70 XP",
    statTone: "text-gold-300",
    body: (
      <div className="mt-2 space-y-1">
        {["Scope the programme", "Map obligations", "Test controls"].map((s, i) => (
          <div key={s} className="flex items-center gap-1.5">
            <span className="grid size-3.5 place-items-center rounded-full bg-navy-700 text-[8px] font-bold text-navy-300">
              {i + 1}
            </span>
            <span className="text-[9.5px] font-semibold text-navy-300">{s}</span>
          </div>
        ))}
      </div>
    ),
  },
  spot: {
    label: "Spot",
    stat: "+40 XP",
    statTone: "text-mint-400",
    body: (
      <div className="mt-2 space-y-1">
        <div className="flex items-center gap-1.5 rounded border border-mint-500/40 bg-mint-500/10 px-1.5 py-1">
          <span className="text-[9.5px] font-semibold text-white">Access reviewed quarterly ✓</span>
        </div>
        <div className="flex items-center gap-1.5 rounded border border-white/10 bg-navy-700/60 px-1.5 py-1 opacity-70">
          <span className="text-[9.5px] font-semibold text-navy-300">Shared admin logins</span>
        </div>
      </div>
    ),
  },
  quiz: {
    label: "Quiz",
    stat: "12 questions",
    statTone: "text-sky-300",
    body: (
      <div className="mt-2 space-y-1">
        {[
          { t: "Which instrument is a law?", ok: true },
          { t: "NIST CSF is voluntary…", ok: false },
        ].map((q) => (
          <div
            key={q.t}
            className={cx(
              "flex items-center gap-1.5 rounded border px-1.5 py-1",
              q.ok ? "border-sky-400/50 bg-sky-500/15" : "border-white/10 bg-navy-700/60 opacity-70",
            )}
          >
            <span
              className={cx(
                "grid size-2.5 place-items-center rounded-full",
                q.ok ? "bg-sky-400" : "border border-navy-400",
              )}
            />
            <span
              className={cx("text-[9.5px] font-semibold", q.ok ? "text-white" : "text-navy-300")}
            >
              {q.t}
            </span>
          </div>
        ))}
      </div>
    ),
  },
  lab: {
    label: "Lab",
    stat: "story mission",
    statTone: "text-grape-300",
    body: (
      <div className="mt-2 space-y-1">
        {["Scope the programme", "Draft the scope note"].map((s, i) => (
          <div key={s} className="flex items-center gap-1.5">
            <span className="grid size-3.5 place-items-center rounded-full bg-navy-700 text-[8px] font-bold text-navy-300">
              {i + 1}
            </span>
            <span className="text-[9.5px] font-semibold text-navy-300">{s}</span>
          </div>
        ))}
      </div>
    ),
  },
};

export const GamePreviewCard: React.FC<{
  /** Drives the mock visual. For `kind="game"` the real game's `config.kind`
      is used when available so the preview matches the actual drill. */
  kind: "game" | "quiz" | "lab";
  /** Drill-type caption shown above the title, e.g. "Mini-game". */
  label: string;
  levelId: string;
  title: string;
  summary?: string;
  onClick: () => void;
}> = ({ kind, label, levelId, title, summary, onClick }) => {
  const game = GAMES.find((g) => g.levelId === levelId);
  const mockKind = kind === "game" ? (game?.config.kind ?? "match") : kind;
  const mock = MOCKS[mockKind] ?? MOCKS.match;
  const Icon = mockKind === "quiz" ? Target : mockKind === "lab" ? FlaskConical : Dices;
  /* the small tile under the mock is the drill's own icon, so the lab card
     reads as a lab and the quiz card as a quiz at a glance */
  const TileIcon =
    mockKind === "lab" ? FlaskConical : mockKind === "quiz" ? Target : mockKind === "blitz" ? Timer : Dices;

  return (
    <button onClick={onClick} className="group text-left h-full">
      <Card className="p-0 overflow-hidden h-full transition-transform duration-300 group-hover:-translate-y-1">
        {/* mock panel — same dark language as the landing arcade strip */}
        <div className="relative overflow-hidden bg-navy-900 p-3">
          <div className="absolute inset-0 dotgrid opacity-25" aria-hidden />
          <div className="relative flex items-center justify-between text-[9.5px] font-bold uppercase tracking-[0.12em] text-navy-300">
            <span className="inline-flex items-center gap-1">
              <Icon size={11} className="text-flame-400" />
              {mock.label}
            </span>
            <span className={cx("tabular-nums", mock.statTone)}>{mock.stat}</span>
          </div>
          {mock.body}
        </div>

        <div className="p-3.5">
          <div className="flex items-center gap-2">
            <span
              className={cx(
                "grid size-7 place-items-center rounded-lg text-white",
                mockKind === "lab"
                  ? "bg-gradient-to-br from-grape-400 to-grape-500"
                  : mockKind === "quiz"
                    ? "bg-gradient-to-br from-sky-400 to-sky-500"
                    : "bg-gradient-to-br from-flame-400 to-flame-600",
              )}
            >
              <TileIcon size={14} />
            </span>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wide text-ink-mute">{label}</p>
              <p className="text-[14px] font-bold leading-tight">{title}</p>
            </div>
          </div>
          <p className="mt-1.5 text-[12px] text-ink-mute leading-snug">
            {summary ?? "Drill recall between lessons."}
          </p>
        </div>
      </Card>
    </button>
  );
};
