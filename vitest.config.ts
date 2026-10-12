import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

/**
 * Vitest configuration for the GRCHub test suite.
 *
 * - `environment: "jsdom"` — the store persists through
 *   `src/store/persistence.ts` → `localStorage`, and several components
 *   touch DOM globals (`window`, `matchMedia`, `URL.createObjectURL`).
 * - `setupFiles` — see `vitest.setup.ts` for the polyfills.
 * - `globals` are NOT enabled: every test file imports `describe`/`it`/`expect`
 *   from `vitest` explicitly.
 * - All tests live colocation-free under `tests/**`.
 */
export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    globals: false,
    setupFiles: ["./vitest.setup.ts"],
    include: ["tests/**/*.test.{ts,tsx}"],
    restoreMocks: true,
  },
});
