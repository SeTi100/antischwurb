// Liste aller gebauten Seiten aus dist/: jede neue Seite wird automatisch mitgeprüft.
import { existsSync, readdirSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

const DIST = "dist";

function htmlDateien(ordner: string): string[] {
  return readdirSync(ordner).flatMap((name) => {
    const pfad = join(ordner, name);
    if (statSync(pfad).isDirectory()) return htmlDateien(pfad);
    return name.endsWith(".html") ? [pfad] : [];
  });
}

/** Pfade wie "/", "/quellen/x/" und "/404.html" */
export function gebauteSeiten(): string[] {
  if (!existsSync(DIST)) throw new Error("dist/ fehlt: zuerst npm run build");
  return htmlDateien(DIST)
    .map((datei) => "/" + relative(DIST, datei).split(sep).join("/"))
    .map((pfad) => (pfad.endsWith("/index.html") ? pfad.slice(0, -"index.html".length) : pfad))
    .sort();
}
