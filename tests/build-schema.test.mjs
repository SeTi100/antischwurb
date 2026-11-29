// WP-005: Der Astro-Build bricht bei ungültigen Inhalten ab (echter Build mit Testdateien).
// Testdateien heissen zz-test-*.yaml und werden danach wieder entfernt.
import { test, after } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdirSync, readFileSync, rmSync, writeFileSync, mkdtempSync, existsSync, readdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { parse, stringify } from "yaml";

const p8 = parse(readFileSync("research/08-seiten.yaml", "utf8"));
const angelegt = [];

function lege(ordner, name, daten) {
  const dir = join("src/content", ordner);
  if (!existsSync(dir)) {
    mkdirSync(dir, { recursive: true });
    angelegt.push({ dir, leer: true });
  }
  const pfad = join(dir, `zz-test-${name}.yaml`);
  writeFileSync(pfad, stringify(daten));
  angelegt.push({ pfad });
  return pfad;
}

function aufraeumen() {
  for (const a of angelegt.splice(0).reverse()) {
    if (a.pfad) rmSync(a.pfad, { force: true });
    else if (a.leer && existsSync(a.dir) && readdirSync(a.dir).length === 0) rmSync(a.dir, { recursive: true });
  }
}
after(aufraeumen);

function baue() {
  const out = mkdtempSync(join(tmpdir(), "antischwurb-build-"));
  const r = spawnSync(process.execPath, ["node_modules/astro/bin/astro.mjs", "build", "--outDir", out], { encoding: "utf8" });
  rmSync(out, { recursive: true, force: true });
  return { code: r.status, log: `${r.stdout}\n${r.stderr}` };
}

const ipcc = () => structuredClone(p8.quellen.find((q) => q.id === "ipcc-ar6-wg1"));
const mlo = () => structuredClone(p8.quellen.find((q) => q.id === "noaa-gml-co2-mlo"));
const testBehauptung = () => readFileSync("src/content/behauptungen/co2-nur-004-prozent.md", "utf8");

function legeMd(name, inhalt) {
  const pfad = join("src/content/behauptungen", `zz-test-${name}.md`);
  writeFileSync(pfad, inhalt, "utf8");
  angelegt.push({ pfad });
  return pfad;
}

test("Build bricht ab: Literaturquelle mit datenart ≠ null", () => {
  lege("quellen", "literatur", { ...ipcc(), id: "zz-test-literatur", datenart: "messung" });
  const r = baue();
  aufraeumen();
  assert.notEqual(r.code, 0);
  assert.match(r.log, /datenart muss null sein/);
});

test("Build bricht ab: Datensatz ohne datenart", () => {
  lege("quellen", "datensatz", { ...mlo(), id: "zz-test-datensatz", datenart: null });
  const r = baue();
  aufraeumen();
  assert.notEqual(r.code, 0);
  assert.match(r.log, /braucht eine Datenart/);
});

test("Build bricht ab: Verweis auf fehlende Quelle", () => {
  const g = structuredClone(p8.grafiken.find((x) => x.id === "co2-mauna-loa-1958"));
  lege("grafiken", "grafik", { ...g, id: "zz-test-grafik", p3_ids: ["gibt-es-nicht"] });
  const r = baue();
  aufraeumen();
  assert.notEqual(r.code, 0);
  assert.match(r.log, /quellen\/gibt-es-nicht fehlt/);
});

test("Build bricht ab: unbekannte zitat_id in Behauptung (WP-007)", () => {
  const md = testBehauptung()
    .replace("id: co2-nur-004-prozent", "id: zz-test-zitat")
    .replace("slug: co2-nur-004-prozent", "slug: zz-test-zitat")
    .replace(
      "## Was daran stimmt",
      "## Was daran stimmt\n\nPrüfsatz mit [erfundenem Beleg]{cite=\"noaa-gml-co2-mlo#gibt-es-nicht\"}.",
    );
  legeMd("zitat", md);
  const r = baue();
  aufraeumen();
  assert.notEqual(r.code, 0);
  assert.match(r.log, /zz-test-zitat\.md:\d+/);
  assert.match(r.log, /Unbekannte Zitatstelle "gibt-es-nicht"/);
});

test("Build bricht ab: Alt-Syntax {.source-ref} in Behauptung (WP-007)", () => {
  const md = testBehauptung()
    .replace("id: co2-nur-004-prozent", "id: zz-test-alt-syntax")
    .replace("slug: co2-nur-004-prozent", "slug: zz-test-alt-syntax")
    .replace(
      "## Was daran stimmt",
      "## Was daran stimmt\n\nAlter Verweis [Quelle]{.source-ref}.",
    );
  legeMd("alt-syntax", md);
  const r = baue();
  aufraeumen();
  assert.notEqual(r.code, 0);
  assert.match(r.log, /zz-test-alt-syntax\.md:\d+/);
  assert.match(r.log, /Alt-Syntax \{\.source-ref\}/);
});

test("Build läuft: gültige Quellen", () => {
  lege("quellen", "ok-literatur", { ...ipcc(), id: "zz-test-ok-literatur" });
  lege("quellen", "ok-datensatz", { ...mlo(), id: "zz-test-ok-datensatz" });
  const r = baue();
  aufraeumen();
  assert.equal(r.code, 0, r.log.slice(-2000));
});

// WP-047 (V-05): Belege ausserhalb der Behauptungen werden geprüft und gezählt.
test("Build zählt die Belege in Grafiken und Seiten (3 DachSwitcher + 2 Startseite)", () => {
  const r = baue();
  assert.equal(r.code, 0, r.log.slice(-2000));
  assert.match(r.log, /weitere 5 in Grafiken, Bereichen, Glossar und Seiten/);
});

test("Build bricht ab: unbekannte Zitatstelle in einer Grafik (WP-047)", () => {
  const g = parse(readFileSync("src/content/grafiken/dach-temperatur.yaml", "utf8"));
  g.id = "zz-test-grafik";
  g.dach_varianten.CH.text = 'Schweiz: [falsch]{cite="meteoschweiz-ch2025#gibt-es-nicht"}.';
  lege("grafiken", "grafik", g);
  const r = baue();
  aufraeumen();
  assert.notEqual(r.code, 0);
  assert.match(r.log, /gibt-es-nicht/);
});
