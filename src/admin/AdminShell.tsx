import React from "react";
import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  Award,
  CreditCard,
  FileText,
  Gamepad2,
  LayoutDashboard,
  LogOut,
  Megaphone,
  Menu,
  Search,
  Settings as SettingsIcon,
  Shield,
  Users,
  X,
} from "lucide-react";
import { useStore } from "../store/StoreContext";
import { Avatar, Logo, Pill } from "../components/ui";
import { cx } from "../lib/cn";

const NAV = [
  { to: "/admin", label: "Overview", icon: LayoutDashboard, end: true },
  { to: "/admin/users", label: "Users", icon: Users },
  { to: "/admin/subscriptions", label: "Subscriptions", icon: CreditCard },
  { to: "/admin/content", label: "Content", icon: FileText },
  { to: "/admin/certificates", label: "Certificates", icon: Award },
  { to: "/admin/gamification", label: "Gamification", icon: Gamepad2 },
  { to: "/admin/announcements", label: "Announcements", icon: Megaphone },
  { to: "/admin/settings", label: "Settings", icon: SettingsIcon },
];

const TITLES: Record<string, string> = {
  "/admin": "Overview",
  "/admin/users": "Users",
  "/admin/subscriptions": "Subscriptions",
  "/admin/content": "Content",
  "/admin/certificates": "Certificates",
  "/admin/gamification": "Gamification",
  "/admin/announcements": "Announcements",
  "/admin/settings": "Settings",
};

export const AdminShell: React.FC = () => {
  const { user, state, logout } = useStore();
  const nav = useNavigate();
  const loc = useLocation();
  const [open, setOpen] = React.useState(false);
  const [menu, setMenu] = React.useState(false);

  React.useEffect(() => {
    setOpen(false);
    setMenu(false);
    window.scrollTo(0, 0);
  }, [loc.pathname]);

  if (!user || user.role !== "admin") return null;

  const learners = state.users.filter((u) => u.role === "learner");
  const active = learners.filter((u) => u.status === "active").length;

  const side = (
    <nav className="flex flex-col gap-1 p-3">
      <div className="px-3 pt-1 pb-3">
        <p className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-navy-400">
          Admin console
        </p>
      </div>
      {NAV.map(({ to, label, icon: Icon, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          className={({ isActive }) =>
            cx(
              "flex items-center gap-3 rounded-2xl px-3.5 py-2.5 text-[14.5px] font-semibold transition-all duration-200",
              isActive
                ? "bg-gradient-to-r from-flame-500 to-flame-600 text-white shadow-[0_10px_22px_-12px_rgba(255,122,24,0.9)]"
                : "text-navy-200 hover:bg-white/10 hover:text-white",
            )
          }
        >
          <Icon size={18} strokeWidth={2.1} />
          {label}
        </NavLink>
      ))}
      <div className="mt-3 h-px bg-white/10 mx-3" />
      <Link
        to="/app"
        className="flex items-center gap-3 rounded-2xl px-3.5 py-2.5 text-[14.5px] font-semibold text-navy-300 hover:bg-white/10 hover:text-white transition"
      >
        <ArrowLeft size={18} /> Learner app
      </Link>
    </nav>
  );

  return (
    <div className="min-h-screen bg-canvas flex">
      {/* ---------- sidebar ---------- */}
      <aside className="hidden lg:flex w-[248px] shrink-0 flex-col bg-navy-900 text-white sticky top-0 h-screen">
        <div className="px-6 pt-6 pb-4">
          <Logo light size={28} />
        </div>
        <div className="flex-1 overflow-y-auto">{side}</div>
        <div className="p-4 m-3 rounded-2xl bg-white/5 border border-white/10">
          <div className="flex items-center justify-between text-[13px]">
            <span className="text-navy-300">Active subs</span>
            <span className="font-bold text-flame-400">{active}</span>
          </div>
          <div className="flex items-center justify-between text-[13px] mt-1.5">
            <span className="text-navy-300">Total users</span>
            <span className="font-bold">{learners.length}</span>
          </div>
        </div>
      </aside>

      {/* ---------- content ---------- */}
      <div className="flex-1 min-w-0">
        <header className="sticky top-0 z-30 glass border-b border-[rgba(11,30,61,0.08)]">
          <div className="px-4 md:px-7 h-16 flex items-center gap-4">
            <button
              className="lg:hidden grid place-items-center size-10 rounded-full hover:bg-navy-50 transition"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
            <Link to="/admin" className="lg:hidden">
              <Logo />
            </Link>
            <h1 className="hidden lg:block text-[19px] font-bold tracking-[-0.02em]">
              {TITLES[loc.pathname] ?? "Admin"}
            </h1>

            <div className="flex-1" />

            <div className="hidden md:flex items-center gap-2 h-10 w-64 rounded-full bg-navy-50 border border-line px-3.5">
              <Search size={15} className="text-ink-mute" />
              <input
                placeholder="Search users, invoices…"
                className="bg-transparent text-[14px] outline-none w-full placeholder:text-ink-mute"
                onKeyDown={(e) => {
                  if (e.key === "Enter") nav("/admin/users");
                }}
              />
            </div>

            <Pill tone="mint">
              <Shield size={13} /> Admin
            </Pill>

            <div className="relative">
              <button onClick={() => setMenu((v) => !v)}>
                <Avatar name={user.name} color={user.avatarColor} size={36} />
              </button>
              <AnimatePresence>
                {menu && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-pop border border-line overflow-hidden z-40"
                  >
                    <div className="p-4 border-b border-line">
                      <p className="text-[14.5px] font-bold">{user.name}</p>
                      <p className="text-[12.5px] text-ink-mute">{user.email}</p>
                    </div>
                    <Link to="/app" className="block px-4 py-3 text-[14px] font-semibold text-ink-soft hover:bg-navy-50">
                      Learner app
                    </Link>
                    <button
                      onClick={() => { logout(); nav("/"); }}
                      className="w-full text-left px-4 py-3 text-[14px] font-semibold text-rose-500 hover:bg-rose-100/60 border-t border-line"
                    >
                      Sign out
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </header>

        {/* mobile nav */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="lg:hidden fixed inset-0 z-40"
            >
              <div className="absolute inset-0 bg-navy-950/50" onClick={() => setOpen(false)} />
              <motion.div
                initial={{ x: -30, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -30, opacity: 0 }}
                className="absolute left-0 top-0 h-full w-[260px] bg-navy-900 text-white shadow-pop"
              >
                <div className="px-6 pt-6 pb-3 flex items-center justify-between">
                  <Logo light size={26} />
                  <button onClick={() => setOpen(false)}>
                    <X size={20} />
                  </button>
                </div>
                {side}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <main className="px-4 md:px-7 py-7 max-w-[1400px]">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
