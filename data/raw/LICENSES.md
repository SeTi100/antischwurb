# Lizenzen der Rohdaten

Fremde Primärdaten in `data/raw/` stehen **nicht** unter der MIT- oder CC-BY-Lizenz dieses Projekts. Für jeden Datensatz gilt seine Original-Lizenz (E-021).

Regeln (E-010, E-020):
- In `data/raw/mirrored/<id>/` liegen nur Datensätze mit `mirror_erlaubt: ja` und höchstens 10 MB.
- Dateien über 10 MB werden in der CI geladen und gefiltert. Ins Repository kommen nur abgeleitete CSV/JSON, die SHA-256 der Rohdatei und der Link.
- Für Fallback-Datensätze (NC, SA, ND, unklar) liegt hier nur ein Manifest (`data/raw/manifests/<id>.meta.json`), keine Rohdatei.

| Datensatz-ID | Lizenz | Pflichtangaben | Ablage |
| :--- | :--- | :--- | :--- |
| *(wird mit jedem neuen Fetcher ergänzt)* | | | |
