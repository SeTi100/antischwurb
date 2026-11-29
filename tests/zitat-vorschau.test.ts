// UX-Paket C (E-040): Zeiten und Zustände der Quellen-Vorschau.
import { test } from "node:test";
import assert from "node:assert/strict";
import { OEFFNEN_MS, SCHLIESSEN_MS, ZitatVorschauSteuerung, type Art } from "../src/scripts/zitat-vorschau-logik.ts";

function aufbau(t: { mock: { timers: { enable: (o: object) => void; tick: (ms: number) => void } } }) {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const log: string[] = [];
  const s = new ZitatVorschauSteuerung<string>(
    { zeige: (l: string, a: Art) => log.push(`zeige ${l} ${a}`), verberge: () => log.push("verberge") },
    { setTimeout: (f, ms) => setTimeout(f, ms), clearTimeout: (id) => clearTimeout(id as ReturnType<typeof setTimeout>) },
  );
  return { s, log, tick: (ms: number) => t.mock.timers.tick(ms) };
}

test("Zeiten liegen im Korridor von E-040 (300–500 ms)", () => {
  for (const ms of [OEFFNEN_MS, SCHLIESSEN_MS]) assert.ok(ms >= 300 && ms <= 500, `${ms} ms`);
});

test("Hover öffnet nach 400 ms, nicht früher", (t) => {
  const { s, log, tick } = aufbau(t);
  s.zeigerRein("a");
  tick(OEFFNEN_MS - 1);
  assert.deepEqual(log, []);
  tick(1);
  assert.deepEqual(log, ["zeige a popover"]);
});

test("Kurzes Überfahren öffnet nichts", (t) => {
  const { s, log, tick } = aufbau(t);
  s.zeigerRein("a");
  tick(200);
  s.zeigerRaus();
  tick(1000);
  assert.deepEqual(log, []);
});

test("Schliess-Toleranz: Weg vom Link ins Kärtchen hält die Vorschau offen", (t) => {
  const { s, log, tick } = aufbau(t);
  s.zeigerRein("a");
  tick(OEFFNEN_MS);
  s.zeigerRaus();
  tick(SCHLIESSEN_MS - 50);
  s.karteRein();
  tick(2000);
  assert.deepEqual(log, ["zeige a popover"]);
  s.zeigerRaus();
  tick(SCHLIESSEN_MS);
  assert.deepEqual(log, ["zeige a popover", "verberge"]);
});

test("Von offener Vorschau zum nächsten Beleg: ohne Wartezeit", (t) => {
  const { s, log, tick } = aufbau(t);
  s.zeigerRein("a");
  tick(OEFFNEN_MS);
  s.zeigerRaus();
  s.zeigerRein("b");
  assert.deepEqual(log, ["zeige a popover", "zeige b popover"]);
  tick(SCHLIESSEN_MS * 2);
  assert.equal(s.offen, "b");
});

test("Tastaturfokus zeigt sofort, Fokus weg schliesst", (t) => {
  const { s, log } = aufbau(t);
  s.fokus("a");
  assert.deepEqual(log, ["zeige a popover"]);
  s.fokusWeg("a");
  assert.deepEqual(log, ["zeige a popover", "verberge"]);
});

test("Zwei-Stufen-Tap: 1. Tipp Kärtchen, 2. Tipp navigiert; anderer Beleg wechselt", (t) => {
  const { s, log } = aufbau(t);
  assert.equal(s.tipp("a"), false);
  assert.equal(s.tipp("b"), false);
  assert.equal(s.tipp("b"), true);
  assert.deepEqual(log, ["zeige a sheet", "zeige b sheet", "verberge"]);
});

test("Kärtchen auf Touch reagiert nicht auf Zeiger-Ereignisse", (t) => {
  const { s, log, tick } = aufbau(t);
  s.tipp("a");
  s.zeigerRaus();
  tick(2000);
  assert.equal(s.offen, "a");
  s.schliesse();
  assert.deepEqual(log, ["zeige a sheet", "verberge"]);
});
