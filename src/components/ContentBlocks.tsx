import React from "react";
import { cx } from "../lib/cn";
import type { LessonVisual, ThemeColor } from "../types";
import {
  Activity,
  ArrowRight,
  Award,
  BadgeCheck,
  Banknote,
  Bell,
  BellRing,
  BookOpen,
  Boxes,
  Brain,
  Briefcase,
  Bug,
  Building2,
  CalendarCheck,
  CalendarClock,
  CalendarDays,
  ChartColumn,
  ChartColumnBig,
  ChartLine,
  ChartPie,
  Check,
  ChevronDown,
  ChevronRight,
  CircleAlert,
  CircleCheck,
  CircleDot,
  CircleX,
  ClipboardCheck,
  ClipboardList,
  Clock,
  CloudCog,
  CodeXml,
  Coins,
  Compass,
  Cog,
  Cpu,
  Crosshair,
  Crown,
  Dices,
  Database,
  ExternalLink,
  Eye,
  FileCheck,
  FileSearch,
  Files,
  FileText,
  Flag,
  FlaskConical,
  Fingerprint,
  Focus,
  Footprints,
  Gavel,
  Gauge,
  GitBranch,
  GitCompare,
  GitMerge,
  Globe,
  GraduationCap,
  Handshake,
  Hash,
  History,
  Hourglass,
  Info,
  Kanban,
  KeyRound,
  Landmark,
  Layers,
  LayoutGrid,
  Lightbulb,
  Link2,
  ListChecks,
  ListOrdered,
  ListTodo,
  Lock,
  LockKeyhole,
  Map,
  Megaphone,
  Medal,
  MessageSquare,
  MessagesSquare,
  MonitorCheck,
  Network,
  Newspaper,
  NotebookPen,
  Paperclip,
  PenLine,
  Pencil,
  PencilRuler,
  PersonStanding,
  Presentation,
  Quote,
  Radar,
  Receipt,
  Recycle,
  RefreshCw,
  Rocket,
  Route,
  Scale,
  ScanSearch,
  Search,
  SearchCheck,
  Settings,
  Shield,
  ShieldAlert,
  ShieldCheck,
  ShieldEllipsis,
  Shuffle,
  Signature,
  Siren,
  SlidersHorizontal,
  Sparkle,
  Sparkles,
  Split,
  Stamp,
  Star,
  Swords,
  Table2,
  Tag,
  Target,
  ThumbsUp,
  Timer,
  TrendingUp,
  TriangleAlert,
  Trophy,
  Unplug,
  Users,
  UsersRound,
  Waypoints,
  Workflow,
  Wrench,
  Zap,
  Building,
  BookMarked,
  Calculator,
  Calendar,
  ScrollText,
  UserCog,
} from "lucide-react";
import "../styles/content-visuals.css";

/* ============================================================
   Icon resolver — lesson content references icons by name.
   Curated map (verified against the installed lucide-react)
   with legacy alias support and a graceful fallback.
   ============================================================ */

type IconCmp = React.ComponentType<{
  size?: number | string;
  className?: string;
  strokeWidth?: number;
}>;

const MAP: Record<string, IconCmp> = {
  Activity,
  AlertTriangle: TriangleAlert,
  AlertCircle: CircleAlert,
  ArrowRight,
  Award,
  BadgeCheck,
  Banknote,
  BarChart: ChartColumnBig,
  BarChart3: ChartColumn,
  Bell,
  BellRing,
  BookOpen,
  Boxes,
  Brain,
  Briefcase,
  Bug,
  Building2,
  CalendarCheck,
  CalendarClock,
  CalendarDays,
  ChartColumn,
  ChartColumnBig,
  ChartLine,
  ChartPie,
  Check,
  CheckCircle: CircleCheck,
  CheckCircle2: CircleCheck,
  ChevronDown,
  ChevronRight,
  CircleAlert,
  CircleCheck,
  CircleDot,
  CircleX,
  ClipboardCheck,
  ClipboardList,
  Clock,
  CloudCog,
  Coins,
  Compass,
  Cog,
  Cpu,
  Crosshair,
  Crown,
  Dices,
  Database,
  ExternalLink,
  Eye,
  FileCheck,
  FileSearch,
  Files,
  FileText,
  Flag,
  FlaskConical,
  Fingerprint,
  Focus,
  Footprints,
  Gavel,
  Gauge,
  GitBranch,
  GitCompare,
  GitMerge,
  Globe,
  GraduationCap,
  Handshake,
  Hash,
  HelpCircle: Info,
  History,
  Hourglass,
  Info,
  Kanban,
  KeyRound,
  Landmark,
  Layers,
  Lightbulb,
  LineChart: ChartLine,
  LineChart3: ChartLine,
  Link2,
  ListChecks,
  ListOrdered,
  ListTodo,
  Lock,
  LockKeyhole,
  Map,
  Megaphone,
  Medal,
  MessageSquare,
  MessagesSquare,
  MonitorCheck,
  Network,
  NotebookPen,
  Paperclip,
  PenLine,
  Pencil,
  PencilRuler,
  PersonStanding,
  PieChart: ChartPie,
  Presentation,
  Quote,
  Radar,
  Receipt,
  Recycle,
  RefreshCw,
  Rocket,
  Route,
  Scale,
  ScanSearch,
  Search,
  SearchCheck,
  Settings,
  Shield,
  ShieldAlert,
  ShieldCheck,
  ShieldEllipsis,
  Signature,
  SlidersHorizontal,
  Sparkle,
  Sparkles,
  Split,
  Stamp,
  Star,
  Swords,
  Table2,
  Tag,
  Target,
  ThumbsUp,
  Timer,
  TrendingUp,
  TriangleAlert,
  Trophy,
  Unplug,
  Users,
  UsersRound,
  Waypoints,
  Workflow,
  Wrench,
  XCircle: CircleX,
  Zap,
  Building,
  Calculator,
  Calendar,
  Code2: CodeXml,
  CodeXml,
  LayoutGrid,
  Newspaper,
  Shuffle,
  Siren,
  BookMarked,
  ScrollText,
  UserCog,
};

export const LessonIcon: React.FC<{
  name?: string;
  size?: number;
  className?: string;
  strokeWidth?: number;
}> = ({ name, size = 17, className, strokeWidth = 2 }) => {
  const Cmp = (name && MAP[name]) || Sparkles;
  return <Cmp size={size} className={className} strokeWidth={strokeWidth} />;
};

/* ============================================================
   Tone helpers
   ============================================================ */

const TONE: Record<
  ThemeColor,
  { soft: string; fg: string; border: string; dot: string; grad: string; hex: string; softHex: string }
> = {
  navy: { soft: "bg-navy-100", fg: "text-navy-700", border: "border-navy-200", dot: "bg-navy-600", grad: "from-navy-500 to-navy-700", hex: "#275a95", softHex: "#dfe7f3" },
  flame: { soft: "bg-flame-100", fg: "text-flame-700", border: "border-flame-200", dot: "bg-flame-500", grad: "from-flame-400 to-flame-600", hex: "#ff7a18", softHex: "#fff0e2" },
  mint: { soft: "bg-mint-100", fg: "text-[#07805c]", border: "border-mint-400/50", dot: "bg-mint-500", grad: "from-mint-400 to-mint-500", hex: "#10b981", softHex: "#d9f7ec" },
  sky: { soft: "bg-sky-100", fg: "text-[#0d6fc4]", border: "border-sky-400/50", dot: "bg-sky-500", grad: "from-sky-400 to-sky-500", hex: "#2f9bff", softHex: "#e2f0ff" },
  grape: { soft: "bg-grape-100", fg: "text-[#5b3ff0]", border: "border-grape-400/50", dot: "bg-grape-500", grad: "from-grape-400 to-grape-500", hex: "#7c5cff", softHex: "#ece8ff" },
  gold: { soft: "bg-gold-100", fg: "text-[#9a6700]", border: "border-gold-500/50", dot: "bg-gold-500", grad: "from-gold-500 to-flame-500", hex: "#f59e0b", softHex: "#fdf0d5" },
};

/** Titled shell used by most visual blocks. */
const Shell: React.FC<{
  title?: string;
  icon?: string;
  children: React.ReactNode;
  className?: string;
  bodyClass?: string;
}> = ({ title, icon, children, className, bodyClass }) => (
  <figure className={cx("cv-figure my-6", className)}>
    {title && (
      <figcaption className="flex items-center gap-2 px-5 pt-4">
        <span className="grid place-items-center size-6 rounded-lg bg-flame-100 text-flame-600 shrink-0">
          <LessonIcon name={icon} size={13} />
        </span>
        <span className="text-[11px] font-bold uppercase tracking-[0.15em] cv-figure__label">
          {title}
        </span>
      </figcaption>
    )}
    <div className={cx("p-5", title && "pt-3.5", bodyClass)}>{children}</div>
  </figure>
);

/* ============================================================
   Motion helpers — reduced-motion aware
   ============================================================ */

/** Tracks the user's reduced-motion preference and reacts to changes. */
const useReducedMotion = (): boolean => {
  const [reduced, setReduced] = React.useState(
    () =>
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  React.useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);
  return reduced;
};

/** Stagger delay in ms for the n-th item of a block. */
const stagger = (i: number, step = 70, cap = 560) => Math.min(i * step, cap);

type Metric = { prefix: string; target: number; decimals: number; suffix: string };

/**
 * Parse a display value like "4%", "3.4x", "-42%" or "€40k" into a
 * number we can count up. Anything wordy ("17 Jan 2025", "5% amber",
 * "1 quarter") returns null and is rendered statically — we never
 * butcher real content to make an animation work.
 */
const parseMetric = (raw: string): Metric | null => {
  const m = /^([^\d]{0,3})(\d[\d.]*?)([^\s]{0,5})$/.exec(raw.trim());
  if (!m) return null;
  const [, prefix, num, suffix] = m;
  if (num.includes(",")) return null;
  const parts = num.split(".");
  if (parts.length > 2) return null;
  const decimals = parts[1]?.length ?? 0;
  const target = Number(num);
  if (!Number.isFinite(target)) return null;
  return { prefix, target, decimals, suffix };
};

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

/** Count a numeric stat from 0 to its value once, on mount. */
const useCountUp = (raw: string, delay = 0): string => {
  const reduced = useReducedMotion();
  const metric = React.useMemo(() => parseMetric(raw), [raw]);
  const [text, setText] = React.useState(() => raw);

  React.useEffect(() => {
    if (!metric) {
      setText(raw);
      return;
    }
    if (reduced || typeof window.requestAnimationFrame !== "function") {
      setText(raw);
      return;
    }
    let raf = 0;
    let start = 0;
    const duration = 900;
    const step = (now: number) => {
      if (!start) start = now;
      const t = Math.min(1, Math.max(0, (now - start) / duration));
      const v = metric.target * easeOutCubic(t);
      const shown = metric.decimals ? v.toFixed(metric.decimals) : String(Math.round(v));
      setText(`${metric.prefix}${shown}${metric.suffix}`);
      if (t < 1) raf = window.requestAnimationFrame(step);
      else setText(raw);
    };
    const timer = window.setTimeout(() => {
      raf = window.requestAnimationFrame(step);
    }, delay);
    return () => {
      window.clearTimeout(timer);
      window.cancelAnimationFrame(raf);
    };
  }, [metric, raw, reduced, delay]);

  return text;
};

/** Deterministic pseudo-random bar heights for a stat sparkline. */
const sparkline = (seed: string, n = 7): number[] => {
  let h = 7;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) % 9973;
  return Array.from({ length: n }, (_, i) => {
    h = (h * 31 + i * 17 + 7) % 9973;
    return 32 + (h % 69);
  });
};

/* ============================================================
   Blocks
   ============================================================ */

const FlowBlock: React.FC<{ visual: Extract<LessonVisual, { kind: "flow" }> }> = ({ visual }) => (
  <Shell title={visual.title}>
    <div className="cv-flow">
      <ol className="relative flex items-stretch gap-2 overflow-x-auto pb-1 -mx-1 px-1">
        <span aria-hidden className="cv-flow__rail" />
        {visual.steps.map((s, i) => (
          <React.Fragment key={s.label + i}>
            <li
              className="cv-flow__step w-[178px] shrink-0"
              style={{ animationDelay: `${stagger(i, 90)}ms` }}
            >
              <span
                className="cv-flow__node mb-2"
                style={{ animationDelay: `${stagger(i, 90, 480)}ms` }}
                aria-hidden
              >
                {i + 1}
              </span>
              <div className="cv-flow__card p-3.5">
                <p className="text-[14px] font-bold leading-snug text-ink">{s.label}</p>
                <p className="text-[12.5px] leading-relaxed text-ink-mute mt-1">{s.desc}</p>
              </div>
            </li>
            {i < visual.steps.length - 1 && (
              <li aria-hidden className="shrink-0 self-start pt-3 cv-flow__arrow">
                <ArrowRight size={16} strokeWidth={2.5} />
              </li>
            )}
          </React.Fragment>
        ))}
      </ol>
      <p className="mt-2 text-[11.5px] text-ink-mute/80 flex items-center gap-1.5">
        <span className="inline-block size-1.5 rounded-full bg-flame-400" /> Scroll sideways for
        the full sequence
      </p>
    </div>
  </Shell>
);

/* ---- comparison: which column is the "good one"? ----------
   Only tagged when the column headings themselves carry the
   contrast (e.g. "Working version" vs "Decorative version"),
   so a neutral compare never invents a winner.               */

const GOOD_HEAD = /\b(best|working|good|ship|effective|strong|healthy|mature|compliant|gets read|right|ideal|quality|useful|clear|do\b|does)\b/i;
const BAD_HEAD = /\b(worst|broken|decorative|defer|filed|bad|weak|fail(?:ing|s|ed)?|non-?compliant|poor|temptation|anti-pattern|wrong|never|avoid)\b/i;

const bestColumnIndex = (columns: { header: string }[]): number => {
  let bestIdx = -1;
  let bestScore = 0;
  let tie = false;
  columns.forEach((c, i) => {
    const score = (GOOD_HEAD.test(c.header) ? 1 : 0) - (BAD_HEAD.test(c.header) ? 1 : 0);
    if (score > bestScore) {
      bestScore = score;
      bestIdx = i;
      tie = false;
    } else if (score === bestScore && score > 0) {
      tie = true;
    }
  });
  return tie ? -1 : bestIdx;
};

const CompareBlock: React.FC<{ visual: Extract<LessonVisual, { kind: "compare" }> }> = ({ visual }) => {
  const best = bestColumnIndex(visual.columns);
  return (
    <Shell title={visual.title}>
      <div className="cv-compare flex flex-col sm:flex-row gap-3">
        {visual.columns.map((col, ci) => {
          const t = TONE[col.tone ?? "navy"];
          const isBest = ci === best;
          return (
            <div
              key={col.header}
              className={cx(
                "cv-col flex-1",
                isBest && "cv-col--best",
              )}
              style={{
                animationDelay: `${stagger(ci, 110, 440)}ms`,
                ["--cv-tilt" as string]: ci % 2 === 0 ? "2.5deg" : "-2.5deg",
              }}
            >
              {isBest && (
                <>
                  <span aria-hidden className="cv-col__rail" />
                  <span className="cv-col__tag">
                    <Sparkles size={11} strokeWidth={2.6} /> Best practice
                  </span>
                </>
              )}
              <div className={cx("px-4 py-2.5", t.soft)}>
                <p className={cx("text-[13.5px] font-bold pr-24", t.fg)}>{col.header}</p>
              </div>
              <ul className="p-4 grid gap-2.5">
                {col.items.map((item) => (
                  <li key={item} className="flex gap-2.5 items-start text-[13.5px] leading-snug text-ink-soft">
                    <span className={cx("mt-[6px] size-1.5 rounded-full shrink-0", t.dot)} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </Shell>
  );
};

/* ---- stats: count-up + sparkline ---- */

const StatTile: React.FC<{
  value: string;
  label: string;
  tone: ThemeColor;
  index: number;
}> = ({ value, label, tone, index }) => {
  const t = TONE[tone];
  const shown = useCountUp(value, stagger(index, 90, 540));
  const bars = React.useMemo(() => sparkline(label + value), [label, value]);
  return (
    <div
      className="cv-stat min-w-[136px] flex-1 px-4 py-3.5"
      style={{ animationDelay: `${stagger(index, 80, 480)}ms` }}
    >
      <span
        aria-hidden
        className="cv-stat__glow"
        style={{ background: `radial-gradient(circle, ${t.hex}, transparent 70%)` }}
      />
      <div className={cx("h-1 w-8 rounded-full bg-gradient-to-r mb-2.5", t.grad)} />
      <p className={cx("cv-stat__value text-[24px] font-bold leading-none tracking-[-0.03em]", t.fg)}>
        {shown}
      </p>
      <p className="text-[12.5px] text-ink-mute mt-1.5 leading-snug">{label}</p>
      <div className="cv-stat__bars mt-2.5" aria-hidden>
        {bars.map((h, i) => (
          <span
            key={i}
            className="cv-stat__bar"
            style={{
              height: `${h}%`,
              background: `linear-gradient(180deg, ${t.hex}, ${t.hex}44)`,
              animationDelay: `${300 + i * 60}ms`,
            }}
          />
        ))}
      </div>
    </div>
  );
};

const StatsBlock: React.FC<{ visual: Extract<LessonVisual, { kind: "stats" }> }> = ({ visual }) => (
  <Shell title={visual.title ?? "At a glance"}>
    <div className="flex flex-wrap gap-3">
      {visual.items.map((it, i) => (
        <StatTile key={it.label + i} value={it.value} label={it.label} tone={it.tone ?? "navy"} index={i} />
      ))}
    </div>
  </Shell>
);

const CALLOUT: Record<
  "info" | "warn" | "win",
  { wrap: string; chip: string; icon: string; Icon: IconCmp; tint: string }
> = {
  info: {
    wrap: "border-sky-400/50 bg-sky-100/60",
    chip: "bg-sky-500 text-white",
    icon: "text-[#0d6fc4]",
    Icon: Info,
    tint: "#2f9bff",
  },
  warn: {
    wrap: "border-gold-500/50 bg-gold-100/60",
    chip: "bg-gold-500 text-white",
    icon: "text-[#9a6700]",
    Icon: TriangleAlert,
    tint: "#f59e0b",
  },
  win: {
    wrap: "border-mint-400/60 bg-mint-100/60",
    chip: "bg-mint-500 text-white",
    icon: "text-[#07805c]",
    Icon: Sparkles,
    tint: "#10b981",
  },
};

const CalloutBlock: React.FC<{ visual: Extract<LessonVisual, { kind: "callout" }> }> = ({ visual }) => {
  const c = CALLOUT[visual.tone];
  return (
    <div className={cx("cv-callout my-6 p-5 pl-6 flex gap-4", c.wrap)}>
      <span aria-hidden className="cv-callout__wash" />
      <span
        className="cv-callout__tile shrink-0"
        style={{ background: `linear-gradient(150deg, ${c.tint}, ${c.tint}cc)` }}
      >
        <c.Icon size={18} strokeWidth={2.2} />
      </span>
      <div className="relative">
        <p className={cx("text-[13px] font-bold uppercase tracking-[0.12em] mb-1", c.icon)}>
          {visual.title}
        </p>
        <p className="text-[15px] leading-relaxed text-ink-soft">{visual.body}</p>
      </div>
    </div>
  );
};

const TimelineBlock: React.FC<{ visual: Extract<LessonVisual, { kind: "timeline" }> }> = ({ visual }) => (
  <Shell title={visual.title}>
    <ol className="cv-timeline grid gap-4">
      {visual.points.map((p, i) => {
        const live = i === visual.points.length - 1;
        return (
          <li
            key={p.when + i}
            className="cv-timeline__item relative"
            style={{ animationDelay: `${stagger(i, 110, 660)}ms` }}
          >
            <span
              aria-hidden
              className={cx("cv-timeline__node", live && "cv-timeline__node--live")}
              style={{ animationDelay: `${i * 110}ms` }}
            />
            <p className="text-[11.5px] font-bold uppercase tracking-[0.13em] text-flame-600">
              {p.when}
            </p>
            <p className="text-[14.5px] leading-relaxed text-ink-soft mt-0.5">{p.what}</p>
          </li>
        );
      })}
    </ol>
  </Shell>
);

const GRID_TINTS = ["#1b4272", "#f26508", "#10b981", "#2f9bff", "#7c5cff", "#f59e0b"];

const GridBlock: React.FC<{ visual: Extract<LessonVisual, { kind: "grid" }> }> = ({ visual }) => (
  <Shell title={visual.title}>
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {visual.cells.map((cell, i) => {
        const tint = GRID_TINTS[i % GRID_TINTS.length];
        return (
          <div
            key={cell.heading + i}
            className="cv-stat p-4"
            style={{ animationDelay: `${stagger(i, 80, 480)}ms` }}
          >
            {cell.icon && (
              <span
                className="grid place-items-center size-8 rounded-xl mb-2.5"
                style={{
                  background: `linear-gradient(150deg, ${tint}, ${tint}bb)`,
                  color: "#fff",
                  boxShadow: `0 8px 16px -10px ${tint}`,
                }}
              >
                <LessonIcon name={cell.icon} size={16} />
              </span>
            )}
            <p className="text-[14px] font-bold text-ink leading-snug">{cell.heading}</p>
            <p className="text-[13px] leading-relaxed text-ink-mute mt-1">{cell.body}</p>
          </div>
        );
      })}
    </div>
  </Shell>
);

const MatrixBlock: React.FC<{ visual: Extract<LessonVisual, { kind: "matrix" }> }> = ({ visual }) => (
  <Shell title={visual.title} bodyClass="p-3 sm:p-5">
    <div className="cv-table-wrap">
      <table className="cv-table w-full text-left border-collapse min-w-[420px]">
        <thead>
          <tr>
            <th className="px-4 py-2.5 text-[11.5px] font-bold uppercase tracking-[0.1em] text-ink-mute">
              —
            </th>
            {visual.cols.map((c) => (
              <th
                key={c}
                className="px-4 py-2.5 text-[11.5px] font-bold uppercase tracking-[0.1em] text-navy-700"
              >
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {visual.rows.map((r, ri) => (
            <tr key={r} className="border-t border-line">
              <th className="cv-table__rowhead px-4 py-2.5 text-[13.5px] font-semibold text-ink whitespace-nowrap text-left">
                {r}
              </th>
              {visual.cells[ri]?.map((cell, ci) => (
                <td key={ci} className="px-4 py-2.5 text-[13.5px] text-ink-soft">
                  {cell === null ? (
                    <span className="text-navy-200">—</span>
                  ) : (
                    <span
                      className={cx(
                        "inline-block rounded-full px-2.5 py-0.5 text-[12.5px] font-semibold",
                        cell.trim().toLowerCase() === "yes" || cell.trim().toLowerCase() === "✓"
                          ? "bg-mint-100 text-[#07805c]"
                          : cell.trim().toLowerCase() === "no" || cell.trim().toLowerCase() === "✕"
                            ? "bg-rose-100 text-rose-500"
                            : "bg-navy-100 text-navy-700",
                      )}
                    >
                      {cell}
                    </span>
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </Shell>
);

const PYRAMID_BANDS = [
  { bg: "linear-gradient(160deg, #0b1e3d, #040d1f)", fg: "#ffffff" },
  { bg: "linear-gradient(160deg, #123059, #071634)", fg: "#ffffff" },
  { bg: "linear-gradient(160deg, #1b4272, #0b1e3d)", fg: "#ffffff" },
  { bg: "linear-gradient(160deg, #275a95, #123059)", fg: "#ffffff" },
  { bg: "linear-gradient(160deg, #4b7db8, #1b4272)", fg: "#ffffff" },
  { bg: "linear-gradient(160deg, #86a7d0, #4b7db8)", fg: "#ffffff" },
];

const PyramidBlock: React.FC<{ visual: Extract<LessonVisual, { kind: "pyramid" }> }> = ({ visual }) => {
  const n = visual.layers.length;
  return (
    <Shell title={visual.title}>
      <div className="grid gap-1.5 justify-items-center">
        {visual.layers.map((layer, i) => {
          const width = n > 1 ? 46 + (i * (100 - 46)) / (n - 1) : 100;
          const band = PYRAMID_BANDS[Math.min(i, PYRAMID_BANDS.length - 1)];
          return (
            <div
              key={layer.label + i}
              className="cv-slab px-4 py-2.5"
              style={{
                width: `${width}%`,
                background: band.bg,
                color: band.fg,
                animationDelay: `${stagger(i, 90, 630)}ms`,
              }}
            >
              <p className="text-[13.5px] font-bold leading-tight">{layer.label}</p>
              {layer.desc && (
                <p className="text-[12px] leading-snug opacity-85 mt-0.5">{layer.desc}</p>
              )}
            </div>
          );
        })}
      </div>
    </Shell>
  );
};

const QuoteBlock: React.FC<{ visual: Extract<LessonVisual, { kind: "quote" }> }> = ({ visual }) => (
  <figure className="cv-quote my-6 p-6 pl-7">
    <span aria-hidden className="cv-quote__wash" />
    <span aria-hidden className="cv-quote__mark">
      &rdquo;
    </span>
    <div className="relative flex gap-4">
      <span className="cv-quote__tile shrink-0" aria-hidden>
        <Quote size={18} strokeWidth={2.2} />
      </span>
      <div className="min-w-0">
        <blockquote className="text-[17px] leading-relaxed font-medium">{visual.text}</blockquote>
        {visual.attribution && (
          <figcaption className="mt-3 text-[12px] font-semibold uppercase tracking-[0.14em] text-flame-300">
            — {visual.attribution}
          </figcaption>
        )}
      </div>
    </div>
  </figure>
);

/* ============================================================
   Renderer
   ============================================================ */

export const VisualBlock: React.FC<{ visual: LessonVisual; className?: string }> = ({
  visual,
  className,
}) => {
  const node = (() => {
    switch (visual.kind) {
      case "flow":
        return <FlowBlock visual={visual} />;
      case "compare":
        return <CompareBlock visual={visual} />;
      case "stats":
        return <StatsBlock visual={visual} />;
      case "callout":
        return <CalloutBlock visual={visual} />;
      case "timeline":
        return <TimelineBlock visual={visual} />;
      case "grid":
        return <GridBlock visual={visual} />;
      case "matrix":
        return <MatrixBlock visual={visual} />;
      case "pyramid":
        return <PyramidBlock visual={visual} />;
      case "quote":
        return <QuoteBlock visual={visual} />;
      default:
        return null;
    }
  })();
  return <div className={className}>{node}</div>;
};
