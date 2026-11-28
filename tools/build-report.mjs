// Build-Report nach `astro build`:
//  - Startseite ohne Grafik ≤ 50 KB (HTML + CSS + JS, gzip), 06-technik Kap. 8 (WP-003)
//  - keine externen Fonts/CDNs: in dist/**/*.html nur eigene Links (WP-003)
//  - kein Inline-<script>/<style> und keine style-Attribute, sonst greift die CSP nicht (WP-004)
//  - Free-Plan-Limits Cloudflare Workers Static Assets (research/10-plan.md Kap. 1.3, WP-004)
// Exit-Code 1 bei Verstoss, damit CI und Cloudflare-Build abbrechen.
import { readFileSync, readdirSync, existsSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { gzipSync } from "node:zlib";

const DIST = "dist";
const BUDGET_STARTSEITE = 50 * 1024;
const EIGENE_HOSTS = ["antischwurb.seti100m.workers.dev"];
// Erlaubte fremde Links im Text (nur <a href>, keine Ressourcen): Lizenzen, Quellen.
const RESSOURCE_RE = /<(?:link|script|img|source|iframe|video|audio)\b[^>]*?\b(?:href|src|srcset)="(https?:)?\/\/([^/"]+)/gi;
const CSS_URL_RE = /url\(\s*["']?(?:https?:)?\/\/([^/"')]+)/gi;

// research/10-plan.md Kap. 1.3 (geprüft 2026-11-28, Cloudflare-Doku)
const LIMITS = {
  dateien: 20_000,
  dateigroesse: 25 * 1024 * 1024,
  headersRegeln: 100,
  headersZeichenJeZeile: 2_000,
  redirectsStatisch: 2_000,
  redirectsDynamisch: 100,
};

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

// 3) Inline-Skripte und -Stile (CSP script-src/style-src 'self')
for (const datei of dateien.filter((d) => d.endsWith(".html"))) {
  const text = readFileSync(datei, "utf8");
  for (const m of text.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    const istDaten = /type="application\/(?:ld\+)?json"/.test(m[1]);
    if (!/\bsrc=/.test(m[1]) && m[2].trim() && !istDaten) fehler.push(`${relative(DIST, datei)}: Inline-<script> (CSP verbietet es)`);
  }
  if (/<style\b/i.test(text)) fehler.push(`${relative(DIST, datei)}: Inline-<style> (CSP verbietet es)`);
  if (/<[a-z][^>]*\sstyle="/i.test(text)) fehler.push(`${relative(DIST, datei)}: style-Attribut (CSP verbietet es)`);
}

// 4) Free-Plan-Limits (_headers und _redirects liefert Cloudflare nicht aus, sie zählen nicht)
const ausgeliefert = dateien.filter((d) => !["_headers", "_redirects"].includes(relative(DIST, d)));
let groesste = { pfad: "-", bytes: 0 };
for (const d of ausgeliefert) {
  const bytes = statSync(d).size;
  if (bytes > groesste.bytes) groesste = { pfad: relative(DIST, d), bytes };
  if (bytes > LIMITS.dateigroesse) fehler.push(`${relative(DIST, d)}: ${bytes} B > Limit ${LIMITS.dateigroesse} B je Datei`);
}
if (ausgeliefert.length > LIMITS.dateien) fehler.push(`${ausgeliefert.length} Dateien > Limit ${LIMITS.dateien}`);

function regelzeilen(pfad) {
  if (!existsSync(pfad)) return [];
  return readFileSync(pfad, "utf8").split("\n").filter((z) => z.trim() && !z.trim().startsWith("#"));
}
const headers = regelzeilen(join(DIST, "_headers"));
const headerRegeln = headers.filter((z) => !/^\s/.test(z)).length;
if (headerRegeln > LIMITS.headersRegeln) fehler.push(`_headers: ${headerRegeln} Regeln > Limit ${LIMITS.headersRegeln}`);
for (const z of headers) if (z.length > LIMITS.headersZeichenJeZeile) fehler.push(`_headers: Zeile mit ${z.length} Zeichen > Limit ${LIMITS.headersZeichenJeZeile}`);
const redirects = regelzeilen(join(DIST, "_redirects"));
const dynamisch = redirects.filter((z) => /[*:]/.test(z.trim().split(/\s+/)[0])).length;
const statisch = redirects.length - dynamisch;
if (statisch > LIMITS.redirectsStatisch) fehler.push(`_redirects: ${statisch} statische Regeln > Limit ${LIMITS.redirectsStatisch}`);
if (dynamisch > LIMITS.redirectsDynamisch) fehler.push(`_redirects: ${dynamisch} dynamische Regeln > Limit ${LIMITS.redirectsDynamisch}`);

console.log(`Build-Report: ${ausgeliefert.length} Datei(en) in ${DIST}/ (Limit ${LIMITS.dateien}), grösste ${groesste.pfad} ${(groesste.bytes / 1024).toFixed(1)} KB (Limit 25 MiB)`);
console.log(`Build-Report: _headers ${headerRegeln} Regeln (Limit ${LIMITS.headersRegeln}), _redirects ${statisch} statisch + ${dynamisch} dynamisch`);
if (fehler.length) {
  for (const f of fehler) console.error(`FEHLER ${f}`);
  process.exit(1);
}
