import React from "react";
import { motion } from "motion/react";
import { Flame, Medal, Star, TrendingUp, Trophy, Zap } from "lucide-react";
import { useStore } from "../store/StoreContext";
import { leaderboardRows, rankOf } from "../store/selectors";
import { Avatar, BadgeMedallion, Card, Pill, ProgressBar, Button } from "../components/ui";
import { BADGES, RARITY_GRADIENT } from "../data/badges";
import { LEVELS_ALL, LESSONS } from "../data/curriculum";
import { cx } from "../lib/cn";
import { useNavigate } from "react-router-dom";

export const Leaderboard: React.FC = () => {
  const { user, state } = useStore();
  const nav = useNavigate();
  if (!user) return null;

  const rows = leaderboardRows(state, 50);
  const podium = rows.slice(0, 3);
  const order = [podium[1], podium[0], podium[2]].filter(Boolean);
  /** keyed by real rank: 1 = gold, 2 = silver, 3 = bronze */
  const medals = ["text-gold-500", "text-navy-400", "text-flame-500"];
  /** keyed by DISPLAY slot — order is [2nd, 1st, 3rd], so the centre column
   *  must be the tallest. A podium's height is a claim about rank. */
  const heights = ["h-24", "h-32", "h-20"];
  const leaderXp = rows[0]?.progress.xp || 1;

  const myIndex = rows.findIndex((r) => r.id === user.id);
  const myXp = user.progress.xp;

  return (
    <div className="stagger">
      <div className="mb-6">
        <p className="text-[13px] font-semibold text-flame-600">Community</p>
        <h1 className="text-[30px] font-bold tracking-[-0.03em] leading-tight mt-0.5">
          Leaderboard
        </h1>
        <p className="text-[15px] text-ink-soft mt-1.5">
          XP earned across lessons, quizzes, labs and games. Top three each month win a free
          month.
        </p>
      </div>

      {/* podium */}
      <div className="rounded-[26px] bg-gradient-to-br from-navy-800 to-navy-950 p-6 md:p-8 pb-0 relative overflow-hidden mb-6">
        <div className="absolute inset-0 dotgrid opacity-20" />
        <div
          className="absolute -top-24 left-1/3 size-64 rounded-full blur-[90px] opacity-30"
          style={{ background: "radial-gradient(circle, #ff7a18, transparent 70%)" }}
        />
        <div className="relative grid grid-cols-3 gap-3 md:gap-6 items-end">
          {order.map((u, i) => {
            const realRank = u === podium[0] ? 1 : u === podium[1] ? 2 : 3;
            return (
              <motion.div
                key={u.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="text-center"
              >
                <Avatar name={u.name} color={u.avatarColor} size={realRank === 1 ? 68 : 54} className="mx-auto ring-4 ring-white/15" />
                <p className="text-white font-bold text-[14.5px] mt-2 truncate">
                  {u.name.split(" ")[0]} {u.name.split(" ")[1]?.[0] ?? ""}.
                </p>
                <p className="text-navy-300 text-[12.5px]">
                  {u.progress.xp.toLocaleString()} XP
                </p>
                <div
                  className={cx(
                    "mt-3 rounded-t-2xl bg-white/10 border-t border-white/20 flex flex-col items-center justify-start pt-2",
                    heights[i],
                  )}
                >
                  <Medal size={20} className={medals[realRank - 1]} />
                  <span className="text-white font-bold text-[18px] mt-0.5">#{realRank}</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* my position */}
      <Card className="p-5 mb-5 border-l-4 border-l-flame-500">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="grid place-items-center size-11 rounded-full bg-flame-100 text-flame-600 font-bold">
              {myIndex >= 0 ? `#${myIndex + 1}` : "—"}
            </span>
            <div>
              <p className="text-[15.5px] font-bold">Your position</p>
              <p className="text-[13.5px] text-ink-mute">
                {rankOf(user)} · {user.progress.badges.length} badges ·{" "}
                {user.progress.streak}-day streak
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4 text-right">
            <div>
              <p className="text-[22px] font-bold leading-none">{myXp.toLocaleString()}</p>
              <p className="text-[12px] text-ink-mute mt-1">total XP</p>
            </div>
            <Button variant="secondary" size="sm" onClick={() => nav("/app/practice")}>
              Earn more XP
            </Button>
          </div>
        </div>
      </Card>

      {/* table */}
      <Card className="overflow-hidden">
        <div className="grid grid-cols-[46px_1fr_90px_90px_90px] md:grid-cols-[56px_1fr_110px_110px_110px_110px] gap-2 px-5 py-3.5 bg-navy-50 text-[11.5px] font-bold uppercase tracking-[0.1em] text-ink-mute">
          <span>Rank</span>
          <span>Learner</span>
          <span className="hidden md:block">Level</span>
          <span className="text-right">Badges</span>
          <span className="text-right">Streak</span>
          <span className="text-right">XP</span>
        </div>
        <div className="divide-y divide-line">
          {rows.map((u, i) => {
            const heldLevels = LEVELS_ALL.filter((l) => u.progress.badges.includes(l.badgeId)).length;
            const mine = u.id === user.id;
            return (
              <div
                key={u.id}
                className={cx(
                  "grid grid-cols-[46px_1fr_90px_90px_90px] md:grid-cols-[56px_1fr_110px_110px_110px_110px] gap-2 items-center px-5 py-3.5 transition",
                  mine && "bg-flame-50",
                )}
              >
                <span
                  className={cx(
                    "text-[15px] font-bold",
                    i === 0 ? "text-gold-500" : i === 1 ? "text-navy-400" : i === 2 ? "text-flame-500" : "text-ink-mute",
                  )}
                >
                  {i + 1}
                </span>
                <div className="flex items-center gap-3 min-w-0">
                  <Avatar name={u.name} color={u.avatarColor} size={36} />
                  <div className="min-w-0">
                    <p className="text-[14.5px] font-semibold truncate">
                      {u.name}
                      {mine && <span className="text-flame-600"> (you)</span>}
                    </p>
                    <p className="text-[12px] text-ink-mute truncate hidden sm:block">{u.country}</p>
                  </div>
                </div>
                <span className="hidden md:block text-[13.5px] font-semibold text-ink-soft">
                  {heldLevels > 0 ? LEVELS_ALL[heldLevels - 1].rank : "Recruit"}
                </span>
                <span className="text-right text-[13.5px] font-semibold">
                  {u.progress.badges.length}
                </span>
                <span className="text-right text-[13.5px] font-semibold">
                  {u.progress.streak}
                </span>
                <span className="text-right">
                  <span className="text-[14.5px] font-bold text-navy-700">
                    {u.progress.xp.toLocaleString()}
                  </span>
                  {/* share of the leader's XP — the gap is what the raw number hides */}
                  <span className="mt-1 block h-1 rounded-full bg-navy-100 overflow-hidden">
                    <span
                      className={cx(
                        "block h-full rounded-full",
                        mine ? "bg-flame-500" : "bg-navy-300",
                      )}
                      style={{
                        width: `${Math.max(3, (u.progress.xp / leaderXp) * 100)}%`,
                      }}
                    />
                  </span>
                </span>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
};

export default Leaderboard;
