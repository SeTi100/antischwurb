/**
 * Inhalts-Schemas (Zod) für alle Content-Typen – WP-005.
 *
 * Grundlage: research/06-technik.md Kap. 10, research/08-architektur.md Kap. 5,
 * research/08-seiten.yaml (tatsächliche Feldwerte), A-P8-03 (quellentyp, datenart nullable).
 *
 * Diese Datei hängt nur von `astro/zod` ab und lässt sich deshalb auch ohne Astro testen
 * (tests/schemas.test.ts). Querverweise zwischen Collections (reference()) und die
 * Loader stehen in src/content.config.ts.
 */
import { z } from "astro/zod";

// ---------------------------------------------------------------- gemeinsame Bausteine

/** Kebab-Case-ID, wie sie in URLs und cite-Zielen vorkommt. */
export const id = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "ID muss kebab-case sein (a-z, 0-9, -)");
export const text = z.string().trim().min(1);
const datum = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Datum als JJJJ-MM-TT");
const url = z.url({ protocol: /^https?$/ });

/** E-002: vier Datenarten. Literaturquellen haben keine (null, A-P8-03). */
export const DATENARTEN = ["messung", "proxy-rekonstruktion", "reanalyse", "modell"] as const;
export const datenart = z.enum(DATENARTEN);
export const DATENART_LABEL = {
  messung: "Messung",
  "proxy-rekonstruktion": "Rekonstruktion (Proxy)",
  reanalyse: "Reanalyse",
  modell: "Modell",
} as const;
export const LITERATUR_LABEL = "Literatur / Bericht";

/**
 * A-P8-03: Quellentyp. 08-architektur.md Kap. 5 nennt «datensatz | literatur | bericht | webseite»,
 * die 60 Quellen in 08-seiten.yaml verwenden aber die feineren Typen der Tabelle in Kap. 5
 * (fachartikel, sachstandsbericht, amt). Das Schema nimmt die Werte der Daten; «webseite» bleibt
 * für spätere Quellen erlaubt.
 */
export const QUELLENTYPEN = ["datensatz", "fachartikel", "sachstandsbericht", "amt", "webseite"] as const;

// ---------------------------------------------------------------- Quelle (src/content/quellen/<id>.yaml)

export const zitatstelle = z.object({
  id,
  abschnitt: text,
  kernaussage: text,
  anker_text: text.optional(),
  herkunft: text.optional(),
  url: url.optional(),
});

export const quelleBasis = z.object({
  id,
  quellentyp: z.enum(QUELLENTYPEN),
  titel: text,
  titel_original: text.optional(),
  institution: text,
  rang: z.number().int().min(1).max(5),
  datenart: datenart.nullable(),
  datenart_label: text,
  zitat: text,
  doi: text.nullable(),
  landing_url: url,
  download_url: url.nullable(),
  lizenz: text,
  lizenz_pflichten: z.array(text),
  mirror_erlaubt: z.enum(["ja", "fallback", "nein"]),
  nc_ausnahme: z.boolean(),
  ephemeral_filter: z.boolean(),
  import_modus: z.enum(["automatisch", "manuell_jaehrlich", "statisch", "deaktiviert_mvp"]),
  baseline: text.nullable(),
  einfache_erklaerung: text,
  rohdaten_basis: z.array(text),
  unabhaengigkeit_hinweis: text.nullable(),
  update_intervall: text.nullable(),
  update_intervall_tage: z.number().int().positive().nullable().optional(),
  karenz_tage: z.number().int().nonnegative().nullable(),
  stand_erkennen: text.nullable().optional(),
  aktualitaet_status_regel: text.optional(),
  pflichttext: text.optional(),
  copernicus_pflichttext: text.optional(),
  p8_hinweis: text.optional(),
  zitatstellen: z.array(zitatstelle).min(1),
});

type QuelleRoh = z.infer<typeof quelleBasis>;

/** Regeln über mehrere Felder (A-P8-03, E-002, E-010). */
export function quelleRegeln(q: QuelleRoh, ctx: z.RefinementCtx) {
  const fehler = (path: string, message: string) => ctx.addIssue({ code: "custom", path: [path], message });
  if (q.quellentyp === "datensatz") {
    if (q.datenart === null) fehler("datenart", "Datensatz braucht eine Datenart (messung | proxy-rekonstruktion | reanalyse | modell), E-002");
    else if (q.datenart_label !== DATENART_LABEL[q.datenart])
      fehler("datenart_label", `datenart_label muss «${DATENART_LABEL[q.datenart]}» sein`);
    if (q.mirror_erlaubt === "nein") fehler("mirror_erlaubt", "Datensatz: mirror_erlaubt ist «ja» oder «fallback» (E-010)");
  } else {
    if (q.datenart !== null) fehler("datenart", `Quellentyp «${q.quellentyp}» ist Literatur: datenart muss null sein (A-P8-03)`);
    if (q.datenart_label !== LITERATUR_LABEL) fehler("datenart_label", `Literaturquelle: datenart_label muss «${LITERATUR_LABEL}» sein`);
  }
  const ids = q.zitatstellen.map((s) => s.id);
  const doppelt = ids.filter((x, i) => ids.indexOf(x) !== i);
  if (doppelt.length) fehler("zitatstellen", `Zitatstellen-ID doppelt: ${[...new Set(doppelt)].join(", ")}`);
}

export const quelle = quelleBasis.superRefine(quelleRegeln);

// ---------------------------------------------------------------- Behauptung (src/content/behauptungen/<slug>.md, Frontmatter)
// Feldnamen nach A-P10-06 (Linter): kurzantwort, wahrer_kern, haeufige_nachfragen, quellen_rohdaten.
// Abschnitte 5–9 dürfen alternativ als «## <ui_titel>» im Text stehen (tools/textlint.py).

export const nachfrage = z.object({ einwand: text, antwort: text });

export const behauptungBasis = z.object({
  id,
  slug: id,
  bereich_id: id,
  sekundaer_bereiche: z.array(id).default([]),
  gruppe: text,
  kategorie: text,
  phase: z.enum(["mvp", "phase-2", "phase-3"]),
  vertrauensstufe: z.enum(["HOCH", "MITTEL", "NIEDRIG"]),
  risiko_flag: z.boolean(),
  /** A-P10-07: Entwürfe werden gebaut, aber nicht verlinkt und nicht in der Sitemap geführt. */
  entwurf: z.boolean().default(false),
  // Pflichtabschnitte 1–4, 10, 11 (05-kommunikation.yaml, seiten_vorlage_widerlegung)
  titel_h1: text,
  haeufige_behauptung: text,
  varianten: z.array(text).default([]),
  kurzantwort: text,
  hauptgrafik: z.object({
    grafik_id: id,
    datenart: z.array(datenart).min(1),
    fehlerband_vorhanden: z.boolean(),
    quelle_ids: z.array(id).min(1),
  }),
  fehlschluss: z.object({ typ: text, label: text, erklaerung: text.optional() }),
  wahrer_kern: text.optional(),
  unsicherheit: text.optional(),
  grafik_missverstaendnisse: z.array(text).optional(),
  haeufige_nachfragen: z.array(nachfrage).optional(),
  fakten_fazit: text,
  quellen_rohdaten: z.array(id).min(2),
  grafik_ids: z.array(id).default([]),
  stand: datum,
});

// ---------------------------------------------------------------- Bereich (src/content/bereiche/<id>.yaml)

export const bereichBasis = z.object({
  id,
  titel: text,
  name_p1: text,
  kernfrage: text,
  intro: text,
  pfad: z.string().regex(/^\/[a-z0-9/-]*\/$/, "Pfad mit / am Anfang und Ende"),
  hauptgrafik: id,
  zusatzgrafik: id.optional(),
  behauptungen: z.array(id),
  sekundaer: z.array(id).default([]),
  pflichtlink: z.unknown().optional(),
  dach_switcher: z.unknown().optional(),
});

// ---------------------------------------------------------------- Grafik (src/content/grafiken/<id>.yaml)

export const grafikDatensatz = z
  .object({
    id,
    label: text,
    datenart,
    farbe: z.string().regex(/^#[0-9A-Fa-f]{6}$/, "Farbe als #RRGGBB"),
    linienstil: z.enum(["solid", "dashed", "dotted", "dashdot"]),
    hat_fehlerband: z.boolean(),
    lttb_erlaubt: z.boolean(),
  })
  .loose()
  .refine((s) => !(s.hat_fehlerband && s.lttb_erlaubt), {
    message: "Serie mit Fehlerband darf nicht per LTTB ausgedünnt werden (lttb_erlaubt: false, P4)",
    path: ["lttb_erlaubt"],
  });

export const grafikBasis = z
  .object({
    id,
    titel: text,
    untertitel: text,
    seiten: z.array(id).min(1),
    entscheidungen: z.array(text).optional(),
    datenarten: z.array(datenart).min(1),
    datensaetze: z.array(grafikDatensatz).optional(),
    panels: z.array(z.object({ id: text, titel: text, datensaetze: z.array(grafikDatensatz).min(1) }).loose()).optional(),
    /** Länderweise Varianten für den DachSwitcher (E-009) */
    dach_varianten: z.record(z.enum(["CH", "DE", "AT"]), z.object({ datensaetze: z.array(grafikDatensatz).min(1) }).loose()).optional(),
    /** Umschaltbare Ansichten mit Datensatz-IDs (z. B. emissionen-laender-perspektiven) */
    ansichten: z.array(z.object({ id, label: text, datensaetze: z.array(id).min(1) }).loose()).optional(),
    x_achse: z
      .object({
        typ: z.enum(["zeit_linear", "zeit_gemischt", "numerisch", "log", "kategorie"]),
        presets: z.array(z.object({ id, label: text, modus: text }).loose()).min(1),
        standard_preset: id,
      })
      .loose(),
    baseline: text.nullable(),
    unsicherheit_erklaerung: text,
    leicht_falsch_verstanden: z.array(text).min(2).max(3),
    no_js_fallback: z.object({ svg_datei: text, tabelle_aggregat: text }).loose(),
    p3_ids: z.array(id).min(1),
    nc_hinweis: text.nullable(),
    dach_umschalter: z.boolean(),
  })
  .loose();

type GrafikRoh = z.infer<typeof grafikBasis>;
type GrafikPruefung = Pick<
  GrafikRoh,
  "datensaetze" | "panels" | "dach_varianten" | "ansichten" | "datenarten" | "x_achse"
>;

export function grafikRegeln(g: GrafikPruefung, ctx: z.RefinementCtx) {
  const fehler = (path: string, message: string) => ctx.addIssue({ code: "custom", path: [path], message });
  const serien = [
    ...(g.datensaetze ?? []),
    ...(g.panels ?? []).flatMap((p) => p.datensaetze),
    ...Object.values(g.dach_varianten ?? {}).flatMap((v) => v.datensaetze),
  ];
  if (serien.length === 0 && !(g.ansichten ?? []).length)
    fehler("datensaetze", "Grafik braucht datensaetze[], panels[].datensaetze[], dach_varianten oder ansichten[]");
  const genutzt = new Set(serien.map((s) => s.datenart));
  for (const art of genutzt) if (!g.datenarten.includes(art)) fehler("datenarten", `Datenart «${art}» einer Serie fehlt in datenarten[] (Badge, E-002)`);
  if (!g.x_achse.presets.some((p) => p.id === g.x_achse.standard_preset))
    fehler("x_achse", `standard_preset «${g.x_achse.standard_preset}» ist kein Preset dieser Grafik`);
}

export const grafik = grafikBasis.superRefine(grafikRegeln);

// ---------------------------------------------------------------- Glossar (src/content/glossar.yaml, Liste)

export const glossarEintrag = z.object({ id, begriff: text, erklaerung: text });
