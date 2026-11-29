// UX-Paket D: gemeinsame Bewegungs-Optionen für ECharts.
import { test } from "node:test";
import assert from "node:assert/strict";
import { bewegung, folgeReduzierterBewegung, GRAFIK_ZEITEN, mitBewegung, TOOLTIP } from "../src/lib/grafik-bewegung.ts";

test("Zeiten unter der Doherty-Schwelle und kürzer als die ECharts-Standards (1000/500 ms)", () => {
  assert.ok(GRAFIK_ZEITEN.aufbau <= 400);
  assert.ok(GRAFIK_ZEITEN.presetWechsel <= 300);
  assert.equal(TOOLTIP.transitionDuration, 0);
});

test("Reduzierte Bewegung schaltet alle Grafik-Animationen ab", () => {
  const r = bewegung(true);
  assert.equal(r.animation, false);
  assert.equal(r.animationDuration, 0);
  assert.equal(r.animationDurationUpdate, 0);
  assert.equal(bewegung(false).animation, true);
});

test("mitBewegung ergänzt, überschreibt aber Vorgaben der Grafik nicht", () => {
  const o = mitBewegung(
    {
      animationDuration: 0,
      tooltip: { trigger: "item" },
      series: [{ type: "line", name: "CO₂" }, { type: "line", name: "Band", emphasis: { focus: "none" } }],
    },
    false,
  ) as Record<string, any>;
  assert.equal(o.animationDuration, 0);
  assert.equal(o.animationDurationUpdate, GRAFIK_ZEITEN.presetWechsel);
  assert.equal(o.tooltip.trigger, "item");
  assert.equal(o.tooltip.transitionDuration, 0);
  assert.equal(o.series[0].emphasis.focus, "series");
  assert.equal(o.series[0].blur.lineStyle.opacity, 0.25);
  assert.equal(o.series[1].emphasis.focus, "none");
  assert.equal(o.series[1].emphasis.blurScope, "coordinateSystem");
});

test("folgeReduzierterBewegung reagiert auf Änderung der Systemeinstellung", () => {
  const gesetzt: Record<string, unknown>[] = [];
  let hoerer: (() => void) | null = null;
  const mq = {
    matches: false,
    addEventListener: (_: string, f: () => void) => { hoerer = f; },
    removeEventListener: () => { hoerer = null; },
  } as unknown as MediaQueryList;
  const ab = folgeReduzierterBewegung({ setOption: (o) => gesetzt.push(o) }, mq);
  assert.equal(gesetzt.at(-1)!.animation, true);
  (mq as { matches: boolean }).matches = true;
  hoerer!();
  assert.equal(gesetzt.at(-1)!.animation, false);
  ab();
  assert.equal(hoerer, null);
});
