/**
 * Haupt- und Fussnavigation nach research/08-architektur.md Kap. 1.2 (UX-Paket B).
 *
 * Ein Menüpunkt erscheint erst, wenn seine Seite gebaut wird. So entstehen keine toten Links,
 * solange WP-039/WP-040/WP-041 noch offen sind.
 */
export interface NavPunkt {
  titel: string;
  pfad: string;
  /** Datei unter src/pages/, die den Pfad erzeugt (ohne Endung, mehrere Varianten möglich) */
  seiten: string[];
}

export const HAUPTNAVIGATION: NavPunkt[] = [
  { titel: "Themen", pfad: "/themen/", seiten: ["themen/index"] },
  { titel: "Behauptungen", pfad: "/behauptungen/", seiten: ["behauptungen/index"] },
  { titel: "So arbeiten wir", pfad: "/methodik/", seiten: ["methodik", "methodik/index"] },
  { titel: "Quellen", pfad: "/quellen/", seiten: ["quellen/index"] },
  { titel: "Glossar", pfad: "/glossar/", seiten: ["glossar", "glossar/index"] },
];

export const FUSSNAVIGATION: NavPunkt[] = [
  { titel: "Impressum", pfad: "/impressum/", seiten: ["impressum", "impressum/index"] },
  { titel: "Datenschutz", pfad: "/datenschutz/", seiten: ["datenschutz", "datenschutz/index"] },
  { titel: "Lizenzen", pfad: "/methodik/#lizenzen", seiten: ["methodik", "methodik/index"] },
  { titel: "Bald verfügbar", pfad: "/bald/", seiten: ["bald", "bald/index"] },
];

/** Normalisiert Pfade aus import.meta.glob («../pages/methodik.astro» → «methodik»). */
export function seitenNamen(globPfade: string[]): Set<string> {
  return new Set(
    globPfade.map((p) => p.replace(/^.*?\/pages\//, "").replace(/\.(astro|md|mdx|ts|js)$/, "")),
  );
}

/** Nur Punkte, deren Seite existiert. */
export function vorhandene(punkte: NavPunkt[], seiten: Set<string>): NavPunkt[] {
  return punkte.filter((p) => p.seiten.some((s) => seiten.has(s)));
}

/** Ist der Punkt die aktuelle Seite oder ein Abschnitt darunter? Anker zählen nicht. */
export function istAktuell(punkt: NavPunkt, aktuellerPfad: string): boolean {
  if (punkt.pfad.includes("#")) return false;
  const pfad = aktuellerPfad.endsWith("/") ? aktuellerPfad : `${aktuellerPfad}/`;
  return pfad === punkt.pfad || pfad.startsWith(punkt.pfad);
}
