import React from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import {
  Award,
  Ban,
  ChevronLeft,
  ChevronRight,
  Download,
  FileText,
  Filter,
  Mail,
  RefreshCw,
  Search,
  ShieldCheck,
  Trash2,
  UserCheck,
  X,
} from "lucide-react";
import { useStore } from "../store/StoreContext";
import type { User, UserStatus } from "../types";
import { allLevelStatus, completionOf, rankOf } from "../store/selectors";
import {
  Avatar,
  BadgeMedallion,
  Button,
  Card,
  Pill,
  ProgressBar,
  inputCls,
} from "../components/ui";
import { BADGES, RARITY_GRADIENT } from "../data/badges";
import { LESSONS, LEVELS_ALL } from "../data/curriculum";
import { QUIZZES } from "../data/quizBank";
import { LABS } from "../data/labs";
import { formatDate, formatEUR, timeAgo } from "../lib/format";
import { cx } from "../lib/cn";

const STATUS_TONE: Record<UserStatus, "mint" | "sky" | "gold" | "muted" | "flame"> = {
  active: "mint",
  trial: "sky",
  past_due: "gold",
  cancelled: "muted",
  suspended: "flame",
};

const PAGE = 12;

type SortKey = "xp" | "joined" | "active" | "name" | "progress";

export const AdminUsers: React.FC = () => {
  const { state, updateUser, deleteUser, resetUserProgress } = useStore();
  const nav = useNavigate();
  const [params, setParams] = useSearchParams();

  const [q, setQ] = React.useState("");
  const [status, setStatus] = React.useState<"all" | UserStatus>("all");
  const [role, setRole] = React.useState<"all" | "learner" | "admin">("all");
  const [sort, setSort] = React.useState<SortKey>("xp");
  const [page, setPage] = React.useState(0);
  const [selected, setSelected] = React.useState<string[]>([]);
  const [confirmDelete, setConfirmDelete] = React.useState<string | null>(null);

  const openId = params.get("u");
  const openUser = state.users.find((u) => u.id === openId) ?? null;

  const setOpen = (id: string | null) => {
    const next = new URLSearchParams(params);
    if (id) next.set("u", id);
    else next.delete("u");
    setParams(next, { replace: true });
  };

  const learners = state.users.filter((u) => u.role === "learner");
  const adminUsers = state.users.filter((u) => u.role === "admin");

  const filtered = React.useMemo(() => {
    const term = q.trim().toLowerCase();
    const base = state.users.filter((u) => {
      if (term && !`${u.name} ${u.email} ${u.country}`.toLowerCase().includes(term)) return false;
      if (status !== "all" && u.status !== status) return false;
      if (role !== "all" && u.role !== role) return false;
      return true;
    });
    const sorted = [...base].sort((a, b) => {
      switch (sort) {
        case "name":
          return a.name.localeCompare(b.name);
        case "joined":
          return b.joinedAt - a.joinedAt;
        case "active":
          return b.lastActiveAt - a.lastActiveAt;
        case "progress":
          return completionOf(b) - completionOf(a);
        default:
          return b.progress.xp - a.progress.xp;
      }
    });
    return sorted;
  }, [state.users, q, status, role, sort]);

  const pages = Math.max(1, Math.ceil(filtered.length / PAGE));
  const current = Math.min(page, pages - 1);
  const rows = filtered.slice(current * PAGE, current * PAGE + PAGE);

  React.useEffect(() => {
    setPage(0);
  }, [q, status, role, sort]);

  const toggleSelect = (id: string) =>
    setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  const bulkStatus = (s: UserStatus) => {
    selected.forEach((id) => updateUser(id, { status: s }));
    setSelected([]);
  };

  const exportCsv = () => {
    const head = "name,email,status,role,country,xp,progress,joined,lastActive\n";
    const body = filtered
      .map((u) =>
        [
          u.name,
          u.email,
          u.status,
          u.role,
          u.country,
          u.progress.xp,
          `${completionOf(u)}%`,
          new Date(u.joinedAt).toISOString().slice(0, 10),
          new Date(u.lastActiveAt).toISOString().slice(0, 10),
        ].join(","),
      )
      .join("\n");
    const blob = new Blob([head + body], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "grchub-users.csv";
    a.click();
  };

  return (
    <div className="stagger">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-5">
        <div>
          <p className="text-[13px] font-semibold text-flame-600">User management</p>
          <h1 className="text-[28px] font-bold tracking-[-0.03em] mt-0.5">
            Users <span className="text-ink-mute text-[20px]">({state.users.length})</span>
          </h1>
          <p className="text-[14.5px] text-ink-soft mt-1">
            {learners.length} learners · {adminUsers.length} admins · search, filter, inspect
            and act on any account.
          </p>
        </div>
        <Button variant="secondary" size="sm" onClick={exportCsv}>
          <Download size={15} /> Export CSV
        </Button>
      </div>

      {/* toolbar */}
      <Card className="p-4 mb-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 h-11 flex-1 min-w-[220px] rounded-full bg-navy-50 border border-line px-4">
            <Search size={16} className="text-ink-mute" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search by name, email or country…"
              className="bg-transparent w-full text-[14.5px] outline-none placeholder:text-ink-mute"
            />
            {q && (
              <button onClick={() => setQ("")}>
                <X size={15} className="text-ink-mute hover:text-ink" />
              </button>
            )}
          </div>

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as typeof status)}
            className="h-11 rounded-full border border-line bg-white px-4 text-[14px] font-semibold outline-none focus:border-flame-400"
          >
            <option value="all">All statuses</option>
            <option value="active">Active</option>
            <option value="trial">Trial</option>
            <option value="past_due">Past due</option>
            <option value="cancelled">Cancelled</option>
            <option value="suspended">Suspended</option>
          </select>

          <select
            value={role}
            onChange={(e) => setRole(e.target.value as typeof role)}
            className="h-11 rounded-full border border-line bg-white px-4 text-[14px] font-semibold outline-none focus:border-flame-400"
          >
            <option value="all">All roles</option>
            <option value="learner">Learners</option>
            <option value="admin">Admins</option>
          </select>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
            className="h-11 rounded-full border border-line bg-white px-4 text-[14px] font-semibold outline-none focus:border-flame-400"
          >
            <option value="xp">Sort: XP</option>
            <option value="progress">Sort: Progress</option>
            <option value="joined">Sort: Newest</option>
            <option value="active">Sort: Last active</option>
            <option value="name">Sort: Name</option>
          </select>
        </div>

        <AnimatePresence>
          {selected.length > 0 && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="mt-3 flex flex-wrap items-center gap-2 rounded-2xl bg-navy-800 text-white px-4 py-3">
                <span className="text-[13.5px] font-semibold">
                  {selected.length} selected
                </span>
                <div className="flex-1" />
                <Button size="sm" variant="mint" onClick={() => bulkStatus("active")}>
                  <UserCheck size={14} /> Activate
                </Button>
                <Button size="sm" variant="secondary" onClick={() => bulkStatus("suspended")}>
                  <Ban size={14} /> Suspend
                </Button>
                <Button
                  size="sm"
                  variant="danger"
                  onClick={() => {
                    selected.forEach((id) => deleteUser(id));
                    setSelected([]);
                  }}
                >
                  <Trash2 size={14} /> Delete
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </Card>

      {/* table */}
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <div className="min-w-[940px]">
            <div className="grid grid-cols-[40px_2fr_120px_110px_150px_90px_120px_110px] gap-2 px-5 py-3.5 bg-navy-50 text-[11.5px] font-bold uppercase tracking-[0.1em] text-ink-mute">
              <span>
                <input
                  type="checkbox"
                  className="accent-[#ff7a18] size-4"
                  checked={rows.length > 0 && rows.every((r) => selected.includes(r.id))}
                  onChange={(e) =>
                    setSelected(e.target.checked ? rows.map((r) => r.id) : [])
                  }
                />
              </span>
              <span>Learner</span>
              <span>Status</span>
              <span>Plan</span>
              <span>Rank</span>
              <span className="text-right">XP</span>
              <span>Progress</span>
              <span>Last active</span>
            </div>

            <div className="divide-y divide-line">
              {rows.map((u) => (
                <div
                  key={u.id}
                  className={cx(
                    "grid grid-cols-[40px_2fr_120px_110px_150px_90px_120px_110px] gap-2 items-center px-5 py-3.5 transition cursor-pointer hover:bg-navy-50/70",
                    selected.includes(u.id) && "bg-flame-50",
                  )}
                  onClick={() => setOpen(u.id)}
                >
                  <span onClick={(e) => e.stopPropagation()}>
                    <input
                      type="checkbox"
                      className="accent-[#ff7a18] size-4"
                      checked={selected.includes(u.id)}
                      onChange={() => toggleSelect(u.id)}
                    />
                  </span>
                  <div className="flex items-center gap-3 min-w-0">
                    <Avatar name={u.name} color={u.avatarColor} size={38} />
                    <div className="min-w-0">
                      <p className="text-[14.5px] font-semibold truncate flex items-center gap-1.5">
                        {u.name}
                        {u.role === "admin" && <ShieldCheck size={13} className="text-navy-500" />}
                      </p>
                      <p className="text-[12.5px] text-ink-mute truncate">{u.email}</p>
                    </div>
                  </div>
                  <span>
                    <Pill tone={STATUS_TONE[u.status]}>{u.status}</Pill>
                  </span>
                  <span className="text-[13.5px] text-ink-soft">
                    {u.plan === "monthly" ? `${u.monthlyPrice.toFixed(2)} €` : "—"}
                  </span>
                  <span className="text-[13.5px] font-semibold text-ink-soft truncate">
                    {rankOf(u)}
                  </span>
                  <span className="text-right text-[14px] font-bold text-navy-700">
                    {u.progress.xp.toLocaleString()}
                  </span>
                  <div>
                    <ProgressBar value={completionOf(u)} size="sm" tone="flame" />
                    <span className="text-[11.5px] text-ink-mute">{completionOf(u)}%</span>
                  </div>
                  <span className="text-[12.5px] text-ink-mute">{timeAgo(u.lastActiveAt)}</span>
                </div>
              ))}

              {rows.length === 0 && (
                <div className="px-5 py-12 text-center">
                  <p className="text-[15px] font-semibold">No users match those filters</p>
                  <p className="text-[13.5px] text-ink-mute mt-1">Try clearing the search term.</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* pagination */}
        <div className="flex items-center justify-between px-5 py-3.5 border-t border-line bg-navy-50/50">
          <span className="text-[13px] text-ink-mute">
            Showing {rows.length ? current * PAGE + 1 : 0}–
            {Math.min(filtered.length, (current + 1) * PAGE)} of {filtered.length}
          </span>
          <div className="flex items-center gap-2">
            <button
              disabled={current === 0}
              onClick={() => setPage(current - 1)}
              className="grid place-items-center size-9 rounded-full border border-line bg-white disabled:opacity-40 hover:border-navy-300 transition"
            >
              <ChevronLeft size={16} />
            </button>
            <span className="text-[13.5px] font-semibold px-1">
              {current + 1} / {pages}
            </span>
            <button
              disabled={current >= pages - 1}
              onClick={() => setPage(current + 1)}
              className="grid place-items-center size-9 rounded-full border border-line bg-white disabled:opacity-40 hover:border-navy-300 transition"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </Card>

      {/* detail drawer */}
      <AnimatePresence>
        {openUser && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-navy-950/45 backdrop-blur-[3px] z-40"
              onClick={() => setOpen(null)}
            />
            <motion.aside
              initial={{ x: 60, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 60, opacity: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 28 }}
              className="fixed right-0 top-0 h-full w-full sm:w-[520px] bg-white z-50 shadow-pop overflow-y-auto"
            >
              <UserDetail
                user={openUser}
                onClose={() => setOpen(null)}
                onSave={(patch) => updateUser(openUser.id, patch)}
                onDelete={() => {
                  deleteUser(openUser.id);
                  setOpen(null);
                }}
                onReset={() => resetUserProgress(openUser.id)}
                confirmDelete={confirmDelete === openUser.id}
                setConfirmDelete={(v) => setConfirmDelete(v ? openUser.id : null)}
              />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

/* ============================================================
   Detail drawer
   ============================================================ */

const UserDetail: React.FC<{
  user: User;
  onClose: () => void;
  onSave: (patch: Partial<User>) => void;
  onDelete: () => void;
  onReset: () => void;
  confirmDelete: boolean;
  setConfirmDelete: (v: boolean) => void;
}> = ({ user, onClose, onSave, onDelete, onReset, confirmDelete, setConfirmDelete }) => {
  const { state } = useStore();
  const [tab, setTab] = React.useState<"overview" | "progress" | "billing" | "activity">("overview");
  const [name, setName] = React.useState(user.name);
  const [email, setEmail] = React.useState(user.email);
  const [country, setCountry] = React.useState(user.country);
  const [notes, setNotes] = React.useState(user.notes);

  React.useEffect(() => {
    setName(user.name);
    setEmail(user.email);
    setCountry(user.country);
    setNotes(user.notes);
    setTab("overview");
    setConfirmDelete(false);
  }, [user.id]); // eslint-disable-line react-hooks/exhaustive-deps

  const invoices = state.invoices.filter((i) => i.userId === user.id).slice(0, 6);
  const certs = state.certificates.filter((c) => c.holderId === user.id);
  const levels = allLevelStatus(user);
  const dirty =
    name !== user.name || email !== user.email || country !== user.country || notes !== user.notes;

  const TABS = [
    { id: "overview" as const, label: "Overview" },
    { id: "progress" as const, label: "Progress" },
    { id: "billing" as const, label: "Billing" },
    { id: "activity" as const, label: "Activity" },
  ];

  return (
    <div>
      {/* header */}
      <div className="sticky top-0 z-10 glass border-b border-line px-6 py-5">
        <div className="flex items-start gap-4">
          <Avatar name={user.name} color={user.avatarColor} size={56} />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-[20px] font-bold truncate">{user.name}</h2>
              <Pill tone={STATUS_TONE[user.status]}>{user.status}</Pill>
              {user.role === "admin" && <Pill tone="navy">Admin</Pill>}
            </div>
            <p className="text-[13.5px] text-ink-mute truncate">{user.email}</p>
          </div>
          <button onClick={onClose} className="grid place-items-center size-9 rounded-full hover:bg-navy-50 transition">
            <X size={19} />
          </button>
        </div>

        <div className="flex gap-1 mt-4">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={cx(
                "rounded-full px-3.5 h-8 text-[13px] font-semibold transition",
                tab === t.id ? "bg-navy-800 text-white" : "text-ink-soft hover:bg-navy-50",
              )}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="px-6 py-5 space-y-5">
        {/* ---------------- overview ---------------- */}
        {tab === "overview" && (
          <>
            <div className="grid grid-cols-3 gap-3">
              {[
                { l: "XP", v: user.progress.xp.toLocaleString() },
                { l: "Streak", v: `${user.progress.streak}d` },
                { l: "Badges", v: `${user.progress.badges.length}` },
              ].map((s) => (
                <div key={s.l} className="rounded-2xl bg-navy-50 px-3 py-3 text-center">
                  <p className="text-[18px] font-bold">{s.v}</p>
                  <p className="text-[11.5px] text-ink-mute mt-0.5">{s.l}</p>
                </div>
              ))}
            </div>

            <div className="space-y-3">
              <label className="block">
                <span className="text-[13px] font-semibold text-ink-soft">Full name</span>
                <input className={inputCls} value={name} onChange={(e) => setName(e.target.value)} />
              </label>
              <label className="block">
                <span className="text-[13px] font-semibold text-ink-soft">Email</span>
                <input className={inputCls} value={email} onChange={(e) => setEmail(e.target.value)} />
              </label>
              <label className="block">
                <span className="text-[13px] font-semibold text-ink-soft">Country</span>
                <input className={inputCls} value={country} onChange={(e) => setCountry(e.target.value)} />
              </label>

              <div className="grid grid-cols-2 gap-3">
                <label className="block">
                  <span className="text-[13px] font-semibold text-ink-soft">Status</span>
                  <select
                    className={inputCls}
                    value={user.status}
                    onChange={(e) => onSave({ status: e.target.value as UserStatus })}
                  >
                    <option value="active">active</option>
                    <option value="trial">trial</option>
                    <option value="past_due">past_due</option>
                    <option value="cancelled">cancelled</option>
                    <option value="suspended">suspended</option>
                  </select>
                </label>
                <label className="block">
                  <span className="text-[13px] font-semibold text-ink-soft">Role</span>
                  <select
                    className={inputCls}
                    value={user.role}
                    onChange={(e) => onSave({ role: e.target.value as "learner" | "admin" })}
                  >
                    <option value="learner">learner</option>
                    <option value="admin">admin</option>
                  </select>
                </label>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <label className="block">
                  <span className="text-[13px] font-semibold text-ink-soft">Plan</span>
                  <select
                    className={inputCls}
                    value={user.plan}
                    onChange={(e) => onSave({ plan: e.target.value as "monthly" | "none" })}
                  >
                    <option value="monthly">monthly</option>
                    <option value="none">none</option>
                  </select>
                </label>
                <label className="block">
                  <span className="text-[13px] font-semibold text-ink-soft">Price (€)</span>
                  <input
                    className={inputCls}
                    type="number"
                    step="0.01"
                    value={user.monthlyPrice}
                    onChange={(e) => onSave({ monthlyPrice: Number(e.target.value) })}
                  />
                </label>
              </div>

              <label className="block">
                <span className="text-[13px] font-semibold text-ink-soft">Internal notes</span>
                <textarea
                  className={inputCls + " h-24 py-3"}
                  placeholder="Visible to admins only…"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </label>

              <Button
                disabled={!dirty}
                onClick={() =>
                  onSave({ name, email, country, notes })
                }
                className="w-full"
              >
                Save changes
              </Button>
            </div>

            <div className="border-t border-line pt-4">
              <p className="text-[12px] font-bold uppercase tracking-[0.13em] text-ink-mute mb-3">
                Danger zone
              </p>
              <div className="flex flex-col gap-2">
                <Button variant="secondary" size="sm" onClick={onReset}>
                  <RefreshCw size={15} /> Reset progress & badges
                </Button>
                {!confirmDelete ? (
                  <Button variant="danger" size="sm" onClick={() => setConfirmDelete(true)}>
                    <Trash2 size={15} /> Delete user
                  </Button>
                ) : (
                  <div className="rounded-2xl bg-rose-100 p-3">
                    <p className="text-[13.5px] font-semibold text-rose-500 mb-2">
                      Delete {user.name} and all their data? This cannot be undone.
                    </p>
                    <div className="flex gap-2">
                      <Button size="sm" variant="danger" className="flex-1" onClick={onDelete}>
                        Delete forever
                      </Button>
                      <Button
                        size="sm"
                        variant="secondary"
                        className="flex-1"
                        onClick={() => setConfirmDelete(false)}
                      >
                        Cancel
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </>
        )}

        {/* ---------------- progress ---------------- */}
        {tab === "progress" && (
          <>
            <div className="rounded-2xl bg-navy-50 p-4">
              <div className="flex justify-between text-[13.5px] font-semibold mb-2">
                <span>Programme completion</span>
                <span>{completionOf(user)}%</span>
              </div>
              <ProgressBar value={completionOf(user)} size="md" tone="flame" />
              <p className="text-[13px] text-ink-mute mt-2">
                {user.progress.completedLessons.length}/{LESSONS.length} lessons ·{" "}
                {Object.keys(user.progress.quizResults).length}/{QUIZZES.length} quizzes ·{" "}
                {user.progress.completedLabs.length}/{LABS.length} labs
              </p>
            </div>

            <div>
              <p className="text-[12px] font-bold uppercase tracking-[0.13em] text-ink-mute mb-2.5">
                Levels
              </p>
              <div className="space-y-2">
                {levels.map((s) => (
                  <div key={s.level.id} className="flex items-center gap-3 rounded-2xl border border-line px-3.5 py-2.5">
                    <BadgeMedallion
                      icon={BADGES.find((b) => b.id === s.level.badgeId)?.icon ?? "shield"}
                      colors={RARITY_GRADIENT[BADGES.find((b) => b.id === s.level.badgeId)?.rarity ?? "common"]}
                      size={32}
                      locked={!s.complete}
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-[13.5px] font-semibold truncate">{s.level.title}</p>
                      <p className="text-[12px] text-ink-mute">
                        {s.lessonsDone}/{s.lessonsTotal} lessons
                        {s.quiz ? ` · quiz ${s.quizBest ?? "—"}%` : ""}
                      </p>
                    </div>
                    <span className="text-[12.5px] font-bold text-ink-mute">{s.percent}%</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="text-[12px] font-bold uppercase tracking-[0.13em] text-ink-mute mb-2.5">
                Badges ({user.progress.badges.length})
              </p>
              {user.progress.badges.length ? (
                <div className="flex flex-wrap gap-3">
                  {user.progress.badges.map((id) => {
                    const b = BADGES.find((x) => x.id === id);
                    if (!b) return null;
                    return (
                      <div key={id} className="flex flex-col items-center w-16 text-center gap-1">
                        <BadgeMedallion icon={b.icon} colors={RARITY_GRADIENT[b.rarity]} size={44} />
                        <span className="text-[10.5px] leading-tight">{b.name}</span>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="text-[13.5px] text-ink-mute">No badges yet.</p>
              )}
            </div>

            <div>
              <p className="text-[12px] font-bold uppercase tracking-[0.13em] text-ink-mute mb-2.5">
                Certificates ({certs.length})
              </p>
              {certs.length ? (
                <div className="space-y-2">
                  {certs.map((c) => (
                    <div key={c.id} className="flex items-center justify-between rounded-2xl border border-line px-3.5 py-2.5">
                      <div>
                        <p className="text-[13.5px] font-semibold">{c.title}</p>
                        <p className="text-[12px] font-mono text-ink-mute">{c.certNo}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-[13px] font-bold">{c.finalScore}%</p>
                        <p className="text-[11.5px] text-ink-mute">{formatDate(c.issuedAt)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-[13.5px] text-ink-mute">None issued yet.</p>
              )}
            </div>
          </>
        )}

        {/* ---------------- billing ---------------- */}
        {tab === "billing" && (
          <>
            <div className="rounded-2xl bg-gradient-to-br from-navy-800 to-navy-900 text-white p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[12px] uppercase tracking-[0.14em] text-flame-400 font-bold">
                    {user.plan === "monthly" ? "GRCHub Monthly" : "No plan"}
                  </p>
                  <p className="text-[24px] font-bold mt-1">
                    {user.monthlyPrice.toFixed(2)} €<span className="text-[14px] text-navy-300 font-medium">/mo</span>
                  </p>
                </div>
                <Pill tone={STATUS_TONE[user.status]}>{user.status}</Pill>
              </div>
              <div className="mt-4 space-y-1.5 text-[13.5px] text-navy-200">
                <p>
                  Started:{" "}
                  <span className="text-white font-semibold">
                    {user.subscriptionStartedAt ? formatDate(user.subscriptionStartedAt) : "—"}
                  </span>
                </p>
                <p>
                  Renews:{" "}
                  <span className="text-white font-semibold">
                    {user.renewsAt ? formatDate(user.renewsAt) : "—"}
                  </span>
                </p>
                <p>
                  Auto-cancel:{" "}
                  <span className="text-white font-semibold">
                    {user.cancelAtPeriodEnd ? "at period end" : "no"}
                  </span>
                </p>
              </div>
            </div>

            <div className="flex gap-2">
              <Button
                size="sm"
                variant="secondary"
                className="flex-1"
                onClick={() =>
                  onSave({
                    renewsAt: Date.now() + 30 * 86400000,
                    cancelAtPeriodEnd: false,
                    status: "active",
                  })
                }
              >
                Grant 30 days
              </Button>
              <Button
                size="sm"
                variant="secondary"
                className="flex-1"
                onClick={() => onSave({ cancelAtPeriodEnd: true })}
              >
                Cancel at period end
              </Button>
            </div>

            <div>
              <p className="text-[12px] font-bold uppercase tracking-[0.13em] text-ink-mute mb-2.5">
                Invoices
              </p>
              {invoices.length ? (
                <div className="space-y-2">
                  {invoices.map((inv) => (
                    <div key={inv.id} className="flex items-center justify-between rounded-2xl border border-line px-3.5 py-2.5">
                      <div className="flex items-center gap-2.5">
                        <FileText size={16} className="text-ink-mute" />
                        <div>
                          <p className="text-[13.5px] font-mono font-semibold">{inv.id}</p>
                          <p className="text-[12px] text-ink-mute">{formatDate(inv.date)}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-[13.5px] font-bold">{formatEUR(inv.amount)}</p>
                        <p
                          className={cx(
                            "text-[12px] font-semibold",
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
                <p className="text-[13.5px] text-ink-mute">No invoices.</p>
              )}
            </div>
          </>
        )}

        {/* ---------------- activity ---------------- */}
        {tab === "activity" && (
          <>
            <div className="flex items-center justify-between">
              <p className="text-[12px] font-bold uppercase tracking-[0.13em] text-ink-mute">
                Event log
              </p>
              <span className="text-[12.5px] text-ink-mute">
                Joined {formatDate(user.joinedAt)}
              </span>
            </div>
            <div className="space-y-3">
              {user.activity.map((a, i) => (
                <div key={i} className="flex gap-3">
                  <span
                    className={cx(
                      "mt-1.5 size-2 rounded-full shrink-0",
                      a.kind === "badge" || a.kind === "level"
                        ? "bg-flame-500"
                        : a.kind === "billing"
                          ? "bg-mint-500"
                          : a.kind === "quiz"
                            ? "bg-sky-500"
                            : "bg-navy-300",
                    )}
                  />
                  <div>
                    <p className="text-[14px] text-ink-soft leading-snug">{a.text}</p>
                    <p className="text-[12px] text-ink-mute">
                      {formatDate(a.at)} · {timeAgo(a.at)}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-2xl bg-navy-50 p-4 flex items-center gap-3">
              <Mail size={17} className="text-navy-500" />
              <p className="text-[13.5px] text-ink-soft">
                Last login: <span className="font-semibold">{timeAgo(user.lastActiveAt)}</span>
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
