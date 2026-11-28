"""WP-001: Recherche-Dateien im Repo (E-036)."""
from pathlib import Path

import pytest
import yaml

RESEARCH = Path("research")
YAML_DATEIEN = sorted(RESEARCH.glob("*.yaml"))


def test_research_vorhanden() -> None:
    assert (RESEARCH / "README.md").is_file()
    assert (RESEARCH / "00-entscheidungen.md").is_file()
    assert (RESEARCH / "10-backlog.yaml").is_file()
    assert len(YAML_DATEIEN) == 7


@pytest.mark.parametrize("datei", YAML_DATEIEN, ids=lambda p: p.name)
def test_yaml_laedt(datei: Path) -> None:
    daten = yaml.safe_load(datei.read_text(encoding="utf-8"))
    assert daten, f"{datei} ist leer"


def test_linter_prueft_research_nicht() -> None:
    from tools.textlint import dateien_finden

    dateien = dateien_finden([])
    assert not any(RESEARCH in d.parents for d in dateien)
