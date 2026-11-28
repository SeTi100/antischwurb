"""Schritt 3: Geprüfte Daten sicherstellen. Exit-Code != 0 bricht den Workflow ab,
dann wird nichts committet und ein Fehler-Issue angelegt.

Regeln (erweiterbar): jede CSV in data/processed/ ist lesbar, nicht leer,
hat keine doppelten Spaltennamen und keine komplett leeren Spalten.
"""
import sys
from pathlib import Path

import pandas as pd

PROCESSED = Path("data/processed")


def check_csv(path: Path) -> list[str]:
    errors: list[str] = []
    try:
        df = pd.read_csv(path)
    except Exception as exc:  # noqa: BLE001
        return [f"{path}: nicht lesbar ({exc})"]
    if df.empty:
        errors.append(f"{path}: keine Datenzeilen")
    dupes = [c for c in df.columns if str(c).endswith(".1")]
    if dupes:
        errors.append(f"{path}: doppelte Spaltennamen {dupes}")
    empty_cols = [c for c in df.columns if df[c].isna().all()]
    if empty_cols:
        errors.append(f"{path}: komplett leere Spalten {empty_cols}")
    return errors


def main() -> int:
    files = sorted(PROCESSED.glob("*.csv"))
    errors = [e for f in files for e in check_csv(f)]
    if errors:
        print("validate: FEHLER")
        for e in errors:
            print(f"  - {e}")
        return 1
    print(f"validate: OK ({len(files)} Datei(en) geprüft)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
