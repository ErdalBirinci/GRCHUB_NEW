import React from "react";
import { Crown, Flame, TriangleAlert } from "lucide-react";
import { cx } from "../../lib/cn";
import { Mascot } from "../mascot/Mascot";
import { bossName } from "./engine";
import type { GameKind } from "../../types";
/* ============================================================
   BossRound — the last round of every game
   ------------------------------------------------------------
   A dark vignette falls over the board, a danger strip pulses
   under the banner, points double and the clock tightens. Sage
   leans in (mood "think") to warn the player before it starts.
   ============================================================ */

/** The atmosphere layer dropped over the play area. */
export const BossVignette: React.FC<{ show: boolean }> = ({ show }) =>
  show ? <div className="boss-vignette" aria-hidden /> : null;

export const BossStrip: React.FC<{ className?: string }> = ({ className }) => (
  <div className={cx("boss-strip", className)} aria-hidden />
);

/** Boss badge shown in the HUD and over the board. */
export const BossBadge: React.FC<{ className?: string }> = ({ className }) => (
  <span
    className={cx(
      "inline-flex items-center gap-1.5 rounded-full border border-grape-400/50 bg-grape-500/25 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-grape-300",
      className,
    )}
  >
    <Crown size={12} strokeWidth={2.8} /> Boss · double points
  </span>
);

/** Full boss intro — banner, danger strip and Sage's warning. */
export const BossIntro: React.FC<{
  kind: GameKind;
  roundLabel: string;
  seconds: number;
  onGo?: () => void;
}> = ({ kind, roundLabel, seconds, onGo }) => (
  <div className="relative grid place-items-center px-6 py-12 text-center">
    <div className="relative w-full max-w-sm">
      <BossStrip className="mb-5" />
      <div className="boss-banner">
        <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-grape-300">
          {roundLabel} · boss round
        </p>
        <h3 className="mt-2 text-[34px] font-bold leading-none tracking-[-0.03em] text-white">
          {bossName(kind)}
        </h3>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-flame-500/25 px-3 py-1.5 text-[13px] font-bold text-flame-300">
            <Flame size={13} fill="currentColor" /> Double points
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-500/25 px-3 py-1.5 text-[13px] font-bold text-rose-300">
            <TriangleAlert size={13} /> {seconds}s clock
          </span>
        </div>
      </div>
      <div className="mt-6 flex justify-center">
        <Mascot
          mood="think"
          size={92}
          message="Last one. Double points — and the clock is faster."
        />
      </div>
      {onGo && (
        <button
          type="button"
          onClick={onGo}
          className="mt-5 rounded-full bg-white px-6 py-2.5 text-[14px] font-bold text-navy-900 transition hover:bg-flame-100"
        >
          I'm ready
        </button>
      )}
      <BossStrip className="mt-5" />
    </div>
  </div>
);

export default BossIntro;

