"""Schritt 1: Rohdaten laden nach data/raw/.

Platzhalter: Noch keine Quelle festgelegt. Sobald die Recherche Quellen liefert,
hier pro Quelle URL laden und unverändert nach data/raw/ speichern.
"""
from pathlib import Path

RAW = Path("data/raw")


def main() -> None:
    RAW.mkdir(parents=True, exist_ok=True)
    print("fetch: noch keine Quelle konfiguriert, nichts geladen.")


if __name__ == "__main__":
    main()
