// Minimaler statischer Build: kopiert site/ und data/processed/ nach dist/.
// Keine Abhängigkeiten, damit Cloudflare Pages ohne npm install-Ärger baut.
import { cpSync, existsSync, mkdirSync, rmSync } from "node:fs";

const OUT = "dist";

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });

cpSync("site", OUT, { recursive: true });

if (existsSync("data/processed")) {
  cpSync("data/processed", `${OUT}/data`, { recursive: true });
}

console.log(`Build fertig: ${OUT}/`);
