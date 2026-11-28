"""Schreibt data/status.json mit dem Zeitpunkt des letzten Abruflaufs.

Dient zugleich als Heartbeat-Datei: GitHub pausiert geplante Workflows in
öffentlichen Repos nach 60 Tagen ohne Repository-Aktivität. Ein Lauf ohne
Commit zählt nicht. update-data.yml committet diese Datei deshalb spätestens
alle 45 Tage, auch wenn sich keine Daten geändert haben (06-technik.md, Kap. 5a).

Später (P8/P10) kommen hier die Aktualitäts-Infos je Quelle dazu.
"""
import json
from datetime import datetime, timezone
from pathlib import Path

STATUS = Path("data/status.json")


def main() -> None:
    daten = {}
    if STATUS.exists():
        try:
            daten = json.loads(STATUS.read_text(encoding="utf-8"))
        except json.JSONDecodeError:
            daten = {}
    daten["letzter_abruf"] = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    STATUS.parent.mkdir(parents=True, exist_ok=True)
    STATUS.write_text(json.dumps(daten, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"status: letzter_abruf = {daten['letzter_abruf']}")


if __name__ == "__main__":
    main()
