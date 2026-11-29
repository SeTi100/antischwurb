/**
 * Remark-Plugin & Build-Prüfung für die Belegsyntax [Text]{cite="quelle_id#zitat_id"} (WP-007, W-07).
 *
 * Wandelt jeden Beleg bereits beim Build in einen reinen HTML-Link (<a class="cite" ...>) um,
 * der ohne JavaScript direkt zu /quellen/<quelle_id>/#<zitat_id> navigiert und Vorschau-Daten
 * als data-*-Attribute trägt. Unbekannte Quellen/Zitatstellen sowie die Alt-Syntax {.source-ref}
 * brechen den Build mit Datei und Zeilennummer ab.
 */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { parse } from "yaml";

export interface Zitatstelle {
  id: string;
  abschnitt: string;
  kernaussage: string;
  anker_text?: string;
  herkunft?: string;
  url?: string;
}

export interface QuelleEintrag {
  id: string;
  titel: string;
  institution: string;
  datenart: string | null;
  datenart_label: string;
  zitatstellen: Map<string, Zitatstelle>;
}

export type QuellenIndex = Map<string, QuelleEintrag>;

export interface ZitatKontext {
  datei: string;
  zeile: number;
}

export type TextSegment =
  | { typ: "text"; wert: string }
  | { typ: "html"; wert: string; citeId: string };

interface MdastNode {
  type: string;
  value?: string;
  url?: string;
  children?: MdastNode[];
  position?: { start?: { line?: number } };
}

interface VFileLike {
  path?: string;
  history?: string[];
  value?: string | Uint8Array;
  data?: { astro?: { frontmatter?: Record<string, unknown> } };
}

const ALT_SYNTAX_RE = /\{\s*\.source-ref\b[^}]*\}/;
// Astro-Unified wendet remark-smartypants vor user-remarkPlugins an: "..." kann als “...” im MDAST stehen.
const CITE_RE = /\[([^\]]+)\]\{cite=["“”„]([^"“”„{}]*)["“”„]\}/g;
const ROHE_CITE_KLAMMER_RE = /\{cite\s*=[^}]*\}/;

export function escapeHtml(wert: string): string {
  return wert
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

/** Lädt alle Quellen-YAMLs aus src/content/quellen/ in eine Lookup-Map. */
export function ladeQuellenIndex(quellenDir = "src/content/quellen"): QuellenIndex {
  const dir = resolve(quellenDir);
  if (!existsSync(dir)) {
    throw new Error(`Quellen-Ordner fehlt: ${dir}`);
  }
  const index: QuellenIndex = new Map();
  for (const name of readdirSync(dir).sort()) {
    if (!name.endsWith(".yaml")) continue;
    const raw = readFileSync(resolve(dir, name), "utf8");
    const daten = parse(raw) as {
      id: string;
      titel: string;
      institution: string;
      datenart: string | null;
      datenart_label: string;
      zitatstellen?: Zitatstelle[];
    };
    const stellen = new Map<string, Zitatstelle>();
    for (const stelle of daten.zitatstellen ?? []) {
      stellen.set(stelle.id, stelle);
    }
    index.set(daten.id, {
      id: daten.id,
      titel: daten.titel,
      institution: daten.institution,
      datenart: daten.datenart ?? null,
      datenart_label: daten.datenart_label,
      zitatstellen: stellen,
    });
  }
  return index;
}

function zeileAnIndex(text: string, basisZeile: number, offset: number): number {
  let versatz = 0;
  for (let i = 0; i < offset; i++) {
    if (text.charCodeAt(i) === 10) versatz++;
  }
  return basisZeile + versatz;
}

/** Prüft eine einzelne cite="quelle_id#zitat_id"-Angabe und baut das <a>-Element. */
export function baueZitatLink(
  linkText: string,
  ziel: string,
  index: QuellenIndex,
  kontext: ZitatKontext,
): string {
  const raute = ziel.indexOf("#");
  if (raute <= 0 || raute === ziel.length - 1) {
    throw new Error(
      `${kontext.datei}:${kontext.zeile}: Ungültiges cite-Ziel "${ziel}" (erwartet quelle_id#zitat_id)`,
    );
  }
  const quelleId = ziel.slice(0, raute);
  const zitatId = ziel.slice(raute + 1);
  const quelle = index.get(quelleId);
  if (!quelle) {
    throw new Error(
      `${kontext.datei}:${kontext.zeile}: Unbekannte Quelle "${quelleId}" in cite="${ziel}"`,
    );
  }
  const zitat = quelle.zitatstellen.get(zitatId);
  if (!zitat) {
    throw new Error(
      `${kontext.datei}:${kontext.zeile}: Unbekannte Zitatstelle "${zitatId}" in Quelle "${quelleId}"`,
    );
  }
  const sauberText = linkText.replace(/\s*\n\s*/g, " ");
  return (
    `<a class="cite" href="/quellen/${escapeHtml(quelle.id)}/#${escapeHtml(zitat.id)}"` +
    ` data-cite-id="${escapeHtml(ziel)}"` +
    ` data-source-title="${escapeHtml(quelle.titel)}"` +
    ` data-source-institution="${escapeHtml(quelle.institution)}"` +
    ` data-source-kind="${escapeHtml(quelle.datenart ? quelle.datenart_label : "")}"` +
    ` data-quote-section="${escapeHtml(zitat.abschnitt)}"` +
    ` data-quote-summary="${escapeHtml(zitat.kernaussage)}">${escapeHtml(sauberText)}</a>`
  );
}

/** Zerlegt Markdown-/Frontmatter-Text in plain-Text und validierte cite-HTML-Links. */
export function zerlegeTextMitZitaten(
  text: string,
  index: QuellenIndex,
  kontext: ZitatKontext,
): { segmente: TextSegment[]; count: number } {
  const altMatch = ALT_SYNTAX_RE.exec(text);
  if (altMatch) {
    const z = zeileAnIndex(text, kontext.zeile, altMatch.index);
    throw new Error(
      `${kontext.datei}:${z}: Alt-Syntax {.source-ref} ist nicht erlaubt – verwende [Text]{cite="quelle_id#zitat_id"} (W-07)`,
    );
  }

  const segmente: TextSegment[] = [];
  let cursor = 0;
  let count = 0;
  CITE_RE.lastIndex = 0;

  for (const m of text.matchAll(CITE_RE)) {
    const start = m.index ?? 0;
    const z = zeileAnIndex(text, kontext.zeile, start);
    if (start > cursor) {
      const rest = text.slice(cursor, start);
      pruefeOhneStrayCite(rest, kontext.datei, zeileAnIndex(text, kontext.zeile, cursor));
      segmente.push({ typ: "text", wert: rest });
    }
    const html = baueZitatLink(m[1], m[2], index, { datei: kontext.datei, zeile: z });
    segmente.push({ typ: "html", wert: html, citeId: m[2] });
    cursor = start + m[0].length;
    count++;
  }

  if (cursor < text.length) {
    const rest = text.slice(cursor);
    pruefeOhneStrayCite(rest, kontext.datei, zeileAnIndex(text, kontext.zeile, cursor));
    segmente.push({ typ: "text", wert: rest });
  }

  return { segmente, count };
}

function pruefeOhneStrayCite(text: string, datei: string, basisZeile: number): void {
  const m = ROHE_CITE_KLAMMER_RE.exec(text);
  if (m) {
    const z = zeileAnIndex(text, basisZeile, m.index);
    throw new Error(
      `${datei}:${z}: Ungültige Beleg-Syntax "${m[0]}" (erwartet [Text]{cite="quelle_id#zitat_id"})`,
    );
  }
}

/** Wandelt Text inklusive Frontmatter-Zeilen komplett in HTML mit aufgelösten Belegen um. */
export function ersetzeZitate(
  text: string,
  index: QuellenIndex,
  kontext: ZitatKontext,
): { html: string; count: number } {
  const { segmente, count } = zerlegeTextMitZitaten(text, index, kontext);
  const html = segmente
    .map((s) => (s.typ === "html" ? s.wert : escapeHtml(s.wert)))
    .join("");
  return { html, count };
}

function findeZeileInDatei(roh: string, muster: string): number {
  if (!roh) return 1;
  const idx = roh.indexOf(muster);
  if (idx < 0) return 1;
  return zeileAnIndex(roh, 1, idx);
}

function pruefeFrontmatterObjekt(
  wert: unknown,
  index: QuellenIndex,
  datei: string,
  rohText: string,
): void {
  if (typeof wert === "string") {
    const altMatch = ALT_SYNTAX_RE.exec(wert);
    if (altMatch) {
      const zeile = findeZeileInDatei(rohText, altMatch[0]);
      throw new Error(
        `${datei}:${zeile}: Alt-Syntax {.source-ref} ist nicht erlaubt (W-07)`,
      );
    }
    if (wert.includes("{cite=") || ROHE_CITE_KLAMMER_RE.test(wert)) {
      const m = /\[[^\]]+\]\{cite=["“”„][^"“”„{}]*["“”„]\}/.exec(wert) ?? ROHE_CITE_KLAMMER_RE.exec(wert);
      const zeile = m ? findeZeileInDatei(rohText, m[0].split("\n")[0]) : 1;
      zerlegeTextMitZitaten(wert, index, { datei, zeile });
    }
    return;
  }
  if (Array.isArray(wert)) {
    for (const item of wert) pruefeFrontmatterObjekt(item, index, datei, rohText);
    return;
  }
  if (wert && typeof wert === "object") {
    for (const v of Object.values(wert)) pruefeFrontmatterObjekt(v, index, datei, rohText);
  }
}

function transformiereKnoten(node: MdastNode, index: QuellenIndex, datei: string): void {
  if (!Array.isArray(node.children)) return;
  const neueKinder: MdastNode[] = [];
  for (const kind of node.children) {
    if (kind.type === "text" && typeof kind.value === "string") {
      const zeile = kind.position?.start?.line ?? node.position?.start?.line ?? 1;
      const { segmente } = zerlegeTextMitZitaten(kind.value, index, { datei, zeile });
      if (segmente.length === 1 && segmente[0].typ === "text") {
        neueKinder.push(kind);
      } else {
        for (const seg of segmente) {
          neueKinder.push(
            seg.typ === "html" ? { type: "html", value: seg.wert } : { type: "text", value: seg.wert },
          );
        }
      }
      continue;
    }
    transformiereKnoten(kind, index, datei);
    neueKinder.push(kind);
  }
  node.children = neueKinder;
}

/** Astro-/Remark-Plugin für [Text]{cite="quelle_id#zitat_id"}. */
export default function remarkCitations(options?: { quellenDir?: string }) {
  return (tree: unknown, file: unknown): void => {
    const vfile = (file ?? {}) as VFileLike;
    const datei = vfile.history?.[0] ?? vfile.path ?? "<markdown>";
    const index = ladeQuellenIndex(options?.quellenDir);

    let rohText = "";
    if (typeof vfile.value === "string") rohText = vfile.value;
    else if (datei !== "<markdown>" && existsSync(datei)) rohText = readFileSync(datei, "utf8");

    const frontmatter = vfile.data?.astro?.frontmatter;
    if (frontmatter) {
      pruefeFrontmatterObjekt(frontmatter, index, datei, rohText);
    }

    transformiereKnoten(tree as MdastNode, index, datei);
  };
}
