"""WP-047: Inhalts-Korrekturen (research/13-plan-pruefung.md I-01, I-02, I-03, I-04, V-05)."""
from __future__ import annotations

import re
from collections import defaultdict
from pathlib import Path

import yaml

from tools import textlint

CONTENT = Path("src/content")
CITE = re.compile(r'\{cite="([^"]+)"\}')


def lade(pfad: Path):
    return yaml.safe_load(pfad.read_text(encoding="utf-8"))


def behauptungen() -> list[dict]:
    return [textlint.frontmatter_trennen(p.read_text(encoding="utf-8"))[0]
            for p in sorted((CONTENT / "behauptungen").glob("*.md"))]


def test_grafik_seiten_entsprechen_der_nutzung():
    """I-01: grafik.seiten == Seiten, die die Grafik als grafik_id/hauptgrafik/zusatzgrafik/grafik zeigen."""
    nutzt: dict[str, set[str]] = defaultdict(set)
    for b in behauptungen():
        for g in [b["hauptgrafik"]["grafik_id"], *b.get("grafik_ids", [])]:
            nutzt[g].add(b["id"])
    for p in (CONTENT / "bereiche").glob("*.yaml"):
        d = lade(p)
        for k in ("hauptgrafik", "zusatzgrafik"):
            if d.get(k):
                nutzt[d[k]].add(d["id"])
    for a in lade(CONTENT / "seiten/methodik.yaml")["abschnitte"]:
        if a.get("grafik"):
            nutzt[a["grafik"]].add("methoden-datenarten")
    nutzt[lade(CONTENT / "seiten/startseite.yaml")["leitgrafik"]["grafik_id"]].add("startseite")

    abweichend = {}
    for p in sorted((CONTENT / "grafiken").glob("*.yaml")):
        g = lade(p)
        if set(g["seiten"]) != nutzt[g["id"]]:
            abweichend[g["id"]] = {"zu_viel": set(g["seiten"]) - nutzt[g["id"]], "fehlt": nutzt[g["id"]] - set(g["seiten"])}
    assert abweichend == {}


def test_dach_umschalter_nur_auf_den_drei_seiten():
    """E-009: dach-temperatur nur im Bereich Regional und auf «dach-erwaermt-sich-kaum»."""
    assert set(lade(CONTENT / "grafiken/dach-temperatur.yaml")["seiten"]) == {
        "regional-dach-klima-gletscher", "dach-erwaermt-sich-kaum"}


def oeffentliche_texte() -> list[tuple[Path, str, str]]:
    listen = textlint.lade_listen()
    aus = []
    for p in textlint.dateien_finden([]):
        roh = p.read_text(encoding="utf-8")
        if p.suffix == ".md":
            fm, body, versatz = textlint.frontmatter_trennen(roh)
            aus += [(p, "body", absatz) for absatz in re.split(r"\n\s*\n", body)]
            roh = "\n".join(roh.split("\n")[1:versatz - 1])
        aus += [(p, k, t) for k, t, _ in textlint.oeffentliche_texte(roh, listen)]
    return aus


def test_keine_versprochenen_seiten_ohne_link():
    """I-02/I-03: kein «Seite zu …» oder «folgt in Phase …» ohne Link auf eine Seite oder /bald/#id."""
    treffer = [(str(p), k, t[:80]) for p, k, t in oeffentliche_texte()
               if re.search(r"Seite zu|folgt in Phase", t) and "](/" not in t]
    assert treffer == []


def test_quellenhinweise_in_einfacher_sprache():
    """I-04: unabhaengigkeit_hinweis höchstens 3 Sätze, keine Grossbuchstaben-Wörter als Betonung."""
    for p in sorted((CONTENT / "quellen").glob("*.yaml")):
        h = lade(p)["unabhaengigkeit_hinweis"]
        if h is None:
            continue
        assert len(textlint.saetze(h)) <= 3, p.name
        assert not re.search(r"\b[A-ZÄÖÜ]{5,}\b(?: [A-ZÄÖÜ]{5,})", h), p.name


def test_dach_textbausteine_im_inhalt():
    """V-05: Die drei Textbausteine des DachSwitchers stehen in dach-temperatur.yaml und belegen ihre textzahl."""
    varianten = lade(CONTENT / "grafiken/dach-temperatur.yaml")["dach_varianten"]
    assert set(varianten) == {"CH", "DE", "AT"}
    for land, v in varianten.items():
        assert CITE.findall(v["text"]) == [v["textzahl"]], land
