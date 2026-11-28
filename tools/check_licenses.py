"""Lizenz-Guard für Daten-Spiegelungen, 10-MB-Limit und NC-Hinweise (WP-008).

Prüft Regeln aus E-010, E-020, E-021, A-P8-06 und research/07-recht.md:
  1. In data/raw/mirrored/<id>/ liegen ausschliesslich Datensätze mit mirror_erlaubt == "ja"
     und ephemeral_filter == False (insb. keine der 16 Fallback-IDs).
  2. Keine Datei in data/raw/mirrored/ darf grösser als 10 MiB (10 * 1024 * 1024 Bytes) sein.
  3. A-P8-06: berkeley-earth-hr und silso-sunspot-v2 dürfen im MVP nicht als Grafik-Serie
     (oder p3_ids) in src/content/grafiken/*.yaml verwendet werden.
  4. E-021: Jede in einer Grafik genutzte NC-/NonCommercial-Quelle muss (a) ein nicht-leeres
     nc_hinweis in der Grafik-YAML besitzen UND (b) in CONTENT-LICENSE.md gelistet sein.

Aufruf: python -m tools.check_licenses [--root .]
"""
from __future__ import annotations

import argparse
import re
from pathlib import Path

import yaml

MAX_MIRROR_BYTES = 10 * 1024 * 1024
NC_LIZENZ_MUSTER = ("by-nc", "non-commercial", "noncommercial", "nc-sa", "nc-nd", "nicht-kommerzielle")
VERBOTEN_ALS_GRAFIK_MVP = {"berkeley-earth-hr", "silso-sunspot-v2"}


def lade_recht_matrix(recht_pfad: Path) -> dict[str, dict]:
    """Extrahiert die 78-Datensätze-Matrix aus dem YAML-Block in research/07-recht.md."""
    if not recht_pfad.is_file():
        return {}
    roh = recht_pfad.read_text(encoding="utf-8")
    bloecke = re.findall(r"```yaml\s*\n(.*?)\n```", roh, flags=re.S)
    if not bloecke:
        return {}
    daten = yaml.safe_load(bloecke[-1]) or {}
    eintraege = (daten.get("datensaetze_lizenzentscheidung") or {}).get("eintraege") or []
    return {e["id"]: e for e in eintraege if isinstance(e, dict) and "id" in e}


def lade_quellen(quellen_dir: Path) -> dict[str, dict]:
    if not quellen_dir.is_dir():
        return {}
    aus: dict[str, dict] = {}
    for p in sorted(quellen_dir.glob("*.yaml")):
        d = yaml.safe_load(p.read_text(encoding="utf-8"))
        if isinstance(d, dict) and "id" in d:
            aus[d["id"]] = d
    return aus


def lade_content_license_ausnahmen(pfad: Path) -> set[str]:
    """Liest alle Datensatz-IDs aus der Ausnahmen-Tabelle von CONTENT-LICENSE.md."""
    if not pfad.is_file():
        return set()
    roh = pfad.read_text(encoding="utf-8")
    treffer = re.search(r"##\s+Ausnahmen von CC BY 4\.0(.*?)(?:\n##\s+|\Z)", roh, flags=re.S)
    bereich = treffer.group(1) if treffer else roh
    return set(re.findall(r"^\|\s*`([a-z0-9-]+)`\s*\|", bereich, flags=re.M))


def ist_nc_quelle(qid: str, quelle: dict | None, recht: dict | None) -> bool:
    if quelle and quelle.get("nc_ausnahme") is True:
        return True
    for eintrag in (quelle, recht):
        if eintrag:
            liz = str(eintrag.get("lizenz", "")).lower()
            if any(m in liz for m in NC_LIZENZ_MUSTER):
                return True
    return False


def grafik_datensatz_ids(grafik: dict) -> set[str]:
    """Alle Datensatz-IDs einer Grafik (Serien, Panels, DACH-Varianten, Ansichten, p3_ids)."""
    ids: set[str] = set()
    for p3 in grafik.get("p3_ids") or []:
        if isinstance(p3, str):
            ids.add(p3)
    for serie in grafik.get("datensaetze") or []:
        if isinstance(serie, dict) and "id" in serie:
            ids.add(serie["id"])
    for panel in grafik.get("panels") or []:
        if isinstance(panel, dict):
            for serie in panel.get("datensaetze") or []:
                if isinstance(serie, dict) and "id" in serie:
                    ids.add(serie["id"])
    for var in (grafik.get("dach_varianten") or {}).values():
        if isinstance(var, dict):
            for serie in var.get("datensaetze") or []:
                if isinstance(serie, dict) and "id" in serie:
                    ids.add(serie["id"])
    for ansicht in grafik.get("ansichten") or []:
        if isinstance(ansicht, dict):
            for did in ansicht.get("datensaetze") or []:
                if isinstance(did, str):
                    ids.add(did)
    return ids


def pruefe_repo(root: Path = Path(".")) -> list[str]:
    """Prüft Lizenzen, Fallback-Sperre, 10-MB-Limit und NC-Hinweise. Gibt Befund-Texte zurück."""
    befunde: list[str] = []
    recht_matrix = lade_recht_matrix(root / "research/07-recht.md")
    quellen = lade_quellen(root / "src/content/quellen")
    nc_ausnahmen_md = lade_content_license_ausnahmen(root / "CONTENT-LICENSE.md")

    # 1. Quellen-Metadaten gegen 07-recht.md-Matrix abgleichen
    for qid, q in sorted(quellen.items()):
        if qid in recht_matrix:
            r_mirror = str(recht_matrix[qid].get("mirror_erlaubt", "")).lower()
            q_mirror = str(q.get("mirror_erlaubt", "")).lower()
            if r_mirror != q_mirror:
                befunde.append(
                    f"src/content/quellen/{qid}.yaml: mirror_erlaubt='{q_mirror}' "
                    f"widerspricht 07-recht.md ('{r_mirror}')"
                )

    # 2. data/raw/mirrored/ prüfen (keine Fallback/Ephemeral-Dateien, keine Datei > 10 MB)
    mirrored_dir = root / "data/raw/mirrored"
    if mirrored_dir.is_dir():
        for eintrag in sorted(mirrored_dir.iterdir()):
            if eintrag.name in {".gitkeep", "LICENSES.md"}:
                continue
            if eintrag.is_file():
                befunde.append(
                    f"data/raw/mirrored/{eintrag.name}: lose Datei ausserhalb eines <datensatz-id>/-Ordners"
                )
                continue
            did = eintrag.name
            q = quellen.get(did)
            r = recht_matrix.get(did)
            if q is None and r is None:
                befunde.append(
                    f"data/raw/mirrored/{did}/: unbekannter Datensatz (weder in 07-recht.md noch src/content/quellen/)"
                )
            else:
                erlaubt = str((r or q).get("mirror_erlaubt", "")).lower()
                if erlaubt != "ja":
                    befunde.append(
                        f"data/raw/mirrored/{did}/: Fallback-Datensatz (mirror_erlaubt='{erlaubt}') "
                        f"darf keine Rohdaten im Repo speichern (E-010)"
                    )
                if q and q.get("ephemeral_filter") is True:
                    befunde.append(
                        f"data/raw/mirrored/{did}/: ephemer gefilterter Datensatz (> 10 MB, E-020) "
                        f"darf keine Rohdaten im Repo speichern"
                    )
            for datei in sorted(eintrag.rglob("*")):
                if datei.is_file() and datei.stat().st_size > MAX_MIRROR_BYTES:
                    mb = datei.stat().st_size / (1024 * 1024)
                    befunde.append(
                        f"{datei.relative_to(root).as_posix()}: {mb:.2f} MiB überschreitet 10-MiB-Limit (E-020)"
                    )

    # 3. Grafiken gegen A-P8-06 und E-021 prüfen
    grafiken_dir = root / "src/content/grafiken"
    if grafiken_dir.is_dir():
        for gp in sorted(grafiken_dir.glob("*.yaml")):
            grafik = yaml.safe_load(gp.read_text(encoding="utf-8")) or {}
            gid = grafik.get("id", gp.stem)
            dids = grafik_datensatz_ids(grafik)
            for did in sorted(dids):
                if did in VERBOTEN_ALS_GRAFIK_MVP:
                    befunde.append(
                        f"src/content/grafiken/{gp.name} ({gid}): '{did}' ist im MVP nicht als Grafik-Serie erlaubt (A-P8-06)"
                    )
                q = quellen.get(did)
                r = recht_matrix.get(did)
                if ist_nc_quelle(did, q, r):
                    hinweis = grafik.get("nc_hinweis")
                    if not isinstance(hinweis, str) or not hinweis.strip():
                        befunde.append(
                            f"src/content/grafiken/{gp.name} ({gid}): NC-Quelle '{did}' erfordert nicht-leeres nc_hinweis (E-021)"
                        )
                    if did not in nc_ausnahmen_md:
                        befunde.append(
                            f"CONTENT-LICENSE.md: NC-Quelle '{did}' aus Grafik '{gid}' fehlt in den CC-BY-4.0-Ausnahmen (E-021)"
                        )

    return befunde


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Prüft Lizenz-Fallbacks, 10-MB-Limit und NC-Hinweise.")
    parser.add_argument("--root", type=Path, default=Path("."))
    args = parser.parse_args(argv)
    befunde = pruefe_repo(args.root)
    if befunde:
        for b in befunde:
            print(f"FEHLER {b}")
        print(f"check_licenses: {len(befunde)} Fehler")
        return 1
    print("check_licenses: OK (0 Befunde)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
