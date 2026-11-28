# `research/02-behauptungen.md` (Korrekturrunde 1/2, Stand: 28.11.2026)

## Änderungsprotokoll (Korrekturrunde 1/2 – Umsetzung E-003 bis E-009)

Alle sechs Punkte der Mängelliste aus Prüfung 1 wurden am 28.11.2026 vollständig umgesetzt:

1. **MVP-Lücken geschlossen (`E-006`, `E-007`):** Fünf neue, quellenbelegte Kern-Behauptungen ergänzt – je zwei zu `ozonloch-erfolgsgeschichte` (`ozonloch-war-panikmache`, `ozonloch-schrumpft-nicht-verbot-nutzlos`) und `regional-dach-klima-gletscher` (`alpengletscher-waren-frueher-schon-klein`, `dach-erwaermt-sich-kaum`) sowie eine zu `ozeanwaerme` (`ozeane-kuehlen-ab`). Alle 10 MVP-Bereiche plus `methoden-datenarten` sind damit jeweils mindestens einmal primär über `bereich` abgedeckt.
2. **Verschwörungsnarrativ entfernt (`E-008`):** `chemtrails-wettermanipulation` wurde vollständig aus beiden Dateien gestrichen. Gesamtumfang: **46 Kern-Behauptungen** (`42 − 1 + 5`).
3. **Verbindliches P1-Taxonomie-Mapping (`E-003`, `E-006`):** Alle 7 vorläufigen Bereichs-IDs wurden zu 100 % durch gültige P1-IDs aus `research/01-themen.yaml` ersetzt (ergänzt um `sekundaer_bereiche` für Querverbindungen, z. B. `deutschland-nur-zwei-prozent` primär unter `isotopen-kohlenstoffbudget` für den MVP).
4. **Regel-B-Konflikt bei `vertrauen` und `quellen` bereinigt (`E-004`):**
   - Für alle fünf bisher mit 0 geprüften Quellen geführten Behauptungen (`erneuerbare-nicht-grundlastfaehig`, `recycling-loest-muellproblem`, `eisbaeren-nehmen-zu`, `windraeder-toeten-voegel-insekten`, `pestizide-ungefaehrlich-unter-grenzwert`) wurden jeweils mindestens zwei unabhängige, geprüfte Fach-/Behördenquellen recherchiert.
   - Verbreitungsstudien (`Coan et al.`, `Lamb et al.`) und Sekundärquellen (`klimafakten.de`) wurden restlos aus `quellen` entfernt und verbleiben ausschließlich in `verbreitung.beleg`.
   - Bei `klima-eiszeit-1970er` und `wettervorhersage-keine-woche` wurde jeweils eine zweite unabhängige geprüfte Fachquelle ergänzt.
   - Alle verbleibenden Einträge mit aktuell nur einer geprüften Fachquelle (`sonne-ist-schuld`, `klima-mittelalterliche-warmzeit`, `wasserdampf-wichtiger`, `co2-ist-pflanzennahrung`, `individuelle-massnahmen-nutzlos`, `luft-ist-heute-sauber-genug`, `mikroplastik-nur-kosmetik`) wurden konsequent auf `vertrauen: MITTEL (vorläufig bis P3-Prüfung)` gesetzt. Kein einziger Eintrag führt mehr `vertrauen: HOCH` ohne mindestens zwei geprüfte unabhängige Fachquellen.
5. **Umwelt-Verbreitungsbelege geprüft (`E-009`):** Alle 6 bisher mit `[UNGEPRÜFT]` markierten `verbreitung.beleg`-Felder wurden geprüft. Vier erhielten direkte DACH-Belege (`luft-ist-heute-sauber-genug`, `pfas-und-nitrat-panikmache`, `plastik-in-europa-kein-problem`, `recycling-loest-muellproblem`, wobei `plastik-in-europa-kein-problem` mangels quantitativer Häufigkeitsstudie von `hoch` auf `mittel` abgestuft wurde); zwei (`insektensterben-nur-windschutzscheibe`, `pestizide-ungefaehrlich-unter-grenzwert`) wurden mangels quantitativer Faktencheck-Statistik transparent auf `niedrig` abgestuft.
6. **Quellen-URL-Hygiene & Schweiz-Fokus (`E-009`):** ResearchGate- und Vorlesungs-PDF-Links bei `kein-wissenschaftlicher-konsens`, `klimamodelle-liegen-immer-falsch` und `e-autos-schlechter-als-verbrenner` wurden durch offizielle DOI- bzw. Institutions-URLs ersetzt (`doi.org`, UNECE/ICCT). Nationale Quellen priorisieren nun Schweiz (`CH`) (MeteoSchweiz, BAFU, GLAMOS, ElCom, Eawag, ETH-Umweltpanel) mit knappen DE/AT-Kontextdaten (DWD, GeoSphere Austria, UBA, Bundesnetzagentur).

---

## Empirische Grundlage: Häufigkeit und Verschiebung der Narrative

Die Forschung zur Klima-Desinformation belegt seit 2018 eine klare Verschiebung von der Leugnung physikalischer Grundtatsachen („Old Denial“) hin zu Angriffen auf Lösungen, Kosten und die Glaubwürdigkeit der Wissenschaft („New Denial“ / Verzögerungsdiskurse):

- **CARDS-Taxonomie (Coan et al., 2021, *Scientific Reports*, DOI 10.1038/s41598-021-01714-4):** Gliedert ablehnende Klima-Behauptungen in 5 Hauptkategorien (Es passiert nicht, Nicht der Mensch, Nicht schlimm, Lösungen funktionieren nicht, Wissenschaft/Bewegung unzuverlässig). Außerhalb der Kategorien 4 und 5 ist „natürliche Zyklen“ (*natural cycles*) der häufigste Einzeleinwand.
- **Plattform-Verschiebung „Old Denial“ -> „New Denial“ (CCDH, 2024):** Auf YouTube (4 458 Stunden Material, 2018–2023) stieg „New Denial“ (Kat. 3–5) von 35 % auf 70 %, während „Old Denial“ (Kat. 1–2) von 65 % auf 30 % fiel. Größter Zuwachs: Lösungen funktionieren nicht (+21,4 Prozentpunkte) und Wissenschaft/Bewegung unzuverlässig (+12 Prozentpunkte).
- **Soziale Medien in Europa (Analyse & Tall, 2024):** Auf X/Twitter entfielen 57 % aller erfassten Klimamythen auf Kat. 4 (Lösungen) und 24 % auf Kat. 5 (Wissenschaft/Bewegung).
- **Verzögerungsdiskurse (Lamb et al., 2020, *Global Sustainability*, DOI 10.1017/sus.2020.13):** 12 Verzögerungsstrategien in 4 Gruppen (Verantwortung umlenken, nicht-transformative Lösungen, Nachteile betonen, Kapitulation).
- **Deutschsprachiger Raum (CORRECTIV, klimafakten.de, klimaaktiv.at, ISD):** Neben internationalen Klassikern dominieren DACH-spezifische Debatten zu nationalen Emissionsanteilen („Nur 2 %“), Alpengletschern, TV-Wetterkarten, Wärmepumpen im Altbau, E-Autos, Windkraft und Waldbrand-Brandstiftung.

---

## Vollständige Abdeckung der MVP-Bereiche (`E-006`, `E-007`)

| MVP-Bereich (`01-themen.yaml`) | Primär zugeordnete Behauptungen (`bereich`) | Sekundäre Verknüpfungen (`sekundaer_bereiche`) |
| :--- | :--- | :--- |
| `globale-temperatur` | `klima-es-wird-kaelter-wetter`, `klima-erwaermungspause` | `klima-gab-es-schon-immer`, `klima-waermeinseleffekt`, `klima-daten-manipuliert`, `klima-mittelalterliche-warmzeit`, `klima-eiszeit-1970er`, `erwaermung-ist-angenehm`, `ozeane-kuehlen-ab`, `dach-erwaermt-sich-kaum`, `wettervorhersage-keine-woche` |
| `waermeinseleffekt-messdaten` | `klima-waermeinseleffekt`, `klima-daten-manipuliert` | — |
| `treibhausgase` | `co2-nur-004-prozent` | `co2-mensch-anteil-winzig`, `co2-folgt-temperatur`, `co2-saettigung`, `co2-ist-pflanzennahrung` |
| `eiszeiten-milankovic` | `klima-gab-es-schon-immer`, `co2-folgt-temperatur` | `erwaermung-ist-angenehm` |
| `isotopen-kohlenstoffbudget` | `co2-mensch-anteil-winzig`, `deutschland-nur-zwei-prozent`, `china-baut-kohlekraftwerke` | `vulkane-mehr-co2`, `co2-folgt-temperatur`, `technologie-loest-problem-spaeter`, `individuelle-massnahmen-nutzlos` |
| `sonnenaktivitaet` | `sonne-ist-schuld` | — |
| `ozeanwaerme` | `ozeane-kuehlen-ab` | `klima-erwaermungspause`, `meeresspiegel-steigt-kaum` |
| `meereis` | `klima-antarktis-eis-waechst`, `eisbaeren-nehmen-zu` | — |
| `ozonloch-erfolgsgeschichte` | `ozonloch-war-panikmache`, `ozonloch-schrumpft-nicht-verbot-nutzlos` | — |
| `regional-dach-klima-gletscher` | `alpengletscher-waren-frueher-schon-klein`, `dach-erwaermt-sich-kaum` | `klima-es-wird-kaelter-wetter` |
| `methoden-datenarten` *(MVP-Begleitseite)* | `wettervorhersage-keine-woche` | `klima-daten-manipuliert`, `klimamodelle-liegen-immer-falsch` |

*Hinweis zu Phase 2 (`E-006`): Die vier Lösungs-Bereiche (`erneuerbare-energien`, `elektromobilitaet`, `waermepumpen`, `kosten-klimaschutz`) folgen unmittelbar nach dem MVP in Phase 2 und sind vollständig im Katalog ausgearbeitet.*

---

## Die 15 häufigsten Kern-Behauptungen (vollständige Priorisierungs-Tabelle)

| Rang | ID | P1-`bereich` | Phase (`E-006`) | Kern-Behauptung | Empirischer Verbreitungsbeleg (Abruf: 28.11.2026) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | `klima-gab-es-schon-immer` | `eiszeiten-milankovic` | **MVP** | Das Klima hat sich auf der Erde schon immer gewandelt. | CARDS häufigster Einzel-Sub-Claim außerhalb Kat. 4/5 (natural cycles); Skeptical Science Rang 1 (4,3 %); CORRECTIV; klimaaktiv.at |
| 2 | `deutschland-nur-zwei-prozent` | `isotopen-kohlenstoffbudget` | **MVP** | Die Schweiz (bzw. DE/AT) verursacht unter 2 % der Emissionen – unser Handeln bringt nichts. | Lamb et al. 2020 (Redirect responsibility / Free rider); klimafakten.de Schwerpunkt-Analysen |
| 3 | `erneuerbare-nicht-grundlastfaehig` | `erneuerbare-energien` | Phase 2 | Wind und Sonne liefern bei Dunkelflaute keinen Strom – das Netz bricht zusammen. | CCDH 2024 (Kat. 4: +21,4 Pp.); Coan et al. 2021 (Clean energy won't work); Analyse & Tall 2024 (57 % auf X) |
| 4 | `klimaschutz-zerstoert-wirtschaft` | `kosten-klimaschutz` | Phase 2 | Klimaschutz ruiniert die Wirtschaft und ist viel zu teuer. | Coan et al. 2021 (Climate policies are harmful); Lamb et al. 2020; CCDH 2024; klimaaktiv.at; Skeptical Science Rang 38 |
| 5 | `sonne-ist-schuld` | `sonnenaktivitaet` | **MVP** | Die Sonne und kosmische Strahlung sind schuld an der Erwärmung, nicht der Mensch. | Skeptical Science Rang 2 (4,2 %) & Rang 21 (1,5 %); CARDS Kat. 2 |
| 6 | `kein-wissenschaftlicher-konsens` | `konsens-peer-review` | Phase 2 | Die Wissenschaft ist sich beim menschengemachten Klimawandel gar nicht einig. | Skeptical Science Rang 4 (3,1 %); CCDH 2024 (Kat. 5 +12 Pp.); Analyse & Tall 2024 (24 % auf X) |
| 7 | `klima-daten-manipuliert` | `waermeinseleffekt-messdaten` | **MVP** | Temperaturdaten (und Wetterkarten) werden nachträglich manipuliert. | Skeptical Science Rang 7 (2,3 %); CCDH 2024 (Kat. 5); CORRECTIV Top-10-Faktencheck |
| 8 | `waermepumpen-funktionieren-nicht-altbau` | `waermepumpen` | Phase 2 | Wärmepumpen funktionieren im Altbau oder bei starkem Frost nicht. | CCDH 2024 (Kat. 4); ISD / Energiezukunft-Analyse; CORRECTIV |
| 9 | `e-autos-schlechter-als-verbrenner` | `elektromobilitaet` | Phase 2 | Elektroautos sind wegen der Batterie klimaschädlicher als Verbrenner. | CCDH 2024 (Kat. 4); CORRECTIV Jahresrückblick der hartnäckigsten Falschmeldungen |
| 10 | `china-baut-kohlekraftwerke` | `isotopen-kohlenstoffbudget` | **MVP** | Solange China und Indien Kohlekraftwerke bauen, ist Klimaschutz hier sinnlos. | Lamb et al. 2020 (Whataboutism); klimafakten.de |
| 11 | `klima-es-wird-kaelter-wetter` | `globale-temperatur` | **MVP** | Es schneit doch noch und dieser Sommer war kühl – wo bleibt die Erderwärmung? | Skeptical Science Rang 5 (3,1 %) & Rang 23 (1,3 %); CARDS Kat. 1; CORRECTIV |
| 12 | `klimamodelle-liegen-immer-falsch` | `modell-trefferquote` | Phase 2 | Klimamodelle sind völlig unzuverlässig und lagen schon immer falsch. | Skeptical Science Rang 6 (2,9 %); CARDS Kat. 5; CCDH 2024 |
| 13 | `co2-nur-004-prozent` | `treibhausgase` | **MVP** | CO₂ macht nur 0,04 % der Luft aus – das kann das Klima gar nicht beeinflussen. | Skeptical Science Rang 30 (1,0 %) & Rang 77 (0,3 %); CARDS Kat. 2 |
| 14 | `co2-ist-pflanzennahrung` | `landwirtschaft-ernten` | Phase 2 | Mehr CO₂ ist gut für die Natur, weil es Pflanzennahrung ist. | Skeptical Science Rang 3 (3,9 %) & Rang 43 (0,7 %); CORRECTIV; CCDH 2024 Kat. 3 |
| 15 | `extremwetter-nimmt-nicht-zu` | `extremwetter-attribution` | Phase 2 | Extremwetter nimmt gar nicht zu – es wird nur mehr darüber berichtet. | Skeptical Science Rang 24 (1,3 %) & Rang 18 (1,5 %); CORRECTIV |

---

## Offene Punkte & Übergabe an Runde 2 (P3, P4, P5)

- **An P3 (Daten- & Quellen-Recherche):** Alle 7 Einträge mit vorläufigem `vertrauen: MITTEL` wegen noch einer ausstehenden `[UNGEPRÜFT]`-Quelle (`sonne-ist-schuld`, `klima-mittelalterliche-warmzeit`, `wasserdampf-wichtiger`, `co2-ist-pflanzennahrung`, `individuelle-massnahmen-nutzlos`, `luft-ist-heute-sauber-genug`, `mikroplastik-nur-kosmetik`) sind direkt als P3-Prüfliste markiert – besonders `sonne-ist-schuld` (PMOD/WRC Davos & NASA TSIS-1) hat als MVP-Bereich erste Priorität.
- **An P4 (Grafik-Design):** Für `ozonloch-erfolgsgeschichte` (WMO/UNEP 2022/2026 & BAFU) und `regional-dach-klima-gletscher` (GLAMOS 2025/2026: -5,5 % Volumenverlust 2026, fast 20 % seit 2021; MeteoSchweiz ab 1864; UBA/DWD ab 1881; GeoSphere Austria ab 1767) liegen nun tagesaktuelle, geprüfte Kernkennzahlen vor.
- **An P5 (Verständlichkeitstests):** Alle 46 `wahrer_kern`- und `antwort_ein_satz`-Texte sind frei von Fachjargon und Spott; die neuen Schweiz-/DACH-Formulierungen sollten gezielt mit Lesenden aus CH, DE und AT gegengelesen werden.

---

## Fragen an den Projektinhaber

1. **Mapping von Zusatzbehauptungen ohne 1:1-P1-Bereich (`F-08`):** Behauptungen wie `technologie-loest-problem-spaeter` und `individuelle-massnahmen-nutzlos` wurden vorläufig auf `kosten-klimaschutz` (mit `sekundaer_bereiche: [isotopen-kohlenstoffbudget, erneuerbare-energien]`) gemappt, `recycling-loest-muellproblem` auf `plastik-mikroplastik` und `pfas-und-nitrat-panikmache` auf `pfas-ewigkeitschemikalien` (mit `sekundaer_bereiche: [stickstoff-ueberduengung]`). Soll `pfas-und-nitrat-panikmache` für Phase 3 in zwei getrennte Behauptungen (PFAS vs. Nitrat) aufgeteilt werden?
2. **Umwelt-Behauptungen mit `verbreitung.stufe: niedrig`:** Bei `insektensterben-nur-windschutzscheibe` und `pestizide-ungefaehrlich-unter-grenzwert` wurden mangels quantitativer Faktencheck-Zählungen die Stufen transparent auf `niedrig` herabgesetzt. Sollen beide dennoch unverändert im Phase-3-Bestand bleiben?

*(Maschinenlesbarer Katalog: `research/02-behauptungen.yaml`, 46 Behauptungen – von P0 abgenommen am 28.11.2026.)*
