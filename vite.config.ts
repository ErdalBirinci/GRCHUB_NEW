import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig(({ command }) => ({
  /* GitHub Pages serves the app under /GRCHUB_NEW/, so production builds
     must prefix every asset URL. Dev (and preview) stay at the root. */
  base: command === "build" ? "/GRCHUB_NEW/" : "/",
  plugins: [
    react(),
    tailwindcss(),
    /* Precached, auto-updating service worker (workbox) replacing the
       hand-rolled sw.js — build assets are installed on first load, so
       the app is truly offline-capable and installable. The manifest in
       public/manifest.webmanifest is kept as-is (manifest: false). */
    VitePWA({
      registerType: "autoUpdate",
      injectRegister: "auto",
      manifest: false,
      workbox: {
        globPatterns: ["**/*.{js,css,html,svg,png,webmanifest,woff2}"],
        navigateFallback: "index.html",
      },
      devOptions: { enabled: false },
    }),
  ],
  server: {
    port: 5180,
    host: true,
  },
  preview: {
    port: 5181,
    host: true,
  },
}));
