// Liefert die geprüften Daten aus data/processed/ und data/status.json unter /data/ aus.
import { cpSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";

export default function datenKopieren() {
  return {
    name: "antischwurb:daten-kopieren",
    hooks: {
      "astro:build:done": ({ dir, logger }) => {
        const quelle = "data/processed";
        const ziel = new URL("data/", dir);
        if (existsSync(quelle)) {
          cpSync(quelle, fileURLToPath(ziel), { recursive: true, filter: (p) => !p.endsWith(".gitkeep") });
          logger.info(`${quelle}/ → ${fileURLToPath(ziel)}`);
        }
        // Stand des letzten Datenlaufs: für den Live-Check (L-04) und später das FreshnessBadge (WP-020)
        const status = "data/status.json";
        if (existsSync(status)) {
          cpSync(status, fileURLToPath(new URL("status.json", ziel)));
          logger.info(`${status} → ${fileURLToPath(ziel)}status.json`);
        }
      },
    },
  };
}
