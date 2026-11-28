/**
 * Astro Content Collections – WP-005.
 * Schemas: src/content/schemas.ts. Hier kommen Loader und Querverweise (reference()) dazu:
 * Ein Verweis auf eine nicht vorhandene Quelle, Grafik, einen Bereich oder eine Behauptung
 * bricht den Build ab.
 */
import { defineCollection, reference } from "astro:content";
import { file, glob } from "astro/loaders";
import { z } from "astro/zod";
import {
  behauptungBasis,
  bereichBasis,
  glossarEintrag,
  grafikBasis,
  grafikRegeln,
  quelle,
} from "./content/schemas";

const quellen = defineCollection({
  loader: glob({ pattern: "*.yaml", base: "./src/content/quellen" }),
  schema: quelle,
});

const grafiken = defineCollection({
  loader: glob({ pattern: "*.yaml", base: "./src/content/grafiken" }),
  schema: grafikBasis.extend({ p3_ids: z.array(reference("quellen")).min(1) }).superRefine(grafikRegeln),
});

const bereiche = defineCollection({
  loader: glob({ pattern: "*.yaml", base: "./src/content/bereiche" }),
  schema: bereichBasis.extend({
    hauptgrafik: reference("grafiken"),
    zusatzgrafik: reference("grafiken").optional(),
    behauptungen: z.array(reference("behauptungen")),
    sekundaer: z.array(reference("behauptungen")).default([]),
  }),
});

const behauptungen = defineCollection({
  // Datei heisst <slug>.md, der Eintrag aber nach seiner id (so verweisen Bereiche auf ihn).
  loader: glob({
    pattern: "*.md",
    base: "./src/content/behauptungen",
    generateId: ({ entry, data }) => (typeof data.id === "string" ? data.id : entry.replace(/\.md$/, "")),
  }),
  schema: behauptungBasis.extend({
    bereich_id: reference("bereiche"),
    sekundaer_bereiche: z.array(reference("bereiche")).default([]),
    hauptgrafik: behauptungBasis.shape.hauptgrafik.extend({
      grafik_id: reference("grafiken"),
      quelle_ids: z.array(reference("quellen")).min(1),
    }),
    quellen_rohdaten: z.array(reference("quellen")).min(2),
    grafik_ids: z.array(reference("grafiken")).default([]),
  }),
});

const glossar = defineCollection({
  loader: file("./src/content/glossar.yaml"),
  schema: glossarEintrag,
});

export const collections = { quellen, grafiken, bereiche, behauptungen, glossar };
