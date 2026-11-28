// @ts-check
import { defineConfig } from "astro/config";
import datenKopieren from "./src/integrations/daten-kopieren.mjs";

// Statischer Build für Cloudflare Workers (Static Assets, wrangler.jsonc → ./dist).
// Vertrag: npm run build → dist/ (A-P10-01, WP-003).
// Sprache de-CH steht im <html lang> von src/layouts/BaseLayout.astro.
export default defineConfig({
  site: "https://antischwurb.seti100m.workers.dev",
  output: "static",
  trailingSlash: "always",
  build: {
    format: "directory",
    inlineStylesheets: "auto",
  },
  devToolbar: { enabled: false },
  integrations: [datenKopieren()],
});
