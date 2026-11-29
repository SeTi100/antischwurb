"""Text-Linter für öffentliche Texte (F-16).

Regeln stammen aus rules/05-kommunikation.yaml (Arbeitspaket P5).

Harte Fehler (Exit-Code 1, CI rot):
  - Wort aus sperrwoerter_und_ersatz.hart_gesperrt im Text
  - Pflichtabschnitt aus seiten_vorlage_widerlegung fehlt (nur Widerlegungs-Seiten)
  - „ß“ bei sprachregeln.rechtschreibung: CH (E-025)
  - Ersatz-Umlaut ae/oe/ue statt ä/ö/ü (E-025, WP-048), Ausnahmen in rules/textlint-listen.yaml

  - Genderzeichen/Binnen-I (sprachregeln.gender_sonderzeichen_verboten, F-15,
    dazu die Muster aus sprachregeln.gender_sonderzeichen_muster, E-027/A-P8-07)
  - Anrede «du»/«Sie» (sprachregeln.anrede_verboten, E-026/A-P8-07);
    «Sie»/«Ihr»/«Ihnen» am Satzanfang nur als Warnung (meist «sie» = 3. Person)

Warnungen (CI bleibt grün, Hinweis im PR):
  - „…“-Anführungszeichen bei sprachregeln.rechtschreibung: CH (F-13)
  - Eigenname einer Person, Partei oder Firma in einer Behauptung (07-recht.md Kap. 4)
  - Wort aus warnung_pruefen
  - Satz länger als satzlaenge_hart_max, Ø-Satzlänge über satzlaenge_schnitt_max
  - Flesch-Amstad unter flesch_amstad_min, Wiener Sachtextformel 4 über wiener_sachtextformel_4_max
  - Gesamtlänge oder Abschnittslänge außerhalb der Vorgabe

Geprüft werden standardmässig alle .md/.mdx- und .yaml-Dateien unter src/content/
(Behauptungen, seiten, bereiche, grafiken, quellen, glossar.yaml; WP-048).
Widerlegungs-Seiten = Dateien in einem Ordner namens `behauptungen`.
In YAML-Dateien und im Frontmatter werden nur öffentliche Textfelder geprüft; welche Felder
nicht erscheinen oder Originaltext sind, steht in rules/textlint-listen.yaml.
Wortzahl und Lesbarkeit der Behauptungen zählen titel_h1, haeufige_behauptung, kurzantwort
und fakten_fazit mit (wie die P8-Zählung, 08-architektur.md Kap. 8.2).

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
LISTEN_PATH = Path("rules/textlint-listen.yaml")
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


def oeffentliche_texte(quelltext: str, listen: dict, zeilenversatz: int = 0) -> list[tuple[str, str, int]]:
    """Öffentliche Text-Werte eines YAML-Dokuments als (schluessel, text, zeile).

    Überspringt Felder aus listen["nicht_oeffentlich"] (sofern Text oder Textliste) und
    listen["originaltext"]. zeilenversatz = Zeile vor dem YAML-Anfang (Frontmatter: 1)."""
    knoten = yaml.compose(quelltext)
    nicht = set(listen.get("nicht_oeffentlich") or [])
    original = set(listen.get("originaltext") or [])
    aus: list[tuple[str, str, int]] = []

    def hat_objekt(n) -> bool:
        if isinstance(n, yaml.MappingNode):
            return True
        return isinstance(n, yaml.SequenceNode) and any(hat_objekt(x) for x in n.value)

    def gehe(n, pfad: str, schluessel: str | None):
        if isinstance(n, yaml.MappingNode):
            for k, v in n.value:
                name = str(k.value)
                if name in original or (name in nicht and not hat_objekt(v)):
                    continue
                gehe(v, f"{pfad}{name}.", name)
        elif isinstance(n, yaml.SequenceNode):
            for i, v in enumerate(n.value):
                gehe(v, f"{pfad}{i}.", schluessel)
        elif isinstance(n, yaml.ScalarNode) and n.tag.endswith(":str") and n.value.strip():
            aus.append((pfad.rstrip("."), n.value, n.start_mark.line + 1 + zeilenversatz))

    if knoten is not None:
        gehe(knoten, "", None)
    return aus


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
                if "ß" in m.group(0):
                    befunde.append(Befund(datei, zeile(m.start()), "error",
                                          f"„{m.group(0)}“{herkunft}: „ß“ → „ss“ (Schweizer Rechtschreibung, E-025)"))
                else:
                    befunde.append(Befund(datei, zeile(m.start()), "warning",
                                          f"„{m.group(0)}“{herkunft}: „…“ → «…» (Schweizer Anführungszeichen)"))
    return befunde


# E-025 / WP-048: Ersatz-Umlaute. ae/oe/ue nach einem Vokal oder q (Frauen, neue, Quelle) sind keine.
ERSATZ_RE = re.compile(r"(?<![aeiouyäöüq])(ae|oe|ue)")
UMLAUT = {"ae": "ä", "oe": "ö", "ue": "ü"}


def ersatz_umlaut(wort: str, ausnahmen: list[re.Pattern]) -> str | None:
    """Gibt den Vorschlag mit Umlaut zurück oder None, wenn das Wort in Ordnung ist."""
    klein = wort.lower()
    # Wörter mit echtem Umlaut sind nicht ersatzweise geschrieben (Klimaerwärmung = Klima + Erwärmung).
    if not ERSATZ_RE.search(klein) or re.search(r"[äöü]", klein) or any(a.search(klein) for a in ausnahmen):
        return None

    def ersetze(m: re.Match) -> str:
        u = UMLAUT[m.group(0).lower()]
        return u.upper() if m.group(0)[0].isupper() else u

    return re.sub(r"(?<![aeiouyäöüq])(ae|oe|ue)", ersetze, wort, flags=re.IGNORECASE)


def pruefe_ersatz_umlaute(datei, texte, listen) -> list[Befund]:
    ausnahmen = [re.compile(a) for a in (listen.get("ersatz_umlaute_ausnahmen") or [])]
    befunde = []
    for text, versatz, herkunft in texte:
        for m in WORT_RE.finditer(text):
            vorschlag = ersatz_umlaut(m.group(0), ausnahmen)
            if vorschlag:
                befunde.append(Befund(datei, zeile_von(text, m.start(), versatz), "error",
                                      f"Ersatz-Umlaut „{m.group(0)}“{herkunft} → „{vorschlag}“ (E-025)"))
    return befunde


def eigennamen_muster(listen) -> list[tuple[str, re.Pattern]]:
    aus = []
    for gruppe, namen in (listen.get("eigennamen_warnung") or {}).items():
        for n in namen or []:
            aus.append((gruppe, re.compile(r"(?<![\wÄÖÜäöüß])" + re.escape(n) + r"(?![\wÄÖÜäöüß])")))
    return aus


def pruefe_eigennamen(datei, texte, listen) -> list[Befund]:
    """07-recht.md Kap. 4: Behauptungen ohne Namen von Personen, Parteien oder Firmen (Warnung, R-04)."""
    befunde = []
    for gruppe, muster in eigennamen_muster(listen):
        for text, versatz, herkunft in texte:
            for m in muster.finditer(text):
                befunde.append(Befund(datei, zeile_von(text, m.start(), versatz), "warning",
                                      f"Eigenname „{m.group(0)}“ ({gruppe}){herkunft}: Behauptungen ohne Namen "
                                      f"formulieren (07-recht.md Kap. 4), sonst Text prüfen lassen"))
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


def pruefe_lesbarkeit(datei, text, versatz, ziele, ist_artikel, zusatz: str = "") -> list[Befund]:
    """zusatz: weitere Texte der Seite (z. B. Frontmatter-Abschnitte), die in Wortzahl und
    Lesbarkeitswerte eingehen, aber keine eigene Satzlängen-Zeilenangabe bekommen."""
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
    werte = lesbarkeit(f"{zusatz}\n\n{text}" if zusatz else text)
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


# I-05: Frontmatter-Abschnitte, die P8 in der Wortzahl mitzählt (08-architektur.md Kap. 8.2).
# Abschnitte 5–9 stehen meist als «## …» im Text; stehen sie im Frontmatter, zählen sie ebenfalls.
WORTZAHL_FELDER = {"titel_h1", "haeufige_behauptung", "kurzantwort", "wahrer_kern", "unsicherheit", "fakten_fazit"}

_LISTEN: dict | None = None


def lade_listen() -> dict:
    global _LISTEN
    if _LISTEN is None:
        _LISTEN = yaml.safe_load(LISTEN_PATH.read_text(encoding="utf-8")) or {}
    return _LISTEN


def sprachpruefungen(datei, texte_roh, regeln, listen, ist_widerlegung) -> list[Befund]:
    """texte_roh: (markdown_text, zeilenversatz, herkunft). Gemeinsame Prüfungen für .md und .yaml."""
    texte = [(klartext(t), v, h) for t, v, h in texte_roh]
    befunde = pruefe_woerter(datei, texte, regeln)
    befunde += pruefe_sprachregeln(datei, [(klartext(t, hervorhebung_entfernen=False), v, h) for t, v, h in texte_roh], regeln)
    befunde += pruefe_ersatz_umlaute(datei, texte, listen)
    if ist_widerlegung:
        befunde += pruefe_eigennamen(datei, texte, listen)
    return befunde


def pruefe_yaml_datei(datei: Path, regeln: dict, listen: dict) -> list[Befund]:
    """WP-048: öffentliche Textfelder in seiten/, bereiche/, grafiken/, quellen/ und glossar.yaml."""
    try:
        felder = oeffentliche_texte(datei.read_text(encoding="utf-8"), listen)
    except yaml.YAMLError as exc:
        return [Befund(datei, 1, "error", f"Kein gültiges YAML: {exc}")]
    texte = [(t, zeile - 1, f" (Feld `{k}`)") for k, t, zeile in felder]
    return sprachpruefungen(datei, texte, regeln, listen, ist_widerlegung=False)


def pruefe_datei(datei: Path, regeln: dict, listen: dict | None = None) -> list[Befund]:
    listen = lade_listen() if listen is None else listen
    roh = datei.read_text(encoding="utf-8")
    if datei.suffix in {".yaml", ".yml"}:
        return pruefe_yaml_datei(datei, regeln, listen)
    try:
        fm, body, versatz = frontmatter_trennen(roh)
        fm_roh = roh.split("\n")[1:versatz - 1] if versatz else []
        fm_felder = oeffentliche_texte("\n".join(fm_roh), listen, zeilenversatz=1) if fm_roh else []
    except yaml.YAMLError as exc:
        return [Befund(datei, 1, "error", f"Frontmatter ist kein gültiges YAML: {exc}")]
    ist_widerlegung = WIDERLEGUNG_DIR.name in datei.parts
    texte_roh = [(body, versatz, "")] + [(t, zeile - 1, f" (Frontmatter `{k}`)") for k, t, zeile in fm_felder]
    befunde = sprachpruefungen(datei, texte_roh, regeln, listen, ist_widerlegung)
    # I-05: Wortzahl und Lesbarkeit inklusive der Vorlage-Abschnitte aus dem Frontmatter (titel_h1,
    # haeufige_behauptung, kurzantwort, fakten_fazit …), wie die P8-Zählung (08 Kap. 8.2).
    vorlage = regeln.get("seiten_vorlage_widerlegung", [])
    zusatz = "\n\n".join(klartext(t) for k, t, _ in fm_felder if k in WORTZAHL_FELDER) if ist_widerlegung else ""
    befunde += pruefe_lesbarkeit(datei, klartext(body), versatz, regeln.get("lesbarkeit_ziele", {}),
                                 ist_widerlegung, zusatz)
    if ist_widerlegung:
        befunde += pruefe_vorlage(datei, fm, body, versatz, vorlage)
    return befunde


TEXT_ENDUNGEN = {".md", ".mdx", ".yaml", ".yml"}


def dateien_finden(pfade: list[str]) -> list[Path]:
    if not pfade:
        pfade = [str(CONTENT_DIR)]
    aus: list[Path] = []
    for p in map(Path, pfade):
        if p.is_dir():
            aus += sorted(x for x in p.rglob("*") if x.suffix in TEXT_ENDUNGEN)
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
