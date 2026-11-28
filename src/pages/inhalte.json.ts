/**
 * Build-Prüfung der Querverweise & Zitatstellen (WP-005 & WP-007).
 * Astro meldet einen Verweis auf einen fehlenden Eintrag (reference()) nur als Log-Zeile,
 * der Build bliebe grün. Dieser statische Endpunkt löst beim Build alle Verweise sowie alle
 * Belege ([Text]{cite="quelle_id#zitat_id"} in Body und Frontmatter) auf und bricht bei
 * jedem fehlenden Ziel ab.
 */
import type { APIRoute } from "astro";
import { getCollection, getEntry } from "astro:content";
import { ladeQuellenIndex, zerlegeTextMitZitaten, type QuellenIndex } from "../plugins/remark-citations.ts";

const NAMEN = ["quellen", "grafiken", "bereiche", "behauptungen", "glossar"] as const;
const BODY_CITE_RE = /<a\s+class="cite"\s[^>]*\bdata-cite-id="([^"]+)"/g;

type Verweis = { collection: string; id: string };
const istVerweis = (x: unknown): x is Verweis =>
  !!x && typeof x === "object" && Object.keys(x).length === 2 && "collection" in x && "id" in x;

function verweiseIn(wert: unknown, pfad: string, aus: [string, Verweis][]) {
  if (istVerweis(wert)) aus.push([pfad, wert]);
  else if (Array.isArray(wert)) wert.forEach((v, i) => verweiseIn(v, `${pfad}[${i}]`, aus));
  else if (wert && typeof wert === "object") for (const [k, v] of Object.entries(wert)) verweiseIn(v, pfad ? `${pfad}.${k}` : k, aus);
  return aus;
}

function pruefeFrontmatterZitate(
  slug: string,
  daten: Record<string, unknown>,
  index: QuellenIndex,
): number {
  let anzahl = 0;
  for (const feld of ["titel_h1", "haeufige_behauptung", "kurzantwort", "fakten_fazit"] as const) {
    const wert = daten[feld];
    if (typeof wert === "string") {
      anzahl += zerlegeTextMitZitaten(wert, index, {
        datei: `src/content/behauptungen/${slug}.md`,
        zeile: 1,
      }).count;
    }
  }
  return anzahl;
}

export const GET: APIRoute = async () => {
  const anzahl: Record<string, number> = {};
  const fehler: string[] = [];
  const quellenIndex = ladeQuellenIndex();
  let bodyCites = 0;
  let fmCites = 0;

  for (const name of NAMEN) {
    const eintraege = await getCollection(name);
    anzahl[name] = eintraege.length;
    for (const e of eintraege) {
      for (const [pfad, v] of verweiseIn(e.data, "", [])) {
        if (!(await getEntry(v.collection as (typeof NAMEN)[number], v.id))) fehler.push(`${name}/${e.id} (${pfad}) → ${v.collection}/${v.id} fehlt`);
      }
      if (name === "behauptungen") {
        const html = e.rendered?.html ?? "";
        for (const m of html.matchAll(BODY_CITE_RE)) {
          const ziel = m[1];
          const [qid, zid] = ziel.split("#");
          const q = quellenIndex.get(qid);
          if (!q || !zid || !q.zitatstellen.has(zid)) {
            fehler.push(`behauptungen/${e.id}: unbekanntes cite-Ziel «${ziel}»`);
          } else {
            bodyCites++;
          }
        }
        const daten = e.data as Record<string, unknown>;
        const slug = typeof daten.slug === "string" ? daten.slug : e.id;
        fmCites += pruefeFrontmatterZitate(slug, daten, quellenIndex);
      }
    }
  }
  if (fehler.length) throw new Error(`Ungültige Querverweise in src/content/:\n  ${fehler.join("\n  ")}`);
  const cites = bodyCites + fmCites;
  console.log(`[remark-citations] ${cites} Belege über ${anzahl.behauptungen ?? 0} Behauptungen aufgelöst (Body: ${bodyCites}, Frontmatter: ${fmCites})`);
  return new Response(JSON.stringify({ anzahl, cites }), { headers: { "Content-Type": "application/json" } });
};
