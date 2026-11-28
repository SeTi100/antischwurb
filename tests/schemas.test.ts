// WP-005: Schema-Tests ohne Astro (node --test). Prüft Testfälle aus dem Backlog und
// alle Einträge aus research/08-seiten.yaml (mit dem Feld-Mapping aus A-P10-06).
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { parse } from "yaml";
import { behauptungBasis, bereichBasis, glossarEintrag, grafik, quelle } from "../src/content/schemas.ts";

const p8 = parse(readFileSync("research/08-seiten.yaml", "utf8"));

const DATENSATZ = {
  id: "noaa-gml-co2-mlo",
  quellentyp: "datensatz",
  titel: "CO₂-Messung Mauna Loa",
  institution: "NOAA GML",
  rang: 1,
  datenart: "messung",
  datenart_label: "Messung",
  zitat: "Lan, X. et al. (2026)",
  doi: "10.15138/9N0H-ZH07",
  landing_url: "https://gml.noaa.gov/ccgg/trends/",
  download_url: "https://gml.noaa.gov/webdata/ccgg/trends/co2/co2_mm_mlo.csv",
  lizenz: "CC0 1.0",
  lizenz_pflichten: ["Quellenangabe"],
  mirror_erlaubt: "ja",
  nc_ausnahme: false,
  ephemeral_filter: false,
  import_modus: "automatisch",
  baseline: null,
  einfache_erklaerung: "Direkte Luftmessungen seit 1958.",
  rohdaten_basis: ["Mauna-Loa-NDIR"],
  unabhaengigkeit_hinweis: "Eigenes Messsystem.",
  update_intervall: "monatlich",
  karenz_tage: 20,
  zitatstellen: [{ id: "mlo-2026-10", abschnitt: "Zeile 2026-10", kernaussage: "426,69 ppm." }],
};
const LITERATUR = {
  ...DATENSATZ,
  id: "ipcc-ar6-wg1",
  quellentyp: "sachstandsbericht",
  datenart: null,
  datenart_label: "Literatur / Bericht",
  mirror_erlaubt: "nein",
  import_modus: "statisch",
};

const meldungen = (r: { success: boolean; error?: { issues: { message: string }[] } }) =>
  r.success ? [] : r.error!.issues.map((i) => i.message);

test("gültiger Datensatz und gültige Literaturquelle", () => {
  assert.deepEqual(meldungen(quelle.safeParse(DATENSATZ)), []);
  assert.deepEqual(meldungen(quelle.safeParse(LITERATUR)), []);
});

test("Literaturquelle mit datenart ≠ null wird abgelehnt (A-P8-03)", () => {
  const r = quelle.safeParse({ ...LITERATUR, datenart: "messung" });
  assert.equal(r.success, false);
  assert.ok(meldungen(r).some((m) => m.includes("datenart muss null sein")));
});

test("Datensatz ohne datenart wird abgelehnt (E-002)", () => {
  const r = quelle.safeParse({ ...DATENSATZ, datenart: null });
  assert.equal(r.success, false);
  assert.ok(meldungen(r).some((m) => m.includes("braucht eine Datenart")));
  const { datenart: _weg, ...ohneFeld } = DATENSATZ;
  assert.equal(quelle.safeParse(ohneFeld).success, false);
});

test("Datensatz mit falschem datenart_label oder Zitatstelle doppelt wird abgelehnt", () => {
  assert.equal(quelle.safeParse({ ...DATENSATZ, datenart_label: "Modell" }).success, false);
  const z = DATENSATZ.zitatstellen[0];
  assert.equal(quelle.safeParse({ ...DATENSATZ, zitatstellen: [z, z] }).success, false);
});

test("Pflichtfelder aus 08-architektur.md Kap. 5 sind Pflicht", () => {
  const PFLICHT = [
    "id", "titel", "institution", "rang", "datenart", "datenart_label", "zitat", "doi", "landing_url",
    "download_url", "lizenz", "lizenz_pflichten", "mirror_erlaubt", "nc_ausnahme", "ephemeral_filter",
    "import_modus", "baseline", "einfache_erklaerung", "rohdaten_basis", "unabhaengigkeit_hinweis",
    "update_intervall", "karenz_tage", "zitatstellen", "quellentyp",
  ];
  for (const feld of PFLICHT) {
    const kopie: Record<string, unknown> = { ...DATENSATZ };
    delete kopie[feld];
    assert.equal(quelle.safeParse(kopie).success, false, `Fehlendes Feld ${feld} müsste abgelehnt werden`);
  }
  for (const feld of ["id", "abschnitt", "kernaussage"]) {
    const stelle: Record<string, unknown> = { ...DATENSATZ.zitatstellen[0] };
    delete stelle[feld];
    assert.equal(quelle.safeParse({ ...DATENSATZ, zitatstellen: [stelle] }).success, false, `zitatstellen[].${feld}`);
  }
});

test("alle 60 Quellen aus 08-seiten.yaml passen", () => {
  assert.equal(p8.quellen.length, 60);
  for (const q of p8.quellen) assert.deepEqual(meldungen(quelle.safeParse(q)), [], q.id);
});

test("alle 16 Grafiken aus 08-seiten.yaml passen", () => {
  assert.equal(p8.grafiken.length, 16);
  for (const g of p8.grafiken) assert.deepEqual(meldungen(grafik.safeParse(g)), [], g.id);
});

test("Grafik: Serie mit Fehlerband und LTTB wird abgelehnt", () => {
  const g = structuredClone(p8.grafiken.find((x: { datensaetze?: unknown }) => x.datensaetze));
  g.datensaetze[0] = { ...g.datensaetze[0], hat_fehlerband: true, lttb_erlaubt: true };
  assert.equal(grafik.safeParse(g).success, false);
});

test("alle 10 Bereiche aus 08-seiten.yaml passen", () => {
  assert.equal(p8.bereiche.length, 10);
  for (const b of p8.bereiche) assert.deepEqual(meldungen(bereichBasis.safeParse(b)), [], b.id);
});

test("alle 19 Behauptungen passen nach dem Feld-Mapping A-P10-06", () => {
  assert.equal(p8.behauptungen.length, 19);
  for (const b of p8.behauptungen) {
    const fm = {
      ...b,
      kurzantwort: b.antwort_ein_satz,
      wahrer_kern: b.was_stimmt,
      haeufige_nachfragen: b.gegen_gegenargumente,
      quellen_rohdaten: b.quellen_ids,
      hauptgrafik: b.abschnitte.hauptgrafik,
      unsicherheit: b.abschnitte.unsicherheit,
      grafik_missverstaendnisse: b.abschnitte.grafik_missverstaendnisse,
      fakten_fazit: b.abschnitte.fakten_fazit,
    };
    assert.deepEqual(meldungen(behauptungBasis.safeParse(fm)), [], b.id);
  }
});

test("Behauptung ohne Pflichtabschnitt im Frontmatter wird abgelehnt", () => {
  const b = p8.behauptungen[0];
  const basis = {
    ...b, kurzantwort: b.antwort_ein_satz, quellen_rohdaten: b.quellen_ids,
    hauptgrafik: b.abschnitte.hauptgrafik, fakten_fazit: b.abschnitte.fakten_fazit,
  };
  assert.equal(behauptungBasis.safeParse(basis).success, true);
  for (const feld of ["titel_h1", "haeufige_behauptung", "kurzantwort", "hauptgrafik", "fakten_fazit", "quellen_rohdaten", "bereich_id"]) {
    const kopie: Record<string, unknown> = { ...basis };
    delete kopie[feld];
    assert.equal(behauptungBasis.safeParse(kopie).success, false, feld);
  }
});

test("alle 30 Glossar-Einträge passen (mit id aus dem Begriff)", () => {
  assert.equal(p8.glossar.length, 30);
  for (const e of p8.glossar) {
    const idAusBegriff = e.begriff.toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    assert.deepEqual(meldungen(glossarEintrag.safeParse({ id: idAusBegriff, ...e })), [], e.begriff);
  }
});
