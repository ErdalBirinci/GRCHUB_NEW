import React from "react";
import { cx } from "../../lib/cn";
import { magneticPull, type DragState, type UseDragApi } from "./useDrag";

/* ============================================================
   DragDropBoard — chips, buckets and slots
   ------------------------------------------------------------
   Presentation for the pointer-dragging engine in useDrag.ts.
   A `DragChip` lifts (scale + shadow) while it is carried,
   magnetically leans toward the bucket it is over and settles
   with a spring when it lands. A `DropZone` lights up when a
   chip is over it, near it, or armed by a click (the keyboard /
   mouse fallback).
   ============================================================ */

export interface DragChipProps<T> {
  item: T;
  drag: DragState<T> | null;
  bind: UseDragApi<T>["bind"];
  children: React.ReactNode;
  className?: string;
  /** shown as a small line under the label */
  hint?: React.ReactNode;
  selected?: boolean;
  disabled?: boolean;
  /** id of the zone this chip is currently over (for the lean) */
  overId?: string | null;
  nearId?: string | null;
  onClick?: () => void;
  /** role label for screen readers, e.g. "draggable item" */
  ariaLabel?: string;
}

export function DragChip<T>({
  item,
  drag,
  bind,
  children,
  className,
  hint,
  selected,
  disabled,
  overId,
  nearId,
  onClick,
  ariaLabel,
}: DragChipProps<T>) {
  const isSource = !!drag && drag.item === item;
  const dragging = isSource;
  const pull = dragging ? magneticPull(drag) : { x: 0, y: 0 };

  const dx = dragging ? drag!.x - drag!.ox + pull.x : 0;
  const dy = dragging ? drag!.y - drag!.oy + pull.y : 0;

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      aria-label={ariaLabel}
      aria-pressed={selected}
      className={cx(
        "gchip relative w-full rounded-2xl border bg-white px-4 py-3 text-left text-[14.5px] font-semibold text-ink shadow-[0_1px_2px_rgba(7,22,52,0.06)]",
        "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-flame-200",
        selected
          ? "border-flame-400 bg-flame-50 ring-2 ring-flame-300"
          : "border-line hover:border-flame-300 hover:bg-flame-50/70",
        disabled && "pointer-events-none opacity-45",
        className,
      )}
      style={{
        transform: dragging ? `translate3d(${dx}px, ${dy}px, 0) scale(1.06)` : undefined,
        cursor: dragging ? "grabbing" : "grab",
      }}
      data-dragging={dragging ? "1" : "0"}
      data-source={isSource ? "1" : "0"}
      {...bind(item)}
    >
      <span className="flex items-center gap-2">
        <span
          aria-hidden
          className="grid shrink-0 place-items-center text-ink-mute"
          title="Drag me"
        >
          <svg width="10" height="14" viewBox="0 0 10 14" fill="currentColor">
            <circle cx="2" cy="2" r="1.4" />
            <circle cx="8" cy="2" r="1.4" />
            <circle cx="2" cy="7" r="1.4" />
            <circle cx="8" cy="7" r="1.4" />
            <circle cx="2" cy="12" r="1.4" />
            <circle cx="8" cy="12" r="1.4" />
          </svg>
        </span>
        <span className="min-w-0 flex-1">{children}</span>
      </span>
      {hint && <span className="mt-1 block text-[12px] font-medium text-ink-mute">{hint}</span>}
    </button>
  );
}

export interface DropZoneProps {
  id: string;
  over?: boolean;
  near?: boolean;
  armed?: boolean;
  onClick?: () => void;
  className?: string;
  children: React.ReactNode;
  ariaLabel?: string;
  /** highlights the zone (hint lifeline) */
  lit?: boolean;
}

export const DropZone: React.FC<DropZoneProps> = ({
  id,
  over,
  near,
  armed,
  onClick,
  className,
  children,
  ariaLabel,
  lit,
}) => (
  <div
    data-drop={id}
    data-over={over ? "1" : "0"}
    data-near={near ? "1" : "0"}
    data-armed={armed ? "1" : "0"}
    onClick={onClick}
    role="button"
    tabIndex={0}
    aria-label={ariaLabel}
    onKeyDown={(e) => {
      if (!onClick) return;
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        onClick();
      }
    }}
    className={cx(
      "gdrop min-h-[104px] rounded-[20px] border-2 border-dashed border-navy-200 bg-navy-50/70 p-3.5 text-left",
      lit && "border-flame-400 bg-flame-50 ring-2 ring-flame-300",
      className,
    )}
  >
    {children}
  </div>
);

/** A numbered slot inside a tray — also a drop target. */
export const DropSlot: React.FC<{
  id: string;
  index: number;
  over?: boolean;
  near?: boolean;
  armed?: boolean;
  onClick?: () => void;
  className?: string;
  children: React.ReactNode;
  ariaLabel?: string;
}> = ({ id, index, over, near, armed, onClick, className, children, ariaLabel }) => (
  <div
    data-drop={id}
    data-over={over ? "1" : "0"}
    data-near={near ? "1" : "0"}
    data-armed={armed ? "1" : "0"}
    onClick={onClick}
    role="button"
    tabIndex={0}
    aria-label={ariaLabel}
    onKeyDown={(e) => {
      if (!onClick) return;
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        onClick();
      }
    }}
    className={cx(
      "gdrop flex items-center gap-3 rounded-xl border bg-white px-3.5 py-2.5 text-[14.5px]",
      over ? "border-flame-400" : near ? "border-flame-300" : "border-line",
      className,
    )}
  >
    <span className="grid size-6 shrink-0 place-items-center rounded-full bg-navy-800 text-[11.5px] font-bold text-white">
      {index + 1}
    </span>
    {children}
  </div>
);

export default DragChip;
