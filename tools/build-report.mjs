// Build-Report nach `astro build` (WP-003):
//  - Startseite ohne Grafik ≤ 50 KB (HTML + CSS + JS, gzip), 06-technik Kap. 8
//  - keine externen Fonts/CDNs: in dist/**/*.html nur eigene Links
// Exit-Code 1 bei Verstoss, damit CI und Cloudflare-Build abbrechen.
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join, relative } from "node:path";
import { gzipSync } from "node:zlib";

const DIST = "dist";
const BUDGET_STARTSEITE = 50 * 1024;
const EIGENE_HOSTS = ["antischwurb.seti100m.workers.dev"];
// Erlaubte fremde Links im Text (nur <a href>, keine Ressourcen): Lizenzen, Quellen.
const RESSOURCE_RE = /<(?:link|script|img|source|iframe|video|audio)\b[^>]*?\b(?:href|src|srcset)="(https?:)?\/\/([^/"]+)/gi;
const CSS_URL_RE = /url\(\s*["']?(?:https?:)?\/\/([^/"')]+)/gi;

const fehler = [];

function alleDateien(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? alleDateien(join(dir, e.name)) : [join(dir, e.name)],
  );
}

function gz(inhalt) {
  return gzipSync(inhalt, { level: 9 }).length;
}

if (!existsSync(join(DIST, "index.html"))) fehler.push("dist/index.html fehlt");
if (!existsSync(join(DIST, "404.html"))) fehler.push("dist/404.html fehlt");

const dateien = alleDateien(DIST);

// 1) Fremde Ressourcen in HTML und CSS
for (const datei of dateien.filter((d) => /\.(html|css)$/.test(d))) {
  const text = readFileSync(datei, "utf8");
  for (const re of [RESSOURCE_RE, CSS_URL_RE]) {
    for (const m of text.matchAll(re)) {
      const host = m[2] ?? m[1];
      if (!EIGENE_HOSTS.includes(host)) fehler.push(`${relative(DIST, datei)}: externe Ressource von ${host}`);
    }
  }
}

// 2) Gewicht der Startseite (HTML + eingebundene CSS/JS, gzip)
if (existsSync(join(DIST, "index.html"))) {
  const html = readFileSync(join(DIST, "index.html"), "utf8");
  let summe = gz(html);
  const teile = [`index.html ${gz(html)} B`];
  for (const m of html.matchAll(/<(?:link[^>]+rel="stylesheet"[^>]*href|script[^>]+src)="(\/[^"]+)"/g)) {
    const pfad = join(DIST, m[1]);
    if (existsSync(pfad)) {
      const g = gz(readFileSync(pfad));
      summe += g;
      teile.push(`${m[1]} ${g} B`);
    }
  }
  console.log(`Build-Report: Startseite ${(summe / 1024).toFixed(1)} KB gzip (Budget 50 KB) – ${teile.join(", ")}`);
  if (summe > BUDGET_STARTSEITE) fehler.push(`Startseite ${summe} B gzip > Budget ${BUDGET_STARTSEITE} B`);
}

console.log(`Build-Report: ${dateien.length} Datei(en) in ${DIST}/`);
if (fehler.length) {
  for (const f of fehler) console.error(`FEHLER ${f}`);
  process.exit(1);
}
