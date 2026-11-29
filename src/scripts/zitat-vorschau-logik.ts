/**
 * Zustandslogik der Quellen-Vorschau (CitationLink, WP-019, UX-Paket C, E-040).
 * Ohne DOM, damit sie mit Fake-Timern testbar ist. Die DOM-Anbindung steht in zitat-vorschau.ts.
 *
 * Zeiten nach NN/g «Timing Guidelines for Exposing Hidden Content»:
 * - Feedback am Link sofort (CSS :hover, nicht hier)
 * - Vorschau nach 400 ms Verweilen (Korridor 300–500 ms)
 * - Schliessen erst, wenn Zeiger Link und Kärtchen 400 ms verlassen hat
 * - Wer von einer offenen Vorschau zum nächsten Beleg fährt, bekommt sie ohne Wartezeit
 */
export const OEFFNEN_MS = 400;
export const SCHLIESSEN_MS = 400;

export type Art = "popover" | "sheet";

export interface Ausgabe<L> {
  zeige(link: L, art: Art): void;
  verberge(): void;
}

export interface Uhr {
  setTimeout(fn: () => void, ms: number): unknown;
  clearTimeout(id: unknown): void;
}

export class ZitatVorschauSteuerung<L> {
  offen: L | null = null;
  art: Art | null = null;
  private oeffnenTimer: unknown = null;
  private schliessenTimer: unknown = null;

  private ausgabe: Ausgabe<L>;
  private uhr: Uhr;

  constructor(ausgabe: Ausgabe<L>, uhr: Uhr = globalThis) {
    this.ausgabe = ausgabe;
    this.uhr = uhr;
  }

  private abbrechen() {
    if (this.oeffnenTimer !== null) this.uhr.clearTimeout(this.oeffnenTimer);
    if (this.schliessenTimer !== null) this.uhr.clearTimeout(this.schliessenTimer);
    this.oeffnenTimer = this.schliessenTimer = null;
  }

  private oeffne(link: L, art: Art) {
    this.abbrechen();
    this.offen = link;
    this.art = art;
    this.ausgabe.zeige(link, art);
  }

  schliesse() {
    this.abbrechen();
    if (this.offen === null) return;
    this.offen = null;
    this.art = null;
    this.ausgabe.verberge();
  }

  /** Maus betritt einen Beleg. */
  zeigerRein(link: L) {
    if (this.art === "sheet") return;
    if (this.offen === link) return this.abbrechen();
    if (this.offen !== null) return this.oeffne(link, "popover"); // nahtlos weiter
    this.abbrechen();
    this.oeffnenTimer = this.uhr.setTimeout(() => this.oeffne(link, "popover"), OEFFNEN_MS);
  }

  /** Maus verlässt Beleg oder Kärtchen. */
  zeigerRaus() {
    if (this.art === "sheet") return;
    if (this.offen === null) return this.abbrechen();
    if (this.schliessenTimer !== null) return;
    this.schliessenTimer = this.uhr.setTimeout(() => this.schliesse(), SCHLIESSEN_MS);
  }

  /** Maus betritt das Kärtchen: offen halten. */
  karteRein() {
    if (this.schliessenTimer !== null) this.uhr.clearTimeout(this.schliessenTimer);
    this.schliessenTimer = null;
  }

  /** Tastaturfokus: sofort zeigen (0 ms, 06-technik Kap. 4). */
  fokus(link: L) {
    if (this.art === "sheet") return;
    this.oeffne(link, "popover");
  }

  /** Fokus verlässt den Beleg. */
  fokusWeg(link: L) {
    if (this.offen === link && this.art === "popover") this.schliesse();
  }

  /**
   * Tipp auf einen Beleg (Touch). Zwei-Stufen-Tap: 1. Tipp zeigt das Kärtchen,
   * 2. Tipp auf denselben Beleg navigiert. Rückgabe true = Navigation zulassen.
   */
  tipp(link: L): boolean {
    if (this.offen === link && this.art === "sheet") {
      this.schliesse();
      return true;
    }
    this.oeffne(link, "sheet");
    return false;
  }
}
