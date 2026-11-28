/**
 * Build-Prüfung der Querverweise (WP-005).
 * Astro meldet einen Verweis auf einen fehlenden Eintrag (reference()) nur als Log-Zeile,
 * der Build bliebe grün. Dieser statische Endpunkt löst beim Build alle Verweise auf und
 * bricht mit einer Fehlermeldung ab, wenn ein Ziel fehlt. Ausgabe: Anzahl je Collection.
 */
import type { APIRoute } from "astro";
import { getCollection, getEntry } from "astro:content";

const NAMEN = ["quellen", "grafiken", "bereiche", "behauptungen", "glossar"] as const;

type Verweis = { collection: string; id: string };
const istVerweis = (x: unknown): x is Verweis =>
  !!x && typeof x === "object" && Object.keys(x).length === 2 && "collection" in x && "id" in x;

function verweiseIn(wert: unknown, pfad: string, aus: [string, Verweis][]) {
  if (istVerweis(wert)) aus.push([pfad, wert]);
  else if (Array.isArray(wert)) wert.forEach((v, i) => verweiseIn(v, `${pfad}[${i}]`, aus));
  else if (wert && typeof wert === "object") for (const [k, v] of Object.entries(wert)) verweiseIn(v, pfad ? `${pfad}.${k}` : k, aus);
  return aus;
}

export const GET: APIRoute = async () => {
  const anzahl: Record<string, number> = {};
  const fehler: string[] = [];
  for (const name of NAMEN) {
    const eintraege = await getCollection(name);
    anzahl[name] = eintraege.length;
    for (const e of eintraege) {
      for (const [pfad, v] of verweiseIn(e.data, "", [])) {
        if (!(await getEntry(v.collection as (typeof NAMEN)[number], v.id))) fehler.push(`${name}/${e.id} (${pfad}) → ${v.collection}/${v.id} fehlt`);
      }
    }
  }
  if (fehler.length) throw new Error(`Ungültige Querverweise in src/content/:\n  ${fehler.join("\n  ")}`);
  return new Response(JSON.stringify({ anzahl }), { headers: { "Content-Type": "application/json" } });
};
