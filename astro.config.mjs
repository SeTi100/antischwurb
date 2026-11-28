// @ts-check
import { defineConfig } from "astro/config";
import { unified } from "@astrojs/markdown-remark";
import datenKopieren from "./src/integrations/daten-kopieren.mjs";
import remarkCitations from "./src/plugins/remark-citations.ts";

// Statischer Build für Cloudflare Workers (Static Assets, wrangler.jsonc → ./dist).
// Vertrag: npm run build → dist/ (A-P10-01, WP-003).
// Sprache de-CH steht im <html lang> von src/layouts/BaseLayout.astro.
export default defineConfig({
  site: "https://antischwurb.seti100m.workers.dev",
  output: "static",
  trailingSlash: "always",
  build: {
    format: "directory",
    // CSP ohne 'unsafe-inline' (public/_headers): CSS und JS immer als eigene Dateien.
    inlineStylesheets: "never",
  },
  markdown: {
    processor: unified({
      remarkPlugins: [remarkCitations],
    }),
  },
  vite: {
    build: { assetsInlineLimit: 0 },
  },
  devToolbar: { enabled: false },
  integrations: [datenKopieren()],
});
