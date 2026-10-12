/**
 * Persistence adapter — the demo ships with localStorage, but the
 * store only talks to this narrow interface, so swapping in a real
 * backend (see `httpAdapter`) is a one-line change and requires no
 * edits to StoreContext or any view.
 *
 * Backend contract for `httpAdapter` (any small KV/state service):
 *   GET    {base}/state?key=grchub.state.v1  -> 200 + raw JSON body
 *   PUT    {base}/state?key=...  body=JSON  -> 204
 *   DELETE {base}/state?key=...              -> 204
 * with the auth token from `VITE_API_TOKEN` in the Authorization header.
 */

export interface PersistenceAdapter {
  /** e.g. "localStorage" or "http" — surfaced in the admin console. */
  readonly label: string;
  read(key: string): string | null;
  write(key: string, value: string): void;
  clear(key: string): void;
}

/* ---------------- localStorage (demo default) ---------------- */

const localAdapter: PersistenceAdapter = {
  label: "localStorage",
  read: (key) => {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  write: (key, value) => {
    try {
      localStorage.setItem(key, value);
    } catch {
      /* quota — demo only */
    }
  },
  clear: (key) => {
    try {
      localStorage.removeItem(key);
    } catch {
      /* ignore */
    }
  },
};

/* ---------------- HTTP backend (opt-in via env) ---------------- */

const API_BASE = import.meta.env.VITE_API_URL as string | undefined;
const API_TOKEN = import.meta.env.VITE_API_TOKEN as string | undefined;

class HttpAdapter implements PersistenceAdapter {
  readonly label = "http";
  private cache = new Map<string, string>();

  constructor(private base: string) {}

  private headers(json: boolean): HeadersInit {
    const h: Record<string, string> = {};
    if (json) h["Content-Type"] = "application/json";
    if (API_TOKEN) h["Authorization"] = `Bearer ${API_TOKEN}`;
    return h;
  }

  read(key: string): string | null {
    return this.cache.get(key) ?? null;
  }

  write(key: string, value: string): void {
    this.cache.set(key, value);
    void fetch(`${this.base}/state?key=${encodeURIComponent(key)}`, {
      method: "PUT",
      headers: this.headers(false),
      body: value,
    }).catch(() => undefined);
  }

  clear(key: string): void {
    this.cache.delete(key);
    void fetch(`${this.base}/state?key=${encodeURIComponent(key)}`, {
      method: "DELETE",
      headers: this.headers(false),
    }).catch(() => undefined);
  }

  /** Pull the remote snapshot into the in-memory cache at boot. */
  async hydrate(keys: string[]): Promise<void> {
    await Promise.all(
      keys.map(async (key) => {
        try {
          const res = await fetch(`${this.base}/state?key=${encodeURIComponent(key)}`, {
            headers: this.headers(false),
          });
          if (res.ok) {
            const text = await res.text();
            if (text) this.cache.set(key, text);
          }
        } catch {
          /* offline — localStorage mirror below keeps us usable */
        }
      }),
    );
  }
}

/* ---------------- wiring ---------------- */

const http = API_BASE ? new HttpAdapter(API_BASE.replace(/\/$/, "")) : null;

export const storage: PersistenceAdapter = http ?? localAdapter;

/**
 * Optional first-boot hydration (no-op for the localStorage adapter).
 * The remote snapshot is only adopted when this device has no local
 * save yet, so demo edits are never clobbered by a stale server copy.
 */
export const hydrateStorage = async (keys: string[]): Promise<boolean> => {
  if (!http) return false;
  await http.hydrate(keys);
  for (const key of keys) {
    try {
      if (!localStorage.getItem(key)) {
        const remote = http.read(key);
        if (remote) localStorage.setItem(key, remote);
      }
    } catch {
      /* ignore */
    }
  }
  return true;
};
