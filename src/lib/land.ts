/**
 * Länderwahl für den DachSwitcher (E-009, research/08-architektur.md Kap. 6.6, UX-Paket E2).
 * Postel: tolerant in dem, was angenommen wird (?land=ch, Schweiz, suisse …), streng in dem,
 * was ausgegeben wird (immer CH, DE oder AT). Unbekanntes fällt still auf die Schweiz zurück.
 */
export const LAENDER = ["CH", "DE", "AT"] as const;
export type Land = (typeof LAENDER)[number];
export const STANDARD_LAND: Land = "CH";

const NAMEN: Record<string, Land> = {
  ch: "CH", che: "CH", schweiz: "CH", suisse: "CH", svizzera: "CH", switzerland: "CH",
  de: "DE", deu: "DE", ger: "DE", deutschland: "DE", germany: "DE",
  at: "AT", aut: "AT", oesterreich: "AT", osterreich: "AT", austria: "AT",
};

function vereinfache(wert: string): string {
  return wert
    .trim()
    .toLowerCase()
    .replaceAll("ö", "oe")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
}

/** Liefert CH, DE oder AT – oder null, wenn der Wert nichts Bekanntes ist. */
export function erkenneLand(wert: string | null | undefined): Land | null {
  if (!wert) return null;
  return NAMEN[vereinfache(wert)] ?? null;
}

/** Reihenfolge nach 08 Kap. 6.6: URL-Parameter vor gespeicherter Wahl vor Standard. */
export function waehleLand(urlWert: string | null, gespeichert: string | null): Land {
  return erkenneLand(urlWert) ?? erkenneLand(gespeichert) ?? STANDARD_LAND;
}
