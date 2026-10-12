import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  Award,
  CreditCard,
  Flame,
  TrendingUp,
  UserPlus,
  Users,
} from "lucide-react";
import { useStore } from "../store/StoreContext";
import { metrics, completionOf } from "../store/selectors";
import { Avatar, Button, Card, Pill, StatCard, ProgressBar } from "../components/ui";
import { AreaChart, BarChart, Donut, GroupedBars } from "./charts";
import { formatEUR, formatDate, timeAgo } from "../lib/format";
import { LESSONS, LEVELS_ALL } from "../data/curriculum";
import { BADGES } from "../data/badges";
import { cx } from "../lib/cn";

const STATUS_COLORS: Record<string, string> = {
  active: "#10b981",
  trial: "#2f9bff",
  past_due: "#f59e0b",
  cancelled: "#94a3b8",
  suspended: "#f4436c",
};

export const AdminOverview: React.FC = () => {
  const { state } = useStore();
  const nav = useNavigate();
  const m = React.useMemo(() => metrics(state), [state]);

  const learners = state.users.filter((u) => u.role === "learner");
  const statusSlices = (["active", "trial", "past_due", "cancelled", "suspended"] as const)
    .map((s) => ({
      label: s.replace("_", " "),
      value: learners.filter((u) => u.status === s).length,
      color: STATUS_COLORS[s],
    }))
    .filter((s) => s.value > 0);

  const recent = [...learners].sort((a, b) => b.joinedAt - a.joinedAt).slice(0, 6);
  const engaged = [...learners]
    .filter((u) => u.status === "active")
    .sort((a, b) => b.progress.xp - a.progress.xp)
    .slice(0, 6);

  const certsIssued = state.certificates.length;
  const labsDone = learners.reduce((s, u) => s + u.progress.completedLabs.length, 0);

  /* level distribution */
  const levelDist = LEVELS_ALL.map((lvl) => ({
    label: `L${lvl.index}`,
    value: learners.filter((u) => u.progress.badges.includes(lvl.badgeId)).length,
  }));

  return (
    <div className="stagger">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
        <div>
          <p className="text-[13px] font-semibold text-flame-600">
            {new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })}
          </p>
          <h1 className="text-[28px] font-bold tracking-[-0.03em] mt-0.5">Platform overview</h1>
          <p className="text-[14.5px] text-ink-soft mt-1">
            {learners.length} learners · {LEVELS_ALL.length} levels · {LESSONS.length} lessons
            published
          </p>
        </div>
        <div className="flex gap-2.5">
          <Button variant="secondary" size="sm" onClick={() => nav("/admin/announcements")}>
            New announcement
          </Button>
          <Button size="sm" onClick={() => nav("/admin/users")}>
            <Users size={15} /> Manage users
          </Button>
        </div>
      </div>

      {/* KPI row */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-5">
        <StatCard
          label="MRR"
          value={formatEUR(m.mrr, 0)}
          delta="+8.4%"
          tone="flame"
          hint={`${m.activeSubs} active subscriptions`}
        />
        <StatCard
          label="Active subs"
          value={`${m.activeSubs}`}
          delta="+12"
          tone="mint"
          hint={`${m.trialUsers} in trial`}
        />
        <StatCard
          label="Churn"
          value={`${m.churnRate}%`}
          tone="grape"
          hint="cancelled + suspended"
        />
        <StatCard
          label="Avg completion"
          value={`${m.avgCompletion}%`}
          tone="sky"
          hint="lessons across all learners"
        />
        <StatCard
          label="Certificates"
          value={`${certsIssued}`}
          tone="gold"
          hint="issued to date"
        />
      </div>

      {/* charts */}
      <div className="grid lg:grid-cols-[1.5fr_1fr] gap-4 mb-5">
        <Card className="p-5">
          <div className="flex items-center justify-between mb-1">
            <div>
              <h3 className="text-[17px] font-bold">Revenue (12 months)</h3>
              <p className="text-[13px] text-ink-mute">
                Estimated MRR evolution · {formatEUR(state.settings.monthlyPrice)}/mo
              </p>
            </div>
            <Pill tone="flame">
              <TrendingUp size={13} /> {formatEUR(m.mrr, 0)} now
            </Pill>
          </div>
          <AreaChart data={m.revenueSeries} format={(n) => formatEUR(n, 0)} />
        </Card>

        <Card className="p-5">
          <h3 className="text-[17px] font-bold mb-4">Subscription status</h3>
          <Donut
            slices={statusSlices}
            centerValue={`${learners.length}`}
            centerLabel="accounts"
          />
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-4 mb-5">
        <Card className="p-5">
          <h3 className="text-[17px] font-bold">New signups</h3>
          <p className="text-[13px] text-ink-mute mb-2">Per month, last 12 months</p>
          <BarChart data={m.signupSeries} />
        </Card>

        <Card className="p-5">
          <h3 className="text-[17px] font-bold">Learning activity</h3>
          <p className="text-[13px] text-ink-mute mb-2">Lessons vs quizzes, last 14 days</p>
          <GroupedBars
            data={m.engagementSeries.map((e) => ({ label: e.label, a: e.lessons, b: e.quizzes }))}
            legend={["Lessons", "Quizzes"]}
          />
        </Card>
      </div>

      <div className="grid lg:grid-cols-[1fr_1fr] gap-4 mb-5">
        {/* level funnel */}
        <Card className="p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[17px] font-bold">Level funnel</h3>
            <Pill tone="navy">badge holders</Pill>
          </div>
          <div className="space-y-3">
            {levelDist.map((l, i) => {
              const max = Math.max(...levelDist.map((x) => x.value), 1);
              return (
                <div key={l.label} className="flex items-center gap-3">
                  <span className="w-7 text-[12.5px] font-bold text-ink-mute">{l.label}</span>
                  <div className="flex-1 h-7 rounded-lg bg-navy-50 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(l.value / max) * 100}%` }}
                      transition={{ delay: i * 0.06, duration: 0.6 }}
                      className="h-full rounded-lg bg-gradient-to-r from-navy-500 to-navy-700"
                    />
                  </div>
                  <span className="w-9 text-right text-[13px] font-bold">{l.value}</span>
                </div>
              );
            })}
          </div>
          <p className="text-[13px] text-ink-mute mt-4">
            Drop-off between L2 and L3 is the usual churn point — target it with the new
            announcement series.
          </p>
        </Card>

        {/* badges issued */}
        <Card className="p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[17px] font-bold">Badges issued</h3>
            <Link to="/admin/gamification" className="text-[13px] font-semibold text-flame-600 hover:underline">
              Manage
            </Link>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
            {BADGES.slice(0, 8).map((b) => {
              const holders = learners.filter((u) => u.progress.badges.includes(b.id)).length;
              return (
                <div key={b.id} className="rounded-2xl bg-navy-50 px-3 py-3 text-center">
                  <p className="text-[17px] font-bold text-navy-700">{holders}</p>
                  <p className="text-[11.5px] text-ink-mute leading-tight mt-1 line-clamp-2">
                    {b.name}
                  </p>
                </div>
              );
            })}
          </div>
          <div className="mt-4 flex items-center justify-between rounded-2xl bg-flame-50 border border-flame-200 px-4 py-3">
            <span className="text-[13.5px] font-semibold text-flame-700">
              {labsDone} lab submissions · {certsIssued} certificates
            </span>
            <Award size={17} className="text-flame-600" />
          </div>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        {/* recent signups */}
        <Card className="overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-line">
            <h3 className="text-[17px] font-bold">Recent signups</h3>
            <button
              onClick={() => nav("/admin/users")}
              className="text-[13px] font-semibold text-flame-600 hover:underline inline-flex items-center gap-1"
            >
              All users <ArrowUpRight size={14} />
            </button>
          </div>
          <div className="divide-y divide-line">
            {recent.map((u) => (
              <button
                key={u.id}
                onClick={() => nav(`/admin/users?u=${u.id}`)}
                className="w-full flex items-center gap-3 px-5 py-3.5 hover:bg-navy-50/70 transition text-left"
              >
                <Avatar name={u.name} color={u.avatarColor} size={36} />
                <div className="flex-1 min-w-0">
                  <p className="text-[14.5px] font-semibold truncate">{u.name}</p>
                  <p className="text-[12.5px] text-ink-mute truncate">{u.email}</p>
                </div>
                <span className="text-[12.5px] text-ink-mute shrink-0">{timeAgo(u.joinedAt)}</span>
                <span
                  className={cx(
                    "shrink-0 rounded-full px-2.5 py-1 text-[11px] font-bold uppercase",
                    u.status === "active"
                      ? "bg-mint-100 text-[#07805c]"
                      : u.status === "trial"
                        ? "bg-sky-100 text-[#0d6fc4]"
                        : "bg-navy-100 text-ink-soft",
                  )}
                >
                  {u.status}
                </span>
              </button>
            ))}
          </div>
        </Card>

        {/* most engaged */}
        <Card className="overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-line">
            <h3 className="text-[17px] font-bold">Most engaged learners</h3>
            <Pill tone="flame">
              <Flame size={13} /> XP
            </Pill>
          </div>
          <div className="divide-y divide-line">
            {engaged.map((u, i) => (
              <button
                key={u.id}
                onClick={() => nav(`/admin/users?u=${u.id}`)}
                className="w-full flex items-center gap-3 px-5 py-3.5 hover:bg-navy-50/70 transition text-left"
              >
                <span
                  className={cx(
                    "w-5 text-[13.5px] font-bold",
                    i === 0 ? "text-gold-500" : "text-ink-mute",
                  )}
                >
                  {i + 1}
                </span>
                <Avatar name={u.name} color={u.avatarColor} size={34} />
                <div className="flex-1 min-w-0">
                  <p className="text-[14.5px] font-semibold truncate">{u.name}</p>
                  <ProgressBar value={completionOf(u)} size="sm" tone="flame" className="mt-1.5" />
                </div>
                <span className="text-[13.5px] font-bold text-navy-700 shrink-0">
                  {u.progress.xp.toLocaleString()}
                </span>
              </button>
            ))}
          </div>
        </Card>
      </div>

      {/* quick facts */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-5">
        {[
          { icon: UserPlus, label: "Signups (30d)", value: learners.filter((u) => Date.now() - u.joinedAt < 30 * 86400000).length },
          { icon: CreditCard, label: "Invoices", value: state.invoices.length },
          { icon: TrendingUp, label: "Lessons completed", value: learners.reduce((s, u) => s + u.progress.completedLessons.length, 0) },
          { icon: Award, label: "Badges minted", value: learners.reduce((s, u) => s + u.progress.badges.length, 0) },
        ].map((f) => (
          <Card key={f.label} className="p-4 flex items-center gap-3">
            <span className="grid place-items-center size-10 rounded-2xl bg-navy-100 text-navy-600">
              <f.icon size={18} />
            </span>
            <div>
              <p className="text-[20px] font-bold leading-none">{f.value}</p>
              <p className="text-[12.5px] text-ink-mute mt-1">{f.label}</p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
