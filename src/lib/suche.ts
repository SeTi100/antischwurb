/**
 * Toleranter Text-Vergleich für Filter und Suche (UX-Paket F3, Postel).
 * «CO2» findet «CO₂», «ae» findet «ä», «ss» findet «ß», Gross/klein egal.
 */
const TIEFGESTELLT: Record<string, string> = { "₀": "0", "₁": "1", "₂": "2", "₃": "3", "₄": "4", "₅": "5", "₆": "6", "₇": "7", "₈": "8", "₉": "9" };

export function normalisiere(text: string): string {
  return text
    .toLowerCase()
    .replace(/[₀-₉]/g, (z) => TIEFGESTELLT[z])
    .replaceAll("ä", "ae")
    .replaceAll("ö", "oe")
    .replaceAll("ü", "ue")
    .replaceAll("ß", "ss")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

/** Jedes Wort der Anfrage muss irgendwo im Text vorkommen (Teilwort genügt). */
export function passt(text: string, anfrage: string): boolean {
  const woerter = normalisiere(anfrage).split(" ").filter(Boolean);
  if (woerter.length === 0) return true;
  const ziel = normalisiere(text);
  return woerter.every((w) => ziel.includes(w));
}

/** Text für die Ansage der Trefferzahl, z. B. «7 von 19 Behauptungen». */
export function trefferText(treffer: number, gesamt: number, einheit = "Behauptungen"): string {
  if (treffer === gesamt) return `Alle ${gesamt} ${einheit}`;
  if (treffer === 0) return `Keine ${einheit} gefunden`;
  return `${treffer} von ${gesamt} ${einheit}`;
}
