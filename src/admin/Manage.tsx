import React from "react";
import { Award, BadgeCheck, Download, Pin, Plus, Send, Trash2, Zap } from "lucide-react";
import { useStore } from "../store/StoreContext";
import { LEVELS_ALL, LESSONS } from "../data/curriculum";
import { QUIZZES, QUIZ_QUESTIONS } from "../data/quizBank";
import { LABS } from "../data/labs";
import { GAMES } from "../data/games";
import { BADGES, RARITY_GRADIENT } from "../data/badges";
import { XP_RULES } from "../types";
import {
  Avatar,
  BadgeMedallion,
  Button,
  Card,
  Modal,
  Pill,
  StatCard,
  inputCls,
  textareaCls,
} from "../components/ui";
import { formatDate, formatEUR, timeAgo } from "../lib/format";
import { cx } from "../lib/cn";

/* ============================================================
   Certificates
   ============================================================ */

export const AdminCertificates: React.FC = () => {
  const { state } = useStore();
  const [q, setQ] = React.useState("");
  const [open, setOpen] = React.useState<string | null>(null);

  const certs = state.certificates.filter((c) =>
    q.trim()
      ? `${c.holderName} ${c.certNo} ${c.title}`.toLowerCase().includes(q.trim().toLowerCase())
      : true,
  );
  const active = certs.find((c) => c.id === open) ?? null;
  const avg = certs.length
    ? Math.round(certs.reduce((s, c) => s + c.finalScore, 0) / certs.length)
    : 0;

  return (
    <div className="stagger">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-5">
        <div>
          <p className="text-[13px] font-semibold text-flame-600">Credentials</p>
          <h1 className="text-[28px] font-bold tracking-[-0.03em] mt-0.5">Certificates</h1>
          <p className="text-[14.5px] text-ink-soft mt-1">
            Every certificate issued by the platform, with credential ids for verification.
          </p>
        </div>
        <input
          className={inputCls + " !w-64"}
          placeholder="Search holder or credential id…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
        <StatCard label="Issued" value={`${state.certificates.length}`} tone="flame" hint="all time" />
        <StatCard label="Avg score" value={`${avg}%`} tone="mint" hint="final scores" />
        <StatCard label="This month" value={`${state.certificates.filter((c) => Date.now() - c.issuedAt < 30 * 86400000).length}`} tone="sky" hint="new credentials" />
        <StatCard label="Graduates" value={`${new Set(state.certificates.map((c) => c.holderId)).size}`} tone="grape" hint="unique holders" />
      </div>

      <Card className="overflow-hidden">
        <div className="grid grid-cols-[150px_1fr_170px_110px_90px_110px] gap-3 px-5 py-3.5 bg-navy-50 text-[11.5px] font-bold uppercase tracking-[0.1em] text-ink-mute">
          <span>Credential</span>
          <span>Holder</span>
          <span>Rank</span>
          <span>Issued</span>
          <span className="text-right">Score</span>
          <span />
        </div>
        <div className="divide-y divide-line max-h-[560px] overflow-y-auto">
          {certs.map((c) => {
            const lvl = LEVELS_ALL.find((l) => l.id === c.levelId);
            const u = state.users.find((x) => x.id === c.holderId);
            return (
              <div
                key={c.id}
                className="grid grid-cols-[150px_1fr_170px_110px_90px_110px] gap-3 items-center px-5 py-3.5 hover:bg-navy-50/70 transition"
              >
                <span className="text-[13px] font-mono font-semibold">{c.certNo}</span>
                <div className="flex items-center gap-2.5 min-w-0">
                  <Avatar name={c.holderName} color={u?.avatarColor ?? "flame"} size={32} />
                  <div className="min-w-0">
                    <p className="text-[14px] font-semibold truncate">{c.holderName}</p>
                    <p className="text-[12px] text-ink-mute truncate">{u?.email ?? "—"}</p>
                  </div>
                </div>
                <span className="text-[13.5px] font-semibold text-ink-soft truncate">{c.title}</span>
                <span className="text-[13px] text-ink-mute">{formatDate(c.issuedAt)}</span>
                <span className="text-right text-[14px] font-bold text-navy-700">{c.finalScore}%</span>
                <span className="text-right">
                  <Button size="sm" variant="secondary" onClick={() => setOpen(c.id)}>
                    View
                  </Button>
                </span>
              </div>
            );
          })}
          {certs.length === 0 && (
            <p className="px-5 py-10 text-center text-[14px] text-ink-mute">No certificates match.</p>
          )}
        </div>
      </Card>

      <Modal open={!!active} onClose={() => setOpen(null)} wide label="Certificate record">
        {active && (
          <div className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <BadgeMedallion
                icon="crown"
                colors={RARITY_GRADIENT.legendary}
                size={46}
              />
              <div>
                <h3 className="text-[19px] font-bold">{active.title}</h3>
                <p className="text-[13.5px] text-ink-mute">
                  {active.holderName} · {active.certNo}
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-line overflow-hidden">
              <div className="border-b border-line px-4 py-3 bg-navy-50 text-[12px] font-bold uppercase tracking-[0.12em] text-ink-mute">
                Verification record
              </div>
              <dl className="divide-y divide-line text-[14.5px]">
                {[
                  ["Holder", active.holderName],
                  ["Rank", active.title],
                  ["Level", LEVELS_ALL.find((l) => l.id === active.levelId)?.title ?? "—"],
                  ["Credential id", active.certNo],
                  ["Issued", formatDate(active.issuedAt)],
                  ["Final score", `${active.finalScore}%`],
                  ["Status", "Valid"],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between px-4 py-2.5">
                    <dt className="text-ink-mute">{k}</dt>
                    <dd className={cx("font-semibold", k === "Credential id" && "font-mono")}>{v}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-4 flex justify-end gap-3">
              <Button variant="secondary" onClick={() => setOpen(null)}>
                Close
              </Button>
              <Button onClick={() => window.print()}>
                <Download size={16} /> Print record
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

/* ============================================================
   Gamification
   ============================================================ */

export const AdminGamification: React.FC = () => {
  const { state, updateSettings, resetUserProgress, updateUser } = useStore();
  const learners = state.users.filter((u) => u.role === "learner");

  const xpRows = [
    { rule: "Lesson completed", xp: XP_RULES.lesson, source: `${LESSONS.length} lessons` },
    { rule: "Quiz question correct", xp: XP_RULES.quizCorrect, source: `${QUIZ_QUESTIONS.length} questions` },
    { rule: "Perfect quiz bonus", xp: XP_RULES.quizPerfectBonus, source: `${QUIZZES.length} quizzes` },
    { rule: "Lab submitted & accepted", xp: XP_RULES.labComplete, source: `${LABS.length} labs` },
    { rule: "Mini-game won (≥70%)", xp: XP_RULES.gameWin, source: `${GAMES.length} games` },
    { rule: "Level completed", xp: XP_RULES.levelComplete, source: `${LEVELS_ALL.length} levels` },
    { rule: "Daily quest bonus", xp: XP_RULES.dailyQuest, source: "per day" },
  ];

  const top = [...learners].sort((a, b) => b.progress.xp - a.progress.xp).slice(0, 5);

  return (
    <div className="stagger">
      <div className="mb-5">
        <p className="text-[13px] font-semibold text-flame-600">Motivation engine</p>
        <h1 className="text-[28px] font-bold tracking-[-0.03em] mt-0.5">Gamification</h1>
        <p className="text-[14.5px] text-ink-soft mt-1">
          XP economy, badge catalogue and the mechanics that keep learners coming back.
        </p>
      </div>

      <div className="grid lg:grid-cols-[1.3fr_1fr] gap-4 mb-5">
        <Card className="overflow-hidden">
          <div className="px-5 py-4 border-b border-line flex items-center gap-2">
            <Zap size={17} className="text-flame-600" />
            <h3 className="text-[17px] font-bold">XP economy</h3>
          </div>
          <div className="divide-y divide-line">
            {xpRows.map((r) => (
              <div key={r.rule} className="grid grid-cols-[1fr_100px_140px] gap-3 items-center px-5 py-3.5">
                <span className="text-[14.5px] font-semibold">{r.rule}</span>
                <span className="text-right text-[15px] font-bold text-flame-600">+{r.xp}</span>
                <span className="text-[12.5px] text-ink-mute text-right">{r.source}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-5">
          <h3 className="text-[17px] font-bold mb-4">Mechanics</h3>
          <div className="space-y-3">
            <ToggleRow
              label="Daily quest"
              hint="+25 XP on the first activity of the day"
              value={state.settings.dailyQuestEnabled}
              onChange={(v) => updateSettings({ dailyQuestEnabled: v })}
            />
            <ToggleRow
              label="Leaderboard"
              hint="Show the public XP ranking to learners"
              value={state.settings.leaderboardEnabled}
              onChange={(v) => updateSettings({ leaderboardEnabled: v })}
            />
          </div>

          <div className="mt-5 rounded-2xl bg-navy-50 p-4">
            <p className="text-[12px] font-bold uppercase tracking-[0.13em] text-navy-600 mb-2">
              Current top learners
            </p>
            <div className="space-y-2">
              {top.map((u, i) => (
                <div key={u.id} className="flex items-center gap-2.5">
                  <span className="w-5 text-[13px] font-bold text-ink-mute">#{i + 1}</span>
                  <Avatar name={u.name} color={u.avatarColor} size={28} />
                  <span className="text-[13.5px] font-semibold flex-1 truncate">{u.name}</span>
                  <span className="text-[13px] font-bold text-navy-700">
                    {u.progress.xp.toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 rounded-2xl bg-flame-50 border border-flame-200 p-4">
            <p className="text-[13.5px] text-flame-700 font-semibold mb-2">
              Maintenance tools — affects every learner
            </p>
            <div className="flex flex-wrap gap-2">
              <Button
                size="sm"
                variant="secondary"
                onClick={() =>
                  learners.slice(0, 50).forEach((u) =>
                    updateUser(u.id, { progress: { ...u.progress, dailyQuestDone: false } }),
                  )
                }
              >
                Reset daily quests (first 50)
              </Button>
              <Button
                size="sm"
                variant="secondary"
                onClick={() => {
                  if (confirm("Reset streaks for every learner?")) {
                    learners.forEach((u) =>
                      updateUser(u.id, {
                        progress: { ...u.progress, streak: 0, lastActiveDay: "" },
                      }),
                    );
                  }
                }}
              >
                Reset all streaks
              </Button>
            </div>
          </div>
        </Card>
      </div>

      {/* badge catalogue */}
      <Card className="p-5">
        <div className="flex items-center gap-2 mb-4">
          <BadgeCheck size={17} className="text-grape-500" />
          <h3 className="text-[17px] font-bold">Badge catalogue</h3>
          <Pill tone="grape" className="ml-auto">{BADGES.length} badges</Pill>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {BADGES.map((b) => {
            const holders = learners.filter((u) => u.progress.badges.includes(b.id)).length;
            return (
              <div key={b.id} className="flex items-start gap-3 rounded-2xl border border-line px-4 py-3.5">
                <BadgeMedallion icon={b.icon} colors={RARITY_GRADIENT[b.rarity]} size={44} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <p className="text-[14.5px] font-bold truncate">{b.name}</p>
                    <Pill tone={b.rarity === "legendary" ? "flame" : b.rarity === "epic" ? "grape" : "muted"}>
                      {b.rarity}
                    </Pill>
                  </div>
                  <p className="text-[12.5px] text-ink-mute mt-1 line-clamp-2">{b.criteria}</p>
                  <p className="text-[12.5px] font-bold text-navy-600 mt-1.5">
                    {holders} holders ({learners.length ? Math.round((holders / learners.length) * 100) : 0}%)
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
};

const ToggleRow: React.FC<{
  label: string;
  hint: string;
  value: boolean;
  onChange: (v: boolean) => void;
}> = ({ label, hint, value, onChange }) => (
  <div className="flex items-center justify-between gap-3 rounded-2xl border border-line px-4 py-3">
    <div>
      <p className="text-[14.5px] font-semibold">{label}</p>
      <p className="text-[12.5px] text-ink-mute">{hint}</p>
    </div>
    <button
      onClick={() => onChange(!value)}
      className={cx(
        "w-12 h-7 rounded-full p-1 transition-colors shrink-0",
        value ? "bg-mint-500" : "bg-navy-200",
      )}
      aria-pressed={value}
    >
      <span
        className={cx(
          "block size-5 rounded-full bg-white shadow transition-transform",
          value && "translate-x-5",
        )}
      />
    </button>
  </div>
);

/* ============================================================
   Announcements
   ============================================================ */

export const AdminAnnouncements: React.FC = () => {
  const { state, createAnnouncement, deleteAnnouncement, togglePinned } = useStore();
  const [title, setTitle] = React.useState("");
  const [body, setBody] = React.useState("");
  const [audience, setAudience] = React.useState<"all" | "active" | "trial">("all");
  const [pinned, setPinned] = React.useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !body.trim()) return;
    createAnnouncement({ title: title.trim(), body: body.trim(), audience, pinned });
    setTitle("");
    setBody("");
    setPinned(false);
  };

  return (
    <div className="stagger">
      <div className="mb-5">
        <p className="text-[13px] font-semibold text-flame-600">Communications</p>
        <h1 className="text-[28px] font-bold tracking-[-0.03em] mt-0.5">Announcements</h1>
        <p className="text-[14.5px] text-ink-soft mt-1">
          Messages shown on every learner's dashboard. Pin one to make it the banner.
        </p>
      </div>

      <div className="grid lg:grid-cols-[400px_1fr] gap-4">
        <Card className="p-5 h-fit">
          <h3 className="text-[17px] font-bold mb-4 flex items-center gap-2">
            <Plus size={17} className="text-flame-600" /> New announcement
          </h3>
          <form onSubmit={submit} className="space-y-3">
            <label className="block">
              <span className="text-[13px] font-semibold text-ink-soft">Title</span>
              <input
                className={inputCls}
                placeholder="Level 3 labs are live"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </label>
            <label className="block">
              <span className="text-[13px] font-semibold text-ink-soft">Message</span>
              <textarea
                className={textareaCls + " h-32"}
                placeholder="Tell learners what changed and what to do next…"
                value={body}
                onChange={(e) => setBody(e.target.value)}
                required
              />
            </label>
            <div className="grid grid-cols-2 gap-3">
              <label className="block">
                <span className="text-[13px] font-semibold text-ink-soft">Audience</span>
                <select
                  className={inputCls}
                  value={audience}
                  onChange={(e) => setAudience(e.target.value as typeof audience)}
                >
                  <option value="all">Everyone</option>
                  <option value="active">Active only</option>
                  <option value="trial">Trial only</option>
                </select>
              </label>
              <label className="block">
                <span className="text-[13px] font-semibold text-ink-soft">Pin as banner</span>
                <select
                  className={inputCls}
                  value={pinned ? "yes" : "no"}
                  onChange={(e) => setPinned(e.target.value === "yes")}
                >
                  <option value="no">No</option>
                  <option value="yes">Yes</option>
                </select>
              </label>
            </div>
            <Button type="submit" className="w-full">
              <Send size={16} /> Publish announcement
            </Button>
          </form>
        </Card>

        <div className="space-y-3">
          {state.announcements.map((a) => (
            <Card key={a.id} className={cx("p-5", a.pinned && "ring-2 ring-flame-400/70")}>
              <div className="flex items-start gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-[16.5px] font-bold">{a.title}</h3>
                    <Pill tone="muted">{a.audience}</Pill>
                    {a.pinned && (
                      <Pill tone="flame">
                        <Pin size={12} /> pinned
                      </Pill>
                    )}
                  </div>
                  <p className="text-[14.5px] text-ink-soft mt-1.5 leading-relaxed">{a.body}</p>
                  <p className="text-[12.5px] text-ink-mute mt-2">{timeAgo(a.createdAt)}</p>
                </div>
                <div className="flex gap-1.5 shrink-0">
                  <button
                    onClick={() => togglePinned(a.id)}
                    className="grid place-items-center size-9 rounded-full border border-line hover:bg-navy-50 transition"
                    title="Pin / unpin"
                  >
                    <Pin size={15} className={a.pinned ? "text-flame-600" : "text-ink-mute"} />
                  </button>
                  <button
                    onClick={() => deleteAnnouncement(a.id)}
                    className="grid place-items-center size-9 rounded-full border border-line hover:bg-rose-100 transition"
                    title="Delete"
                  >
                    <Trash2 size={15} className="text-ink-mute" />
                  </button>
                </div>
              </div>
            </Card>
          ))}
          {state.announcements.length === 0 && (
            <Card className="p-8 text-center text-[14.5px] text-ink-mute">
              No announcements yet — publish the first one.
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

/* ============================================================
   Settings
   ============================================================ */

export const AdminSettings: React.FC = () => {
  const { state, updateSettings, resetDemo } = useStore();
  const [form, setForm] = React.useState(state.settings);
  const [saved, setSaved] = React.useState(false);
  const [confirm, setConfirm] = React.useState(false);

  React.useEffect(() => setForm(state.settings), [state.settings]);

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings(form);
    setSaved(true);
    setTimeout(() => setSaved(false), 2200);
  };

  return (
    <div className="stagger">
      <div className="mb-5">
        <p className="text-[13px] font-semibold text-flame-600">Platform</p>
        <h1 className="text-[28px] font-bold tracking-[-0.03em] mt-0.5">Settings</h1>
        <p className="text-[14.5px] text-ink-soft mt-1">
          Pricing, brand copy and operational switches for GRCHub.
        </p>
      </div>

      <div className="grid lg:grid-cols-[1.4fr_1fr] gap-4">
        <Card className="p-6">
          <form onSubmit={save} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <label className="block">
                <span className="text-[13px] font-semibold text-ink-soft">Platform name</span>
                <input
                  className={inputCls}
                  value={form.platformName}
                  onChange={(e) => setForm({ ...form, platformName: e.target.value })}
                />
              </label>
              <label className="block">
                <span className="text-[13px] font-semibold text-ink-soft">Support email</span>
                <input
                  className={inputCls}
                  value={form.supportEmail}
                  onChange={(e) => setForm({ ...form, supportEmail: e.target.value })}
                />
              </label>
            </div>

            <label className="block">
              <span className="text-[13px] font-semibold text-ink-soft">Tagline</span>
              <input
                className={inputCls}
                value={form.tagline}
                onChange={(e) => setForm({ ...form, tagline: e.target.value })}
              />
            </label>

            <div className="grid sm:grid-cols-3 gap-4">
              <label className="block">
                <span className="text-[13px] font-semibold text-ink-soft">Monthly price</span>
                <input
                  className={inputCls}
                  type="number"
                  step="0.01"
                  value={form.monthlyPrice}
                  onChange={(e) => setForm({ ...form, monthlyPrice: Number(e.target.value) })}
                />
              </label>
              <label className="block">
                <span className="text-[13px] font-semibold text-ink-soft">Currency</span>
                <input
                  className={inputCls}
                  value={form.currency}
                  onChange={(e) => setForm({ ...form, currency: e.target.value })}
                />
              </label>
              <label className="block">
                <span className="text-[13px] font-semibold text-ink-soft">Guarantee (days)</span>
                <input
                  className={inputCls}
                  type="number"
                  value={form.trialDays}
                  onChange={(e) => setForm({ ...form, trialDays: Number(e.target.value) })}
                />
              </label>
            </div>

            <div className="rounded-2xl border border-line divide-y divide-line">
              <SettingToggle
                label="Maintenance mode"
                hint="Show a maintenance notice instead of the learner app"
                value={form.maintenanceMode}
                onChange={(v) => setForm({ ...form, maintenanceMode: v })}
              />
              <SettingToggle
                label="Leaderboard enabled"
                hint="Public XP ranking across learners"
                value={form.leaderboardEnabled}
                onChange={(v) => setForm({ ...form, leaderboardEnabled: v })}
              />
              <SettingToggle
                label="Daily quest enabled"
                hint="+25 XP bonus for the first activity each day"
                value={form.dailyQuestEnabled}
                onChange={(v) => setForm({ ...form, dailyQuestEnabled: v })}
              />
            </div>

            <div className="flex items-center gap-3">
              <Button type="submit">Save settings</Button>
              {saved && (
                <span className="text-[13.5px] font-semibold text-mint-500">Saved ✓</span>
              )}
            </div>
          </form>
        </Card>

        <div className="space-y-4">
          <Card className="p-5">
            <h3 className="text-[17px] font-bold mb-3">System snapshot</h3>
            <dl className="space-y-2.5 text-[14px]">
              {[
                ["Users", `${state.users.length}`],
                ["Invoices", `${state.invoices.length}`],
                ["Certificates", `${state.certificates.length}`],
                ["Announcements", `${state.announcements.length}`],
                ["Lessons", `${LESSONS.length}`],
                ["Questions", `${QUIZ_QUESTIONS.length}`],
                ["Labs / Games", `${LABS.length} / ${GAMES.length}`],
                ["Current price", formatEUR(state.settings.monthlyPrice)],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between border-b border-line pb-2 last:border-0">
                  <dt className="text-ink-mute">{k}</dt>
                  <dd className="font-bold">{v}</dd>
                </div>
              ))}
            </dl>
          </Card>

          <Card className="p-5">
            <h3 className="text-[17px] font-bold mb-2">Demo data</h3>
            <p className="text-[13.5px] text-ink-soft mb-3">
              This build persists everything in the browser. Resetting restores the seeded
              dataset (186 accounts, invoices, certificates).
            </p>
            {!confirm ? (
              <Button variant="secondary" size="sm" onClick={() => setConfirm(true)}>
                Reset demo data
              </Button>
            ) : (
              <div className="rounded-2xl bg-rose-100 p-3">
                <p className="text-[13.5px] font-semibold text-rose-500 mb-2">
                  All local progress will be discarded.
                </p>
                <div className="flex gap-2">
                  <Button size="sm" variant="danger" className="flex-1" onClick={() => { resetDemo(); setConfirm(false); }}>
                    Reset now
                  </Button>
                  <Button size="sm" variant="secondary" className="flex-1" onClick={() => setConfirm(false)}>
                    Cancel
                  </Button>
                </div>
              </div>
            )}
          </Card>

          <Card className="p-5">
            <div className="flex items-center gap-2 mb-2">
              <Award size={17} className="text-flame-600" />
              <h3 className="text-[17px] font-bold">Roles</h3>
            </div>
            <p className="text-[13.5px] text-ink-soft">
              Admin access is granted per account from the user drawer (Role → admin). Admins see
              the console link in the learner app automatically.
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
};

const SettingToggle: React.FC<{
  label: string;
  hint: string;
  value: boolean;
  onChange: (v: boolean) => void;
}> = ({ label, hint, value, onChange }) => (
  <div className="flex items-center justify-between gap-3 px-4 py-3">
    <div>
      <p className="text-[14.5px] font-semibold">{label}</p>
      <p className="text-[12.5px] text-ink-mute">{hint}</p>
    </div>
    <button
      onClick={() => onChange(!value)}
      className={cx("w-12 h-7 rounded-full p-1 transition-colors shrink-0", value ? "bg-mint-500" : "bg-navy-200")}
      aria-pressed={value}
    >
      <span className={cx("block size-5 rounded-full bg-white shadow transition-transform", value && "translate-x-5")} />
    </button>
  </div>
);
