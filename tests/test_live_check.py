"""Tests für L-04: tools/live_check.py (ohne Netz, mit nachgebauter Seite)."""
from __future__ import annotations

import json
import random
from datetime import datetime, timezone

from tools import live_check
from tools.live_check import Antwort

BASIS = "https://beispiel.workers.dev"
JETZT = datetime(2026, 12, 1, tzinfo=timezone.utc)
HEADERS = """# Kommentar
/*
  X-Frame-Options: DENY
  Content-Security-Policy: default-src 'self'

/_astro/*
  Cache-Control: public, max-age=31536000, immutable
"""
START = f"""<!doctype html><html><head>
<link rel="canonical" href="{BASIS}/">
<link rel="stylesheet" href="/_astro/a.css">
</head><body><a href="/themen/">T</a><a href="/quellen/">Q</a><a href="#inhalt">S</a>
<a href="https://fremd.example/x/">F</a></body></html>"""


def seite(**ueberschreiben):
    antworten = {
        "/": Antwort(200, {"x-frame-options": "DENY", "content-security-policy": "default-src 'self'"}, START),
        "/inhalte.json": Antwort(200, {}, "{}"),
        "/themen/": Antwort(200, {}, ""),
        "/quellen/": Antwort(200, {}, ""),
        "/_astro/a.css": Antwort(200, {"cache-control": "public, max-age=31536000, immutable"}, ""),
        "/themen/methoden-datenarten/": Antwort(301, {}, "", "/methodik/"),
        "/data/status.json": Antwort(200, {}, json.dumps({"letzter_abruf": "2026-11-20T04:17:00Z"})),
    }
    antworten.update(ueberschreiben)
    return lambda url: antworten.get(url.removeprefix(BASIS), Antwort(404, {}, ""))


def lauf(holen, status_im_repo=True, basis=BASIS):
    return live_check.pruefen(
        basis, holen=holen, headers_text=HEADERS, status_im_repo=status_im_repo, jetzt=JETZT, zufall=random.Random(1), kanonisch=BASIS
    )


def test_alles_gruen() -> None:
    erg = lauf(seite())
    assert erg.fehler == []
    assert "/themen/ antwortet 200" in erg.ok and "/quellen/ antwortet 200" in erg.ok
    assert not any("fremd" in o for o in erg.ok)


def test_falsche_url_ist_befund() -> None:
    erg = live_check.pruefen("http://127.0.0.1:9", headers_text=HEADERS, status_im_repo=True, jetzt=JETZT)
    assert len(erg.fehler) == 1 and "nicht erreichbar" in erg.fehler[0]


def test_fehlender_header() -> None:
    erg = lauf(seite(**{"/": Antwort(200, {"x-frame-options": "DENY"}, START)}))
    assert any("content-security-policy" in f for f in erg.fehler)


def test_cache_header_auf_asset() -> None:
    erg = lauf(seite(**{"/_astro/a.css": Antwort(200, {"cache-control": "no-cache"}, "")}))
    assert any("cache-control" in f for f in erg.fehler)


def test_stichprobe_404() -> None:
    erg = lauf(seite(**{"/quellen/": Antwort(404, {}, "")}))
    assert erg.fehler == ["/quellen/ antwortet 404"]


def test_canonical_falsch() -> None:
    erg = lauf(seite(**{"/": Antwort(200, {"x-frame-options": "DENY", "content-security-policy": "default-src 'self'"}, START.replace(BASIS, "https://alt.example"))}))
    assert any("canonical" in f for f in erg.fehler)


def test_weiterleitung_fehlt() -> None:
    erg = lauf(seite(**{"/themen/methoden-datenarten/": Antwort(404, {}, "")}))
    assert any("methoden-datenarten" in f for f in erg.fehler)


def test_status_zu_alt() -> None:
    alt = Antwort(200, {}, json.dumps({"letzter_abruf": "2026-10-01T04:17:00Z"}))
    erg = lauf(seite(**{"/data/status.json": alt}))
    assert any("61 Tage alt" in f for f in erg.fehler)


def test_status_fehlt_vor_erstem_datenlauf_nur_hinweis() -> None:
    erg = lauf(seite(**{"/data/status.json": Antwort(404, {}, "")}), status_im_repo=False)
    assert erg.fehler == [] and any("übersprungen" in h for h in erg.hinweise)


def test_status_fehlt_obwohl_im_repo() -> None:
    erg = lauf(seite(**{"/data/status.json": Antwort(404, {}, "")}), status_im_repo=True)
    assert any("status.json antwortet 404" in f for f in erg.fehler)


def test_header_regeln_aus_repo() -> None:
    regeln = live_check.header_regeln(live_check.HEADERS_DATEI.read_text(encoding="utf-8"))
    assert "content-security-policy" in regeln["/*"]
    assert "immutable" in regeln["/_astro/*"]["cache-control"]


def test_bericht_listet_befunde() -> None:
    erg = lauf(seite(**{"/quellen/": Antwort(404, {}, "")}))
    text = live_check.bericht(BASIS, erg)
    assert "**1 Befund(e)**" in text and "- /quellen/ antwortet 404" in text


def test_basis_url_passt_zu_astro_site() -> None:
    from pathlib import Path

    assert f'site: "{live_check.BASIS_URL}"' in Path("astro.config.mjs").read_text(encoding="utf-8")
