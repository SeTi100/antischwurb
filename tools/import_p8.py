"""Importiert research/08-seiten.yaml deterministisch und idempotent nach src/content/.

Umsetzung von WP-006 (Feld-Mapping A-P10-06, Feldwerte A-P8-03):
  - src/content/quellen/<id>.yaml (60)
  - src/content/bereiche/<id>.yaml (10)
  - src/content/grafiken/<id>.yaml (16)
  - src/content/glossar.yaml (30 Eintraege mit kebab-case id)
  - src/content/behauptungen/<slug>.md (19 Widerlegungen im Vorlagen-Format)
  - src/content/seiten/{startseite,methodik,impressum,datenschutz,bald}.yaml (5)

Aufruf: python -m tools.import_p8 [--source research/08-seiten.yaml] [--out-dir src/content]
"""
from __future__ import annotations

import argparse
import re
import unicodedata
from pathlib import Path

import yaml

DEFAULT_SOURCE = Path("research/08-seiten.yaml")
DEFAULT_OUT_DIR = Path("src/content")

SEITEN_MAPPING = (
    ("startseite", "startseite.yaml"),
    ("methodik", "methodik.yaml"),
    ("impressum", "impressum.yaml"),
    ("datenschutz", "datenschutz.yaml"),
    ("phase2_vorschau", "bald.yaml"),
)


def id_aus_begriff(begriff: str) -> str:
    """Bildet aus einem Glossar-Begriff eine stabile kebab-case-ID (wie tests/schemas.test.ts)."""
    norm = unicodedata.normalize("NFKD", begriff.lower())
    ohne_akzente = "".join(ch for ch in norm if not unicodedata.combining(ch))
    return re.sub(r"[^a-z0-9]+", "-", ohne_akzente).strip("-")


def dump_yaml(daten: object) -> str:
    """Serialisiert YAML deterministisch mit Unicode und UTF-8/LF."""
    text = yaml.safe_dump(
        daten,
        allow_unicode=True,
        sort_keys=False,
        default_flow_style=False,
        width=100,
    )
    return text.rstrip("\n") + "\n"


def schreibe_text(pfad: Path, inhalt: str) -> None:
    """Schreibt UTF-8 mit LF und ueberspringt identische Dateien."""
    pfad.parent.mkdir(parents=True, exist_ok=True)
    normalisiert = inhalt.replace("\r\n", "\n")
    if pfad.exists() and pfad.read_text(encoding="utf-8") == normalisiert:
        return
    with pfad.open("w", encoding="utf-8", newline="\n") as f:
        f.write(normalisiert)


def bereinige_ordner(ordner: Path, erlaubt: set[str], endung: str) -> None:
    """Entfernt veraltete generierte Dateien mit passender Endung im Zielordner."""
    if not ordner.is_dir():
        return
    for datei in ordner.glob(f"*{endung}"):
        if datei.name not in erlaubt:
            datei.unlink()


def baue_behauptung_markdown(eintrag: dict) -> str:
    """Erzeugt Frontmatter (A-P10-06) + 5 Markdown-Abschnitte (Vorlage P5)."""
    abschnitte = eintrag["abschnitte"]
    frontmatter = {
        "id": eintrag["id"],
        "slug": eintrag["slug"],
        "bereich_id": eintrag["bereich_id"],
        "sekundaer_bereiche": eintrag.get("sekundaer_bereiche", []),
        "gruppe": eintrag["gruppe"],
        "kategorie": eintrag["kategorie"],
        "phase": eintrag["phase"],
        "vertrauensstufe": eintrag["vertrauensstufe"],
        "risiko_flag": eintrag["risiko_flag"],
        "entwurf": False,
        "titel_h1": eintrag["titel_h1"],
        "haeufige_behauptung": eintrag["haeufige_behauptung"],
        "varianten": eintrag.get("varianten", []),
        "kurzantwort": eintrag["antwort_ein_satz"],
        "hauptgrafik": abschnitte["hauptgrafik"],
        "fehlschluss": {
            "typ": eintrag["fehlschluss"]["typ"],
            "label": eintrag["fehlschluss"]["label"],
        },
        "fakten_fazit": abschnitte["fakten_fazit"],
        "quellen_rohdaten": eintrag["quellen_ids"],
        "grafik_ids": eintrag.get("grafik_ids", []),
        "stand": eintrag["stand"],
    }
    missverstaendnisse = "\n".join(f"- {punkt.strip()}" for punkt in abschnitte["grafik_missverstaendnisse"])
    nachfragen = "\n\n".join(
        f"### {e['einwand'].strip()}\n\n{e['antwort'].strip()}"
        for e in eintrag["gegen_gegenargumente"]
    )
    body = (
        f"## Was daran stimmt\n\n{eintrag['was_stimmt'].strip()}\n\n"
        f"## Wo der Fehlschluss liegt\n\n{eintrag['fehlschluss']['erklaerung'].strip()}\n\n"
        f"## Was wir sicher wissen – und was unsicher bleibt\n\n{abschnitte['unsicherheit'].strip()}\n\n"
        f"## Was man hier leicht falsch versteht\n\n{missverstaendnisse}\n\n"
        f"## Häufige Nachfragen\n\n{nachfragen}\n"
    )
    return f"---\n{dump_yaml(frontmatter)}---\n\n{body}"


def importiere_liste(daten: list[dict], ordner: Path, schluessel: str = "id") -> int:
    """Schreibt eine Liste von YAML-Objekten als <id>.yaml in einen Zielordner."""
    dateinamen: set[str] = set()
    for eintrag in daten:
        name = f"{eintrag[schluessel]}.yaml"
        dateinamen.add(name)
        schreibe_text(ordner / name, dump_yaml(eintrag))
    bereinige_ordner(ordner, dateinamen, ".yaml")
    return len(daten)


def importiere(source: Path = DEFAULT_SOURCE, out_dir: Path = DEFAULT_OUT_DIR) -> dict[str, int]:
    """Importiert alle P8-Inhalte aus source nach out_dir und liefert die Anzahlen."""
    p8 = yaml.safe_load(source.read_text(encoding="utf-8"))

    n_quellen = importiere_liste(p8["quellen"], out_dir / "quellen")
    n_bereiche = importiere_liste(p8["bereiche"], out_dir / "bereiche")
    n_grafiken = importiere_liste(p8["grafiken"], out_dir / "grafiken")

    glossar_eintraege = [
        {
            "id": id_aus_begriff(e["begriff"]),
            "begriff": e["begriff"],
            "erklaerung": e["erklaerung"],
        }
        for e in p8["glossar"]
    ]
    schreibe_text(out_dir / "glossar.yaml", dump_yaml(glossar_eintraege))

    behauptung_dateien: set[str] = set()
    for eintrag in p8["behauptungen"]:
        name = f"{eintrag['slug']}.md"
        behauptung_dateien.add(name)
        schreibe_text(out_dir / "behauptungen" / name, baue_behauptung_markdown(eintrag))
    bereinige_ordner(out_dir / "behauptungen", behauptung_dateien, ".md")

    seiten_dateien: set[str] = set()
    for p8_key, dateiname in SEITEN_MAPPING:
        seiten_dateien.add(dateiname)
        schreibe_text(out_dir / "seiten" / dateiname, dump_yaml(p8[p8_key]))
    bereinige_ordner(out_dir / "seiten", seiten_dateien, ".yaml")

    return {
        "behauptungen": len(p8["behauptungen"]),
        "quellen": n_quellen,
        "bereiche": n_bereiche,
        "grafiken": n_grafiken,
        "glossar": len(glossar_eintraege),
        "seiten": len(SEITEN_MAPPING),
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Importiert research/08-seiten.yaml nach src/content/.")
    parser.add_argument("--source", type=Path, default=DEFAULT_SOURCE)
    parser.add_argument("--out-dir", type=Path, default=DEFAULT_OUT_DIR)
    args = parser.parse_args(argv)
    anzahlen = importiere(args.source, args.out_dir)
    zusammenfassung = ", ".join(f"{k}: {v}" for k, v in anzahlen.items())
    print(f"import_p8: {zusammenfassung}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
