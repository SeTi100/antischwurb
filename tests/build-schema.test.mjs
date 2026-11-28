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

test("Build läuft: gültige Quellen", () => {
  lege("quellen", "ok-literatur", { ...ipcc(), id: "zz-test-ok-literatur" });
  lege("quellen", "ok-datensatz", { ...mlo(), id: "zz-test-ok-datensatz" });
  const r = baue();
  aufraeumen();
  assert.equal(r.code, 0, r.log.slice(-2000));
});
