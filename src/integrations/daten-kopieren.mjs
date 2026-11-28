// Liefert die geprüften Daten aus data/processed/ unter /data/ aus (wie der frühere Kopier-Build).
import { cpSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";

export default function datenKopieren() {
  return {
    name: "antischwurb:daten-kopieren",
    hooks: {
      "astro:build:done": ({ dir, logger }) => {
        const quelle = "data/processed";
        if (!existsSync(quelle)) return;
        const ziel = new URL("data/", dir);
        cpSync(quelle, fileURLToPath(ziel), { recursive: true, filter: (p) => !p.endsWith(".gitkeep") });
        logger.info(`${quelle}/ → ${fileURLToPath(ziel)}`);
      },
    },
  };
}
