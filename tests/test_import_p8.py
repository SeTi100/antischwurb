"""Tests für WP-006: Import research/08-seiten.yaml -> src/content/."""
from __future__ import annotations

import hashlib
import re
from pathlib import Path

import yaml

from tools import import_p8, textlint
from tools.textlint import abschnitte, frontmatter_trennen

RESEARCH_YAML = Path("research/08-seiten.yaml")
CONTENT_DIR = Path("src/content")


def p8_woerter(text: str) -> int:
    """Wortzählung ohne cite-Markup (wie in research/08-architektur.md Kap. 8.2)."""
    ohne_cite = re.sub(r"\[([^\]]+)\]\{cite=[^}]+\}", r"\1", text)
    return sum(1 for w in ohne_cite.split() if re.search(r"[A-Za-zÄÖÜäöüß0-9]", w))


def snapshot(ordner: Path) -> dict[str, bytes]:
    return {
        str(p.relative_to(ordner)): hashlib.sha256(p.read_text(encoding="utf-8").encode("utf-8")).digest()
        for p in sorted(ordner.rglob("*"))
        if p.is_file() and p.suffix in {".md", ".yaml"}
    }


def test_import_anzahlen_vorhanden() -> None:
    assert len(list((CONTENT_DIR / "behauptungen").glob("*.md"))) == 19
    assert len(list((CONTENT_DIR / "quellen").glob("*.yaml"))) == 60
    assert len(list((CONTENT_DIR / "bereiche").glob("*.yaml"))) == 10
    assert len(list((CONTENT_DIR / "grafiken").glob("*.yaml"))) == 16
    glossar = yaml.safe_load((CONTENT_DIR / "glossar.yaml").read_text(encoding="utf-8"))
    assert len(glossar) == 30
    assert len({e["id"] for e in glossar}) == 30
    for name in ("startseite.yaml", "methodik.yaml", "impressum.yaml", "datenschutz.yaml", "bald.yaml"):
        assert (CONTENT_DIR / "seiten" / name).is_file()


def test_import_deckt_alle_inhaltsdateien_ab(tmp_path: Path) -> None:
    """A-P10-05: Der Import erzeugt dieselben Dateien wie in src/content/. Texte dürfen danach
    direkt in src/content/ korrigiert werden (z. B. WP-047, WP-048); 08-seiten.yaml bleibt Planungsstand.
    Der Test schreibt deshalb nie in den echten Inhaltsordner."""
    ziel = tmp_path / "content"
    anzahlen = import_p8.importiere(RESEARCH_YAML, ziel)
    assert anzahlen == {
        "behauptungen": 19,
        "quellen": 60,
        "bereiche": 10,
        "grafiken": 16,
        "glossar": 30,
        "seiten": 5,
    }
    assert set(snapshot(ziel)) == set(snapshot(CONTENT_DIR))


def test_import_in_leeren_zielordner_und_zweiter_lauf(tmp_path: Path) -> None:
    ziel = tmp_path / "content"
    import_p8.importiere(RESEARCH_YAML, ziel)
    erster = snapshot(ziel)
    import_p8.importiere(RESEARCH_YAML, ziel)
    zweiter = snapshot(ziel)
    assert erster == zweiter


def test_wortzahlen_stimmen_mit_kap_8_2_ueberein() -> None:
    p8 = yaml.safe_load(RESEARCH_YAML.read_text(encoding="utf-8"))
    erwartet = {s["id"]: s["gesamt"] for s in p8["linter_bericht"]["seiten"]}
    assert len(erwartet) == 19

    for md_datei in sorted((CONTENT_DIR / "behauptungen").glob("*.md")):
        fm, body, _ = frontmatter_trennen(md_datei.read_text(encoding="utf-8"))
        h2 = abschnitte(body)
        summe = (
            p8_woerter(fm["titel_h1"])
            + p8_woerter(fm["haeufige_behauptung"])
            + p8_woerter(fm["kurzantwort"])
            + p8_woerter(h2["Was daran stimmt"][0])
            + p8_woerter(h2["Wo der Fehlschluss liegt"][0])
            + p8_woerter(h2["Was wir sicher wissen – und was unsicher bleibt"][0])
            + p8_woerter(h2["Was man hier leicht falsch versteht"][0])
            + p8_woerter(h2["Häufige Nachfragen"][0])
            + p8_woerter(fm["fakten_fazit"])
        )
        # Nach dem Import werden Texte direkt in src/content/ korrigiert (A-P10-05, WP-047): ± 5 % wie WP-048.
        assert abs(summe - erwartet[fm["id"]]) <= 0.05 * erwartet[fm["id"]], f"{fm['id']}: {summe} vs {erwartet[fm['id']]}"


def test_textlint_ohne_fehler_auf_allen_19_behauptungen() -> None:
    assert textlint.main([str(CONTENT_DIR / "behauptungen")]) == 0
