import React from "react";
import { useNavigate } from "react-router-dom";
import {
  BadgeCheck,
  Calendar,
  CreditCard,
  Flame,
  LogOut,
  Mail,
  MapPin,
  Moon,
  RotateCcw,
  Settings,
  Star,
  Sun,
  Volume2,
  Zap,
} from "lucide-react";
import { useStore } from "../store/StoreContext";
import { allLevelStatus, overallProgress, rankOf } from "../store/selectors";
import { getPrefs, setPref, subscribePrefs } from "../lib/preferences";
import { playSfx } from "../lib/audio";
import {
  Avatar,
  BadgeMedallion,
  Button,
  Card,
  Pill,
  ProgressBar,
} from "../components/ui";
import { BADGES, RARITY_GRADIENT } from "../data/badges";
import { LESSONS } from "../data/curriculum";
import { LABS } from "../data/labs";
import { formatDate, timeAgo } from "../lib/format";
import { cx } from "../lib/cn";
import "../styles/content-visuals.css";

const STATUS_TONE: Record<string, "mint" | "flame" | "sky" | "gold" | "muted"> = {
  active: "mint",
  trial: "sky",
  past_due: "gold",
  cancelled: "muted",
  suspended: "flame",
};

export const Profile: React.FC = () => {
  const { user, state, cancelSubscription, resumeSubscription, logout, resetDemo } = useStore();
  const nav = useNavigate();
  const [confirmReset, setConfirmReset] = React.useState(false);
  const prefs = React.useSyncExternalStore(subscribePrefs, getPrefs);

  if (!user) return null;

  const invoices = state.invoices.filter((i) => i.userId === user.id).slice(0, 8);
  const levels = allLevelStatus(user);
  const progress = overallProgress(user);
  const ownedBadges = BADGES.filter((b) => user.progress.badges.includes(b.id));

  return (
    <div className="stagger">
      <div className="mb-6">
        <p className="text-[13px] font-semibold text-flame-600">Account</p>
        <h1 className="text-[30px] font-bold tracking-[-0.03em] leading-tight mt-0.5">
          Profile &amp; billing
        </h1>
      </div>

      <div className="grid lg:grid-cols-[1fr_360px] gap-5">
        <div className="space-y-5">
          {/* identity */}
          <Card className="p-6">
            <div className="flex flex-wrap items-center gap-4">
              <Avatar name={user.name} color={user.avatarColor} size={72} />
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-[24px] font-bold tracking-[-0.02em]">{user.name}</h2>
                  <Pill tone={STATUS_TONE[user.status] ?? "muted"}>{user.status}</Pill>
                  {user.role === "admin" && <Pill tone="navy">Admin</Pill>}
                </div>
                <div className="mt-2 flex flex-wrap gap-4 text-[13.5px] text-ink-mute">
                  <span className="inline-flex items-center gap-1.5">
                    <Mail size={14} /> {user.email}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin size={14} /> {user.country}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar size={14} /> Joined {formatDate(user.joinedAt)}
                  </span>
                </div>
              </div>
              <Button variant="ghost" size="sm" onClick={() => { logout(); nav("/"); }}>
                <LogOut size={15} /> Sign out
              </Button>
            </div>

            <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { icon: Zap, label: "XP", value: user.progress.xp.toLocaleString(), tone: "text-flame-600" },
                { icon: Flame, label: "Streak", value: `${user.progress.streak}d`, tone: "text-gold-500" },
                { icon: BadgeCheck, label: "Badges", value: `${ownedBadges.length}`, tone: "text-mint-500" },
                { icon: Star, label: "Rank", value: rankOf(user), tone: "text-grape-500" },
              ].map((s) => (
                <div key={s.label} className="rounded-2xl bg-navy-50 px-4 py-3">
                  <div className="flex items-center gap-1.5 text-ink-mute">
                    <s.icon size={13} />
                    <span className="text-[11.5px] font-bold uppercase tracking-[0.08em]">
                      {s.label}
                    </span>
                  </div>
                  <p className={cx("text-[19px] font-bold mt-1", s.tone)}>{s.value}</p>
                </div>
              ))}
            </div>

            <div className="mt-5">
              <div className="flex justify-between text-[13.5px] font-semibold mb-2">
                <span className="text-ink-soft">Programme progress</span>
                <span>{progress}%</span>
              </div>
              <ProgressBar value={progress} size="lg" />
              <p className="text-[13px] text-ink-mute mt-2">
                {user.progress.completedLessons.length}/{LESSONS.length} lessons ·{" "}
                {user.progress.completedLabs.length}/{LABS.length} labs ·{" "}
                {user.progress.certificates.length}/6 certificates
              </p>
            </div>
          </Card>

          {/* membership */}
          <Card className="p-6 cv-panel cv-membership">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <CreditCard size={17} className="text-flame-600" />
                  <h3 className="text-[18px] font-bold">Membership</h3>
                </div>
                <p className="mt-2 flex items-baseline gap-1.5">
                  <span className="cv-price text-[34px] font-bold leading-none tracking-[-0.04em]">
                    {state.settings.monthlyPrice.toFixed(2)}
                  </span>
                  <span className="text-[15px] font-bold text-ink-soft">
                    {state.settings.currency}/month
                  </span>
                </p>
                <p className="text-[13.5px] text-ink-mute mt-1.5">
                  GRCHub Monthly · every lesson, lab, game and certificate
                </p>
                {user.renewsAt && (
                  <p className="text-[13.5px] text-ink-mute mt-1">
                    {user.cancelAtPeriodEnd
                      ? `Access until ${formatDate(user.renewsAt)} — then cancelled`
                      : `Renews on ${formatDate(user.renewsAt)}`}
                  </p>
                )}
                {!user.renewsAt && (
                  <p className="text-[13.5px] text-ink-mute mt-1">No active subscription</p>
                )}
              </div>
              <div className="flex flex-col gap-2 items-end">
                <Pill tone={STATUS_TONE[user.status] ?? "muted"}>{user.status}</Pill>
                {user.plan === "monthly" &&
                  (user.cancelAtPeriodEnd ? (
                    <Button size="sm" onClick={resumeSubscription}>
                      Resume subscription
                    </Button>
                  ) : (
                    <Button size="sm" variant="secondary" onClick={cancelSubscription}>
                      Cancel subscription
                    </Button>
                  ))}
              </div>
            </div>

            <div className="mt-5 border-t border-line pt-4">
              <p className="text-[12px] font-bold uppercase tracking-[0.13em] text-ink-mute mb-3">
                Billing history
              </p>
              {invoices.length ? (
                <div className="space-y-2">
                  {invoices.map((inv) => (
                    <div
                      key={inv.id}
                      className="flex items-center justify-between rounded-xl border border-line px-4 py-2.5"
                    >
                      <div>
                        <p className="text-[14px] font-semibold font-mono">{inv.id}</p>
                        <p className="text-[12.5px] text-ink-mute">{formatDate(inv.date)}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-[14.5px] font-bold">
                          {inv.amount.toFixed(2)} {inv.currency}
                        </p>
                        <p
                          className={cx(
                            "text-[12.5px] font-semibold",
                            inv.status === "paid" ? "text-mint-500" : "text-ink-mute",
                          )}
                        >
                          {inv.status}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-[13.5px] text-ink-mute">No invoices yet.</p>
              )}
            </div>
          </Card>
        </div>

        {/* right column */}
        <div className="space-y-5">
          {/* levels */}
          <Card className="p-5 cv-panel">
            <h3 className="text-[16.5px] font-bold mb-3">Levels</h3>
            <div className="space-y-2.5">
              {levels.map((s, i) => (
                <div
                  key={s.level.id}
                  className="cv-row cv-level flex items-center gap-3 rounded-2xl px-2 py-1.5 -mx-2"
                  style={{ animationDelay: `${i * 70}ms` }}
                >
                  <span className={cx("cv-medallion", s.complete && "cv-medallion--lit")}>
                    <BadgeMedallion
                      icon={BADGES.find((b) => b.id === s.level.badgeId)?.icon ?? "shield"}
                      colors={RARITY_GRADIENT[BADGES.find((b) => b.id === s.level.badgeId)?.rarity ?? "common"]}
                      size={34}
                      locked={!s.complete}
                    />
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-[13.5px] font-semibold truncate">{s.level.title}</p>
                    <ProgressBar
                      value={s.percent}
                      size="sm"
                      tone={s.complete ? "mint" : "flame"}
                      className="mt-1.5"
                    />
                  </div>
                  <span className="text-[12.5px] font-bold text-ink-mute">{s.percent}%</span>
                </div>
              ))}
            </div>
          </Card>

          {/* activity */}
          <Card className="p-5 cv-panel">
            <h3 className="text-[16.5px] font-bold mb-3">Activity</h3>
            <div className="space-y-3 max-h-[320px] overflow-y-auto pr-1">
              {user.activity.map((a, i) => (
                <div
                  key={i}
                  className="cv-row cv-activity flex gap-3"
                  style={{ animationDelay: `${Math.min(i * 45, 480)}ms` }}
                >
                  <span
                    className={cx(
                      "mt-1.5 size-2 rounded-full shrink-0",
                      a.kind === "badge" || a.kind === "level"
                        ? "bg-flame-500 shadow-[0_0_10px_2px_rgba(255,122,24,0.65)]"
                        : a.kind === "billing"
                          ? "bg-mint-500 shadow-[0_0_10px_2px_rgba(16,185,129,0.55)]"
                          : "bg-navy-300",
                    )}
                  />
                  <div className="min-w-0">
                    <p className="text-[13.5px] text-ink-soft leading-snug">{a.text}</p>
                    <p className="text-[11.5px] text-ink-mute">{timeAgo(a.at)}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* settings */}
          <Card className="p-5">
            <div className="flex items-center gap-2 mb-3">
              <Settings size={16} className="text-navy-500" />
              <h3 className="text-[16.5px] font-bold">Settings</h3>
            </div>
            <label className="block mb-4">
              <span className="text-[13.5px] font-semibold text-ink-soft">
                Daily XP goal: {user.progress.goalXpPerDay}
              </span>
              <input
                type="range"
                min={40}
                max={300}
                step={20}
                value={user.progress.goalXpPerDay}
                onChange={() => void 0}
                className="w-full mt-2 accent-[#ff7a18]"
                disabled
              />
              <span className="text-[12px] text-ink-mute">
                Adjustable in the full release — currently {state.settings.dailyQuestEnabled ? "daily quests on" : "daily quests off"}.
              </span>
            </label>

            {/* appearance + sound */}
            <div className="space-y-2 mb-4">
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-line px-3.5 py-2.5">
                <span className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-ink-soft">
                  {prefs.theme === "dark" ? <Moon size={14} /> : <Sun size={14} />} Appearance
                </span>
                <div className="flex rounded-full bg-navy-50 p-0.5" role="group" aria-label="Theme">
                  {(["light", "dark"] as const).map((t) => (
                    <button
                      key={t}
                      onClick={() => {
                        setPref("theme", t);
                        playSfx("tap");
                      }}
                      aria-pressed={prefs.theme === t}
                      className={cx(
                        "px-3 py-1 rounded-full text-[12.5px] font-bold capitalize transition",
                        prefs.theme === t
                          ? "bg-flame-500 text-white shadow-glow"
                          : "text-ink-mute hover:text-ink",
                      )}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 rounded-2xl border border-line px-3.5 py-2.5">
                <span className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-ink-soft">
                  <Volume2 size={14} /> Sound effects
                </span>
                <button
                  role="switch"
                  aria-checked={prefs.sound}
                  aria-label="Sound effects"
                  onClick={() => {
                    const next = !prefs.sound;
                    setPref("sound", next);
                    if (next) playSfx("correct");
                  }}
                  className={cx(
                    "relative h-6 w-11 rounded-full transition-colors",
                    prefs.sound ? "bg-mint-500" : "bg-navy-200",
                  )}
                >
                  <span
                    className={cx(
                      "absolute top-0.5 size-5 rounded-full bg-white shadow transition-all",
                      prefs.sound ? "left-[22px]" : "left-0.5",
                    )}
                  />
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <Button variant="secondary" size="sm" className="w-full" onClick={() => nav("/app/certificates")}>
                View certificates
              </Button>
              {!confirmReset ? (
                <Button variant="ghost" size="sm" className="w-full" onClick={() => setConfirmReset(true)}>
                  <RotateCcw size={15} /> Reset demo data
                </Button>
              ) : (
                <div className="rounded-2xl bg-rose-100 p-3">
                  <p className="text-[13px] text-rose-500 font-semibold mb-2">
                    This restores the seeded dataset.
                  </p>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="danger"
                      className="flex-1"
                      onClick={() => {
                        resetDemo();
                        setConfirmReset(false);
                      }}
                    >
                      Reset
                    </Button>
                    <Button
                      size="sm"
                      variant="secondary"
                      className="flex-1"
                      onClick={() => setConfirmReset(false)}
                    >
                      Keep
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
