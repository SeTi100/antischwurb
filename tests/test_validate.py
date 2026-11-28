from pathlib import Path

from pipeline.validate import check_csv


def test_gueltige_csv(tmp_path: Path) -> None:
    f = tmp_path / "ok.csv"
    f.write_text("jahr,wert\n2020,1.2\n2021,1.3\n")
    assert check_csv(f) == []


def test_leere_csv(tmp_path: Path) -> None:
    f = tmp_path / "leer.csv"
    f.write_text("jahr,wert\n")
    assert any("keine Datenzeilen" in e for e in check_csv(f))


def test_leere_spalte(tmp_path: Path) -> None:
    f = tmp_path / "spalte.csv"
    f.write_text("jahr,wert\n2020,\n2021,\n")
    assert any("leere Spalten" in e for e in check_csv(f))
