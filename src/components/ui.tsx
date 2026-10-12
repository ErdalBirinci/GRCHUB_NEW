import React from "react";
import { motion, useMotionValue, animate, useReducedMotion } from "motion/react";
import FocusTrap from "focus-trap-react";
import { cx } from "../lib/cn";
import {
  Award,
  BadgeCheck,
  Brain,
  CalendarCheck,
  Compass,
  Crown,
  Flame,
  Footprints,
  Gamepad2,
  Medal,
  Radar,
  ScrollText,
  SearchCheck,
  Shield,
  SlidersHorizontal,
  Sparkles,
  Star,
  Target,
  Trophy,
  FlaskConical,
  Wrench,
  Rocket,
} from "lucide-react";

/* ------------------------------------------------------------
   Buttons
   ------------------------------------------------------------ */

type Variant = "primary" | "secondary" | "dark" | "ghost" | "danger" | "mint";
type Size = "sm" | "md" | "lg";

const VARIANTS: Record<Variant, string> = {
  primary:
    "bg-gradient-to-b from-flame-400 to-flame-600 text-white shadow-[0_10px_24px_-10px_rgba(255,122,24,0.85)] hover:from-flame-400 hover:to-flame-500 hover:-translate-y-0.5 hover:shadow-glow",
  secondary: "bg-white text-ink border border-line hover:border-navy-200 hover:bg-navy-50",
  dark: "bg-navy-800 text-white hover:bg-navy-700",
  ghost: "bg-transparent text-ink-soft hover:bg-navy-50 hover:text-ink",
  danger: "bg-rose-500 text-white hover:brightness-110",
  mint: "bg-gradient-to-b from-mint-400 to-mint-500 text-white hover:brightness-105",
};

const SIZES: Record<Size, string> = {
  sm: "h-9 px-4 text-[13px]",
  md: "h-11 px-5 text-[15px]",
  lg: "h-14 px-7 text-base",
};

export const Button: React.FC<
  React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; size?: Size }
> = ({ variant = "primary", size = "md", className, children, ...rest }) => (
  <button
    className={cx(
      "inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-[-0.01em]",
      "transition-all duration-200 ease-[cubic-bezier(0.2,0.9,0.25,1)]",
      "active:scale-[0.97] disabled:opacity-40 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-flame-200",
      VARIANTS[variant],
      SIZES[size],
      className,
    )}
    {...rest}
  >
    {children}
  </button>
);

/* ------------------------------------------------------------
   Surfaces
   ------------------------------------------------------------ */

export const Card: React.FC<React.HTMLAttributes<HTMLDivElement> & { interactive?: boolean }> = ({
  className,
  interactive,
  children,
  ...rest
}) => (
  <div
    className={cx(
      "bg-white border border-[rgba(11,30,61,0.07)] rounded-[22px] shadow-card",
      /* opt-in lift; default Card renders exactly as before */
      interactive &&
        "cursor-pointer transition-transform duration-300 ease-[cubic-bezier(0.2,0.9,0.25,1)] hover:-translate-y-0.5 hover:shadow-pop",
      className,
    )}
    {...rest}
  >
    {children}
  </div>
);

export const Section: React.FC<{ title?: string; kicker?: string; action?: React.ReactNode; children: React.ReactNode; className?: string }> = ({
  title,
  kicker,
  action,
  children,
  className,
}) => (
  <section className={cx("mb-8", className)}>
    {(title || action) && (
      <header className="flex items-end justify-between gap-4 mb-4">
        <div>
          {kicker && (
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-flame-600 mb-1.5">
              {kicker}
            </p>
          )}
          {title && <h2 className="text-[22px] md:text-2xl font-bold text-ink">{title}</h2>}
        </div>
        {action}
      </header>
    )}
    {children}
  </section>
);

export const Pill: React.FC<{
  children: React.ReactNode;
  tone?: "navy" | "flame" | "mint" | "sky" | "grape" | "gold" | "muted";
  className?: string;
}> = ({ children, tone = "muted", className }) => {
  const tones: Record<string, string> = {
    navy: "bg-navy-100 text-navy-700",
    flame: "bg-flame-100 text-flame-700",
    mint: "bg-mint-100 text-[#07805c]",
    sky: "bg-sky-100 text-[#0d6fc4]",
    grape: "bg-grape-100 text-[#5b3ff0]",
    gold: "bg-gold-100 text-[#9a6700]",
    muted: "bg-navy-50 text-ink-mute",
  };
  return (
    <span
      className={cx(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-semibold",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
};

/* ------------------------------------------------------------
   Progress
   ------------------------------------------------------------ */

export const ProgressBar: React.FC<{
  value: number; // 0..100
  tone?: "flame" | "mint" | "sky" | "navy" | "grape";
  size?: "sm" | "md" | "lg";
  className?: string;
}> = ({ value, tone = "flame", size = "md", className }) => {
  const bar: Record<string, string> = {
    flame: "from-flame-400 to-flame-600",
    mint: "from-mint-400 to-mint-500",
    sky: "from-sky-400 to-sky-500",
    navy: "from-navy-400 to-navy-600",
    grape: "from-grape-400 to-grape-500",
  };
  const h: Record<string, string> = { sm: "h-1.5", md: "h-2.5", lg: "h-3.5" };
  return (
    <div className={cx("w-full rounded-full bg-navy-100 overflow-hidden", h[size], className)}>
      <motion.div
        className={cx("h-full rounded-full bg-gradient-to-r progress-sheen", bar[tone])}
        initial={{ width: 0 }}
        animate={{ width: `${Math.max(0, Math.min(100, value))}%` }}
        transition={{ type: "spring", stiffness: 120, damping: 20 }}
      />
    </div>
  );
};

/** Ring variant used on the home dashboard. */
export const ProgressRing: React.FC<{
  value: number;
  size?: number;
  stroke?: number;
  children?: React.ReactNode;
}> = ({ value, size = 132, stroke = 12, children }) => {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative inline-grid place-items-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth={stroke} />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="url(#grcRing)"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          initial={{ strokeDashoffset: c }}
          animate={{ strokeDashoffset: c - (c * Math.max(0, Math.min(100, value))) / 100 }}
          transition={{ type: "spring", stiffness: 90, damping: 20 }}
        />
        <defs>
          <linearGradient id="grcRing" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffb169" />
            <stop offset="100%" stopColor="#ff7a18" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 grid place-items-center text-center">{children}</div>
    </div>
  );
};

/**
 * CountUp — animated number that springs from 0 to `value` on mount.
 * Reduced-motion users (and environments without a running rAF loop)
 * get the final figure immediately. Figures use tabular numerals so
 * the width never jitters as digits change.
 */
export const CountUp: React.FC<{
  value: number;
  duration?: number;
  className?: string;
}> = ({ value, duration = 1.1, className }) => {
  const reduce = useReducedMotion();
  const mv = useMotionValue(reduce ? value : 0);
  const [n, setN] = React.useState<number>(reduce ? value : 0);

  React.useEffect(() => {
    if (reduce) {
      setN(value);
      return;
    }
    const unsub = mv.on("change", (v) => setN(Math.round(v)));
    const controls = animate(mv, value, {
      duration,
      ease: [0.22, 1, 0.36, 1],
    });
    return () => {
      unsub();
      controls.stop();
    };
  }, [value, duration, reduce, mv]);

  return <span className={cx("tabular-nums", className)}>{n}</span>;
};

/* ------------------------------------------------------------
   Stats
   ------------------------------------------------------------ */

export const StatCard: React.FC<{
  label: string;
  value: string;
  delta?: string;
  tone?: "flame" | "mint" | "sky" | "grape" | "gold" | "navy";
  hint?: string;
}> = ({ label, value, delta, tone = "flame", hint }) => {
  const dot: Record<string, string> = {
    flame: "bg-flame-500",
    mint: "bg-mint-500",
    sky: "bg-sky-500",
    grape: "bg-grape-500",
    gold: "bg-gold-500",
    navy: "bg-navy-600",
  };
  return (
    <Card className="p-5 hover:-translate-y-0.5 transition-transform duration-300">
      <div className="flex items-center gap-2 mb-3">
        <span className={cx("size-2 rounded-full", dot[tone])} />
        <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-ink-mute">{label}</p>
      </div>
      <div className="flex items-baseline gap-2">
        <p className="text-[30px] font-bold leading-none text-ink">{value}</p>
        {delta && <span className="text-[13px] font-bold text-mint-500">{delta}</span>}
      </div>
      {hint && <p className="text-[12.5px] text-ink-mute mt-2">{hint}</p>}
    </Card>
  );
};

/* ------------------------------------------------------------
   Avatar
   ------------------------------------------------------------ */

export const Avatar: React.FC<{ name: string; color?: string; size?: number; className?: string }> = ({
  name,
  color = "flame",
  size = 40,
  className,
}) => {
  const bg: Record<string, string> = {
    navy: "from-navy-500 to-navy-700",
    flame: "from-flame-400 to-flame-600",
    mint: "from-mint-400 to-mint-500",
    sky: "from-sky-400 to-sky-500",
    grape: "from-grape-400 to-grape-500",
    gold: "from-gold-500 to-flame-500",
  };
  const parts = name.split(" ").filter(Boolean);
  const ini = ((parts[0]?.[0] ?? "") + (parts[1]?.[0] ?? "")).toUpperCase();
  return (
    <span
      className={cx(
        "inline-grid place-items-center rounded-full bg-gradient-to-br text-white font-bold shrink-0",
        bg[color] ?? bg.flame,
        className,
      )}
      style={{ width: size, height: size, fontSize: size * 0.36 }}
      aria-hidden
    >
      {ini || "?"}
    </span>
  );
};

/* ------------------------------------------------------------
   Modal
   ------------------------------------------------------------ */

export const Modal: React.FC<{
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
  wide?: boolean;
  /** Accessible name for the dialog (usually the modal title). */
  label?: string;
}> = ({ open, onClose, children, wide, label }) => {
  const dialogRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    /* freeze background scroll while the dialog is up */
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 grid place-items-center p-4 no-print">
      <motion.div
        className="absolute inset-0 bg-navy-950/45 backdrop-blur-[6px]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        onClick={onClose}
      />
      <FocusTrap
        focusTrapOptions={{
          /* the backdrop click stays the intended outside-dismiss path */
          allowOutsideClick: true,
          /* dialogs without a focusable child still trap somewhere sane */
          fallbackFocus: dialogRef.current ?? undefined,
          returnFocusOnDeactivate: true,
        }}
      >
        <motion.div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={label}
          className={cx(
            "relative w-full bg-white rounded-[26px] shadow-pop overflow-hidden",
            wide ? "max-w-3xl" : "max-w-md",
          )}
          initial={{ opacity: 0, scale: 0.94, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 24 }}
        >
          {children}
        </motion.div>
      </FocusTrap>
    </div>
  );
};

/* ------------------------------------------------------------
   Badge medallion
   ------------------------------------------------------------ */

const ICONS: Record<string, React.ComponentType<{ size?: number | string; className?: string; strokeWidth?: number }>> = {
  compass: Compass,
  radar: Radar,
  scroll: ScrollText,
  sliders: SlidersHorizontal,
  search: SearchCheck,
  crown: Crown,
  footprints: Footprints,
  flame: Flame,
  target: Target,
  flask: FlaskConical,
  gamepad: Gamepad2,
  wrench: Wrench,
  trophy: Trophy,
  medal: Medal,
  star: Star,
  shield: Shield,
  sparkles: Sparkles,
  brain: Brain,
  rocket: Rocket,
  award: Award,
  check: BadgeCheck,
  calendar: CalendarCheck,
};

export const BadgeIcon: React.FC<{ icon: string; size?: number; className?: string }> = ({
  icon,
  size = 26,
  className,
}) => {
  const Cmp = ICONS[icon] ?? Shield;
  return <Cmp size={size} className={className} strokeWidth={2} />;
};

export const BadgeMedallion: React.FC<{
  icon: string;
  colors: [string, string];
  size?: number;
  locked?: boolean;
  className?: string;
}> = ({ icon, colors, size = 64, locked = false, className }) => (
  <span
    className={cx(
      "relative inline-grid place-items-center rounded-full shrink-0",
      locked && "grayscale",
      className,
    )}
    style={{
      width: size,
      height: size,
      background: locked
        ? "linear-gradient(160deg,#e6ebf4,#cdd6e5)"
        : `linear-gradient(150deg, ${colors[0]}, ${colors[1]})`,
      boxShadow: locked
        ? "inset 0 1px 0 rgba(255,255,255,0.7)"
        : `0 10px 22px -10px ${colors[1]}, inset 0 1px 0 rgba(255,255,255,0.55)`,
    }}
  >
    <span className="absolute inset-[3px] rounded-full border border-white/40" />
    <BadgeIcon
      icon={locked ? "shield" : icon}
      size={size * 0.42}
      className={locked ? "text-white/80" : "text-white"}
    />
  </span>
);

/* ------------------------------------------------------------
   Misc
   ------------------------------------------------------------ */

export const Logo: React.FC<{
  light?: boolean;
  size?: number;
  /** Hide the "GRCHub" wordmark below the `sm` breakpoint (shield mark only). */
  hideWordmark?: boolean;
}> = ({ light = false, size = 30, hideWordmark = false }) => (
  <span className="inline-flex items-center gap-2.5 select-none">
    <span
      className="grid place-items-center rounded-[10px] shadow-[0_6px_16px_-6px_rgba(7,22,52,0.6)]"
      style={{
        width: size,
        height: size,
        background: "linear-gradient(150deg,#0b1e3d,#123059)",
      }}
    >
      <svg width={size * 0.62} height={size * 0.62} viewBox="0 0 64 64" fill="none">
        <path
          d="M32 8l17 7v14c0 11.2-7.2 21-17 24-9.8-3-17-12.8-17-24V15l17-7z"
          fill="#ff7a18"
        />
        <path
          d="M24 32.5l5.6 5.6L41 26.5"
          stroke="#0b1e3d"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
    <span
      className={cx(
        "font-bold tracking-[-0.03em] text-[19px]",
        hideWordmark && "hidden sm:inline",
        light ? "text-white" : "text-navy-800",
      )}
    >
      GRC<span className="text-flame-500">Hub</span>
    </span>
  </span>
);

export const Divider: React.FC<{ label?: string; className?: string }> = ({ label, className }) => (
  <div className={cx("flex items-center gap-3 my-5", className)}>
    <span className="h-px flex-1 bg-line" />
    {label && <span className="text-[12px] font-semibold text-ink-mute">{label}</span>}
    <span className="h-px flex-1 bg-line" />
  </div>
);

export const Field: React.FC<{
  label: string;
  hint?: string;
  children: React.ReactNode;
}> = ({ label, hint, children }) => (
  <label className="block">
    <span className="block text-[13px] font-semibold text-ink-soft mb-1.5">{label}</span>
    {children}
    {hint && <span className="block text-[12px] text-ink-mute mt-1">{hint}</span>}
  </label>
);

export const inputCls =
  "w-full h-12 rounded-2xl border border-line bg-white px-4 text-[15px] text-ink placeholder:text-ink-mute/70 outline-none transition focus:border-flame-400 focus:ring-4 focus:ring-flame-100";

export const textareaCls =
  "w-full rounded-2xl border border-line bg-white px-4 py-3 text-[15px] leading-relaxed text-ink placeholder:text-ink-mute/70 outline-none transition focus:border-flame-400 focus:ring-4 focus:ring-flame-100 resize-y";
