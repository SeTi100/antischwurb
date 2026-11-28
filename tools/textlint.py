"""Text-Linter für öffentliche Texte (F-16).

Regeln stammen aus rules/05-kommunikation.yaml (Arbeitspaket P5).

Harte Fehler (Exit-Code 1, CI rot):
  - Wort aus sperrwoerter_und_ersatz.hart_gesperrt im Text
  - Pflichtabschnitt aus seiten_vorlage_widerlegung fehlt (nur Widerlegungs-Seiten)

  - Genderzeichen/Binnen-I (sprachregeln.gender_sonderzeichen_verboten, F-15,
    dazu die Muster aus sprachregeln.gender_sonderzeichen_muster, E-027/A-P8-07)
  - Anrede «du»/«Sie» (sprachregeln.anrede_verboten, E-026/A-P8-07);
    «Sie»/«Ihr»/«Ihnen» am Satzanfang nur als Warnung (meist «sie» = 3. Person)

Warnungen (CI bleibt grün, Hinweis im PR):
  - „ß“ und „…“-Anführungszeichen bei sprachregeln.rechtschreibung: CH (F-13)
  - Wort aus warnung_pruefen
  - Satz länger als satzlaenge_hart_max, Ø-Satzlänge über satzlaenge_schnitt_max
  - Flesch-Amstad unter flesch_amstad_min, Wiener Sachtextformel 4 über wiener_sachtextformel_4_max
  - Gesamtlänge oder Abschnittslänge außerhalb der Vorgabe

Geprüft werden standardmäßig alle .md/.mdx-Dateien unter src/content/.
Widerlegungs-Seiten = Dateien in einem Ordner namens `behauptungen`.

Abschnitts-Konvention je Feld der Seitenvorlage (eines von beiden genügt):
  - Frontmatter-Schlüssel mit dem Feldnamen (z. B. `kurzantwort: ...`)
  - Überschrift `## <ui_titel>` im Text (z. B. `## Was daran stimmt`)

Aufruf: python -m tools.textlint [Pfade ...]
"""
from __future__ import annotations

import re
import sys
from dataclasses import dataclass
from pathlib import Path

import yaml

RULES_PATH = Path("rules/05-kommunikation.yaml")
CONTENT_DIR = Path("src/content")
WIDERLEGUNG_DIR = CONTENT_DIR / "behauptungen"

WORT_RE = re.compile(r"[A-Za-zÄÖÜäöüßÀ-ÿ0-9]+(?:[-'’][A-Za-zÄÖÜäöüßÀ-ÿ0-9]+)*")
# Wörter, die mit einem Sperrwort beginnen, aber unbedenklich sind (z. B. Schweizerisches Idiotikon).
AUSNAHMEN = ("idiotikon",)

VOKALGRUPPE_RE = re.compile(r"[aeiouyäöüàâéèêëîïôûù]+", re.IGNORECASE)


@dataclass
class Befund:
    datei: Path
    zeile: int
    stufe: str  # "error" | "warning"
    text: str

    def github(self) -> str:
        msg = self.text.replace("%", "%25").replace("\n", " ")
        return f"::{self.stufe} file={self.datei},line={self.zeile}::{msg}"

    def lesbar(self) -> str:
        label = "FEHLER " if self.stufe == "error" else "WARNUNG"
        return f"{label} {self.datei}:{self.zeile}: {self.text}"


# ---------------------------------------------------------------- Textaufbereitung

def frontmatter_trennen(roh: str) -> tuple[dict, str, int]:
    """Gibt (frontmatter, body, zeilenversatz_body) zurück."""
    if roh.startswith("---"):
        teile = roh.split("\n")
        for i in range(1, len(teile)):
            if teile[i].strip() == "---":
                fm = yaml.safe_load("\n".join(teile[1:i])) or {}
                return (fm if isinstance(fm, dict) else {}), "\n".join(teile[i + 1:]), i + 1
    return {}, roh, 0


def klartext(md: str, hervorhebung_entfernen: bool = True) -> str:
    """Markdown → Lesetext. Zeilenzahl bleibt erhalten (für Zeilenangaben).

    hervorhebung_entfernen=False lässt * und _ stehen (nötig für den Gender-Check,
    sonst würde aus „Leser*innen“ unbemerkt „Leserinnen“)."""
    t = re.sub(r"```.*?```", lambda m: "\n" * m.group(0).count("\n"), md, flags=re.S)
    t = re.sub(r"`[^`]*`", " ", t)
    t = re.sub(r"<!--.*?-->", lambda m: "\n" * m.group(0).count("\n"), t, flags=re.S)
    t = re.sub(r"\[([^\]]*)\]\{[^}]*\}", r"\1", t)  # [Text]{cite="..."}
    t = re.sub(r"!\[[^\]]*\]\([^)]*\)", " ", t)  # Bilder
    t = re.sub(r"\[([^\]]*)\]\([^)]*\)", r"\1", t)  # Links
    t = re.sub(r"<[^>]+>", " ", t)  # HTML/MDX-Tags
    t = re.sub(r"^\s{0,3}(#{1,6}|>|[-*+]|\d+\.)\s+", "", t, flags=re.M)
    if hervorhebung_entfernen:
        t = re.sub(r"[*_]{1,3}", "", t)
    return t


def frontmatter_texte(fm, praefix: str = "") -> list[tuple[str, str]]:
    """Alle Text-Werte aus dem Frontmatter als (schluessel, text)."""
    aus: list[tuple[str, str]] = []
    if isinstance(fm, dict):
        for k, v in fm.items():
            aus += frontmatter_texte(v, f"{praefix}{k}.")
    elif isinstance(fm, list):
        for i, v in enumerate(fm):
            aus += frontmatter_texte(v, f"{praefix}{i}.")
    elif isinstance(fm, str):
        aus.append((praefix.rstrip("."), fm))
    return aus


def woerter(text: str) -> list[str]:
    return WORT_RE.findall(text)


def saetze(text: str) -> list[str]:
    absaetze = re.split(r"\n\s*\n", text)
    aus = []
    for a in absaetze:
        a = " ".join(a.split())
        # Satzende: . ! ? gefolgt von Leerzeichen + Großbuchstabe/Ziffer/Anführung, nicht nach Abkürzungen wie "z. B."
        for s in re.split(r"(?<![A-Za-zÄÖÜäöü]\.[a-zäöü])(?<!\b[a-zA-Z]\.)(?<=[.!?])\s+(?=[A-ZÄÖÜ0-9„“\"])", a):
            if woerter(s):
                aus.append(s)
    return aus


def silben(wort: str) -> int:
    w = wort.lower()
    if w.isdigit():
        return max(1, len(w) // 2)
    return max(1, len(VOKALGRUPPE_RE.findall(w)))


def lesbarkeit(text: str) -> dict | None:
    s = saetze(text)
    w = [x for x in woerter(text) if not x.isdigit()]
    if not s or not w:
        return None
    sil = [silben(x) for x in w]
    asl = len(w) / len(s)
    asw = sum(sil) / len(w)
    ms = 100 * sum(1 for x in sil if x >= 3) / len(w)
    return {
        "saetze": len(s),
        "woerter": len(w),
        "asl": asl,
        "flesch_amstad": 180 - asl - 58.5 * asw,
        "wstf4": 0.2744 * ms + 0.2656 * asl - 1.693,
    }


# ---------------------------------------------------------------- Prüfungen

# F-15: Genderzeichen und Binnen-I (Leser:innen, Leser*in, Leser_innen, Leser/-innen, LeserInnen)
GENDER_RE = re.compile(
    r"[A-Za-zÄÖÜäöüß]+(?:[:*_·]|/-?)[iI]n(?:nen)?\b"
    r"|[A-Za-zÄÖÜäöüß]*[a-zäöüß]{3}In(?:nen)?\b"
)
GENDER_AUSNAHMEN = ("linkedin",)
# E-026: Höflichkeitsformen, die am Satzanfang nur gewarnt werden (dort meist 3. Person «sie»)
SIE_RE = re.compile(r"\b(Sie|Ihnen|Ihr|Ihre[nmrs]?)\b")
SATZENDE_ZEICHEN = ".!?:»…"


def am_satzanfang(text: str, pos: int) -> bool:
    davor = text[:pos]
    rest = davor.rstrip()
    if not rest or rest[-1] in SATZENDE_ZEICHEN:
        return True
    return bool(re.search(r"\n[ \t]*\n[ \t]*$", davor))  # neuer Absatz (z. B. nach Überschrift)


def yaml_muster(liste) -> list[re.Pattern]:
    aus = []
    for m in liste or []:
        try:
            aus.append(re.compile(m))
        except re.error as exc:
            raise SystemExit(f"rules/05-kommunikation.yaml: ungültiges Muster {m!r}: {exc}")
    return aus


# F-13 Option A (CH): ss statt ß, «…» statt „…“
CH_RE = re.compile(r"[A-Za-zÄÖÜäöü]*ß[A-Za-zÄÖÜäöüß]*|[„“]")


def pruefe_sprachregeln(datei, texte, regeln) -> list[Befund]:
    """texte: Liste (text_mit_hervorhebung, zeilenversatz, herkunft)."""
    sr = regeln.get("sprachregeln", {}) or {}
    gender_muster = yaml_muster(sr.get("gender_sonderzeichen_muster"))
    anrede_muster = yaml_muster(sr.get("anrede_verboten"))
    befunde = []
    for text, versatz, herkunft in texte:
        def zeile(pos: int) -> int:
            return zeile_von(text, pos, versatz) if versatz >= 0 else 1

        if sr.get("gender_sonderzeichen_verboten") or gender_muster:
            gesehen: set[int] = set()
            treffer = list(GENDER_RE.finditer(text)) if sr.get("gender_sonderzeichen_verboten") else []
            for muster in gender_muster:
                treffer += muster.finditer(text)
            for m in sorted(treffer, key=lambda m: m.start()):
                if m.group(0).lower() in GENDER_AUSNAHMEN or any(m.start() <= g < m.end() for g in gesehen):
                    continue
                gesehen.add(m.start())
                befunde.append(Befund(datei, zeile(m.start()), "error",
                                      f"Genderzeichen „{m.group(0)}“{herkunft} → neutrale Form verwenden "
                                      f"(z. B. „Forschende“, „Lesende“, „skeptische Menschen“)"))
        if anrede_muster:
            gesehen = set()
            for muster in anrede_muster:
                for m in muster.finditer(text):
                    if m.start() in gesehen:
                        continue
                    gesehen.add(m.start())
                    if SIE_RE.fullmatch(m.group(0)) and am_satzanfang(text, m.start()):
                        continue  # unten als Warnung
                    befunde.append(Befund(datei, zeile(m.start()), "error",
                                          f"Anrede „{m.group(0)}“{herkunft}: keine direkte Anrede (E-026), "
                                          f"neutral formulieren"))
            for m in SIE_RE.finditer(text):
                if am_satzanfang(text, m.start()):
                    befunde.append(Befund(datei, zeile(m.start()), "warning",
                                          f"„{m.group(0)}“ am Satzanfang{herkunft}: prüfen, ob Anrede (E-026) "
                                          f"oder 3. Person gemeint ist"))
        if str(sr.get("rechtschreibung", "")).upper() == "CH":
            for m in CH_RE.finditer(text):
                hinweis = "„ß“ → „ss“ (Schweizer Rechtschreibung)" if "ß" in m.group(0) else "„…“ → «…» (Schweizer Anführungszeichen)"
                befunde.append(Befund(datei, zeile(m.start()), "warning",
                                      f"„{m.group(0)}“{herkunft}: {hinweis}"))
    return befunde


def wort_muster(wort: str) -> re.Pattern:
    teile = [re.escape(t) for t in wort.split()]
    return re.compile(r"(?<![\wÄÖÜäöüß])" + r"\s*".join(teile) + r"[\wÄÖÜäöüß]*", re.IGNORECASE)


def zeile_von(text: str, pos: int, versatz: int) -> int:
    return text.count("\n", 0, pos) + 1 + versatz


def pruefe_woerter(datei, texte, regeln) -> list[Befund]:
    """texte: Liste (text, zeilenversatz, herkunft)."""
    sperr = regeln.get("sperrwoerter_und_ersatz", {})
    befunde = []
    for stufe, liste in (("error", sperr.get("hart_gesperrt", [])), ("warning", sperr.get("warnung_pruefen", []))):
        for eintrag in liste:
            muster = wort_muster(eintrag["wort"])
            for text, versatz, herkunft in texte:
                for m in muster.finditer(text):
                    if m.group(0).lower().startswith(AUSNAHMEN):
                        continue
                    art = "Gesperrtes Wort" if stufe == "error" else "Prüfwort"
                    befunde.append(Befund(datei, zeile_von(text, m.start(), versatz) if versatz >= 0 else 1, stufe,
                                          f"{art} „{m.group(0)}“{herkunft} → Ersatz: {eintrag['ersatz']}"))
    return befunde


def pruefe_lesbarkeit(datei, text, versatz, ziele, ist_artikel) -> list[Befund]:
    befunde = []
    hart = ziele.get("satzlaenge_hart_max")
    if hart:
        suchpos = 0
        for s in saetze(text):
            n = len(woerter(s))
            if n > hart:
                anfang = " ".join(s.split()[:6])
                pos = text.find(s.split()[0], suchpos)
                suchpos = max(pos, suchpos)
                befunde.append(Befund(datei, zeile_von(text, max(pos, 0), versatz), "warning",
                                      f"Satz mit {n} Wörtern (max. {hart}): „{anfang} …“"))
    werte = lesbarkeit(text)
    if not werte:
        return befunde
    if ziele.get("satzlaenge_schnitt_max") and werte["asl"] > ziele["satzlaenge_schnitt_max"]:
        befunde.append(Befund(datei, 1, "warning",
                              f"Ø Satzlänge {werte['asl']:.1f} Wörter (Ziel ≤ {ziele['satzlaenge_schnitt_max']})"))
    if ziele.get("flesch_amstad_min") and werte["flesch_amstad"] < ziele["flesch_amstad_min"]:
        befunde.append(Befund(datei, 1, "warning",
                              f"Flesch-Amstad {werte['flesch_amstad']:.0f} (Ziel ≥ {ziele['flesch_amstad_min']})"))
    if ziele.get("wiener_sachtextformel_4_max") and werte["wstf4"] > ziele["wiener_sachtextformel_4_max"]:
        befunde.append(Befund(datei, 1, "warning",
                              f"Wiener Sachtextformel 4 = {werte['wstf4']:.1f} (Ziel ≤ {ziele['wiener_sachtextformel_4_max']})"))
    laenge = ziele.get("gesamtlaenge_artikel_woerter")
    if ist_artikel and laenge and not (laenge["min"] <= werte["woerter"] <= laenge["max"]):
        befunde.append(Befund(datei, 1, "warning",
                              f"Artikel hat {werte['woerter']} Wörter (Ziel {laenge['min']}–{laenge['max']})"))
    return befunde


def abschnitte(body: str) -> dict[str, tuple[str, int]]:
    """## Überschrift → (Inhalt, Startzeile im Body)."""
    aus: dict[str, tuple[str, int]] = {}
    zeilen = body.split("\n")
    aktuell, start, puffer = None, 0, []
    for i, z in enumerate(zeilen):
        m = re.match(r"^##\s+(.+?)\s*#*\s*$", z)
        if m:
            if aktuell is not None:
                aus[aktuell] = ("\n".join(puffer), start)
            aktuell, start, puffer = m.group(1).strip(), i, []
        elif aktuell is not None:
            puffer.append(z)
    if aktuell is not None:
        aus[aktuell] = ("\n".join(puffer), start)
    return aus


def norm(s: str) -> str:
    return re.sub(r"[\s–—-]+", " ", s).strip().lower()


def pruefe_vorlage(datei, fm, body, versatz, vorlage) -> list[Befund]:
    befunde = []
    h2 = {norm(k): v for k, v in abschnitte(body).items()}
    for feld in vorlage:
        name, ui = feld["feld"], feld.get("ui_titel")
        inhalt, zeile, gefunden = None, 1, False
        if name in fm and fm[name] not in (None, "", []):
            gefunden, inhalt = True, fm[name]
        elif ui and norm(ui) in h2:
            text, start = h2[norm(ui)]
            gefunden, inhalt, zeile = bool(text.strip()), text, start + 1 + versatz
        if not gefunden:
            if feld.get("pflicht"):
                wo = f"Frontmatter `{name}`" + (f" oder Überschrift „## {ui}“" if ui else "")
                befunde.append(Befund(datei, 1, "error", f"Pflichtabschnitt {feld['nr']} fehlt: {wo}"))
            continue
        # Feinprüfungen als Warnung
        if isinstance(inhalt, str):
            n = len(woerter(klartext(inhalt)))
            lo, hi = feld.get("woerter_min"), feld.get("woerter_max")
            if (lo and n < lo) or (hi and n > hi):
                befunde.append(Befund(datei, zeile, "warning",
                                      f"Abschnitt {feld['nr']} ({ui or name}) hat {n} Wörter (Ziel {lo}–{hi})"))
            punkte = len(re.findall(r"^\s*[-*+]\s+", inhalt, flags=re.M))
            if feld.get("stichpunkte_min") and not (feld["stichpunkte_min"] <= punkte <= feld["stichpunkte_max"]):
                befunde.append(Befund(datei, zeile, "warning",
                                      f"Abschnitt {feld['nr']} ({ui or name}) hat {punkte} Stichpunkte "
                                      f"(Ziel {feld['stichpunkte_min']}–{feld['stichpunkte_max']})"))
            if feld.get("eintraege_min"):
                eintraege = len(re.findall(r"^\s*(###\s+|[-*+]\s+)", inhalt, flags=re.M))
                if not (feld["eintraege_min"] <= eintraege <= feld["eintraege_max"]):
                    befunde.append(Befund(datei, zeile, "warning",
                                          f"Abschnitt {feld['nr']} ({ui or name}) hat {eintraege} Einträge "
                                          f"(Ziel {feld['eintraege_min']}–{feld['eintraege_max']})"))
            if feld.get("min_unabhaengige_quellen"):
                ids = {c.split("#")[0] for c in re.findall(r'cite="([^"]+)"', inhalt)}
                if len(ids) < feld["min_unabhaengige_quellen"]:
                    befunde.append(Befund(datei, zeile, "warning",
                                          f"Abschnitt {feld['nr']} ({ui or name}) zitiert {len(ids)} Quelle(n) "
                                          f"(Ziel ≥ {feld['min_unabhaengige_quellen']} unabhängige)"))
            if name == "fakten_fazit" and re.match(r"\s*(Fazit|Zusammenfassung)\s*:", inhalt, re.I):
                befunde.append(Befund(datei, zeile, "warning",
                                      "Fakten-Fazit beginnt mit „Fazit:“/„Zusammenfassung:“ (laut Vorlage nicht erwünscht)"))
        elif isinstance(inhalt, dict) and feld.get("pflicht_meta"):
            fehlt = [k for k in feld["pflicht_meta"] if k not in inhalt]
            if fehlt:
                befunde.append(Befund(datei, 1, "error",
                                      f"Abschnitt {feld['nr']} ({name}): Pflicht-Metadaten fehlen: {', '.join(fehlt)}"))
        elif isinstance(inhalt, list) and feld.get("min_eintraege") and len(inhalt) < feld["min_eintraege"]:
            befunde.append(Befund(datei, 1, "warning",
                                  f"Abschnitt {feld['nr']} ({name}) hat {len(inhalt)} Einträge (Ziel ≥ {feld['min_eintraege']})"))
    return befunde


def pruefe_datei(datei: Path, regeln: dict) -> list[Befund]:
    roh = datei.read_text(encoding="utf-8")
    try:
        fm, body, versatz = frontmatter_trennen(roh)
    except yaml.YAMLError as exc:
        return [Befund(datei, 1, "error", f"Frontmatter ist kein gültiges YAML: {exc}")]
    text = klartext(body)
    texte = [(text, versatz, "")] + [(v, -1, f" (Frontmatter `{k}`)") for k, v in frontmatter_texte(fm)]
    ist_widerlegung = WIDERLEGUNG_DIR.name in datei.parts
    befunde = pruefe_woerter(datei, texte, regeln)
    roh_texte = [(klartext(body, hervorhebung_entfernen=False), versatz, "")] + texte[1:]
    befunde += pruefe_sprachregeln(datei, roh_texte, regeln)
    befunde += pruefe_lesbarkeit(datei, text, versatz, regeln.get("lesbarkeit_ziele", {}), ist_widerlegung)
    if ist_widerlegung:
        befunde += pruefe_vorlage(datei, fm, body, versatz, regeln.get("seiten_vorlage_widerlegung", []))
    return befunde


def dateien_finden(pfade: list[str]) -> list[Path]:
    if not pfade:
        pfade = [str(CONTENT_DIR)]
    aus: list[Path] = []
    for p in map(Path, pfade):
        if p.is_dir():
            aus += sorted(x for x in p.rglob("*") if x.suffix in {".md", ".mdx"})
        elif p.exists():
            aus.append(p)
    return aus


def main(argv: list[str] | None = None) -> int:
    argv = sys.argv[1:] if argv is None else argv
    regeln = yaml.safe_load(RULES_PATH.read_text(encoding="utf-8"))
    dateien = dateien_finden(argv)
    befunde = [b for d in dateien for b in pruefe_datei(d, regeln)]
    im_ci = bool(__import__("os").environ.get("GITHUB_ACTIONS"))
    for b in befunde:
        print(b.github() if im_ci else b.lesbar())
    fehler = sum(b.stufe == "error" for b in befunde)
    warnungen = len(befunde) - fehler
    print(f"textlint: {len(dateien)} Datei(en), {fehler} Fehler, {warnungen} Warnung(en)")
    return 1 if fehler else 0


if __name__ == "__main__":
    sys.exit(main())
