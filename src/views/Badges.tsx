import React from "react";
import { motion } from "motion/react";
import { Award, Info, Lock } from "lucide-react";
import { useStore } from "../store/StoreContext";
import { BADGES, RARITY_GRADIENT, RARITY_LABEL } from "../data/badges";
import { Card, Pill, BadgeMedallion, Modal, Button } from "../components/ui";
import type { Badge, Rarity } from "../types";
import { cx } from "../lib/cn";
import "../styles/content-visuals.css";

const RARITY_ORDER: Rarity[] = ["common", "rare", "epic", "legendary"];

/** Aura colour per rarity — drives the hover glow on shelf tiles. */
const RARITY_AURA: Record<Rarity, string> = {
  common: "#86a7d0",
  rare: "#2f9bff",
  epic: "#7c5cff",
  legendary: "#ff7a18",
};

export const Badges: React.FC = () => {
  const { user } = useStore();
  const [filter, setFilter] = React.useState<Rarity | "all" | "locked">("all");
  const [open, setOpen] = React.useState<Badge | null>(null);

  if (!user) return null;
  const owned = new Set(user.progress.badges);

  const visible = BADGES.filter((b) =>
    filter === "all"
      ? true
      : filter === "locked"
        ? !owned.has(b.id)
        : b.rarity === filter,
  );

  return (
    <div className="stagger">
      <div className="mb-6">
        <p className="text-[13px] font-semibold text-flame-600">Collection</p>
        <h1 className="text-[30px] font-bold tracking-[-0.03em] leading-tight mt-0.5">
          Badge shelf
        </h1>
        <p className="text-[15px] text-ink-soft mt-1.5">
          {owned.size} of {BADGES.length} collected — six ranks, six achievements, four rarity
          tiers.
        </p>
      </div>

      {/* filters */}
      <div className="flex flex-wrap gap-2 mb-5">
        {(["all", ...RARITY_ORDER, "locked"] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={cx(
              "rounded-full px-4 h-9 text-[13.5px] font-semibold border transition",
              filter === f
                ? "bg-navy-800 text-white border-navy-800"
                : "bg-white text-ink-soft border-line hover:border-navy-300",
            )}
          >
            {f === "all"
              ? `All (${BADGES.length})`
              : f === "locked"
                ? "Locked"
                : `${RARITY_LABEL[f as Rarity]} (${BADGES.filter((b) => b.rarity === f).length})`}
          </button>
        ))}
      </div>

      {/* shelf */}
      <div className="rounded-[26px] bg-gradient-to-br from-navy-800 to-navy-950 p-6 md:p-8 relative overflow-hidden mb-6 cv-shelf">
        <div className="absolute inset-0 dotgrid opacity-20" />
        <span className="cv-shelf__glow" aria-hidden />
        <div className="relative grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5">
          {BADGES.map((b, i) => {
            const has = owned.has(b.id);
            return (
              <motion.button
                key={b.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
                onClick={() => setOpen(b)}
                className="cv-tile flex flex-col items-center text-center gap-2 group"
                style={{ ["--cv-aura" as string]: RARITY_AURA[b.rarity] }}
              >
                <span className="cv-tile__medallion">
                  <span className={has ? "cv-tile__aura" : undefined} aria-hidden />
                  <span className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-105">
                    <BadgeMedallion
                      icon={b.icon}
                      colors={RARITY_GRADIENT[b.rarity]}
                      size={70}
                      locked={!has}
                    />
                  </span>
                </span>
                <span className="text-[12.5px] font-bold text-white leading-tight">{b.name}</span>
                <span
                  className={cx(
                    "text-[10px] uppercase tracking-[0.12em] font-bold",
                    has ? "text-flame-400" : "text-navy-400",
                  )}
                >
                  {has ? b.rarity : "locked"}
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* details grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {visible.map((b, i) => {
          const has = owned.has(b.id);
          return (
            <Card
              key={b.id}
              className={cx(
                "cv-row p-5 relative",
                /* locked cards stay fully opaque — the old opacity-75 let the
                   aurora background bleed through and read as a blue fog */
                !has && "border-dashed border-navy-200",
              )}
              style={{ animationDelay: `${Math.min(i * 55, 500)}ms` }}
            >
              <div className="flex items-start gap-3.5">
                <span
                  className="shrink-0"
                  style={{ ["--cv-aura" as string]: RARITY_AURA[b.rarity] }}
                >
                  <span className={has ? "cv-tile__aura cv-tile__aura--sm" : undefined} aria-hidden />
                  <BadgeMedallion icon={b.icon} colors={RARITY_GRADIENT[b.rarity]} size={54} locked={!has} />
                </span>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h2 className="text-[16px] font-bold">{b.name}</h2>
                    <Pill tone={b.rarity === "legendary" ? "flame" : b.rarity === "epic" ? "grape" : b.rarity === "rare" ? "sky" : "muted"}>
                      {RARITY_LABEL[b.rarity]}
                    </Pill>
                    {!has && (
                      <span className="flex items-center gap-1 rounded-full border border-navy-200 bg-white px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-[0.08em] text-navy-500">
                        <Lock size={11} /> Locked
                      </span>
                    )}
                  </div>
                  <p className="text-[13.5px] text-ink-soft mt-1 leading-relaxed">{b.description}</p>
                  <p className="text-[12.5px] text-ink-mute mt-2 flex items-start gap-1.5">
                    {has ? <Award size={13} className="text-mint-500 mt-0.5 shrink-0" /> : <Lock size={13} className="mt-0.5 shrink-0" />}
                    {b.criteria}
                  </p>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      <Modal open={!!open} onClose={() => setOpen(null)} label={open ? `Badge: ${open.name}` : undefined}>
        {open && (
          <div
            className="p-7 text-center relative overflow-hidden"
            style={{ ["--cv-aura" as string]: RARITY_AURA[open.rarity] }}
          >
            <span className="cv-badge-modal__aura" aria-hidden />
            <div className="relative">
              <motion.div
                initial={{ scale: 0.7, opacity: 0, rotate: -10 }}
                animate={{ scale: 1, opacity: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 240, damping: 14 }}
                className={cx(owned.has(open.id) && "cv-tile__aura cv-tile__aura--sm")}
              >
                <BadgeMedallion
                  icon={open.icon}
                  colors={RARITY_GRADIENT[open.rarity]}
                  size={96}
                  locked={!owned.has(open.id)}
                  className="mx-auto"
                />
              </motion.div>
              <h2 className="text-[23px] font-bold mt-4">{open.name}</h2>
              <div className="mt-2 flex justify-center">
                <Pill tone={open.rarity === "legendary" ? "flame" : open.rarity === "epic" ? "grape" : open.rarity === "rare" ? "sky" : "muted"}>
                  {RARITY_LABEL[open.rarity]}
                </Pill>
              </div>
              <p className="mt-3 text-[15px] text-ink-soft leading-relaxed">{open.description}</p>
              <div className="mt-4 rounded-2xl bg-navy-50 px-4 py-3 text-left">
                <p className="text-[12px] font-bold uppercase tracking-[0.13em] text-navy-600 flex items-center gap-1.5">
                  <Info size={13} /> How to earn
                </p>
                <p className="text-[14px] text-ink-soft mt-1">{open.criteria}</p>
              </div>
              <p className="mt-3 text-[13.5px] font-semibold">
                {owned.has(open.id) ? "✓ Collected" : "🔒 Not yet unlocked"}
              </p>
              <Button className="mt-5 w-full" onClick={() => setOpen(null)}>
                Close
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
