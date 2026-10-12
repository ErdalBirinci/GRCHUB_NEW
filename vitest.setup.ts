/**
 * Vitest setup — minimal jsdom polyfills.
 *
 * jsdom ships most of what the app touches, but a few browser APIs are
 * missing (or only stubbed with "Not implemented" noise). Each polyfill is
 * installed defensively: an existing implementation is kept, except for the
 * canvas 2D context at the bottom, which jsdom cannot provide at all.
 *
 * React warnings are intentionally NOT silenced — a failing assertion or an
 * accidental `act()` mistake should stay loud.
 *
 * `globals: false` means Testing Library's automatic cleanup never registers
 * itself, so mounted roots would outlive their test file. That is what
 * surfaces the "caught after test environment was torn down" scheduler
 * error: a still-mounted `CountUp` animation keeps calling setState after
 * jsdom is gone. We unmount explicitly here instead.
 */

import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

afterEach(() => {
  cleanup();
});

/* ---------------- localStorage (jsdom provides it; keep a shim) --------------- */

if (typeof globalThis.localStorage === "undefined" || globalThis.localStorage === null) {
  const map = new Map<string, string>();
  const shim = {
    get length() {
      return map.size;
    },
    key: (i: number) => [...map.keys()][i] ?? null,
    getItem: (k: string) => (map.has(k) ? (map.get(k) as string) : null),
    setItem: (k: string, v: string) => void map.set(k, String(v)),
    removeItem: (k: string) => void map.delete(k),
    clear: () => map.clear(),
  };
  Object.defineProperty(globalThis, "localStorage", { value: shim, configurable: true });
}

/* ---------------- URL object URLs (used by CSV export buttons) ---------------- */

if (typeof URL !== "undefined" && typeof URL.createObjectURL !== "function") {
  Object.defineProperty(URL, "createObjectURL", {
    value: () => "blob:grchub-test",
    configurable: true,
    writable: true,
  });
}
if (typeof URL !== "undefined" && typeof URL.revokeObjectURL !== "function") {
  Object.defineProperty(URL, "revokeObjectURL", {
    value: () => undefined,
    configurable: true,
    writable: true,
  });
}

/* ---------------- window.matchMedia (Tailwind/motion queries) ---------------- */

if (typeof window !== "undefined" && typeof window.matchMedia !== "function") {
  Object.defineProperty(window, "matchMedia", {
    value: (query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addEventListener: () => undefined,
      removeEventListener: () => undefined,
      addListener: () => undefined,
      removeListener: () => undefined,
      dispatchEvent: () => false,
    }),
    configurable: true,
    writable: true,
  });
}

/* ---------------- observers (jsdom has none) ---------------- */

if (typeof globalThis.ResizeObserver === "undefined") {
  class ResizeObserverStub {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  Object.defineProperty(globalThis, "ResizeObserver", {
    value: ResizeObserverStub,
    configurable: true,
    writable: true,
  });
}

if (typeof globalThis.IntersectionObserver === "undefined") {
  class IntersectionObserverStub {
    observe() {}
    unobserve() {}
    disconnect() {}
    takeRecords() {
      return [];
    }
    root = null;
    rootMargin = "";
    thresholds = [];
  }
  Object.defineProperty(globalThis, "IntersectionObserver", {
    value: IntersectionObserverStub,
    configurable: true,
    writable: true,
  });
}

/* ---------------- scrollTo (jsdom logs "Not implemented") ---------------- */

if (typeof window !== "undefined" && typeof window.scrollTo === "function") {
  window.scrollTo = () => undefined;
}

/* ---------------- canvas 2d context (canvas-confetti in jsdom) ------------- */

/**
 * jsdom has no raster canvas: `getContext("2d")` logs "Not implemented" and
 * returns null, which makes `canvas-confetti` explode. Swap in an inert,
 * permissive 2D context so celebration effects stay harmless no-ops.
 * (Tests never assert on raster output.)
 */
if (typeof HTMLCanvasElement !== "undefined") {
  const originalGetContext = HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext = function patchedGetContext(
    this: HTMLCanvasElement,
    type: string,
    ...rest: unknown[]
  ) {
    if (type !== "2d" && type !== "webgl" && type !== "webgl2") {
      return (originalGetContext as (...args: unknown[]) => unknown).call(this, type, ...rest);
    }
    return new Proxy(
      {},
      {
        get: (_target, prop) => {
          if (prop === "canvas") return this;
          return () => undefined;
        },
        set: () => true,
      },
    ) as unknown as CanvasRenderingContext2D;
  } as typeof HTMLCanvasElement.prototype.getContext;
}
