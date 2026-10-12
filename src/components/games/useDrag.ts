import React from "react";

/* ============================================================
   useDrag — real pointer dragging (no HTML5 DnD)
   ------------------------------------------------------------
   Pointer Events, not the drag-and-drop API: smoother, works the
   same with a mouse, a pen and a finger, and lets the chip
   follow the cursor with its own transform instead of a ghost
   image. The source element captures the pointer, so moves keep
   arriving even when the cursor leaves it.

   Drop targets are ordinary elements marked with
   `data-drop="<id>"`; hit-testing reads their rects so a chip
   can also be dropped on a neighbour that renders slightly
   outside its own box (magnetism).
   ============================================================ */

export interface DragState<T> {
  item: T;
  /** pointer position */
  x: number;
  y: number;
  /** where the gesture started */
  ox: number;
  oy: number;
  /** id of the drop target currently under the pointer */
  over: string | null;
  /** id of a target inside the magnetic radius but not hit yet */
  near: string | null;
}

export interface UseDragOptions<T> {
  /** ids of valid drop targets (`data-drop` values). */
  zones?: string[];
  /** how far outside a target it still counts (px). */
  magnetism?: number;
  onStart?: (item: T) => void;
  onMove?: (item: T, over: string | null) => void;
  /** `info` carries the final gesture, so a swipe can read its own delta. */
  onDrop?: (item: T, over: string | null, info: DragState<T>) => void;
  onCancel?: (item: T) => void;
}

interface Rect {
  id: string;
  cx: number;
  cy: number;
  left: number;
  right: number;
  top: number;
  bottom: number;
}

const readRects = (ids: string[]): Rect[] => {
  if (typeof document === "undefined") return [];
  const out: Rect[] = [];
  for (const el of Array.from(document.querySelectorAll<HTMLElement>("[data-drop]"))) {
    const id = el.dataset.drop;
    if (!id || (ids.length > 0 && !ids.includes(id))) continue;
    const r = el.getBoundingClientRect();
    if (r.width === 0 && r.height === 0) continue;
    out.push({
      id,
      cx: r.left + r.width / 2,
      cy: r.top + r.height / 2,
      left: r.left,
      right: r.right,
      top: r.top,
      bottom: r.bottom,
    });
  }
  return out;
};

/**
 * Returns the id of the closest target that contains (or nearly
 * contains) the point — `null` when the pointer is over nothing.
 */
export const hitTestZones = (ids: string[], x: number, y: number, pad = 26): string | null => {
  const rects = readRects(ids);
  let best: { id: string; d: number } | null = null;
  for (const r of rects) {
    const dx = Math.max(r.left - x, 0, x - r.right);
    const dy = Math.max(r.top - y, 0, y - r.bottom);
    const d = Math.hypot(dx, dy);
    if (d > pad) continue;
    const centre = Math.hypot(r.cx - x, r.cy - y);
    const score = centre + d * 2;
    if (!best || score < best.d) best = { id: r.id, d: score };
  }
  return best?.id ?? null;
};

/** Centre of a drop target, used for the magnetic snap. */
export const zoneCentre = (id: string): { x: number; y: number } | null => {
  const el = typeof document === "undefined" ? null : document.querySelector(`[data-drop="${id}"]`);
  if (!el) return null;
  const r = el.getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
};

/** Distance from a point to a target's box (0 when inside). */
export const zoneDistance = (id: string, x: number, y: number): number => {
  const el = typeof document === "undefined" ? null : document.querySelector(`[data-drop="${id}"]`);
  if (!el) return Number.POSITIVE_INFINITY;
  const r = el.getBoundingClientRect();
  return Math.hypot(Math.max(r.left - x, 0, x - r.right), Math.max(r.top - y, 0, y - r.bottom));
};

const prefersReduced = (): boolean =>
  typeof window !== "undefined" &&
  (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false);

export interface UseDragApi<T> {
  drag: DragState<T> | null;
  isDragging: (item: T) => boolean;
  /** Spread these over the element that should drag `item`. */
  bind: (item: T) => {
    onPointerDown: (e: React.PointerEvent<HTMLElement>) => void;
    onPointerMove: (e: React.PointerEvent<HTMLElement>) => void;
    onPointerUp: (e: React.PointerEvent<HTMLElement>) => void;
    onPointerCancel: (e: React.PointerEvent<HTMLElement>) => void;
  };
}

export const useDrag = <T,>(opts: UseDragOptions<T>): UseDragApi<T> => {
  const [drag, setDrag] = React.useState<DragState<T> | null>(null);
  const optsRef = React.useRef(opts);
  optsRef.current = opts;

  const start = React.useCallback((item: T, e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    const el = e.currentTarget;
    try {
      el.setPointerCapture(e.pointerId);
    } catch {
      /* capture is best-effort — dragging still works without it */
    }
    setDrag({ item, x: e.clientX, y: e.clientY, ox: e.clientX, oy: e.clientY, over: null, near: null });
    optsRef.current.onStart?.(item);
  }, []);

  const move = React.useCallback((e: React.PointerEvent<HTMLElement>) => {
    setDrag((d) => {
      if (!d) return d;
      const { zones = [], magnetism = 26 } = optsRef.current;
      const over = hitTestZones(zones, e.clientX, e.clientY, magnetism);
      const near = over ? null : hitTestZones(zones, e.clientX, e.clientY, magnetism + 46);
      const next = { ...d, x: e.clientX, y: e.clientY, over, near };
      optsRef.current.onMove?.(d.item, over);
      return next;
    });
  }, []);

  const finish = React.useCallback(
    (e: React.PointerEvent<HTMLElement>, cancelled: boolean) => {
      setDrag((d) => {
        if (!d) return null;
        const { zones = [], magnetism = 26 } = optsRef.current;
        const over = cancelled ? null : (d.over ?? hitTestZones(zones, e.clientX, e.clientY, magnetism));
        const info: DragState<T> = { ...d, over };
        if (cancelled) optsRef.current.onCancel?.(d.item);
        else optsRef.current.onDrop?.(d.item, over, info);
        return null;
      });
    },
    [],
  );

  const bind = React.useMemo(
    () => (item: T) => ({
      onPointerDown: (e: React.PointerEvent<HTMLElement>) => start(item, e),
      onPointerMove: move,
      onPointerUp: (e: React.PointerEvent<HTMLElement>) => finish(e, false),
      onPointerCancel: (e: React.PointerEvent<HTMLElement>) => finish(e, true),
    }),
    [start, move, finish],
  );

  const isDragging = React.useCallback((item: T) => !!drag && drag.item === item, [drag]);

  return { drag, isDragging, bind };
};

/**
 * Magnetic pull of a chip toward the centre of the zone it is
 * over. Returns the extra translate to add on top of the raw
 * pointer delta; an all-zero vector under reduced motion.
 */
export const magneticPull = (drag: DragState<unknown> | null, strength = 0.6): { x: number; y: number } => {
  if (!drag || !drag.over || prefersReduced()) return { x: 0, y: 0 };
  const c = zoneCentre(drag.over);
  if (!c) return { x: 0, y: 0 };
  const dx = (c.x - drag.x) * strength;
  const dy = (c.y - drag.y) * strength;
  const len = Math.hypot(dx, dy);
  const cap = 110;
  if (len <= cap) return { x: dx, y: dy };
  return { x: (dx / len) * cap, y: (dy / len) * cap };
};
