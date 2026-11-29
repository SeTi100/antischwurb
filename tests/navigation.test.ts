// UX-Paket B: Navigation zeigt nur gebaute Seiten und markiert die aktuelle Seite.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { FUSSNAVIGATION, HAUPTNAVIGATION, istAktuell, seitenNamen, vorhandene } from "../src/lib/navigation.ts";

test("Hauptnavigation nach 08-architektur Kap. 1.2: 5 Punkte in fester Reihenfolge", () => {
  assert.deepEqual(HAUPTNAVIGATION.map((p) => p.pfad), ["/themen/", "/behauptungen/", "/methodik/", "/quellen/", "/glossar/"]);
  assert.deepEqual(FUSSNAVIGATION.map((p) => p.pfad), ["/impressum/", "/datenschutz/", "/methodik/#lizenzen", "/bald/"]);
});

test("Nur Menüpunkte mit vorhandener Seite erscheinen (keine toten Links)", () => {
  const seiten = seitenNamen(["../pages/index.astro", "../pages/404.astro", "../pages/methodik.astro", "../pages/quellen/index.astro", "../pages/quellen/[id].astro"]);
  assert.deepEqual(vorhandene(HAUPTNAVIGATION, seiten).map((p) => p.titel), ["So arbeiten wir", "Quellen"]);
  assert.deepEqual(vorhandene(FUSSNAVIGATION, seiten).map((p) => p.titel), ["Lizenzen"]);
  assert.deepEqual(vorhandene(HAUPTNAVIGATION, seitenNamen(["../pages/index.astro"])), []);
});

test("aria-current: Bereich und Unterseiten, aber nicht Anker-Links", () => {
  const quellen = HAUPTNAVIGATION.find((p) => p.pfad === "/quellen/")!;
  assert.equal(istAktuell(quellen, "/quellen/"), true);
  assert.equal(istAktuell(quellen, "/quellen/noaa-gml-co2-mlo/"), true);
  assert.equal(istAktuell(quellen, "/quellen"), true);
  assert.equal(istAktuell(quellen, "/glossar/"), false);
  const lizenzen = FUSSNAVIGATION.find((p) => p.titel === "Lizenzen")!;
  assert.equal(istAktuell(lizenzen, "/methodik/"), false);
});

test("Seitenwechsel-Überblendung ist bei reduzierter Bewegung aus", () => {
  const css = readFileSync("src/styles/basis.css", "utf8");
  assert.match(css, /@view-transition\s*\{\s*navigation:\s*auto;\s*\}/);
  assert.match(css, /prefers-reduced-motion: reduce\)\s*\{\s*@view-transition\s*\{\s*navigation:\s*none;/);
});

test("Weiterleitungen für naheliegende Schreibweisen", () => {
  const r = readFileSync("public/_redirects", "utf8");
  for (const z of ["/behauptung/* /behauptungen/:splat 301", "/thema/* /themen/:splat 301", "/quelle/* /quellen/:splat 301"]) {
    assert.ok(r.includes(z), `fehlt: ${z}`);
  }
});
