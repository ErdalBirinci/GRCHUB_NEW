export const formatEUR = (n: number, decimals = 2): string =>
  new Intl.NumberFormat("en-IE", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(n);

export const formatNumber = (n: number): string =>
  new Intl.NumberFormat("en-US").format(n);

export const formatDate = (ts: number): string =>
  new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(ts));

export const formatDateShort = (ts: number): string =>
  new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short" }).format(
    new Date(ts),
  );

export const formatMonth = (ts: number): string =>
  new Intl.DateTimeFormat("en-GB", { month: "short" }).format(new Date(ts));

export const timeAgo = (ts: number): string => {
  const s = Math.floor((Date.now() - ts) / 1000);
  if (s < 60) return "just now";
  if (s < 3600) return `${Math.floor(s / 60)}m ago`;
  if (s < 86400) return `${Math.floor(s / 3600)}h ago`;
  const d = Math.floor(s / 86400);
  if (d < 30) return `${d}d ago`;
  const m = Math.floor(d / 30);
  if (m < 12) return `${m}mo ago`;
  return `${Math.floor(m / 12)}y ago`;
};

/** YYYY-MM-DD key used for streaks and daily quests. */
export const dayKey = (ts: number = Date.now()): string => {
  const d = new Date(ts);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
    d.getDate(),
  ).padStart(2, "0")}`;
};

export const yesterdayKey = (ts: number = Date.now()): string =>
  dayKey(ts - 86_400_000);

export const daysBetween = (a: number, b: number): number =>
  Math.round(Math.abs(b - a) / 86_400_000);

export const addDays = (ts: number, days: number): number =>
  ts + days * 86_400_000;

export const initials = (name: string): string =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join("");
