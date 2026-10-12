/* Dev-only self-healing for stale PWA service workers.
 *
 * The production build registers a service worker via vite-plugin-pwa. A
 * worker registered against an OLD build can outlive that build (it stays
 * pinned to a now-dead chunk manifest) and keep asking the dev server for
 * chunk names that no longer exist — producing a stream of "Failed to
 * fetch" entries in the console. The dev server never registers a worker
 * of its own (see `devOptions.enabled` in vite.config.ts), so at dev time
 * any registration found on the origin is by definition stale.
 *
 * This helper tears down every registration plus every Cache Storage entry
 * on the origin. It is intentionally written against narrow, injectable
 * dependencies so it can be unit-tested without a real service worker.
 */

/** The slice of `navigator.serviceWorker` this helper needs. */
export interface SwLike {
  getRegistrations(): Promise<ReadonlyArray<{ unregister(): Promise<boolean> }>>;
}

/** The slice of `window.caches` this helper needs. */
export interface CacheLike {
  keys(): Promise<string[]>;
  delete(key: string): Promise<boolean>;
}

/**
 * Unregister every service worker and delete every cache on the origin.
 *
 * Resolves with the number of registrations unregistered and the number of
 * cache buckets deleted. Never rejects: a browser that withholds either API
 * (or throws while enumerating) simply yields zero for that source, because
 * self-healing must never break app startup.
 */
export async function clearStaleServiceWorkers(
  sw?: SwLike,
  cacheStorage?: CacheLike,
): Promise<{ unregistered: number; cachesDeleted: number }> {
  let unregistered = 0;
  let cachesDeleted = 0;

  if (sw) {
    try {
      const registrations = await sw.getRegistrations();
      await Promise.all(
        registrations.map(async (registration) => {
          const done = await registration.unregister();
          if (done) unregistered += 1;
        }),
      );
    } catch {
      /* enumeration or unregister failed — leave it to the next load */
    }
  }

  if (cacheStorage) {
    try {
      const keys = await cacheStorage.keys();
      await Promise.all(
        keys.map(async (key) => {
          const gone = await cacheStorage.delete(key);
          if (gone) cachesDeleted += 1;
        }),
      );
    } catch {
      /* same: never let cache cleanup break startup */
    }
  }

  return { unregistered, cachesDeleted };
}

/**
 * Browser wiring for the helper, guarded so it degrades to a no-op anywhere
 * the APIs are absent (older browsers, jsdom, or a non-secure context where
 * `navigator.serviceWorker` is undefined).
 */
export function selfHealDevServiceWorkers(): void {
  const sw = "serviceWorker" in navigator ? (navigator.serviceWorker as SwLike) : undefined;
  const cacheStorage = "caches" in window ? (window.caches as CacheLike) : undefined;
  void clearStaleServiceWorkers(sw, cacheStorage);
}
