"""L-04: Live-Check der veröffentlichten Seite (research/12-launch-plan.md, Gate G9, G11, G12).

Prüft die Live-Adresse und gibt bei jedem Befund exit 1 zurück. Der Workflow
live-check.yml legt dann ein Issue mit Label «betrieb» an (E-041).

Geprüft wird:
1. Startseite, /inhalte.json und bis zu 3 interne Links der Startseite antworten mit 200.
2. Die Header aus public/_headers für «/*» stehen mit gleichem Wert auf der Startseite,
   «/_astro/*» auf einer CSS-Datei der Startseite.
3. Die Startseite verweist per canonical auf die Live-Adresse (site in astro.config.mjs, G12).
4. /themen/methoden-datenarten/ leitet per 301 auf /methodik/ um.
5. /data/status.json ist nicht älter als MAX_ALTER_TAGE. Solange es im Repo noch keine
   data/status.json gibt (vor dem ersten Datenlauf), wird dieser Punkt übersprungen.

Nur Standardbibliothek, keine Daten an Dritte: Es gehen nur GET-Anfragen an die eigene Seite.

Aufruf: python -m tools.live_check [--basis-url URL] [--bericht datei.md]
"""
from __future__ import annotations

import argparse
import json
import random
import re
import sys
import urllib.error
import urllib.request
from dataclasses import dataclass, field
from datetime import datetime, timezone
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin, urlparse

BASIS_URL = "https://antischwurb.seti100m.workers.dev"
HEADERS_DATEI = Path("public/_headers")
STATUS_DATEI = Path("data/status.json")
# update-data.yml committet status.json spätestens alle 45 Tage (Heartbeat), Lauf wöchentlich:
# 45 + 7 Tage Reserve. Strenger (z. B. 35 Tage) gäbe Fehlalarme bei Wochen ohne neue Daten.
MAX_ALTER_TAGE = 52
STICHPROBEN = 3
TIMEOUT_S = 20
USER_AGENT = "antischwurb-live-check (GitHub Actions)"


@dataclass
class Antwort:
    status: int
    headers: dict[str, str]
    text: str
    location: str | None = None


@dataclass
class Ergebnis:
    fehler: list[str] = field(default_factory=list)
    ok: list[str] = field(default_factory=list)
    hinweise: list[str] = field(default_factory=list)

    def pruefe(self, bedingung: bool, gut: str, schlecht: str) -> bool:
        (self.ok if bedingung else self.fehler).append(gut if bedingung else schlecht)
        return bedingung


class _OhneWeiterleitung(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *args, **kwargs):  # noqa: D401 - urllib-Schnittstelle
        return None


_OPENER = urllib.request.build_opener(_OhneWeiterleitung)


def abrufen(url: str) -> Antwort:
    """GET ohne Weiterleitungen; Netzwerkfehler werden als Status 0 gemeldet."""
    anfrage = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    try:
        with _OPENER.open(anfrage, timeout=TIMEOUT_S) as r:
            koerper = r.read(2_000_000).decode("utf-8", "replace")
            return Antwort(r.status, {k.lower(): v for k, v in r.headers.items()}, koerper)
    except urllib.error.HTTPError as e:
        kopf = {k.lower(): v for k, v in e.headers.items()}
        return Antwort(e.code, kopf, "", kopf.get("location"))
    except (urllib.error.URLError, TimeoutError, OSError) as e:
        return Antwort(0, {}, str(getattr(e, "reason", e)))


def header_regeln(text: str) -> dict[str, dict[str, str]]:
    """Liest public/_headers: {Muster: {header-name: wert}} (Namen klein geschrieben)."""
    regeln: dict[str, dict[str, str]] = {}
    aktuell: dict[str, str] | None = None
    for zeile in text.splitlines():
        if not zeile.strip() or zeile.lstrip().startswith("#"):
            continue
        if not zeile[0].isspace():
            aktuell = regeln.setdefault(zeile.strip(), {})
        elif aktuell is not None and ":" in zeile:
            name, wert = zeile.strip().split(":", 1)
            aktuell[name.strip().lower()] = wert.strip()
    return regeln


class _Links(HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self.hrefs: list[str] = []
        self.css: list[str] = []
        self.canonical: str | None = None

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "a" and a.get("href"):
            self.hrefs.append(a["href"])
        if tag == "link" and a.get("href"):
            rel = (a.get("rel") or "").split()
            if "stylesheet" in rel:
                self.css.append(a["href"])
            if "canonical" in rel:
                self.canonical = a["href"]


def interne_links(html: str, basis: str) -> list[str]:
    p = _Links()
    p.feed(html)
    host = urlparse(basis).netloc
    pfade = set()
    for href in p.hrefs:
        url = urljoin(basis + "/", href)
        teile = urlparse(url)
        if teile.netloc == host and teile.path not in ("", "/"):
            pfade.add(teile.path)
    return sorted(pfade)


def header_pruefen(erg: Ergebnis, url: str, antwort: Antwort, erwartet: dict[str, str]) -> None:
    for name, wert in erwartet.items():
        ist = antwort.headers.get(name)
        erg.pruefe(
            ist == wert,
            f"{url}: Header {name} vorhanden",
            f"{url}: Header {name} ist «{ist}», erwartet «{wert}»",
        )


def status_alter_tage(text: str, jetzt: datetime) -> float:
    zeit = json.loads(text)["letzter_abruf"]
    stand = datetime.strptime(zeit, "%Y-%m-%dT%H:%M:%SZ").replace(tzinfo=timezone.utc)
    return (jetzt - stand).total_seconds() / 86400


def pruefen(
    basis: str,
    holen=abrufen,
    headers_text: str | None = None,
    status_im_repo: bool | None = None,
    jetzt: datetime | None = None,
    zufall: random.Random | None = None,
    kanonisch: str = BASIS_URL,
) -> Ergebnis:
    basis = basis.rstrip("/")
    erg = Ergebnis()
    regeln = header_regeln(headers_text if headers_text is not None else HEADERS_DATEI.read_text(encoding="utf-8"))
    status_im_repo = STATUS_DATEI.exists() if status_im_repo is None else status_im_repo
    jetzt = jetzt or datetime.now(timezone.utc)
    zufall = zufall or random.Random()

    # 1. Startseite
    start = holen(basis + "/")
    grund = f"nicht erreichbar ({start.text[:120]})" if start.status == 0 else f"{start.status}"
    if not erg.pruefe(start.status == 200, f"{basis}/ antwortet 200", f"{basis}/ antwortet {grund}"):
        return erg  # ohne Startseite sind die übrigen Prüfungen sinnlos

    # 2. Header der Startseite
    header_pruefen(erg, basis + "/", start, regeln.get("/*", {}))

    # 3. canonical
    links = _Links()
    links.feed(start.text)
    erg.pruefe(
        (links.canonical or "").rstrip("/") == kanonisch.rstrip("/"),
        "canonical zeigt auf die Live-Adresse",
        f"canonical ist «{links.canonical}», erwartet «{kanonisch.rstrip('/')}/»",
    )

    # 4. Stichproben
    kandidaten = interne_links(start.text, basis)
    stichproben = ["/inhalte.json"] + zufall.sample(kandidaten, min(STICHPROBEN, len(kandidaten)))
    for pfad in stichproben:
        a = holen(basis + pfad)
        erg.pruefe(a.status == 200, f"{pfad} antwortet 200", f"{pfad} antwortet {a.status or 'nicht'}")
    if len(kandidaten) < STICHPROBEN:
        erg.hinweise.append(f"Startseite hat erst {len(kandidaten)} interne Link(s); Stichproben entsprechend weniger.")

    # 5. Cache-Header auf einer Asset-Datei
    css = [c for c in links.css if urlparse(urljoin(basis + "/", c)).path.startswith("/_astro/")]
    if css:
        url = urljoin(basis + "/", css[0])
        a = holen(url)
        if erg.pruefe(a.status == 200, f"{urlparse(url).path} antwortet 200", f"{urlparse(url).path} antwortet {a.status}"):
            header_pruefen(erg, urlparse(url).path, a, regeln.get("/_astro/*", {}))
    else:
        erg.hinweise.append("Keine CSS-Datei unter /_astro/ auf der Startseite gefunden.")

    # 6. Weiterleitung
    a = holen(basis + "/themen/methoden-datenarten/")
    ziel = urlparse(urljoin(basis + "/", a.location or "")).path if a.location else None
    erg.pruefe(
        a.status == 301 and ziel == "/methodik/",
        "/themen/methoden-datenarten/ leitet 301 auf /methodik/",
        f"/themen/methoden-datenarten/ antwortet {a.status} nach «{a.location}», erwartet 301 nach /methodik/",
    )

    # 7. Aktualität
    a = holen(basis + "/data/status.json")
    if a.status == 200:
        try:
            alter = status_alter_tage(a.text, jetzt)
            erg.pruefe(
                alter <= MAX_ALTER_TAGE,
                f"/data/status.json ist {alter:.0f} Tage alt",
                f"/data/status.json ist {alter:.0f} Tage alt (Grenze {MAX_ALTER_TAGE} Tage)",
            )
        except (ValueError, KeyError) as e:
            erg.fehler.append(f"/data/status.json ist nicht lesbar: {e}")
    elif status_im_repo:
        erg.fehler.append(f"/data/status.json antwortet {a.status}, obwohl data/status.json im Repo liegt")
    else:
        erg.hinweise.append("Noch keine data/status.json im Repo (kein Datenlauf mit Commit): Aktualität übersprungen.")

    return erg


def bericht(basis: str, erg: Ergebnis) -> str:
    zeilen = [f"Live-Check gegen {basis}/: **{len(erg.fehler)} Befund(e)**, {len(erg.ok)} Prüfungen ok.", ""]
    if erg.fehler:
        zeilen += ["### Befunde", *[f"- {f}" for f in erg.fehler], ""]
    if erg.hinweise:
        zeilen += ["### Hinweise", *[f"- {h}" for h in erg.hinweise], ""]
    zeilen += ["<details><summary>Bestandene Prüfungen</summary>", "", *[f"- {o}" for o in erg.ok], "", "</details>"]
    return "\n".join(zeilen) + "\n"


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("--basis-url", default=BASIS_URL)
    parser.add_argument("--bericht", type=Path, help="Markdown-Bericht in diese Datei schreiben")
    args = parser.parse_args(argv)
    if not re.match(r"^https?://", args.basis_url):
        parser.error("--basis-url braucht http:// oder https://")

    erg = pruefen(args.basis_url)
    text = bericht(args.basis_url.rstrip("/"), erg)
    print(text)
    if args.bericht:
        args.bericht.write_text(text, encoding="utf-8")
    return 1 if erg.fehler else 0


if __name__ == "__main__":
    sys.exit(main())
