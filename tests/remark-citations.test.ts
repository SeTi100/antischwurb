// WP-007: Unit-Tests für remark-citations (node --test).
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { parse } from "yaml";
import remarkCitations, {
  ersetzeZitate,
  ladeQuellenIndex,
  zerlegeTextMitZitaten,
} from "../src/plugins/remark-citations.ts";

const index = ladeQuellenIndex();

function teileFrontmatter(roh: string): { fm: Record<string, unknown>; body: string; bodyStartZeile: number } {
  const zeilen = roh.replaceAll("\r\n", "\n").split("\n");
  for (let i = 1; i < zeilen.length; i++) {
    if (zeilen[i].trim() === "---") {
      const fm = (parse(zeilen.slice(1, i).join("\n")) ?? {}) as Record<string, unknown>;
      return { fm, body: zeilen.slice(i + 1).join("\n"), bodyStartZeile: i + 2 };
    }
  }
  return { fm: {}, body: roh, bodyStartZeile: 1 };
}

test("ersetzeZitate erzeugt barrierefreien HTML-Link mit data-Attributen", () => {
  const { html, count } = ersetzeZitate(
    "Im Oktober 2026 lag der Wert bei [426,69 ppm <Test>]{cite=\"noaa-gml-co2-mlo#mlo-2026-10\"}.",
    index,
    { datei: "probe.md", zeile: 12 },
  );
  assert.equal(count, 1);
  assert.match(html, /<a class="cite" href="\/quellen\/noaa-gml-co2-mlo\/#mlo-2026-10"/);
  assert.match(html, /data-cite-id="noaa-gml-co2-mlo#mlo-2026-10"/);
  assert.match(html, /data-source-kind="Messung"/);
  assert.ok(html.includes(">426,69 ppm &lt;Test&gt;</a>"));
});

test("unbekannte zitat_id wirft Fehler mit Datei und Zeile", () => {
  assert.throws(
    () =>
      ersetzeZitate(
        "Zeile eins\n[Test]{cite=\"noaa-gml-co2-mlo#gibt-es-nicht\"}",
        index,
        { datei: "src/content/behauptungen/test.md", zeile: 10 },
      ),
    (err: Error) =>
      err.message.includes("src/content/behauptungen/test.md:11") &&
      err.message.includes("Unbekannte Zitatstelle") &&
      err.message.includes("gibt-es-nicht"),
  );
});

test("unbekannte quelle_id wirft Fehler mit Datei und Zeile", () => {
  assert.throws(
    () =>
      zerlegeTextMitZitaten(
        "[Test]{cite=\"unbekannte-quelle#x\"}",
        index,
        { datei: "foo.md", zeile: 7 },
      ),
    /foo\.md:7: Unbekannte Quelle "unbekannte-quelle"/,
  );
});

test("Alt-Syntax {.source-ref} bricht mit Fehler ab", () => {
  assert.throws(
    () =>
      ersetzeZitate(
        "Behauptung [Quelle]{.source-ref}",
        index,
        { datei: "alt.md", zeile: 5 },
      ),
    /alt\.md:5: Alt-Syntax \{\.source-ref\} ist nicht erlaubt/,
  );
});

test("Remark-Plugin wandelt MDAST-Textknoten um und prüft Frontmatter", () => {
  const plugin = remarkCitations();
  const tree = {
    type: "root",
    children: [
      {
        type: "paragraph",
        position: { start: { line: 20 } },
        children: [
          {
            type: "text",
            value: "Wert: [426,69 ppm]{cite=\"noaa-gml-co2-mlo#mlo-2026-10\"}.",
            position: { start: { line: 20 } },
          },
        ],
      },
    ],
  };
  const vfile = {
    path: "mdast-test.md",
    data: { astro: { frontmatter: { kurzantwort: "[426,69 ppm]{cite=\"noaa-gml-co2-mlo#mlo-2026-10\"}" } } },
  };
  plugin(tree, vfile);
  const absatz = tree.children[0].children;
  assert.equal(absatz[0].type, "text");
  assert.equal(absatz[1].type, "html");
  assert.match(absatz[1].value, /href="\/quellen\/noaa-gml-co2-mlo\/#mlo-2026-10"/);
  assert.equal(absatz[2].value, ".");
});

test("alle 149 Belege der 19 Behauptungen lösen fehlerfrei auf (148 aus P8 + 1 aus WP-047)", () => {
  const dir = "src/content/behauptungen";
  const dateien = readdirSync(dir).filter((f) => f.endsWith(".md")).sort();
  assert.equal(dateien.length, 19);

  let gesamt = 0;
  for (const name of dateien) {
    const pfad = `${dir}/${name}`;
    const { fm, body, bodyStartZeile } = teileFrontmatter(readFileSync(pfad, "utf8"));
    const resBody = zerlegeTextMitZitaten(body, index, { datei: pfad, zeile: bodyStartZeile });
    gesamt += resBody.count;
    for (const feld of ["titel_h1", "haeufige_behauptung", "kurzantwort", "fakten_fazit"]) {
      const wert = fm[feld];
      if (typeof wert === "string") {
        gesamt += zerlegeTextMitZitaten(wert, index, { datei: pfad, zeile: 1 }).count;
      }
    }
  }
  // 148 Belege aus P8; WP-047 ersetzt in co2-nur-004-prozent einen Satz ohne Ziel (I-02) durch einen Beleg.
  assert.equal(gesamt, 149);
});
