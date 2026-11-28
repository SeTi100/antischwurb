"""Schritt 2: Rohdaten aus data/raw/ in saubere CSVs unter data/processed/ umwandeln.

Platzhalter: Ohne Rohdaten wird nichts erzeugt.
"""
from pathlib import Path

RAW = Path("data/raw")
PROCESSED = Path("data/processed")


def main() -> None:
    PROCESSED.mkdir(parents=True, exist_ok=True)
    raw_files = sorted(RAW.glob("*")) if RAW.exists() else []
    if not raw_files:
        print("process: keine Rohdaten, nichts zu tun.")
        return
    # Hier später pro Quelle mit pandas einlesen, bereinigen, nach PROCESSED schreiben.
    print(f"process: {len(raw_files)} Rohdatei(en) gefunden, Verarbeitung noch nicht implementiert.")


if __name__ == "__main__":
    main()
