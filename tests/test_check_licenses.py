"""Tests für WP-008: tools/check_licenses.py."""
from __future__ import annotations

from pathlib import Path

import yaml

from tools import check_licenses


def schreibe_basis_repo(root: Path, mit_content_ausnahme: bool = True) -> None:
    (root / "research").mkdir(parents=True, exist_ok=True)
    recht_md = """# Recht

```yaml
datensaetze_lizenzentscheidung:
  eintraege:
    - id: nasa-gistemp-v4
      lizenz: US Public Domain
      mirror_erlaubt: ja
    - id: glamos-massbalance
      lizenz: Scientific and non-commercial use only
      mirror_erlaubt: fallback
    - id: berkeley-earth-hr
      lizenz: CC-BY-NC 4.0
      mirror_erlaubt: fallback
    - id: wgms-fog-2026
      lizenz: CC-BY-4.0
      mirror_erlaubt: ja
```
"""
    (root / "research/07-recht.md").write_text(recht_md, encoding="utf-8")

    quellen_dir = root / "src/content/quellen"
    quellen_dir.mkdir(parents=True, exist_ok=True)
    for q in (
        {"id": "nasa-gistemp-v4", "mirror_erlaubt": "ja", "nc_ausnahme": False, "ephemeral_filter": False, "lizenz": "US Public Domain"},
        {"id": "glamos-massbalance", "mirror_erlaubt": "fallback", "nc_ausnahme": True, "ephemeral_filter": False, "lizenz": "Scientific and non-commercial use only"},
        {"id": "berkeley-earth-hr", "mirror_erlaubt": "fallback", "nc_ausnahme": True, "ephemeral_filter": False, "lizenz": "CC-BY-NC 4.0"},
        {"id": "wgms-fog-2026", "mirror_erlaubt": "ja", "nc_ausnahme": False, "ephemeral_filter": True, "lizenz": "CC-BY-4.0"},
    ):
        (quellen_dir / f"{q['id']}.yaml").write_text(yaml.safe_dump(q), encoding="utf-8")

    (root / "src/content/grafiken").mkdir(parents=True, exist_ok=True)
    (root / "data/raw/mirrored").mkdir(parents=True, exist_ok=True)

    ausnahmen = "| `glamos-massbalance` | nur wissenschaftliche, nicht-kommerzielle Nutzung |\n" if mit_content_ausnahme else ""
    (root / "CONTENT-LICENSE.md").write_text(
        "# Lizenz\n\n## Ausnahmen von CC BY 4.0\n\n| Datensatz-ID | Lizenz |\n| :--- | :--- |\n" + ausnahmen,
        encoding="utf-8",
    )


def test_aktuelles_repo_hat_null_befunde() -> None:
    assert check_licenses.pruefe_repo(Path(".")) == []
    assert check_licenses.main(["--root", "."]) == 0


def test_fallback_datei_in_mirrored_bricht_ab(tmp_path: Path) -> None:
    schreibe_basis_repo(tmp_path)
    ziel = tmp_path / "data/raw/mirrored/glamos-massbalance/test.csv"
    ziel.parent.mkdir(parents=True, exist_ok=True)
    ziel.write_text("jahr,masse\n2025,-1.2\n", encoding="utf-8")

    assert check_licenses.main(["--root", str(tmp_path)]) == 1


def test_ueber_10mb_datei_in_mirrored_bricht_ab(tmp_path: Path) -> None:
    schreibe_basis_repo(tmp_path)
    big = tmp_path / "data/raw/mirrored/nasa-gistemp-v4/big.csv"
    big.parent.mkdir(parents=True, exist_ok=True)
    big.write_bytes(b"x" * (11 * 1024 * 1024))

    assert check_licenses.main(["--root", str(tmp_path)]) == 1


def test_ephemeral_datensatz_in_mirrored_bricht_ab(tmp_path: Path) -> None:
    schreibe_basis_repo(tmp_path)
    f = tmp_path / "data/raw/mirrored/wgms-fog-2026/small.csv"
    f.parent.mkdir(parents=True, exist_ok=True)
    f.write_text("ok\n", encoding="utf-8")

    assert check_licenses.main(["--root", str(tmp_path)]) == 1


def test_berkeley_earth_als_grafik_serie_bricht_ab(tmp_path: Path) -> None:
    schreibe_basis_repo(tmp_path)
    g = {
        "id": "test-grafik",
        "p3_ids": ["berkeley-earth-hr"],
        "datensaetze": [{"id": "berkeley-earth-hr"}],
        "nc_hinweis": "Nicht-kommerziell",
    }
    (tmp_path / "src/content/grafiken/test-grafik.yaml").write_text(yaml.safe_dump(g), encoding="utf-8")

    assert check_licenses.main(["--root", str(tmp_path)]) == 1


def test_nc_quelle_in_grafik_erfordert_hinweis_und_content_license(tmp_path: Path) -> None:
    schreibe_basis_repo(tmp_path, mit_content_ausnahme=True)
    g = {
        "id": "gletscher",
        "p3_ids": ["glamos-massbalance"],
        "datensaetze": [{"id": "glamos-massbalance"}],
        "nc_hinweis": None,
    }
    gp = tmp_path / "src/content/grafiken/gletscher.yaml"
    gp.write_text(yaml.safe_dump(g), encoding="utf-8")
    assert check_licenses.main(["--root", str(tmp_path)]) == 1  # nc_hinweis fehlt

    g["nc_hinweis"] = "Daten nur nicht-kommerziell (GLAMOS)"
    gp.write_text(yaml.safe_dump(g), encoding="utf-8")
    assert check_licenses.main(["--root", str(tmp_path)]) == 0  # Hinweis + CONTENT-LICENSE.md vorhanden

    schreibe_basis_repo(tmp_path, mit_content_ausnahme=False)
    gp.write_text(yaml.safe_dump(g), encoding="utf-8")
    assert check_licenses.main(["--root", str(tmp_path)]) == 1  # Eintrag in CONTENT-LICENSE.md fehlt
