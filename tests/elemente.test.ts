// UX-Paket E: Länderwahl (Postel) und Aktualitäts-Anzeige (nie nur Farbe).
import { test } from "node:test";
import assert from "node:assert/strict";
import { erkenneLand, waehleLand } from "../src/lib/land.ts";
import { STATUS_ANZEIGE, statusAnzeige } from "../src/lib/aktualitaet.ts";

test("?land= nimmt Kürzel und Namen in allen Schreibweisen an", () => {
  for (const [ein, aus] of [["CH", "CH"], ["ch", "CH"], [" Schweiz ", "CH"], ["suisse", "CH"], ["de", "DE"], ["Deutschland", "DE"], ["AT", "AT"], ["Österreich", "AT"], ["oesterreich", "AT"], ["Osterreich", "AT"]]) {
    assert.equal(erkenneLand(ein), aus, ein);
  }
  assert.equal(erkenneLand("fr"), null);
  assert.equal(erkenneLand(""), null);
});

test("Reihenfolge: URL vor gespeicherter Wahl vor Standard CH", () => {
  assert.equal(waehleLand("de", "AT"), "DE");
  assert.equal(waehleLand("unsinn", "AT"), "AT");
  assert.equal(waehleLand(null, null), "CH");
  assert.equal(waehleLand(null, "xx"), "CH");
});

test("Jeder Status hat Symbol und Text, Symbole sind eindeutig", () => {
  const symbole = Object.values(STATUS_ANZEIGE).map((a) => a.symbol);
  assert.equal(new Set(symbole).size, symbole.length);
  for (const a of Object.values(STATUS_ANZEIGE)) assert.ok(a.symbol && a.text.length > 3);
});

test("Unbekannter Status wird nicht als aktuell geschönt", () => {
  assert.equal(statusAnzeige("irgendwas").ton, "fehler");
  assert.equal(statusAnzeige("aktuell").ton, "gut");
});
