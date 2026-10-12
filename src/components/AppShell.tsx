import React from "react";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import {
  Award,
  BookOpen,
  Dices,
  Flame,
  GraduationCap,
  Home,
  Library as LibraryIcon,
  LogOut,
  Menu,
  Moon,
  Shield,
  Sun,
  Trophy,
  User as UserIcon,
  Volume2,
  VolumeX,
  X,
  Zap,
} from "lucide-react";
import { useStore } from "../store/StoreContext";
import { Avatar, Logo, Pill } from "./ui";
import { Aurora } from "./atmosphere/Aurora";
import { Mascot } from "./mascot/Mascot";
import { cx } from "../lib/cn";
import { overallProgress, rankOf } from "../store/selectors";
import { PROGRAM_WEEKS } from "../types";
import { getPrefs, setPref, subscribePrefs } from "../lib/preferences";
import { playSfx } from "../lib/audio";

const NAV = [
  { to: "/app", label: "Journey", icon: Home, end: true },
  { to: "/app/learn", label: "Learn", icon: BookOpen },
  { to: "/app/practice", label: "Practice", icon: Dices },
  { to: "/app/library", label: "Library", icon: LibraryIcon },
  { to: "/app/badges", label: "Badges", icon: Award },
  { to: "/app/certificates", label: "Certificates", icon: GraduationCap },
  { to: "/app/leaderboard", label: "Leaderboard", icon: Trophy },
];

/** Five primary destinations shown in the fixed bottom tab bar (< lg). */
const BOTTOM_NAV = [
  { to: "/app", label: "Journey", icon: Home, end: true },
  { to: "/app/learn", label: "Learn", icon: BookOpen },
  { to: "/app/practice", label: "Practice", icon: Dices },
  { to: "/app/library", label: "Library", icon: LibraryIcon },
  { to: "/app/profile", label: "Profile", icon: UserIcon },
];

/** 1480 → "1.5k" (compact XP read-out in the mobile top bar). */
const shortXp = (xp: number): string =>
  xp >= 1000 ? `${(xp / 1000).toFixed(1).replace(/\.0$/, "")}k` : String(xp);

/** Shared chrome for the icon-only top-bar toggles. */
const ICON_BTN =
  "grid place-items-center size-9 shrink-0 rounded-full border border-line text-ink-soft " +
  "hover:bg-navy-50 hover:text-ink transition active:scale-90 " +
  "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-flame-200";

export const AppShell: React.FC = () => {
  const { user, logout, state } = useStore();
  const nav = useNavigate();
  const loc = useLocation();
  const [open, setOpen] = React.useState(false);
  const [menu, setMenu] = React.useState(false);
  const [hintIndex, setHintIndex] = React.useState(0);
  const prefs = React.useSyncExternalStore(subscribePrefs, getPrefs);

  const burgerRef = React.useRef<HTMLButtonElement>(null);
  const drawerRef = React.useRef<HTMLDivElement>(null);
  const avatarRef = React.useRef<HTMLButtonElement>(null);

  React.useEffect(() => {
    setOpen(false);
    setMenu(false);
    window.scrollTo(0, 0);
  }, [loc.pathname]);

  /* Drawer / account menu: focus the first item on open, Escape closes
     and returns focus to the control that opened it. */
  React.useEffect(() => {
    if (!open && !menu) return;
    if (open) drawerRef.current?.querySelector<HTMLElement>("a, button")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (open) {
        setOpen(false);
        burgerRef.current?.focus();
      } else {
        setMenu(false);
        avatarRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, menu]);

  /* Rotate Sage's sidebar hint every few seconds. Plain text only, so it
     is completely safe under prefers-reduced-motion. */
  React.useEffect(() => {
    const id = window.setInterval(() => setHintIndex((i) => i + 1), 6500);
    return () => window.clearInterval(id);
  }, []);

  if (!user) return null;

  const progress = overallProgress(user);
  const week = Math.min(
    PROGRAM_WEEKS,
    Math.max(1, Math.ceil((progress / 100) * PROGRAM_WEEKS)),
  );

  /* Short, time-of-progress hint for the sidebar mascot (≤ 2 lines). */
  const sageHints: string[] = [];
  if (user.progress.dailyQuestDone)
    sageHints.push("Daily quest cleared — nice work today.");
  else sageHints.push("Finish today's quest for a +25 XP bonus.");
  if (user.progress.streak >= 3)
    sageHints.push(`${user.progress.streak} days running — keep the streak alive!`);
  sageHints.push(
    progress <= 0
      ? "Your first lesson is one tap away."
      : progress < 50
        ? `Week ${week} — momentum is building.`
        : `Week ${week} — the GRC Master badge is in sight.`,
  );
  sageHints.push("Small steps every day beat one big sprint.");
  const sageHint = sageHints[hintIndex % sageHints.length];

  const toggleTheme = () => {
    playSfx("tap");
    setPref("theme", prefs.theme === "dark" ? "light" : "dark");
  };

  const toggleSound = () => {
    const next = !prefs.sound;
    // Play before switching off, after switching on, so the tap is always audible.
    if (next) {
      setPref("sound", true);
      playSfx("tap");
    } else {
      playSfx("tap");
      setPref("sound", false);
    }
  };

  const side = (
    <nav className="flex flex-col gap-1 p-3" aria-label="Learner sections">
      {NAV.map(({ to, label, icon: Icon, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          className={({ isActive }) =>
            cx(
              "group relative flex items-center gap-3 rounded-2xl px-3.5 py-2.5 text-[14.5px] font-semibold transition-all duration-200",
              isActive
                ? "bg-navy-800 text-white shadow-[0_10px_22px_-14px_rgba(7,22,52,0.9)]"
                : "text-ink-soft hover:bg-white hover:text-ink hover:shadow-card",
            )
          }
        >
          {({ isActive }) => (
            <>
              {isActive && (
                <>
                  {/* soft flame rail on the active edge */}
                  <span
                    aria-hidden
                    className="absolute left-0 top-1/2 -translate-y-1/2 h-7 w-[3px] rounded-r-full bg-gradient-to-b from-flame-300 to-flame-500"
                  />
                  {/* soft inner glow */}
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-0 rounded-2xl"
                    style={{ boxShadow: "inset 0 0 22px -6px rgba(255,122,24,0.55)" }}
                  />
                </>
              )}
              <Icon size={18} strokeWidth={2.2} />
              {label}
            </>
          )}
        </NavLink>
      ))}
      {user.role === "admin" && (
        <NavLink
          to="/admin"
          className="mt-2 flex items-center gap-3 rounded-2xl px-3.5 py-2.5 text-[14.5px] font-semibold bg-flame-100 text-flame-700 hover:bg-flame-200 transition"
        >
          <Shield size={18} strokeWidth={2.2} />
          Admin console
        </NavLink>
      )}
    </nav>
  );

  return (
    <div className="min-h-screen bg-canvas">
      {/* ---------- skip link (first focusable element) ---------- */}
      <a href="#main" className="skip-link">
        Skip to main content
      </a>

      {/* ---------- ambient atmosphere (behind everything) ---------- */}
      <Aurora variant="app" />

      {/* ---------- top bar ---------- */}
      <header className="sticky top-0 z-40 glass border-b border-[rgba(11,30,61,0.08)]">
        <div className="max-w-[1360px] mx-auto px-4 md:px-6 h-16 flex items-center gap-2 md:gap-3 lg:gap-4">
          <button
            ref={burgerRef}
            className="lg:hidden grid place-items-center size-10 shrink-0 rounded-full hover:bg-navy-50 transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-flame-200"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            aria-controls="mobile-nav-drawer"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>

          <button
            onClick={() => nav("/app")}
            className="shrink-0 rounded-xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-flame-200"
            aria-label="GRCHub home"
          >
            {/* hideWordmark keeps the mobile top bar to logo + essentials */}
            <Logo hideWordmark />
          </button>

          {/* stats: compact essentials on phones, full pills from md up */}
          <div className="flex items-center gap-1.5 sm:gap-2 ml-1 sm:ml-2 min-w-0 shrink">
            <div className="flex md:hidden items-center gap-1.5 min-w-0">
              <Pill tone="flame" className="shrink-0">
                <span className="flame-flicker">
                  <Flame size={13} />
                </span>{" "}
                {user.progress.streak}
              </Pill>
              <Pill tone="navy" className="shrink-0">
                <Zap size={13} />
                <span key={user.progress.xp} className="inline-flex animate-pop">
                  {shortXp(user.progress.xp)}
                </span>
              </Pill>
            </div>

            <div className="hidden md:flex items-center gap-2">
              <Pill tone="flame">
                <span className="flame-flicker">
                  <Flame size={13} />
                </span>{" "}
                {user.progress.streak} day streak
              </Pill>
              <Pill tone="navy">
                <Zap size={13} />
                <span key={user.progress.xp} className="inline-flex animate-pop">
                  {user.progress.xp.toLocaleString()}
                </span>{" "}
                XP
              </Pill>
              {/* rank joins at lg so the md bar never has to wrap its pills */}
              <span className="hidden lg:block">
                <Pill tone="mint">{rankOf(user)}</Pill>
              </span>
            </div>
          </div>

          <div className="flex-1" />

          <div className="hidden sm:flex items-center gap-2 w-28 lg:w-40 shrink-0">
            <div className="flex-1 h-2 rounded-full bg-navy-100 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-flame-400 to-flame-600 progress-sheen transition-all duration-700"
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="text-[12px] font-bold text-ink-soft">{progress}%</span>
          </div>

          {/* ---------- quick toggles ---------- */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              className={ICON_BTN}
              onClick={toggleTheme}
              aria-label={
                prefs.theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
              }
              title={prefs.theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            >
              {prefs.theme === "dark" ? <Moon size={17} /> : <Sun size={17} />}
            </button>
            <button
              type="button"
              className={ICON_BTN}
              onClick={toggleSound}
              aria-label={prefs.sound ? "Mute sound effects" : "Unmute sound effects"}
              title={prefs.sound ? "Mute sound effects" : "Unmute sound effects"}
              aria-pressed={!prefs.sound}
            >
              {prefs.sound ? <Volume2 size={17} /> : <VolumeX size={17} />}
            </button>
          </div>

          <div className="relative shrink-0">
            <button
              ref={avatarRef}
              onClick={() => setMenu((v) => !v)}
              className="flex items-center gap-2 rounded-full pl-1 pr-1 sm:pr-2 py-1 hover:bg-navy-50 transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-flame-200"
              aria-label={`Account menu for ${user.name}`}
              aria-haspopup="menu"
              aria-expanded={menu}
            >
              <Avatar name={user.name} color={user.avatarColor} size={34} />
              <span className="hidden sm:block text-[14px] font-semibold text-ink max-w-[120px] truncate">
                {user.name.split(" ")[0]}
              </span>
            </button>
            <AnimatePresence>
              {menu && (
                <motion.div
                  initial={{ opacity: 0, y: -8, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.97 }}
                  transition={{ duration: 0.16 }}
                  className="absolute right-0 mt-2 w-60 bg-white rounded-2xl shadow-pop border border-line overflow-hidden"
                  role="menu"
                  aria-label="Account"
                >
                  <div className="p-4 border-b border-line">
                    <p className="text-[14.5px] font-bold text-ink truncate">{user.name}</p>
                    <p className="text-[12.5px] text-ink-mute truncate">{user.email}</p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      <Pill tone="flame">{user.progress.xp.toLocaleString()} XP</Pill>
                      <Pill tone="mint">{state.settings.monthlyPrice.toFixed(2)} €/mo</Pill>
                    </div>
                  </div>
                  <button
                    onClick={() => nav("/app/profile")}
                    className="w-full flex items-center gap-2.5 px-4 py-3 text-[14px] font-semibold text-ink-soft hover:bg-navy-50 transition"
                  >
                    <UserIcon size={16} /> Profile &amp; billing
                  </button>
                  {user.role === "admin" && (
                    <button
                      onClick={() => nav("/admin")}
                      className="w-full flex items-center gap-2.5 px-4 py-3 text-[14px] font-semibold text-ink-soft hover:bg-navy-50 transition"
                    >
                      <Shield size={16} /> Admin console
                    </button>
                  )}
                  <button
                    onClick={() => {
                      logout();
                      nav("/");
                    }}
                    className="w-full flex items-center gap-2.5 px-4 py-3 text-[14px] font-semibold text-rose-500 hover:bg-rose-100/60 transition border-t border-line"
                  >
                    <LogOut size={16} /> Sign out
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </header>

      <div className="max-w-[1360px] mx-auto px-4 md:px-6 flex gap-6 pt-6 pb-16 shell-main relative z-10">
        {/* ---------- side rail ---------- */}
        <aside className="hidden lg:block w-[236px] shrink-0">
          <div className="sticky top-24">
            <div className="bg-white/70 backdrop-blur-xl border border-[rgba(11,30,61,0.07)] rounded-[24px] shadow-card overflow-hidden">
              {side}
            </div>

            <div className="mt-4 rounded-[24px] p-5 bg-gradient-to-br from-navy-800 to-navy-900 text-white shadow-navy relative overflow-hidden">
              <div
                aria-hidden
                className="absolute -right-10 -top-10 size-32 rounded-full blur-2xl opacity-40"
                style={{ background: "radial-gradient(circle, #ff7a18 0%, transparent 70%)" }}
              />
              <p className="relative text-[11px] font-bold uppercase tracking-[0.16em] text-flame-400 flex items-center gap-1.5">
                <span className="flame-flicker">
                  <Flame size={13} />
                </span>
                Daily quest
              </p>
              <p className="relative text-[15px] font-bold mt-1.5 leading-snug">
                {user.progress.dailyQuestDone ? "Quest complete ✓" : "Finish one activity today"}
              </p>
              <p className="relative text-[13px] text-navy-200 mt-1">
                {user.progress.dailyQuestDone ? "Come back tomorrow for a new one" : "+25 XP bonus"}
              </p>
              <div className="relative mt-3 h-1.5 rounded-full bg-white/15 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-flame-400 to-flame-600 transition-all progress-sheen"
                  style={{ width: user.progress.dailyQuestDone ? "100%" : "8%" }}
                />
              </div>
            </div>

            {/* Sage — the guide owl, keeping company by the quest card */}
            <Mascot
              mood="idle"
              size={110}
              message={sageHint}
              className="mt-4 mx-auto"
            />
          </div>
        </aside>

        {/* ---------- mobile drawer ---------- */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="lg:hidden fixed inset-0 z-30"
            >
              <div className="absolute inset-0 bg-navy-950/40 backdrop-blur-sm" onClick={() => setOpen(false)} />
              <motion.div
                ref={drawerRef}
                id="mobile-nav-drawer"
                initial={{ x: -40, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -40, opacity: 0 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className="absolute left-3 top-20 w-[250px] bg-white rounded-3xl shadow-pop overflow-hidden"
                role="dialog"
                aria-modal="true"
                aria-label="Navigation menu"
              >
                {side}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <main id="main" tabIndex={-1} role="main" className="flex-1 min-w-0 focus:outline-none">
          <Outlet />
        </main>
      </div>

      {/* ---------- fixed bottom tab bar (mobile only) ---------- */}
      <nav
        aria-label="Primary"
        className="bottom-nav lg:hidden fixed inset-x-0 bottom-0 z-20 glass border-t border-line"
      >
        <ul className="grid grid-cols-5 list-none m-0 p-0">
          {BOTTOM_NAV.map(({ to, label, icon: Icon, end }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={end}
                className={({ isActive }) =>
                  cx(
                    "relative flex flex-col items-center justify-center gap-0.5 min-h-[56px] px-1 pt-2 pb-1.5",
                    "text-[10px] font-bold uppercase tracking-[0.04em] transition-colors",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-flame-500",
                    isActive
                      ? "text-flame-600 bg-flame-50"
                      : "text-ink-mute hover:text-ink",
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <span
                        aria-hidden
                        className="absolute top-0 left-1/2 -translate-x-1/2 h-[3px] w-9 rounded-b-full bg-flame-500"
                      />
                    )}
                    <Icon size={20} strokeWidth={2.2} />
                    <span className="leading-none">{label}</span>
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
};
