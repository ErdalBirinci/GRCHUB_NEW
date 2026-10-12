import { describe, expect, it } from "vitest";
import { clearStaleServiceWorkers } from "../src/lib/selfHeal";

/* Fakes for the two narrow dependencies the helper injects. */

interface FakeReg {
  unregister: () => Promise<boolean>;
}

function fakeSw(
  regs: FakeReg[],
  opts: { throwOnList?: boolean } = {},
): { getRegistrations: () => Promise<FakeReg[]> } {
  return {
    getRegistrations: () =>
      opts.throwOnList ? Promise.reject(new Error("enumerate denied")) : Promise.resolve(regs),
  };
}

function fakeCaches(
  keys: string[],
  opts: { throwOnKeys?: boolean; failDelete?: string[] } = {},
): { keys: () => Promise<string[]>; delete: (k: string) => Promise<boolean> } {
  return {
    keys: () => (opts.throwOnKeys ? Promise.reject(new Error("keys denied")) : Promise.resolve(keys)),
    delete: (k: string) =>
      opts.failDelete?.includes(k) ? Promise.resolve(false) : Promise.resolve(true),
  };
}

describe("clearStaleServiceWorkers", () => {
  it("unregisters every registration and deletes every cache", async () => {
    const unregistered: string[] = [];
    const regs = [
      { unregister: async () => (unregistered.push("a"), true) },
      { unregister: async () => (unregistered.push("b"), true) },
    ];
    const deleted: string[] = [];
    const caches = {
      keys: async () => ["workbox-precache", "grchub-runtime"],
      delete: async (k: string) => (deleted.push(k), true),
    };

    const result = await clearStaleServiceWorkers(fakeSw(regs), caches);

    expect(unregistered).toEqual(["a", "b"]);
    expect(deleted).toEqual(["workbox-precache", "grchub-runtime"]);
    expect(result).toEqual({ unregistered: 2, cachesDeleted: 2 });
  });

  it("counts only registrations whose unregister resolved true", async () => {
    const regs = [
      { unregister: async () => true },
      { unregister: async () => false },
      { unregister: async () => true },
    ];
    const result = await clearStaleServiceWorkers(fakeSw(regs), fakeCaches([]));
    expect(result.unregistered).toBe(2);
  });

  it("is a no-op when both dependencies are absent", async () => {
    const result = await clearStaleServiceWorkers();
    expect(result).toEqual({ unregistered: 0, cachesDeleted: 0 });
  });

  it("tolerates registration enumeration failing", async () => {
    const caches = fakeCaches(["runtime-cache"]);
    const result = await clearStaleServiceWorkers(fakeSw([], { throwOnList: true }), caches);
    expect(result.unregistered).toBe(0);
    // cache cleanup still runs even though the SW side blew up
    expect(result.cachesDeleted).toBe(1);
  });

  it("tolerates cache enumeration failing", async () => {
    const regs = [{ unregister: async () => true }];
    const result = await clearStaleServiceWorkers(
      fakeSw(regs),
      fakeCaches([], { throwOnKeys: true }),
    );
    expect(result.cachesDeleted).toBe(0);
    expect(result.unregistered).toBe(1);
  });

  it("survives a rejected unregister", async () => {
    const regs = [
      { unregister: async () => true },
      { unregister: async () => Promise.reject(new Error("busy")) },
    ];
    const result = await clearStaleServiceWorkers(fakeSw(regs), fakeCaches([]));
    expect(result.unregistered).toBe(1);
  });

  it("does not count a cache bucket that failed to delete", async () => {
    const caches = fakeCaches(["ok", "locked"], { failDelete: ["locked"] });
    const result = await clearStaleServiceWorkers(fakeSw([]), caches);
    expect(result.cachesDeleted).toBe(1);
  });
});
