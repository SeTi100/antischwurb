// UX-Paket A (research/11-ux-review.md, E-040): Grundregeln für Bewegung, Fokus und Klickflächen.
// Prüft die Quell-CSS statisch; der Browser-Test mit reducedMotion steht in tests/e2e/barrierefreiheit.spec.ts (L-02).
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";

const tokens = readFileSync("src/styles/tokens.css", "utf8");
const basis = readFileSync("src/styles/basis.css", "utf8");
const layout = readFileSync("src/layouts/BaseLayout.astro", "utf8");

function block(css, kopf) {
  const start = css.indexOf(kopf);
  assert.ok(start >= 0, `${kopf} fehlt`);
  let tiefe = 0;
  for (let i = css.indexOf("{", start); i < css.length; i++) {
    if (css[i] === "{") tiefe++;
    if (css[i] === "}" && --tiefe === 0) return css.slice(start, i + 1);
  }
  throw new Error(`${kopf} nicht geschlossen`);
}

const ms = (wert) => (wert.endsWith("ms") ? parseFloat(wert) : parseFloat(wert) * 1000);

test("Bewegungs-Tokens bleiben unter der Doherty-Schwelle (≤ 300 ms)", () => {
  const dauern = [...tokens.matchAll(/--dauer-[a-z]+:\s*([\d.]+m?s)/g)].map((m) => ms(m[1]));
  assert.ok(dauern.length >= 4, "zu wenige --dauer-Tokens");
  for (const d of dauern) assert.ok(d <= 300, `Dauer ${d} ms über 300 ms`);
});

test("prefers-reduced-motion setzt alle Dauer-Tokens auf 0", () => {
  const reduziert = block(tokens, "@media (prefers-reduced-motion: reduce)");
  const namen = [...tokens.matchAll(/(--dauer-[a-z]+):/g)].map((m) => m[1]);
  for (const n of new Set(namen)) assert.match(reduziert, new RegExp(`${n}:\\s*0ms`), `${n} nicht 0`);
});

test("Sicherheitsnetz: reduzierte Bewegung schaltet alle Übergänge ab", () => {
  const reduziert = block(basis, "@media (prefers-reduced-motion: reduce)");
  assert.match(reduziert, /transition-duration:\s*0ms\s*!important/);
  assert.match(reduziert, /animation-duration:\s*0\.01ms\s*!important/);
});

test("Übergänge in src/styles/ nutzen nur Tokens, keine festen Zeiten (ausser 0s)", () => {
  for (const datei of readdirSync("src/styles").filter((f) => f.endsWith(".css") && f !== "tokens.css")) {
    const css = readFileSync(`src/styles/${datei}`, "utf8").replace(/@media \(prefers-reduced-motion[\s\S]*?\n\}/, "");
    for (const m of css.matchAll(/(?:transition|transition-duration|animation-duration):\s*([^;]+);/g)) {
      assert.doesNotMatch(m[1].replaceAll(/\b0s\b/g, ""), /\d+m?s\b/, `${datei}: feste Zeit in «${m[1]}»`);
    }
  }
});

test("Fokus ist sichtbar (2px, Offset 2px)", () => {
  const fokus = block(basis, ":focus-visible");
  assert.match(fokus, /outline:\s*2px solid/);
  assert.match(fokus, /outline-offset:\s*2px/);
});

test("Sprunglink ist das erste Element im body und zeigt auf main#inhalt", () => {
  const body = layout.slice(layout.indexOf("<body>") + 6).trim();
  assert.match(body, /^<a class="sprunglink" href="#inhalt">/);
  assert.match(layout, /<main id="inhalt"/);
});

test("Logo und Schaltflächen haben mindestens 44 px Klickhöhe", () => {
  assert.match(tokens, /--ziel-min:\s*44px/);
  assert.match(block(basis, "header.kopf .marke"), /min-height:\s*calc\(var\(--ziel-min\)/);
  assert.match(block(basis, "button, .knopf"), /min-height:\s*var\(--ziel-min\)/);
});
