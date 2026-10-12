import React from "react";
import confetti from "canvas-confetti";
import { motion, AnimatePresence } from "motion/react";
import { Award, Sparkles, Star, TrendingUp, Zap } from "lucide-react";
import type { ActionResult } from "../store/StoreContext";
import { BadgeMedallion, Button } from "./ui";
import { RARITY_GRADIENT } from "../data/badges";
import { XP_RULES } from "../types";
import { playSfx } from "../lib/audio";
import { Mascot } from "./mascot/Mascot";
import "./celebration.css";

const BIG_PALETTE = ["#ff7a18", "#ffb169", "#ffd3ab", "#ffffff", "#7c5cff", "#10b981"];
const SMALL_PALETTE = ["#ff9436", "#ffb169", "#7c5cff", "#10b981", "#2f9bff", "#ffffff"];

const reducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

const fire = (colors: string[], count: number, spread: number, y: number, delay = 0) => {
  const opts = {
    particleCount: count,
    spread,
    origin: { y },
    colors,
    scalar: 1,
    ticks: 220,
    disableForReducedMotion: true,
  };
  if (delay) setTimeout(() => confetti(opts), delay);
  else confetti(opts);
};

/**
 * Celebration — the reward moment after a lesson / quiz / mission / game.
 * A cinematic take-over: darkened stage, glowing medal or rank ring,
 * counting XP ticker, badge reveals, confetti salvos and Sage cheering.
 */
export const Celebration: React.FC<{
  result: ActionResult | null;
  onClose: () => void;
  title?: string;
}> = ({ result, onClose, title }) => {
  const [xpShown, setXpShown] = React.useState(0);

  React.useEffect(() => {
    if (!result) return;
    const hasReward =
      result.earnedBadges.length > 0 || result.levelCompleted !== null || result.xp > 0;
    if (!hasReward) return;

    const palette = result.levelCompleted ? BIG_PALETTE : SMALL_PALETTE;
    if (result.levelCompleted) {
      fire(palette, 110, 90, 0.62);
      fire(palette, 70, 130, 0.35, 260);
      fire(palette, 60, 180, 0.7, 520);
      playSfx("powerup");
    } else {
      fire(palette, 80, 75, 0.6);
      if (result.earnedBadges.length) playSfx("powerup");
    }

    /* XP ticker — count up, or jump straight to the total when motion is off */
    const total = result.xp + result.questBonus;
    if (reducedMotion() || total <= 0) {
      setXpShown(total);
      return;
    }
    const steps = Math.min(24, Math.max(6, Math.round(total / 5)));
    let frame = 0;
    const timer = window.setInterval(() => {
      frame += 1;
      setXpShown(Math.round((total * frame) / steps));
      if (frame >= steps) window.clearInterval(timer);
    }, 32);
    return () => window.clearInterval(timer);
  }, [result]);

  if (!result) return null;
  const big = result.levelCompleted !== null;
  const heading =
    title ??
    (big ? "Level complete!" : result.earnedBadges.length ? "Badge unlocked!" : "Nice work!");
  const totalXp = result.xp + result.questBonus;

  return (
    <AnimatePresence>
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label="Reward summary"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.22 }}
        className="fixed inset-0 z-[60] grid place-items-center p-4 overflow-y-auto"
        style={{ background: "radial-gradient(120% 100% at 50% 0%, rgba(18,48,89,0.96) 0%, rgba(4,13,31,0.97) 75%)" }}
        onClick={onClose}
      >
        {/* light rays + star field */}
        <div className="celebrate-rays" aria-hidden />
        <div className="celebrate-stars" aria-hidden />

        <motion.div
          initial={{ scale: 0.86, opacity: 0, y: 18 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 240, damping: 16 }}
          className="relative w-full max-w-[460px] rounded-[28px] px-6 pt-7 pb-6 text-center text-white border border-white/10 my-8"
          style={{ background: "rgba(11,30,61,0.55)", backdropFilter: "blur(18px)", boxShadow: "0 40px 90px -30px rgba(0,0,0,0.7)" }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* rank ring (level) or medal glow (badge) */}
          <div className="relative mx-auto mb-4" style={{ width: 116, height: 116 }}>
            <div className={big ? "celebrate-ring celebrate-ring--spin" : "celebrate-ring"} aria-hidden />
            {result.levelCompleted ? (
              <div className="absolute inset-0 grid place-items-center">
                <motion.div
                  initial={{ scale: 0.4, rotate: -14 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 260, damping: 12 }}
                >
                  <BadgeMedallion icon="trophy" colors={["#ffd3ab", "#ff7a18"]} size={96} />
                </motion.div>
              </div>
            ) : (
              <div className="absolute inset-0 grid place-items-center">
                {result.earnedBadges[0] ? (
                  <BadgeMedallion
                    icon={result.earnedBadges[0].icon}
                    colors={RARITY_GRADIENT[result.earnedBadges[0].rarity]}
                    size={72}
                  />
                ) : (
                  <motion.span
                    animate={reducedMotion() ? undefined : { scale: [1, 1.12, 1] }}
                    transition={{ duration: 1.6, repeat: Infinity }}
                    className="grid place-items-center size-[74px] rounded-full bg-gradient-to-br from-flame-400 to-flame-600 shadow-[0_16px_34px_-14px_rgba(255,122,24,0.9)]"
                  >
                    <Sparkles className="text-white" size={34} />
                  </motion.span>
                )}
              </div>
            )}
          </div>

          <h3 className="text-[28px] font-bold tracking-[-0.03em]" style={{ textShadow: "0 4px 24px rgba(255,122,24,0.35)" }}>
            {big && <span className="block text-[11px] font-bold uppercase tracking-[0.22em] text-flame-400 mb-1">Level up</span>}
            {heading}
          </h3>
          <p className="text-[14.5px] mt-1.5 text-navy-200">
            {result.levelCompleted
              ? `You reached the rank of ${result.levelCompleted.rank} and unlocked the certificate.`
              : result.earnedBadges.length
                ? `“${result.earnedBadges[0].name}” added to your collection.`
                : "Every session moves you closer to GRC Master."}
          </p>

          {/* Sage cheering you on */}
          <div className="mt-4 flex justify-center">
            <Mascot mood="cheer" size={88} />
          </div>

          {/* XP ticker */}
          <div className="mt-4 flex items-center justify-center gap-2.5 flex-wrap">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-flame-500/25 border border-flame-400/40 px-4 py-2 text-[15px] font-bold text-flame-300">
              <Zap size={16} fill="currentColor" /> +{xpShown} XP
            </span>
            {result.questBonus > 0 && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-mint-500/25 border border-mint-400/40 px-3.5 py-2 text-[13px] font-bold text-mint-400">
                <Star size={13} fill="currentColor" /> Quest +{result.questBonus}
              </span>
            )}
            {result.earnedBadges.length > 1 && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-grape-500/25 border border-grape-400/40 px-3.5 py-2 text-[13px] font-bold text-grape-400">
                <Award size={13} /> {result.earnedBadges.length} badges
              </span>
            )}
          </div>

          {/* badge reveals */}
          {result.earnedBadges.length > 0 && (
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              {result.earnedBadges.map((b, i) => (
                <motion.div
                  key={b.id}
                  initial={{ y: 16, opacity: 0, scale: 0.9 }}
                  animate={{ y: 0, opacity: 1, scale: 1 }}
                  transition={{ delay: 0.14 + i * 0.12, type: "spring", stiffness: 320, damping: 18 }}
                  className="flex flex-col items-center w-24"
                >
                  <BadgeMedallion icon={b.icon} colors={RARITY_GRADIENT[b.rarity]} size={54} />
                  <span className="text-[12px] font-semibold mt-2 text-navy-100">{b.name}</span>
                </motion.div>
              ))}
            </div>
          )}

          {result.levelCompleted && (
            <p className="mt-5 text-[13px] text-navy-200">
              Certificate <span className="text-flame-400 font-semibold">issued</span> — find it in
              Certificates.
            </p>
          )}
          {result.xp === 0 && !result.earnedBadges.length && !big && (
            <p className="mt-4 text-[13px] text-navy-300">
              <TrendingUp size={13} className="inline mr-1" />
              +{XP_RULES.dailyQuest} XP daily quest is waiting for your first activity.
            </p>
          )}

          <Button className="mt-6 w-full" size="lg" onClick={onClose}>
            Keep going
          </Button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
