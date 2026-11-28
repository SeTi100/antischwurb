from pathlib import Path

import yaml

from tools import textlint
from tools.textlint import lesbarkeit, pruefe_datei, saetze, silben

REGELN = yaml.safe_load(Path("rules/05-kommunikation.yaml").read_text(encoding="utf-8"))


def schreibe(tmp_path: Path, name: str, inhalt: str, widerlegung: bool = False) -> Path:
    ordner = tmp_path / ("src/content/behauptungen" if widerlegung else "src/content/seiten")
    ordner.mkdir(parents=True, exist_ok=True)
    datei = ordner / name
    datei.write_text(inhalt, encoding="utf-8")
    return datei


def stufen(befunde, stufe):
    return [b.text for b in befunde if b.stufe == stufe]


def test_gesperrtes_wort_ist_fehler(tmp_path):
    d = schreibe(tmp_path, "a.md", "Das sagen nur Schwurbler. Das stimmt nicht.\n")
    fehler = stufen(pruefe_datei(d, REGELN), "error")
    assert any("Schwurbler" in f for f in fehler)


def test_gesperrtes_wort_mit_endung_und_im_frontmatter(tmp_path):
    d = schreibe(tmp_path, "a.md", "---\ntitel: Was Klimaleugnern entgeht\n---\nKurzer Text.\n")
    fehler = stufen(pruefe_datei(d, REGELN), "error")
    assert any("Klimaleugnern" in f and "Frontmatter" in f for f in fehler)


def test_mehrwort_sperre_mit_variablem_leerzeichen(tmp_path):
    d = schreibe(tmp_path, "a.md", "Das ist 100% bewiesen.\n")
    assert stufen(pruefe_datei(d, REGELN), "error")


def test_kein_fehlalarm_bei_idiotikon(tmp_path):
    # "Idiot" ist gesperrt, das Schweizerische Idiotikon (Wörterbuch) nicht.
    d = schreibe(tmp_path, "a.md", "Das Wort steht im Schweizerischen Idiotikon.\n")
    assert not stufen(pruefe_datei(d, REGELN), "error")
    d2 = schreibe(tmp_path, "b.md", "Das sind Idioten.\n")
    assert stufen(pruefe_datei(d2, REGELN), "error")


def test_pruefwort_ist_nur_warnung(tmp_path):
    d = schreibe(tmp_path, "a.md", "Das ist vielleicht so. Es ist innert zwei Jahren passiert.\n")
    befunde = pruefe_datei(d, REGELN)
    assert not stufen(befunde, "error")
    warnungen = stufen(befunde, "warning")
    assert any("vielleicht" in w for w in warnungen)
    assert any("innert" in w for w in warnungen)


def test_code_und_cite_ids_werden_ignoriert(tmp_path):
    d = schreibe(tmp_path, "a.md", 'Der Wert ist [1,2 °C]{cite="katastrophe-db#x"} hoch.\n\n```\nSchwurbler\n```\n')
    befunde = pruefe_datei(d, REGELN)
    assert not stufen(befunde, "error")
    assert not any("Katastrophe" in w for w in stufen(befunde, "warning"))


def test_langer_satz_warnung(tmp_path):
    satz = " ".join(["Wort"] * 30) + "."
    d = schreibe(tmp_path, "a.md", satz + "\n")
    assert any("30 Wörtern" in w for w in stufen(pruefe_datei(d, REGELN), "warning"))


def test_saetze_trennt_nicht_bei_abkuerzung():
    assert len(saetze("Das gilt z. B. für Bern. Und für Basel.")) == 2


def test_silben():
    assert silben("Klima") == 2
    assert silben("Temperatur") == 4
    assert silben("Haus") == 1


def test_flesch_amstad_einfacher_text_ist_hoch():
    werte = lesbarkeit("Die Erde wird warm. Das Eis schmilzt. Der Wald brennt öfter.")
    assert werte["flesch_amstad"] > 60


def test_widerlegung_ohne_pflichtabschnitte_ist_fehler(tmp_path):
    d = schreibe(tmp_path, "x.md", "---\ntitel_h1: Die Erde erwärmt sich schneller als früher\n---\nText.\n",
                 widerlegung=True)
    fehler = stufen(pruefe_datei(d, REGELN), "error")
    assert any("Pflichtabschnitt 2" in f for f in fehler)
    assert any("Was daran stimmt" in f for f in fehler)
    assert not any("Pflichtabschnitt 1 " in f for f in fehler)


def test_vollstaendige_widerlegung_hat_keine_fehler():
    d = Path("tests/fixtures/behauptungen/beispiel.md")
    befunde = pruefe_datei(d, REGELN)
    assert stufen(befunde, "error") == []


def test_main_exitcode(tmp_path, monkeypatch):
    monkeypatch.chdir(Path(__file__).parent.parent)
    gut = schreibe(tmp_path, "gut.md", "Die Erde wird warm.\n")
    schlecht = schreibe(tmp_path, "schlecht.md", "Querdenker irren.\n")
    assert textlint.main([str(gut)]) == 0
    assert textlint.main([str(schlecht)]) == 1


def test_genderzeichen_sind_fehler(tmp_path):
    for wort in ["Leser:innen", "Leser*innen", "Leser_innen", "Leser/-innen", "LeserInnen", "Forscher:in"]:
        d = schreibe(tmp_path, "g.md", f"Das wissen viele {wort} schon.\n")
        fehler = stufen(pruefe_datei(d, REGELN), "error")
        assert any("Genderzeichen" in f for f in fehler), wort


def test_neutrale_formen_und_normale_woerter_ok(tmp_path):
    d = schreibe(tmp_path, "n.md", "Forschende und Lesende messen innen und aussen. Die Leserinnen und Leser auf LinkedIn.\n")
    assert not stufen(pruefe_datei(d, REGELN), "error")


def test_genderzeichen_im_frontmatter(tmp_path):
    d = schreibe(tmp_path, "f.md", "---\ntitel: Für Skeptiker:innen\n---\nText.\n")
    assert any("Genderzeichen" in f for f in stufen(pruefe_datei(d, REGELN), "error"))


def test_ch_rechtschreibung_warnt(tmp_path):
    d = schreibe(tmp_path, "c.md", "Das ist ein großer „Fehler“. Das ist gross und «richtig».\n")
    befunde = pruefe_datei(d, REGELN)
    assert not stufen(befunde, "error")
    w = stufen(befunde, "warning")
    assert any("großer" in x for x in w)
    assert sum("Anführungszeichen" in x for x in w) == 2
    assert not any("gross" in x and "ß" not in x for x in w)
