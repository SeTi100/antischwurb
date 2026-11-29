---
projekt: antischwurb
rolle: P0 (Projektleiter:in)
dokument: research/00-entscheidungen.md
stand: 2026-11-28
status: Laufendes Dokument (ab Runde 2 verpflichtend an jeden Agent mitgeben)
---

# Entscheidungen – Projekt „antischwurb“

Dieses Dokument hält alle verbindlichen Leitplanken und getroffenen Entscheidungen samt Datum, Begründung und verworfenen Alternativen fest. **Ab Runde 2 wird diese Datei jedem Agent (P3–P10) verpflichtend mitgegeben.**

---

## E-001 – Projekt-Leitplanken und Quellenregeln (Basis-Rahmen)

- **Datum:** `2026-11-28`
- **Status:** Festgelegt (Projekt-Kontext A + B)
- **Betroffene Agents:** Alle (`P1–P10`)
- **Entscheidung:**
  1. Öffentliche, deutschsprachige Webseite (später als PWA installierbar und offline nutzbar), **kein Tracking, keine Werbung**.
  2. Zielgruppe sind Menschen ohne Vorwissen, auch skeptische. Der Begriff „Schwurbler“ erscheint **nicht** auf der Webseite. Kein Spott, kurze Sätze; jede Widerlegung startet mit dem wahren Kern („Was stimmt“) und zeigt dann den konkreten Fehlschluss.
  3. Jede Aussage wird durch mindestens zwei möglichst **unabhängige** Primärquellen belegt (Rangfolge: 1. Primärdatensatz, 2. begutachteter Fachartikel, 3. Sachstandsbericht, 4. nationales Wetter-/Umweltamt, 5. seriöse Sekundärquelle nur zum Auffinden, nie als alleiniger Beleg).
  4. Unsicherheiten (Fehlerbänder, Spannweiten) werden immer gezeigt und in einfachen Worten erklärt; jede Grafik erhält einen Abschnitt **„Was man hier leicht falsch versteht“**.
  5. Quellen sind direkt im Fließtext klickbar (ca. 1 s Verweilen zeigt Hinweis, Klick führt zur eigenen Quellen-Seite mit einfacher Erklärung und **Aktualitäts-Check**).
  6. Vollständige Nachvollziehbarkeit: Rohdaten mit Abrufdatum und Prüfsumme, Verarbeitung als dokumentierter Code im GitHub-Repository.
- **Begründung:** Verbindliche Projektvision und Qualitätssicherung gegen fachliche oder kommunikative Angreifbarkeit.
- **Alternativen:** Keine (durch Projekt-Kontext vorgegeben).

---

## E-002 – Verbindliche Datenarten-Klassifikation & Unabhängigkeitsregel

- **Datum:** `2026-11-28`
- **Status:** Festgelegt (P0-Arbeitsentscheidung nach Prüfung 1)
- **Betroffene Agents:** `P2, P3, P4, P6, P8, P9`
- **Entscheidung:**
  - Alle Datensätze und Grafiken verwenden verbindlich die vier Kategorien aus P1:
    1. `Messung` (direkte instrumentelle Beobachtung)
    2. `Rekonstruktion (Proxy)` (indirekte Ableitung aus natürlichen Archiven)
    3. `Reanalyse` (Kombination aus Messdaten und Wettermodell, z. B. ERA5)
    4. `Modell` (physikalische Klimamodelle, Ökobilanzen, ökonomische Schadensmodelle)
  - **Unabhängigkeits-Kennzeichnung:** Reanalysen gelten **nicht** als unabhängig von den eingespeisten Messdaten. Teilen sich mehrere Datensätze dieselbe Rohdatenbasis (z. B. HadCRUT5, GISTEMP v4, NOAA GlobalTemp und Berkeley Earth über GHCN/ICOADS), muss diese Überschneidung dokumentiert und durch getrennte Messsysteme (z. B. Argo-Bojen, Satellitenaltimetrie, Bohrlochtemperaturen) abgesichert werden.
- **Begründung:** Entkräftet den Einwand „Alles nur Computermodelle“ und verhindert Scheingegenproben auf identischen Rohdaten.
- **Verworfene Alternative:** Zweiteilung in „Daten vs. Modelle“ (würde Reanalysen und Proxies unsauber vermischen).

---

## E-003 – Verbindliche Themen-Taxonomie (P1-IDs als gemeinsames Referenzschema)

- **Datum:** `2026-11-28`
- **Status:** Festgelegt (P0-Arbeitsentscheidung nach Prüfung 1)
- **Betroffene Agents:** `P2, P3, P4, P6, P8`
- **Entscheidung:**
  - Die Themen-IDs (`bereich_id`) und Gruppen (`gruppe`) aus `research/01-themen.yaml` sind das verbindliche Referenzschema für alle Folge-Agents.
  - P2 mappt seine 7 vorläufigen `bereich`-Werte (`klima-trend`, `klima-ursachen`, `klima-folgen`, `klima-loesungen`, `klima-wissenschaft`, `umwelt-luft-chemie`, `umwelt-abfall-ressourcen`) auf P1-`id`s.
  - P6 übernimmt diese Referenzstruktur im Datenmodell (`06-technik.md`, Kap. 10), optional ergänzt um die übergeordnete Ebene `kategorie: klima | umweltverschmutzung`.
- **Begründung:** Verhindert getrennte, inkompatible ID-Systeme zwischen Behauptungen (P2), Datensätzen (P3/P4), Technik (P6) und Seitenarchitektur (P8).
- **Verworfene Alternative:** Beibehaltung der 7 groben P2-Gruppen oder der reinen 2er-Teilung aus P6 (für direkte Datensatz- und Grafik-Zuordnung zu unspezifisch).

---

## E-004 – Umgang mit `[UNGEPRÜFT]`-Markierungen und Vertrauensstufen nach Runde 1

- **Datum:** `2026-11-28`
- **Status:** Festgelegt (P0-Abnahmeregel nach Prüfung 1)
- **Betroffene Agents:** `P1, P2, P3, P9`
- **Entscheidung:**
  1. Dass P1 alle Datensatz-Kandidaten und URLs mit `[UNGEPRÜFT]` markiert hat, ist ablaufkonform (Webzugriff ist erst für P2, P3 und P7 vorgesehen). Alle `[UNGEPRÜFT]`-Einträge aus P1 und P2 sind verbindlicher Prüfauftrag an **P3**.
  2. Die Einstufung `vertrauen: HOCH` in P2 gilt bis zur Primärdatensatz-Prüfung durch P3 als **vorläufig**.
  3. Behauptungen mit **0 geprüften Quellen** dürfen nach Regel B nicht mit `vertrauen: HOCH` stehen bleiben: P2 muss im Korrekturlauf entweder geprüfte Primärquellen ergänzen oder `vertrauen` vorläufig auf `MITTEL` herabstufen.
- **Begründung:** Trennt zulässige Vorarbeiten ohne Webabruf (P1) sauber von prüfpflichtigen Behauptungen (P2) und verhindert scheinbar abgesicherte `HOCH`-Einstufungen ohne verifizierte Primärquelle.
- **Verworfene Alternative:** P1 wegen `[UNGEPRÜFT]` zurückweisen (widerspricht dem Ablaufplan) oder ungeprüfte `HOCH`-Werte in P2 unverändert weiterreichen.

---

## E-005 – Vorläufige Technik-Richtung (Basis aus P6, 1. Lauf)

- **Datum:** `2026-11-28`
- **Status:** Vorläufig angenommen (endgültige Bestätigung in Runde 3 nach P7 und F-05/F-06/F-07)
- **Betroffene Agents:** `P6 (2. Lauf), P7, P8, P10`
- **Entscheidung:**
  - **Static Site Generator:** **Astro** (`v7.4.13`, MIT) wegen 0 KB JS auf Text-/Quellenseiten und Build-Zeit-Schema-Validierung (Content Collections).
  - **Grafik-Bibliothek:** **Apache ECharts** (`v6.1.0`, Apache-2.0) als Primärwahl (eingebautes Touch-`dataZoom`, LTTB-Sampling, `aria`/`decal`, Client-Export); **uPlot** (`v1.6.32`, MIT) bleibt als leichtgewichtige Alternative im Blick.
  - **Hosting-Ausschluss:** **Netlify** wird wegen des 300-Credit-Modells mit automatischer Seiten-Pausierung im Free-Plan ausgeschlossen. Die Wahl zwischen **Cloudflare Pages** und **GitHub Pages** hängt von F-06 und der DSGVO-Prüfung durch P7 ab.
  - **Aktualitäts-Check:** Erfolgt build-/serverseitig über **GitHub Actions** (`status.json`), **nicht** über Live-Abrufe im Browser (CORS-Blockaden, IP-Datenschutz, Offline-Nutzung).
  - **Quellen-Hinweis-UX:** Progressive Enhancement auf echten `<a>`-Links; Desktop-Hover `800–1000 ms` (Standard `900 ms`; **geändert durch `E-040`: `400 ms`**), Touch Zwei-Stufen-Tap mit kompaktem Vorschau-Kärtchen (`44 × 44 px` Ziel), Tastaturfokus + `prefers-reduced-motion`.
- **Begründung:** Alle genannten Versionen, Lizenzen und Plattform-Grenzen wurden von P6 am `2026-11-28` geprüft; erfüllt Leistungs-, Barrierefreiheits- und Offline-Anforderungen.
- **Verworfene Alternativen:** Browser-Live-Abruf von Wissenschaftsservern (technisch/datenschutzrechtlich ungeeignet), Netlify Free Plan (Ausfallrisiko bei Traffic-Spitzen), unvalidiertes reines HTML/JS (schlecht wartbar).

---

## E-006 – MVP-Zuschnitt (10 Kernbereiche + Methodik) & „Lösungen“ in Phase 2

- **Datum:** `2026-11-28`
- **Status:** Entschieden (Projektinhaber, löst `F-01` und `W-01`)
- **Betroffene Agents:** `P1, P2, P3, P4, P5, P6, P8, P10`
- **Entscheidung:**
  1. **MVP-Zuschnitt (Option A erweitert):** Der MVP umfasst die **9 P1-MVP-Bereiche** (`globale-temperatur`, `treibhausgase`, `eiszeiten-milankovic`, `isotopen-kohlenstoffbudget` inkl. Länder-/Pro-Kopf-Perspektive für „Nur 2 %“, `sonnenaktivitaet`, `ozeanwaerme`, `meereis`, `ozonloch-erfolgsgeschichte`, `regional-dach-klima-gletscher`) **plus `waermeinseleffekt-messdaten`** (hochgestuft von Phase 2 in den MVP) **plus `methoden-datenarten`** als kompakte Begleit-/Methodikseite.
  2. **Lösungen in Phase 2 (statt Phase 3):** Die vier Lösungs-Bereiche (`erneuerbare-energien`, `elektromobilitaet`, `waermepumpen`, `kosten-klimaschutz`) rücken von Phase 3 in **Phase 2** auf und werden unmittelbar nach dem MVP umgesetzt.
- **Begründung:** Zuerst müssen die naturwissenschaftlichen Grundlagen stehen, sonst fehlt der Webseite die Glaubwürdigkeit. Da laut P2 jedoch 6 der 15 häufigsten Mythen aus dem Bereich Lösungen stammen, sollen diese direkt im Anschluss in Phase 2 folgen.
- **Verworfene Alternativen:** Hybrid-MVP direkt mit Lösungsmythen (Option B); dauerhafter Ausschluss von Lösungen (Option C); Verschiebung erst in Phase 3.

---

## E-007 – Ozonloch, Regional DACH & Methodik im MVP + P2-Nachlieferung

- **Datum:** `2026-11-28`
- **Status:** Entschieden (Projektinhaber, löst `F-02` und `W-02`)
- **Betroffene Agents:** `P2, P3, P5, P8`
- **Entscheidung:**
  - `ozonloch-erfolgsgeschichte`, `regional-dach-klima-gletscher` und `methoden-datenarten` sind verbindlicher Bestandteil des MVP.
  - **P2** liefert in seiner Korrekturrunde 1/2 fehlende Behauptungen zum **Ozonloch** sowie zu **Alpengletschern bzw. der Erwärmung in DACH** nach.
- **Begründung:** Verbindet die Klimaphysik im MVP mit einem greifbaren Umwelt-Erfolgsbeispiel (Montreal-Protokoll) sowie direkter DACH-Nachprüfbarkeit und schließt die Abdeckungslücke zwischen P1 und P2.
- **Verworfene Alternative:** Rein global-klimaphysikalischer MVP ohne Ozonloch/DACH oder Methodik erst ab Phase 2.

---

## E-008 – Verschwörungsnarrative streichen (`kondensstreifen-geoengineering` / `chemtrails-wettermanipulation`)

- **Datum:** `2026-11-28`
- **Status:** Entschieden (Projektinhaber, löst `F-03` und `W-04`)
- **Betroffene Agents:** `P1, P2, P3, P8`
- **Entscheidung:**
  - `kondensstreifen-geoengineering` / `chemtrails-wettermanipulation` wird gestrichen (`nicht-aufnehmen`) und von **P2** aus dem Hauptkatalog entfernt.
  - Falls überhaupt nötig, kommt höchstens später eine kurze FAQ-Notiz ohne eigene Seite in Betracht.
- **Begründung:** Eine Verschwörungsdebatte schreckt die Zielgruppe ab und verdrängt das datengetriebene Kernprofil.
- **Verworfene Alternativen:** Aufnahme im Hauptkatalog; eigene Rubrik in Phase 3.

---

## E-009 – Betreiberland Schweiz (`CH`), DACH-Umschaltung & Umwelt-Umfang

- **Datum:** `2026-11-28`
- **Status:** Entschieden (Projektinhaber, löst `F-04`)
- **Betroffene Agents:** `P2, P3, P5, P6, P7, P8`
- **Entscheidung:**
  1. **Betreiberland:** **Schweiz (`CH`)** ist rechtlicher und redaktioneller Hauptanker (maßgeblich für P7 zu Impressum und Schweizer DSG / EU-DSGVO-Reichweite sowie für Priorität von MeteoSchweiz, BAFU, GLAMOS, Empa, PSI, BFE, ElCom).
  2. **DACH-Umschaltung:** Im MVP nur für **Klima und Gletscher** (`regional-dach-klima-gletscher`: CH, DE, AT). Für sonstige nationale Kennzahlen (z. B. Strommix, Wärmepumpen, Nitrat, Mikroplastik) gibt es keine vollständige 3-Länder-Umschaltung, sondern Fokus auf **CH** (mit knappen Vergleichs-/Kontexthinweisen für DE/AT).
  3. **Umwelt-Umfang:** Die **7 Umwelt-Behauptungen aus P2 plus Ozonloch** reichen für den Start und Phase 2 aus.
- **Begründung:** Nationale Kennzahlen für alle Themen in drei Ländern würden den Datenpflege-Aufwand verdreifachen.
- **Verworfene Alternativen:** DE oder AT als Betreiberland; durchgehende 3-Länder-Umschaltung bei allen Kennzahlen; sofortige Ausweitung auf weitere Umwelt-Themen vor Phase 2.

---

## E-010 – Datenlizenz-Policy & Fallback-Regel für `data/raw/` im Repository

- **Datum:** `2026-11-28`
- **Status:** Entschieden (Projektinhaber, löst `F-05` und `W-05`)
- **Betroffene Agents:** `P3, P6, P7, P8, P10`
- **Entscheidung:**
  1. **Standard für `data/raw/`:** Für das direkte Spiegeln von Rohdaten im öffentlichen GitHub-Repository sind explizit offene Weiterverbreitungslizenzen (CC0, CC-BY, US Public Domain, Open Government Data CH/DACH) anzustreben.
  2. **Verbindliche Fallback-Regel:** Wichtige Datensätze mit restriktiver Lizenz werden **nicht weggelassen**. Das Repository speichert in diesen Fällen **keine Rohdaten**, sondern nur das **Abruf-Skript, den direkten Link (inkl. Metadaten/Prüfsumme) und rechtlich erlaubte abgeleitete Werte**.
  3. **Einzelprüfung durch P7:** **P7** prüft und entscheidet anhand der von **P3** erhobenen Lizenzbedingungen **pro Datensatz**, ob Rohdaten gespiegelt werden dürfen oder der Fallback greift.
- **Begründung:** Hält die wissenschaftliche Qualität (beste Primärquellen) hoch, ohne Urheber- oder Weiterverbreitungsrechte im öffentlichen Repository zu verletzen.
- **Verworfene Alternativen:** Restriktiv lizenzierte Datensätze pauschal ausschließen; ungeprüftes Spiegeln aller Rohdaten in `data/raw/`.

---

## E-011 – Hosting-Plattform: Cloudflare Pages (mit P7-Prüfung, Domain noch offen)

- **Datum:** `2026-11-28`
- **Status:** Entschieden (Projektinhaber, löst `F-06`; Restpunkt Domain `F-06b` offen)
- **Betroffene Agents:** `P6 (2. Lauf), P7, P8, P10`
- **Entscheidung:**
  - Ziel-Hosting für die öffentliche Webseite ist **Cloudflare Pages** (Free Plan, unbegrenzte Bandbreite, PR-Previews).
  - **P7** prüft in Runde 3 die rechtlichen Anforderungen für das US-CDN/Proxy-Modell (IP-Logs, AVV/DPA, Hinweise nach Schweizer DSG und EU-DSGVO).
  - Die Frage nach einer eigenen Domain bleibt als untergeordneter Punkt `F-06b` offen.
- **Begründung:** Verhindert Bandbreiten-Limits (GitHub Pages 100 GB Soft-Limit) und Seiten-Pausierungen (Netlify 300-Credit-Modell) bei Traffic-Spitzen.
- **Verworfene Alternativen:** GitHub Pages als Primärhosting; Netlify Free Plan.

---

## E-012 – Daten-Pipeline-Sprache: Python in GitHub Actions

- **Datum:** `2026-11-28`
- **Status:** Entschieden (Projektinhaber, löst `F-07`)
- **Betroffene Agents:** `P6 (2. Lauf), P10`
- **Entscheidung:**
  - Die Skripte für `fetch`, `process` und `validate` in GitHub Actions werden in **Python** (`pandas`/`csv`/`pytest`) umgesetzt.
  - Da aktuell noch nichts in GitHub Actions konfiguriert ist, wird die Einrichtung erst beim Start der Implementierungsphase nach `P10` anhand einer Schritt-für-Schritt-Anleitung vorgenommen.
- **Begründung:** Standard für wissenschaftliche Klimadatenformate (CSV, NetCDF, HDF5) und saubere Trennung vom statischen Astro-Frontend.
- **Verworfene Alternative:** Einheitliche Umsetzung in Node.js/TypeScript.

---

## E-013 – Verbindliche Übernahme des gebündelten P2b-Mappings

- **Datum:** `2026-11-28`
- **Status:** Entschieden (Projektinhaber, löst `F-08` und `W-03`)
- **Betroffene Agents:** `P1, P2, P3, P8`
- **Entscheidung:**
  - Das in `P2b` umgesetzte Mapping der Zusatzbehauptungen über `bereich` + `sekundaer_bereiche` wird verbindlich übernommen (`deutschland-nur-zwei-prozent` & `china-baut-kohlekraftwerke` → `isotopen-kohlenstoffbudget`; `technologie-loest-problem-spaeter` & `individuelle-massnahmen-nutzlos` → `kosten-klimaschutz`; `recycling-loest-muellproblem` → `plastik-mikroplastik`; `eisbaeren-nehmen-zu` → `meereis`).
- **Begründung:** Hält den Themenkatalog schlank und fokussiert, ohne doppelte oder zu kleinteilige Bereichsseiten anzulegen.
- **Verworfene Alternative:** Anlegen neuer Themenbereiche in P1.

---

## E-014 – Aufteilung von `pfas-und-nitrat-panikmache` ab Phase 3

- **Datum:** `2026-11-28`
- **Status:** Entschieden (Projektinhaber, löst `F-09`)
- **Betroffene Agents:** `P2, P3, P8, P10`
- **Entscheidung:**
  - Für MVP und Phase 2 bleibt `pfas-und-nitrat-panikmache` unverändert gebündelt.
  - Für **Phase 3** wird der Eintrag in zwei getrennte Behauptungen (**PFAS** vs. **Nitrat**) aufgeteilt.
- **Begründung:** Beide Themen haben völlig getrennte Messnetze, Ursachen und Behördenberichte, erfordern aber bis Phase 2 keine sofortige Aufspaltung.
- **Verworfene Alternative:** Sofortige Aufteilung vor Runde 2 oder dauerhafte Vermischung.

---

## E-015 – Verbleib von zwei Umwelt-Behauptungen mit `verbreitung.stufe: niedrig`

- **Datum:** `2026-11-28`
- **Status:** Entschieden (Projektinhaber, löst `F-10`)
- **Betroffene Agents:** `P2, P8, P10`
- **Entscheidung:**
  - `insektensterben-nur-windschutzscheibe` und `pestizide-ungefaehrlich-unter-grenzwert` bleiben trotz fehlender quantitativer Verbreitungsstatistik (`verbreitung.stufe: niedrig`) im **Phase-3-Bestand**, werden aber klar nachrangig hinter MVP und Phase 2 priorisiert.
- **Begründung:** Beide Themen sind inhaltlich im DACH-Raum relevant, dürfen jedoch höher priorisierte Themen nicht ausbremsen.
- **Verworfene Alternative:** Streichung aus dem Gesamtkatalog.

---

## E-016 – Hosting auf Cloudflare Workers (Static Assets) & Start ohne eigene Domain

- **Datum:** `2026-11-28`
- **Status:** Entschieden (Projektinhaber, präzisiert `E-011`, löst `F-06b`)
- **Betroffene Agents:** `P6 (2. Lauf), P7, P8, P10`
- **Entscheidung:**
  1. Das Hosting erfolgt über **Cloudflare Workers (Static Assets)** (statt Cloudflare Pages) unter der Start-Adresse **`antischwurb.seti100m.workers.dev`**.
  2. Gestartet wird zunächst **ohne eigene Domain**. Eine spätere `.ch`- oder `.org`-Domain kann jederzeit ohne Code-Änderungen verknüpft werden; bei Cloudflare Workers ist hierfür die DNS-/Nameserver-Verwaltung bei Cloudflare umzustellen.
  3. Die datenschutzrechtliche Bewertung aus `07-recht.md` (`Cloudflare, Inc.`, EU-U.S. & Swiss-U.S. DPF bis `2027-09-15`, Customer DPA, Analytics deaktiviert) gilt unverändert auch für Cloudflare Workers Static Assets.
- **Begründung:** Nutzt das aktuelle statische Hosting-Modell von Cloudflare Workers ohne eigenen Domain-Zwang zum Start bei voller späterer Flexibilität.
- **Verworfene Alternativen:** Sofortiger Kauf einer eigenen Domain vor MVP-Launch; Cloudflare Pages statt Workers Static Assets.

---

## E-017 – Automatisierter Text-Linter direkt in der bestehenden `ci.yml`

- **Datum:** `2026-11-28`
- **Status:** Entschieden (Projektinhaber, löst `F-16`)
- **Betroffene Agents:** `P6 (2. Lauf), P8, P9, P10`
- **Entscheidung:**
  - Der Text-Linter auf Basis von `research/05-kommunikation.yaml` wird direkt in die bestehende **`ci.yml`** integriert und läuft bei jedem Pull Request.
  - **Harter Fehler (Check schlägt fehl):** Gesperrte Wörter (`hart_gesperrt`, z. B. „Schwurbler“) und fehlende Pflichtabschnitte (`1–11`).
  - **Warnung im PR:** Flesch-Amstad (`< 60`) und Satzlänge (`> 15` Ø / `> 25` hart) sowie Prüf-Hinweise (`warnung_pruefen`).
  - *(Hinweis P0: `research/05-kommunikation.yaml` liegt bereits vollständig im Ordner `research/` vor.)*
- **Begründung:** Erzwingt harte Qualitäts- und Tonalitätsregeln automatisch bei jedem PR, ohne Redaktionstexte wegen reiner Lesbarkeits-Metriken starr zu blockieren.
- **Verworfene Alternativen:** Separater Workflow neben `ci.yml`; harter Build-Abbruch bei reinen Lesbarkeitswerten.

---

## E-018 – MVP ohne API-Secrets (`NASA Earthdata`, `Carbon Majors`)

- **Datum:** `2026-11-28`
- **Status:** Entschieden (Projektinhaber, löst `F-17`)
- **Betroffene Agents:** `P6 (2. Lauf), P8, P10`
- **Entscheidung:**
  - Im MVP werden **keine API-Secrets** (`NASA Earthdata`-Token, `Carbon Majors`-Login) in GitHub Actions hinterlegt.
  - Stattdessen stützt sich die Pipeline im MVP auf die offen zugänglichen, live geprüften Alternativen (`noaa-ncei-ohc` für Energieaufnahme der Erde; `bfs-bafu-thg-fussabdruck-ch` / `bafu-thg-inventar-ch` für Emissionen). Optionale Secrets können in Phase 2 jederzeit ohne Architekturumbau ergänzt werden.
- **Begründung:** Verhindert eine unnötige Wartungsfalle durch ablaufende Tokens (laut Projektinhaber laufen `NASA Earthdata`-Tokens alle 60 Tage ab und müssten manuell erneuert werden — genaue Token-Laufzeit wird in `P6` 2. Lauf geprüft). Ohne Secrets entfällt dieser Pflegeaufwand zum Start.
- **Verworfene Alternativen:** `NASA Earthdata`- oder `Carbon Majors`-Credentials bereits im MVP als GitHub Secrets pflegen.

---

## E-019 – `gcb-2025` (ICOS-Lizenzcookie) als manueller Jahresimport im November

- **Datum:** `2026-11-28`
- **Status:** Entschieden (Projektinhaber, löst `F-18`)
- **Betroffene Agents:** `P6 (2. Lauf), P8, P10`
- **Entscheidung:**
  - Die Global-Carbon-Budget-Datensätze mit vorgeschaltetem ICOS-Lizenzcookie (`gcb-2025-global-budget`, `gcb-2025-national-fossil`) werden im MVP **nicht** über einen automatisierten Cookie-Handshake abgerufen, sondern einmal jährlich im **November** nach Erscheinen der neuen `CC-BY-4.0`-Ausgabe manuell importiert und mit Abrufdatum, SHA-256-Prüfsumme und Zitation abgelegt.
- **Begründung:** Der Datensatz erscheint nur einmal pro Jahr. Ein automatisierter Cookie-Handshake im Abrufskript würde bei jeder Änderung der ICOS-Seite still brechen; ein jährlicher manueller Import ist deutlich robuster.
- **Verworfene Alternativen:** Automatisierter Cookie-/Browser-Handshake in der CI-Pipeline.

---

## E-020 – Rohdateien `> 10 MB` ephemer in CI filtern + Ausnahme für `nasa-gistemp-v4-ensemble`

- **Datum:** `2026-11-28`
- **Status:** Entschieden (Projektinhaber, löst `F-19` & `W-10`)
- **Betroffene Agents:** `P6 (2. Lauf), P8, P10`
- **Entscheidung:**
  1. Roharchive `> 10 MB` bis `1,74 GB` (`wgms-fog-2026` 39,1 MB, `ceds-v2025-emissions` 62,7 MB, `gfed5-1-fire-emissions` 304 MB–1,74 GB) werden in GitHub Actions ephemer heruntergeladen und deterministisch gefiltert; ins Repository gelangen ausschließlich kompakte abgeleitete CSV/JSON-Dateien plus SHA-256-Prüfsumme und Upstream-Link.
  2. **Explizite Ausnahme für `nasa-gistemp-v4-ensemble` (12,46 GB ZIP):** Da ein Standard-GitHub-Actions-Runner laut GitHub-Dokumentation nur ca. 14 GB freien Speicherplatz hat, sprengen Download und Entpacken dieses Archivs die Runner-Kapazität. Für den MVP gilt daher eine von zwei Festlegungen (Konkretisierung in `P6` 2. Lauf): **(a)** einmalig lokal filtern und nur das abgeleitete Konfidenzband committen oder **(b)** gemäß `03-datenquellen.md` die Temperatur-Unsicherheit direkt aus `hadcrut-5-2-0-0` beziehen.
- **Begründung:** Hält das Git-Repository schlank (`<= 1 GB`), vermeidet Git LFS und verhindert Runner-Festplattenüberlauf bei der 12,46-GB-Ensemble-Datei.
- **Verworfene Alternativen:** Einsatz von Git LFS; automatischer Download/Entpacken von `nasa-gistemp-v4-ensemble` im Standard-CI-Runner.

---

## E-021 – Projektlizenzen `MIT` (Code) + `CC-BY-4.0` (eigene Texte/Grafiken) mit `NC`-Ausnahme

- **Datum:** `2026-11-28`
- **Status:** Entschieden (Projektinhaber, löst `F-23`)
- **Betroffene Agents:** `P6 (2. Lauf), P8, P10`
- **Entscheidung:**
  - Code und Daten-Pipeline stehen unter **`MIT`** (`LICENSE`), selbst verfasste Texte und eigene Grafiken unter **`CC-BY-4.0`** (`CONTENT-LICENSE.md`).
  - **Wichtige Bedingung:** Grafiken, die auf fremden `NC`-Datensätzen (`NonCommercial`, Fallback-Datensätze laut `research/07-recht.md`) aufbauen, werden in `CONTENT-LICENSE.md` ausdrücklich als Ausnahme von `CC-BY-4.0` genannt; eingespielte Primärdaten in `data/raw/` dokumentiert `data/raw/LICENSES.md` mit ihren jeweiligen Upstream-Lizenzen.
- **Begründung:** Sauberer Open-Source-/Open-Content-Standard ohne `CC-BY-SA`-Falle und ohne Lizenzkonflikt mit restriktiven (`NC`) Drittquellen.
- **Verworfene Alternativen:** Pauschale `CC-BY-NC`-Lizenzierung für das gesamte Projekt oder `CC-BY-SA`.

---

## E-022 – Cloudflare Customer DPA & deaktivierte Web Analytics als erfüllt bestätigt

- **Datum:** `2026-11-28`
- **Status:** Entschieden (Projektinhaber, löst `F-24`)
- **Betroffene Agents:** `P6 (2. Lauf), P8, P10`
- **Entscheidung:**
  - `F-24` ist anhand der vorgelegten Nachweise vollständig erfüllt: Laut Seite 1 des Cloudflare-Customer-DPA-PDFs ist das DPA automatischer Bestandteil des Self-Serve Subscription Agreements (*„forms part of the Main Agreement“*) und deckt ausdrücklich das Schweizer DSG (*Swiss FADP*) sowie das *Swiss-US DPF* ab.
  - Cloudflare Web Analytics bleibt gemäß Konfigurations-Screenshot deaktiviert / nicht eingerichtet. Dies gilt unverändert auch unter Cloudflare Workers Static Assets (`E-016`, gleicher Anbieter `Cloudflare, Inc.`).
- **Begründung:** Erfüllt `revDSG` und (bei Bedarf) `EU-DSGVO` ohne Tracking oder Einwilligungsbanner.
- **Verworfene Alternativen:** Aktivierung von Cloudflare Web Analytics.

---

## E-023 – 800 000-Jahres-Einstiegsgrafik im MVP nach Option A

- **Datum:** `2026-11-28`
- **Status:** Entschieden (Projektinhaber, löst `F-11`)
- **Betroffene Agents:** `P8, P9, P10`
- **Entscheidung:**
  - Für die 800 000-Jahres-Einstiegsgrafik im MVP gilt **Option A**: CO₂ über 800 000 Jahre (Antarktis-Komposit inkl. Law Dome aus NOAA-Studie `17975` + Mauna Loa) als exakt eichbare Leitgrafik, ergänzt um **zwei gekoppelte Temperatur-Ansichten**: (1) **2 000 Jahre global** (`PAGES 2k` + Messungen `1850–heute`) und (2) **800 000 Jahre Eiszeit-Zyklus** (`EPICA Dome C`) auf eigener Y-Achse mit explizitem Hinweis auf die ca. 2× polare Verstärkung.
- **Begründung:** Nutzt ausschließlich bereits live geprüfte Primärdatensätze aus `P3`, trennt lokale Antarktis-Daten sauber von globalen Mittelwerten und vermeidet ein Nachkuratieren globaler 800k-Rekonstruktionen vor dem MVP.
- **Verworfene Alternativen:** Durchgehende globale 800k-Temperaturrekonstruktion im MVP (Option B).

---

## E-024 – Holozän-Temperatur-Conundrum im MVP kompakt im Fehlerband

- **Datum:** `2026-11-28`
- **Status:** Entschieden (Projektinhaber, löst `F-12`)
- **Betroffene Agents:** `P8, P9, P10`
- **Entscheidung:**
  - Das Holozän-Temperatur-Conundrum (`Kaufman 2020` vs. `Osman 2021`) wird im MVP (`Segment S2` der 800k-Übersicht) kompakt über das Unsicherheitsband abgedeckt und eingeordnet; die vertiefte methodische Gegenüberstellung beider Rekonstruktionen folgt erst in Phase 2 (`holozaen-2000-jahre`).
- **Begründung:** Hält die Einstiegs- und MVP-Darstellung verständlich und kompakt, ohne den Konflikt zwischen Proxy-Ansätzen zu verschweigen.
- **Verworfene Alternativen:** Voller Zwei-Studien-Methodenvergleich bereits im MVP.

---

## E-025 – Verbindliche Rechtschreib-Konvention: Schweizer Rechtschreibung (`ss` & `«…»`)

- **Datum:** `2026-11-28`
- **Status:** Entschieden (Projektinhaber, löst `F-13`)
- **Betroffene Agents:** `P8, P9, P10`
- **Entscheidung:**
  - Für sämtliche Webseiten-Texte, Grafikbeschriftungen, Quellenbeschreibungen und UI-Elemente gilt verbindlich die **Schweizer Rechtschreibung (Option A)**: konsequent **`ss` statt `ß`** und Schweizer Guillemets **`«…»`** statt `„…“`.
- **Begründung:** Konsistent mit dem Betreiber- und Projektanker Schweiz (`E-009`) und sorgt für ein einheitliches Schriftbild auf der gesamten Seite. *(Interne Recherche-Arbeitsdokumente in `research/00–07` bleiben unberührt; ab `P8`-Textentwürfen ist `E-025` verbindlich.)*
- **Verworfene Alternativen:** DACH-Standard mit `ß` und `„…“` (Option B).

---

## E-026 – Neutrale / unpersönliche Ansprache in Texten & UI

- **Datum:** `2026-11-28`
- **Status:** Entschieden (Projektinhaber, löst `F-14`)
- **Betroffene Agents:** `P8, P9, P10`
- **Entscheidung:**
  - Alle Webseiten-Texte, Grafik-Hinweise («Was man hier leicht falsch versteht») und UI-Elemente werden konsequent **neutral und unpersönlich** formuliert (kein direktes «Sie» und kein «du»).
- **Begründung:** Wirkt sachlich, unaufdringlich und passt für alle Altersgruppen sowie skeptische Lesende im gesamten DACH-Raum.
- **Verworfene Alternativen:** Direkte Ansprache per «Sie» oder «du».

---

## E-027 – Geschlechtsneutrale Sprache ohne Sonderzeichen & harte Linter-Prüfung

- **Datum:** `2026-11-28`
- **Status:** Entschieden (Projektinhaber, löst `F-15` & `W-08`)
- **Betroffene Agents:** `P6 (CI-Erweiterung), P8, P9, P10`
- **Entscheidung:**
  1. Verwendet werden ausschließlich **geschlechtsneutrale Formulierungen ohne Sonderzeichen** (z. B. «Forschende», «Lesende», «skeptische Menschen», «Betroffene»).
  2. Der automatisierte Text-Linter in `ci.yml` (`E-017`) wird ausdrücklich erweitert: Die Endungen **`:innen`**, **`*innen`** und **`_innen`** werden vom Linter **als harter Check-Fehler (`exit 1`) abgefangen**.
  3. Das noch verbliebene `Skeptiker:innen` in `research/05-kommunikation.yaml` (`W-08`) wird ab `P8` bzw. bei Umsetzung des Linter-Regelwerks bereinigt.
- **Begründung:** Erhält Barrierefreiheit (Vorlesbarkeit durch Screenreader) und maximale Verständlichkeit bei strikt einheitlichem Stil; verhindert Versehen beim Schreiben technisch.
- **Verworfene Alternativen:** Gender-Doppelpunkt, Genderstern oder Binnen-Unterstrich; bloße Warnung im Linter.

---

## E-028 – Schweizer Behörden-Statistiken ohne Bulk-CSV als Projekt-CSVs (Phase 2)

- **Datum:** `2026-11-28`
- **Status:** Entschieden (Projektinhaber, löst `F-20`)
- **Betroffene Agents:** `P8, P10`
- **Entscheidung:**
  - Offizielle Schweizer Berichtsdaten ohne Maschinen-Bulk-CSV (`ElCom SAIDI`, `FWS/BFE`, `BAFU NABEL`, `BAG`, `BAFU/Empa`) werden für Phase 2 als dokumentierte, quellenverlinkte Projekt-CSVs im Repository gepflegt und einmal jährlich auf neue Jahresberichte geprüft.
- **Begründung:** Verlässlicher, nachvollziehbarer Datenpfad ohne fragile PDF-Scraper bei amtlichen Schweizer Jahresstatistiken (Fakten laut `07-recht.md` URG-frei).
- **Verworfene Alternativen:** Fragiles PDF-Scraping in der CI; Verzicht auf die genannten Phase-2-Reihen.

---

## E-029 – Impressum ohne private Wohnadresse (vorläufiger Platzhalter & manuelle Finalisierung)

- **Datum:** `2026-11-28`
- **Status:** Entschieden (Projektinhaber, löst `F-21`)
- **Betroffene Agents:** `P8, P9, P10`
- **Entscheidung:**
  1. Auf der Webseite wird **keine private Wohnadresse** veröffentlicht.
  2. Der Projektinhaber erstellt und finalisiert das Impressum am Ende **manuell**.
  3. Für Architektur-Entwürfe und Platzhalter-Templates (`P8`, `P10`) gilt als **vorläufige Adresse**: **`Güterstrasse 10, 8952 Schlieren, Postfach 382`**.
  4. Der `[FACHPERSON]`-Vorbehalt aus `research/07-recht.md` bezüglich Postfachanschrift vs. DE `§ 18 MStV` / `§ 5 DDG` bei DACH-Ausrichtung bleibt dokumentiert.
- **Begründung:** Schützt die Privatsphäre des privaten Betreibers in der Schweiz bei klarer redaktioneller Aufgabentrennung für den Abschluss.
- **Verworfene Alternativen:** Veröffentlichung der privaten Wohnadresse.

---

## E-030 – Lizenz-Klärungsmails an GLAMOS und BLV vor MVP-Launch

- **Datum:** `2026-11-28`
- **Status:** Entschieden (Projektinhaber, löst `F-22`)
- **Betroffene Agents:** `P8, P10`
- **Entscheidung:**
  - Vor dem MVP-Launch werden zwei kurze Klärungs-E-Mails an **GLAMOS** (`glamos-massbalance`: öffentliche Darstellung abgeleiteter Grafiken trotz «scientific and non-commercial use only») und das **BLV** (`blv-pfas-milk-ch`: schriftliche Bestätigung des OGD-Status bei opendata.swiss `rights=None`) eingeplant. Bis zum Eingang schriftlicher Freigaben verbleiben beide Datensätze strikt im `Fallback` gemäß `07-recht.md`.
- **Begründung:** Minimaler Aufwand mit maximaler Rechtssicherheit für prominente Schweizer Gletscher- und Lebensmittelsicherheitsdaten.
- **Verworfene Alternativen:** Dauerhafter Verzicht auf Klärung oder ungeprüfter Rohdaten-Mirror.

---

## E-031 – MVP-Ausnahme `nasa-gistemp-v4-ensemble`: Option (b) `hadcrut-5-2-0-0` bestätigt

- **Datum:** `2026-11-28`
- **Status:** Entschieden (Projektinhaber, konkretisiert `E-020`, löst `F-25`)
- **Betroffene Agents:** `P8, P9, P10`
- **Entscheidung:**
  - Option (b) ist verbindlich bestätigt: Das laufende 95-%-Temperatur-Konfidenzband der globalen Mitteltemperatur wird im MVP direkt aus **`hadcrut-5-2-0-0`** (2,5 %/97,5 %-Unsicherheitsintervall) bezogen; ein Download oder manuelles Vorfiltern des `12,46 GB` großen Archivs `nasa-gistemp-v4-ensemble` findet im MVP nicht statt.
- **Begründung:** Vermeidet sowohl die Runner-Speicherbegrenzung (`~14 GB`, `E-020`) als auch manuellen Vorfilterungs-Aufwand bei gleichzeitig vollständiger, aktueller Messunsicherheit in der Grafik.
- **Verworfene Alternativen:** Einmalige lokale Filterung des 12,46-GB-Archivs im MVP (Option a).

---

## E-032 – Geänderte Reihenfolge ab Runde 4: MVP-Seite läuft vor `P9` (Red Team)

- **Datum:** `2026-11-28`
- **Status:** Entschieden (Projektinhaber)
- **Betroffene Agents:** `P9, P10, Implementierung`
- **Entscheidung:**
  - Bevor `P9` (Red Team / Faktenprüfung) startet, wird die MVP-Webseite lauffähig umgesetzt (inkl. realer Python-Datenpipeline, `W-09`-Build-Prüfung für `antarctica2015co2composite-noaa.txt` vs. Mauna Loa und ggf. Nachführung der `GCB-2025`-Textzahlen nach dem November-Import).
  - `P9` prüft danach die Architektur-/Text-Entwürfe (`08-*`) gemeinsam mit der laufenden MVP-Seite und den real gerenderten Grafiken.
  - *(Zur Ablauf-Detailfrage `F-28`, ob `P10` als Umsetzungs-Backlog jetzt vorgezogen oder direkt auf Basis von `06`/`08` gebaut wird, steht noch die Bestätigung aus.)*
- **Begründung:** Ermöglicht die Fakten-, Zahlen-, Grafik- und Aktualitätsprüfung direkt am laufenden Produkt statt nur auf Basis statischer Planungsdokumente.
- **Verworfene Alternativen:** Starrer Ablauf `P8 -> P9 -> P10 -> Bau`.

---

## E-033 – Gletscher-Hauptgrafik mit `wgms-fog-2026` (WGMS, `CC BY 4.0`) bis zur GLAMOS-Antwort

- **Datum:** `2026-11-28`
- **Status:** Entschieden (Projektinhaber, löst `F-26` Option A)
- **Betroffene Agents:** `P10, Implementierung, P9`
- **Entscheidung:**
  - Die Grafik `schweizer-gletscher` (Seite `alpengletscher-waren-frueher-schon-klein`, `DachSwitcher` CH/DE/AT) nutzt im MVP **`wgms-fog-2026`** (`CC BY 4.0`, 39,1 MB, ephemer in CI gefiltert nach `E-020`). Textzahlen aus dem GLAMOS-Bericht 2026 (`glamos-bericht-2026`) bleiben als Zitat im Text.
  - `glamos-massbalance` bleibt bis zur schriftlichen Freigabe (`E-030`) im `Fallback`; eine spätere Ergänzung der Grafik ist möglich.
- **Begründung:** Frei lizenzierte Datenreihe mit Schweizer Referenzgletschern, kein Warten auf die Lizenzantwort.
- **Verworfene Alternativen:** Gletschergrafik erst nach GLAMOS-Antwort, bis dahin nur Text (Option B).

---

## E-034 – Pro-Kopf-Ansicht «Nur 2 %» im MVP weglassen (Phase 2)

- **Datum:** `2026-11-28`
- **Status:** Entschieden (Projektinhaber, löst `F-27` Option A)
- **Betroffene Agents:** `P10, Implementierung, P9`
- **Entscheidung:**
  - Die Grafik `emissionen-laender-perspektiven` zeigt im MVP **keine Pro-Kopf-Ansicht**. Gezeigt werden die Summe kleiner Länder (`gcb-2025-national-fossil`) und der Schweizer Fussabdruck (`bfs-bafu-thg-fussabdruck-ch`).
  - Die Pro-Kopf-Ansicht (inkl. geprüfter Bevölkerungsquelle über `P3`) folgt in Phase 2.
- **Begründung:** Für Pro-Kopf-Werte fehlt eine geprüfte Bevölkerungsreihe; die territoriale Pro-Kopf-Lage der Schweiz ist `[UNGEPRÜFT]`.
- **Verworfene Alternativen:** Bevölkerungsquelle jetzt durch `P3` prüfen und im MVP territorial und konsumbasiert pro Kopf zeigen (Option B).

---

## E-035 – `P10` vorziehen, dann MVP-Bau, dann `P9`

- **Datum:** `2026-11-28`
- **Status:** Entschieden (Projektinhaber, löst `F-28` Option A, konkretisiert `E-032`)
- **Betroffene Agents:** `P10, Implementierung, P9`
- **Entscheidung:**
  - `P10` (Umsetzungsplan & Backlog) läuft jetzt mit den Eingaben `00`–`08` (ohne `09`). Danach wird der MVP im Repo `SeTi100/antischwurb` nach `research/10-backlog.yaml` gebaut; erst auf der laufenden Seite startet `P9`.
- **Begründung:** Saubere, agent-taugliche Arbeitspakete (inkl. `W-09`-Build-Test, `rules/`-Sync, `GCB-2025`-Nachführung, `P9`-Prüfliste) vor dem Bau.
- **Verworfene Alternativen:** `P10` überspringen und direkt aus `06`/`08` bauen (Option B).

---

## E-036 – Recherche-Dateien ins öffentliche Repo

- **Datum:** `2026-11-28`
- **Status:** Entschieden (Projektinhaber, löst `F-29` Option A)
- **Betroffene Agents:** `Implementierung (WP-001), P9`
- **Entscheidung:** Der ganze Ordner `research/` (00–10) kommt ins Repo `SeTi100/antischwurb`, mit Hinweis «interne Planungsdokumente». Der Text-Linter prüft `research/` nicht.
- **Begründung:** Cloud-Agents sehen nur das Repo; die Arbeitsweise wird nachvollziehbar.
- **Verworfene Alternativen:** Nur die vier Bau-Eingaben ins Repo (Option B).

---

## E-037 – Immer die neueste GCB-Ausgabe importieren

- **Datum:** `2026-11-28`
- **Status:** Entschieden (Projektinhaber, löst `F-30` Option A, konkretisiert `E-019`)
- **Betroffene Agents:** `Implementierung (T-03, WP-030), P9`
- **Entscheidung:** Beim manuellen Import wird die neueste verfügbare Ausgabe des Global Carbon Budget verwendet, wenn möglich. IDs und Texte werden nach der Ausgabe benannt (z. B. `gcb-2026-*`, falls bereits erschienen).
- **Begründung:** Aktuelle Zahlen statt eines festen Jahrgangs.
- **Verworfene Alternativen:** Bei GCB 2025 bleiben (Option B).

---

## E-038 – Seite vor `P9` bekannt machen

- **Datum:** `2026-11-28`
- **Status:** Entschieden (Projektinhaber, löst `F-31` Option B)
- **Betroffene Agents:** `Implementierung (T-06), P9`
- **Entscheidung:** Nach dem MVP-Abnahmelauf (`WP-043`) darf die Seite bekannt gemacht werden, auch vor `P9`. Korrekturen aus `P9` werden danach eingepflegt.
- **Begründung:** Änderungen nach dem Launch sind kein Problem (Projektinhaber).
- **Verworfene Alternativen:** Erst nach `P9` aktiv teilen (Option A).

---

## E-039 – Prüf-Markierung bei neuen Daten

- **Datum:** `2026-11-28`
- **Status:** Entschieden (Projektinhaber)
- **Betroffene Agents:** `Implementierung (WP-046), P9, Betrieb`
- **Entscheidung:** Sobald neue Daten verfügbar sind (automatischer Lauf oder manueller Import), wird markiert, welche Aussagen evtl. erneut geprüft werden müssen. Umsetzung: Die Pipeline ordnet jede geänderte Quelle über `zitatstellen` und `cite`-Links den betroffenen Sätzen zu, schreibt `data/pruefbedarf.json` und führt ein GitHub-Issue mit Label `pruefbedarf` (Seite, Abschnitt, Satz, alter und neuer Datenstand). Eine Markierung gilt als erledigt, wenn der Satz geprüft und bestätigt oder angepasst ist.
- **Begründung:** Textzahlen veralten sonst unbemerkt, wenn die Grafiken schon neue Daten zeigen.
- **Verworfene Alternativen:** Nur jährliche Gesamtprüfung.

---

## E-040 – Hover-Verzögerung des Quellen-Hinweises 400 ms; UX-Paket A

- **Datum:** `2026-11-29`
- **Status:** Entschieden (Projektinhaber, löst `F-32` und `F-33`, ändert `E-005` im Punkt Quellen-Hinweis-UX)
- **Betroffene Agents:** `Implementierung (WP-019, WP-015 ff.)`
- **Entscheidung:**
  1. Desktop-Hover öffnet die Quellen-Vorschau nach **`400 ms`** (Korridor `300–500 ms`) statt `900 ms`. Der Link gibt **sofort** (≤ `100 ms`) sichtbares Feedback (dickere Unterstreichung, grösserer Punkt). Die Vorschau bleibt offen, bis Zeiger Link und Kärtchen länger als `300–500 ms` verlassen hat.
  2. Aus `research/11-ux-review.md` wird jetzt nur **Paket A** (Design- und Bewegungsgrundlage) umgesetzt. Pakete B–F bleiben Vorschläge.
- **Begründung:** [NN/g, Timing Guidelines for Exposing Hidden Content](https://www.nngroup.com/articles/timing-exposing-content): Feedback innerhalb 0,1 s, Inhalt nach 0,3–0,5 s; [Doherty-Schwelle](https://lawsofux.com/doherty-threshold/) < 400 ms.
- **Verworfene Alternative:** `900 ms` beibehalten (wirkt träge, Lesende halten die Vorschau für nicht vorhanden).

---

## E-041 – Launch ohne eigene Domain, Betriebsmeldungen als Issues, Fachperson privat

- **Datum:** `2026-11-29`
- **Status:** Entschieden (Projektinhaber, löst `F-34`, `F-35`, `F-36`)
- **Betroffene Agents:** `Implementierung (L-04, L-06, WP-041), T-05`
- **Entscheidung:**
  1. **Keine eigene Domain** zum Launch. Die Seite bleibt unter `antischwurb.seti100m.workers.dev` (bestätigt `E-016`). `L-06` umfasst nur noch die Rollback-Anleitung.
  2. **Betriebsmeldungen** (Ausfall, fehlende Header, veraltete Daten) erscheinen als GitHub-Issues mit Label `betrieb`. Keine weiteren Dienste (`E-022`).
  3. Die **Fachperson** für Impressum (Postfach, § 18 MStV / § 5 DDG) und ggf. Art. 27 DSGVO organisiert der Projektinhaber privat. Das Ergebnis wird vor `T-05` als Nachtrag zu diesem Eintrag festgehalten.
- **Begründung:** Geringster Aufwand und keine laufenden Kosten; ein späterer Domain-Wechsel bleibt möglich (`E-016`).
- **Verworfene Alternativen:** Domain vor dem Launch; externer Monitoring-Dienst.

---

## E-042 – Plan-Prüfung umsetzen, ungenutzte Datensätze und Top-15 in Phase 2

- **Datum:** `2026-11-29`
- **Status:** Entschieden (Projektinhaber, löst `F-37`, `F-38`; «Ja zu allem, nach Empfehlungen arbeiten»)
- **Betroffene Agents:** `Implementierung (WP-047–WP-051), P9, Phase 2`
- **Entscheidung:**
  1. Alle Vorschläge aus `research/13-plan-pruefung.md` werden übernommen: neue Pakete `WP-047`–`WP-050`, `WP-040` geteilt in `WP-040` (Glossar, `/bald/`) und `WP-051` (Methodik), Ergänzungen an bestehenden Paketen, Betriebsregeln `B-08`, `B-09`. Reihenfolge nach Kap. 8 der Prüfung.
  2. **F-37 → Option A:** Die fünf ungenutzten P3-Datensätze (`noaa-uscrn-monthly`, `noaa-gml-ghg-global`, `lr04-benthic-stack`, `uah-msu-v6-1-tlt`, `piomas-sea-ice-volume`) kommen nach P9 in Phase 2 (Epic `E2-11`), zuerst die zwei frei lizenzierten. Der MVP-Umfang bleibt.
  3. **F-38 → Option A:** Neues Epic `E2-10` «Top-15 vervollständigen» (Konsens, Klimamodelle, CO₂ als Pflanzennahrung, Extremwetter, dazu Vulkane) direkt nach `E2-01`.
  4. `T-03` nutzt die Ausgabe **GCB 2026** (erschienen im November 2026, DOI `10.18160/gcp-2026`); IDs und Texte heissen nach `E-037` entsprechend `gcb-2026-*`.
- **Begründung:** Die Prüfung fand keine fehlende Seite, aber Lücken bei Verlinkung, Texten und Prüfwerkzeugen, die günstiger vor dem Seitenbau zu schliessen sind. Der abgenommene MVP-Umfang bleibt unverändert.
- **Verworfene Alternativen:** Datensätze jetzt als Quellenseiten ohne Grafik (F-37 B); Top-15-Lücken in E2-07 einordnen (F-38 B).

---

## Übersicht: Projektinhaber-Entscheidungen & offene Restpunkte

| Fragen-ID | Thema | Dringlichkeit | Status | Verweis Entscheidung |
| :--- | :--- | :--- | :--- | :--- |
| **F-01** | MVP-Zuschnitt & „Lösungen“ in Phase 2 | KRITISCH (vor Runde 2) | **Entschieden (2026-11-28)** | **`E-006`** |
| **F-02** | Ozonloch, Regional DACH & Methodik im MVP | KRITISCH (vor Runde 2) | **Entschieden (2026-11-28)** | **`E-007`** |
| **F-03** | Verschwörungsnarrative (`kondensstreifen` / `chemtrails`) | KRITISCH (vor Runde 2) | **Entschieden (2026-11-28)** | **`E-008`** |
| **F-04** | Betreiberland (`CH`), DACH-Umschaltung & Anteil Umwelt | KRITISCH (vor Runde 2) | **Entschieden (2026-11-28)** | **`E-009`** |
| **F-05** | Datenlizenz-Policy & Fallback für `data/raw/` | KRITISCH (vor Runde 2) | **Entschieden (2026-11-28)** | **`E-010`** |
| **F-06** | Hosting-Wahl (**Cloudflare** → präzisiert in `E-016`) | HOCH (vor Runde 3) | **Entschieden (2026-11-28)** | **`E-011` / `E-016`** |
| **F-07** | Sprache der Daten-Pipeline (**Python**) | HOCH (vor Runde 3) | **Entschieden (2026-11-28)** | **`E-012`** |
| **F-08** | Mapping der P2b-Zusatzbehauptungen | MITTEL (vor Runde 4) | **Entschieden (2026-11-28)** | **`E-013`** |
| **F-09** | Aufteilung `pfas-und-nitrat-panikmache` in Phase 3 | MITTEL (vor Runde 4) | **Entschieden (2026-11-28)** | **`E-014`** |
| **F-10** | Umwelt-Behauptungen mit `stufe: niedrig` behalten | MITTEL (vor Runde 4) | **Entschieden (2026-11-28)** | **`E-015`** |
| **F-06b** | Hosting Cloudflare Workers (`*.workers.dev`) & Domain später | HOCH (vor `P6` 2. Lauf) | **Entschieden (2026-11-28)** | **`E-016`** |
| **F-16** | Automatisierter Text-Linter in `ci.yml` (`P5`) | HOCH (vor `P6` 2. Lauf) | **Entschieden (2026-11-28)** | **`E-017`** |
| **F-17** | API-Tokens / Secrets in GitHub Actions (`P3`) | HOCH (vor `P6` 2. Lauf) | **Entschieden (2026-11-28)** | **`E-018`** |
| **F-18** | ICOS-Lizenzcookie `gcb-2025` manueller Jahresimport (`P3`) | HOCH (vor `P6` 2. Lauf) | **Entschieden (2026-11-28)** | **`E-019`** |
| **F-19** | Rohdateien `> 10 MB` in CI filtern (`W-10`, `P3`) | HOCH (vor `P6` 2. Lauf) | **Entschieden (2026-11-28)** | **`E-020`** |
| **F-23** | Eigene Projektlizenzen `MIT` + `CC-BY-4.0` (`P7`) | HOCH (vor `P6` 2. Lauf) | **Entschieden (2026-11-28)** | **`E-021`** |
| **F-24** | Cloudflare Customer DPA & Analytics aus (`P7`) | HOCH (vor `P6` 2. Lauf) | **Entschieden (2026-11-28)** | **`E-022`** |
| **F-11** | 800k-Einstiegsgrafik im MVP (`CO2` + 2k/800k-Temp.) | MITTEL (vor Runde 4) | **Entschieden (2026-11-28)** | **`E-023`** |
| **F-12** | Holozän-Conundrum im 800k-Zoom vs. Phase 2 | MITTEL (vor Runde 4) | **Entschieden (2026-11-28)** | **`E-024`** |
| **F-13** | Rechtschreibung (**CH `ss` + `«…»`**) | MITTEL (vor Runde 4) | **Entschieden (2026-11-28)** | **`E-025`** |
| **F-14** | Ansprache (**konsequent neutral/unpersönlich**) | MITTEL (vor Runde 4) | **Entschieden (2026-11-28)** | **`E-026`** |
| **F-15** | Geschlechtsneutral ohne Sonderzeichen + Linter-Check (`W-08`) | MITTEL (vor Runde 4) | **Entschieden (2026-11-28)** | **`E-027`** |
| **F-20** | CH-Berichtsdaten ohne Bulk-CSV als Projekt-CSV (`P3`) | MITTEL (vor Runde 4) | **Entschieden (2026-11-28)** | **`E-028`** |
| **F-21** | Impressum ohne Privatadresse (Platzhalter Schlieren, manuell am Ende) | MITTEL (vor Runde 4 / Launch) | **Entschieden (2026-11-28)** | **`E-029`** |
| **F-22** | Lizenz-Rückfragen an GLAMOS und BLV vor Launch (`P7`) | MITTEL (vor Launch) | **Entschieden (2026-11-28)** | **`E-030`** |
| **F-25** | MVP-Ausnahme `nasa-gistemp-v4-ensemble` -> Option (b) `hadcrut-5-2-0-0` | MITTEL (vor Runde 4) | **Entschieden (2026-11-28)** | **`E-031`** |
| **F-26** | Gletscher-Hauptgrafik: WGMS (`CC BY 4.0`) statt GLAMOS (`NC` Fallback) bis Antwort (`P8`) | MITTEL (vor Bau / `P10`) | **Entschieden (2026-11-28)** | **`E-033`** |
| **F-27** | Pro-Kopf-Ansicht «Nur 2 %» im MVP weglassen (Phase 2) (`P8`) | MITTEL (vor Bau / `P10`) | **Entschieden (2026-11-28)** | **`E-034`** |
| **F-28** | Nächster Schritt nach `E-032`: `P10` (Umsetzungsplan) vorziehen vs. direkt bauen | HOCH (jetzt) | **Entschieden (2026-11-28)** | **`E-035`** |
| **F-29** | `research/` ins öffentliche Repo (`P10`) | HOCH | **Entschieden (2026-11-28)** | **`E-036`** |
| **F-30** | Neueste GCB-Ausgabe importieren (`P10`) | MITTEL | **Entschieden (2026-11-28)** | **`E-037`** |
| **F-31** | Seite vor `P9` bekannt machen (`P10`) | NIEDRIG | **Entschieden (2026-11-28)** | **`E-038`** |
| **F-32** | Hover-Verzögerung Quellen-Hinweis 400 ms (UX-Review) | MITTEL | **Entschieden (2026-11-29)** | **`E-040`** |
| **F-33** | Umfang UX-Pakete (nur Paket A) | MITTEL | **Entschieden (2026-11-29)** | **`E-040`** |
| **F-34** | Eigene Domain zum Launch (nein) | MITTEL | **Entschieden (2026-11-29)** | **`E-041`** |
| **F-35** | Betriebsmeldungen als GitHub-Issues | NIEDRIG | **Entschieden (2026-11-29)** | **`E-041`** |
| **F-36** | Fachperson Impressum (privat organisiert) | HOCH | **Entschieden (2026-11-29)** | **`E-041`** |
| **F-37** | Ungenutzte P3-Datensätze → Phase 2 (`E2-11`) | NIEDRIG | **Entschieden (2026-11-29)** | **`E-042`** |
| **F-38** | Top-15 ohne Phase-2-Epic → `E2-10` | NIEDRIG | **Entschieden (2026-11-29)** | **`E-042`** |

---

## P8-Arbeitsfestlegungen (Runde 4, `2026-11-28`) – von P0 abgenommen

*Keine Projektinhaber-Entscheidungen, sondern redaktionelle/technische Festlegungen aus `research/08-architektur.md` und `research/08-seiten.yaml`. Neue Fragen: `F-26`, `F-27` (plus `F-28` aus `E-032`) in `00-offene-fragen.md`.*

| ID | Festlegung | Bezug |
| :--- | :--- | :--- |
| **A-P8-01** | Öffentlicher Slug `nur-zwei-prozent` für `deutschland-nur-zwei-prozent`; Länderperspektive als Anker `#laenderperspektive` (Pflichtlink von `isotopen-kohlenstoffbudget`). | `E-006`, `E-009` |
| **A-P8-02** | `methoden-datenarten` wird als `/methodik/` («So arbeiten wir») ausgeliefert; `/themen/methoden-datenarten/` leitet per 301 weiter. | `E-006`, `E-007` |
| **A-P8-03** | Literaturquellen (IPCC, WMO, GLAMOS-Bericht, Studien) erhalten eigene Quellenseiten mit Feld `quellentyp` und `datenart: null`; Zod-Erweiterung in `P10`. | `E-002`, 06 Kap. 10 |
| **A-P8-04** | W-09: Fetcher nutzt `antarctica2015co2composite-noaa.txt` (NOAA-Studie 17975, bis 2001 CE); Build-Test Komposit vs. `noaa-gml-co2-mlo` im Fenster 1958–1978 (≤ 2 ppm). Law-Dome-Anteil `[UNGEPRÜFT]`, Fallback separate Law-Dome-Datei. | `E-023`, `W-09` |
| **A-P8-05** | DACH-Baseline = verfügbarer Teil von 1850–1900 (CH 1864–1900, DE 1881–1900, AT 1850–1900), im Untertitel benannt. | `E-009` |
| **A-P8-06** | NC-Datensätze `berkeley-earth-hr` und `silso-sunspot-v2` im MVP nur als Quellenlink, nicht als Chart-Serie. | `E-010`, `E-021` |
| **A-P8-07** | `E-027` umgesetzt: `05-kommunikation.md` bereinigt; `05-kommunikation.yaml` um `gender_sonderzeichen_muster` und `anrede_verboten` ergänzt. **Nachziehen:** `rules/05-kommunikation.yaml` im Repo `SeTi100/antischwurb`. | `E-026`, `E-027`, `W-08` |
| **A-P8-08** | Dritte belegte Nachfrage ergänzen, wo die Gesamtlänge sonst unter 400 Wörtern läge *(in `08-architektur.md` Kap. 9 als zweite `A-P8-04` nummeriert; zur Eindeutigkeit als `A-P8-08` geführt)*. | `05-kommunikation.yaml` (400–650 Wörter) |

