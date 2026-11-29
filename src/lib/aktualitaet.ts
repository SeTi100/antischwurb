/**
 * Anzeige des Aktualitäts-Status (FreshnessBadge, WP-020, UX-Paket E7).
 * Status nie nur über Farbe (WCAG 1.4.1): jedes Badge hat Symbol und Text.
 * Die Status-Werte kommen aus pipeline/status.py (aktuell|ueberfaellig|fehler|statisch|manuell).
 */
export type Status = "aktuell" | "ueberfaellig" | "fehler" | "statisch" | "manuell";

export interface StatusAnzeige {
  symbol: string;
  text: string;
  /** CSS-Klasse für Farbe/Rand; die Bedeutung trägt aber Symbol + Text */
  ton: "gut" | "warnung" | "fehler" | "neutral";
}

export const STATUS_ANZEIGE: Record<Status, StatusAnzeige> = {
  aktuell: { symbol: "●", text: "aktuell", ton: "gut" },
  ueberfaellig: { symbol: "▲", text: "Aktualisierung überfällig", ton: "warnung" },
  fehler: { symbol: "✕", text: "letzter Abruf fehlgeschlagen", ton: "fehler" },
  statisch: { symbol: "■", text: "abgeschlossener Datensatz", ton: "neutral" },
  manuell: { symbol: "◆", text: "wird manuell nachgeführt", ton: "neutral" },
};

/** Unbekannte Werte werden nicht als «aktuell» geschönt, sondern als Fehler gezeigt. */
export function statusAnzeige(status: string): StatusAnzeige {
  return STATUS_ANZEIGE[status as Status] ?? STATUS_ANZEIGE.fehler;
}
