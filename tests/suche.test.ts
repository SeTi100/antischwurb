// UX-Paket F: toleranter Filter (Postel) und Treffer-Ansage.
import { test } from "node:test";
import assert from "node:assert/strict";
import { normalisiere, passt, trefferText } from "../src/lib/suche.ts";

test("CO2 findet CO₂, ae findet ä, ss findet ß, Gross/klein egal", () => {
  assert.ok(passt("CO₂ folgt der Temperatur", "co2"));
  assert.ok(passt("Gletscher waren früher kleiner", "frueher"));
  assert.ok(passt("Gletscher waren früher kleiner", "Früher"));
  assert.ok(passt("Die Erwärmung ist gross", "groß"));
  assert.ok(passt("Wärmeinseleffekt", "waermeinsel"));
  assert.ok(passt("Ozonloch – Panikmache?", "ozonloch panikmache"));
  assert.equal(passt("Sonne ist schuld", "ozon"), false);
});

test("Leere Anfrage zeigt alles", () => {
  assert.ok(passt("irgendwas", "  "));
});

test("normalisiere entfernt Satzzeichen und Akzente", () => {
  assert.equal(normalisiere("  «Österreich»: Gletscher, CO₂! "), "oesterreich gletscher co2");
});

test("Treffer-Ansage", () => {
  assert.equal(trefferText(19, 19), "Alle 19 Behauptungen");
  assert.equal(trefferText(7, 19), "7 von 19 Behauptungen");
  assert.equal(trefferText(0, 19), "Keine Behauptungen gefunden");
});
