export type ClassValue = string | false | null | undefined;

/** Tiny class-name joiner (keeps JSX readable without a dependency). */
export const cx = (...parts: ClassValue[]): string =>
  parts.filter(Boolean).join(" ");

export const clamp = (n: number, min: number, max: number): number =>
  Math.min(max, Math.max(min, n));

export const pct = (done: number, total: number): number =>
  total === 0 ? 0 : Math.round((done / total) * 100);
