# `research/01-themen.md`

## Methodik, Prüfstatus und Daten-Klassifikation

> **Prüfstatus `[UNGEPRÜFT]`:** In diesem Durchlauf war kein direkter Webabruf möglich. Es wurden keine Webseiten live geöffnet und keine DOIs oder tiefen Einzel-URLs geraten. Alle genannten Institutionen, Datensätze, Sachstandsberichte und Einstiegs-URLs stammen aus dem fachwissenschaftlichen Kenntnisstand und sind durchgängig mit `[UNGEPRÜFT]` (Abrufdatum: nicht abgerufen) markiert. Die exakte URL-, Versions- und DOI-Prüfung erfolgt systematisch in **P3**.

**Kategorisierung der Datenarten (verbindlich für das Projekt):**

* **Messung:** Direkte instrumentelle Beobachtung (Thermometer, Gasanalysatoren, Pegel, Satellitenradiometer, Argo-Bojen).
* **Rekonstruktion (Proxy):** Indirekte Ableitung aus natürlichen Archiven (Eiskerne, Baumringe, Sedimente, Korallen, historische Phänologie).
* **Reanalyse:** Physikalisch konsistente Kombination aus Messdaten und Wettermodell (z. B. ERA5); **nicht** unabhängig von den eingespeisten Messdaten.
* **Modell:** Physikalische Klimamodelle (z. B. CMIP6), Lebenszyklusanalysen (LCA) oder ökonomische Schadensmodelle.

**Unabhängigkeits-Hinweis:** Mehrere bekannte Datensätze teilen sich Rohdaten (z. B. greifen HadCRUT5, GISTEMP v4, NOAA GlobalTemp und Berkeley Earth teilweise auf dieselben GHCN-Landstationen und ICOADS-Schiffsdaten zurück). Sie unterscheiden sich primär durch Homogenisierungs- und Interpolationsmethoden. Vollständig datenunabhängige Gegenproben liefern getrennte Messsysteme (z. B. Argo-Ozeanbojen, Satellitenaltimetrie, Satelliten-Radiometer, Bohrlochtemperaturen).

**Bewertungsskala (1–5):**

* **Mythen-Verbreitung:** 1 = kaum Thema in Falschbehauptungen, 5 = allgegenwärtiger Kernmythos im DACH-Raum.
* **Datenlage:** 1 = fragmentiert/kurz/stark umstritten, 5 = jahrzehntelange bis jahrhunderttausendealte, frei verfügbare, mehrfache Primärdatensätze.
* **Relevanz:** 1 = Randthema, 5 = unverzichtbar für Verständnis von Klimakrise oder Umweltverschmutzung.

---

## MVP-Vorschlag (9 Bereiche)

Der MVP bildet eine geschlossene, visuell starke Beweiskette im Stil von *temperaturerecord.org* (Zoom von 800 000 Jahren bis heute), stützt sich fast vollständig auf direkte Messungen und Primär-Proxies mit **Vertrauensstufe HOCH** und integriert bewusst eine Erfolgsgeschichte zur Umweltverschmutzung sowie den DACH-Alltagsbezug.

| # | ID | Bereich | Funktion im MVP |
| --- | --- | --- | --- |
| 1 | `globale-temperatur` | Globale Oberflächentemperatur | Visuelles Herzstück; zeigt fünf parallele Reihen inkl. Unsicherheitsbändern. |
| 2 | `treibhausgase` | Treibhausgase (CO₂, CH₄, N₂O) | Direkt gemessener Treiber seit 1958, nahtlos koppelbar an Eiskerndaten. |
| 3 | `eiszeiten-milankovic` | Eiszeiten, Eiskerne & Milanković-Zyklen | 800 000-Jahre-Zoom; entkräftet „Das Klima hat sich schon immer geändert“. |
| 4 | `isotopen-kohlenstoffbudget` | Isotopen-Signatur & Kohlenstoffbudget | Chemischer Herkunftsnachweis ohne Klimamodelle (Suess-Effekt, O₂-Abfall). |
| 5 | `sonnenaktivitaet` | Sonnenaktivität & kosmische Strahlung | Widerlegt die häufigste Naturursachen-These per direktem Zeitreihen-Overlay. |
| 6 | `ozeanwaerme` | Ozeanwärme & Energieaufnahme | Entkräftet den „Erwärmungspause“-Mythos (> 90 % der Überschusswärme). |
| 7 | `meereis` | Meereis in Arktis & Antarktis | Klare Satellitendaten seit 1979; klärt das Arktis-vs.-Antarktis-Missverständnis. |
| 8 | `ozonloch-erfolgsgeschichte` | Ozonloch & Montreal-Protokoll | Brücke zur Umweltverschmutzung; widerlegt „Internationale Regeln bringen nichts“. |
| 9 | `regional-dach-klima-gletscher` | Regional DACH: Temperatur & Alpengletscher | Direkte Nachprüfbarkeit vor der Haustür (DWD, MeteoSchweiz, GeoSphere, GLAMOS). |

**Warum keine Extremwetter- oder Energiewende-Themen im MVP?** Einzelereignisse (Extremwetter) erfordern probabilistische Erklärungen, und Energiethemen (E-Autos, Wärmepumpen) veralten schnell und sind politisch stark aufgeladen. Der MVP etabliert zuerst maximale Glaubwürdigkeit über unstrittige Langzeit-Messdaten.

---

## Gesamtübersicht aller 53 bewerteten Bereiche

Legende: **[NEU]** = Ergänzung über die Kandidatenliste hinaus. **Risiko: JA** = einfache Widerlegung nicht tragfähig / hohe Fehlinterpretationsgefahr. Vertrauensstufe bezieht sich auf den wissenschaftlichen Kernbefund.

| ID | Bereich | Gruppe | Mythen | Daten | Relevanz | Datenart | Vertrauen | Priorität | Risiko |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `globale-temperatur` | Globale Oberflächentemperatur | klima-grundlagen | 5 | 5 | 5 | Messung, Reanalyse | HOCH | **MVP** | Nein |
| `waermeinseleffekt-messdaten` | Wärmeinseleffekt & Homogenisierung **[NEU]** | klima-grundlagen | 5 | 5 | 5 | Messung | HOCH | Phase-2 | Nein |
| `treibhausgase` | Treibhausgase (CO₂, CH₄, N₂O) | klima-grundlagen | 5 | 5 | 5 | Messung, Proxy | HOCH | **MVP** | Nein |
| `strahlungsantrieb` | Strahlungsantrieb & Energiebilanz | klima-grundlagen | 4 | 4 | 5 | Messung, Modell | HOCH | Phase-2 | Nein |
| `sonnenaktivitaet` | Sonnenaktivität & kosmische Strahlung | klima-grundlagen | 5 | 5 | 5 | Messung, Proxy | HOCH | **MVP** | Nein |
| `vulkanismus` | Vulkane (CO₂ & Aerosole) | klima-grundlagen | 4 | 4 | 4 | Messung, Proxy | HOCH | Phase-2 | Nein |
| `wasserdampf-wolken` | Wasserdampf & Wolken-Rückkopplungen | klima-grundlagen | 4 | 3 | 4 | Messung, Reanalyse, Modell | MITTEL | Phase-2 | **JA** |
| `aerosole-verdunkelung` | Menschliche Aerosole & Verdunkelung **[NEU]** | klima-grundlagen | 4 | 4 | 4 | Messung, Modell | HOCH | Phase-2 | Nein |
| `ozeanwaerme` | Ozeanwärme & Energieaufnahme | klima-grundlagen | 4 | 5 | 5 | Messung | HOCH | **MVP** | Nein |
| `meeresspiegel` | Globaler & regionaler Meeresspiegel | klima-grundlagen | 4 | 5 | 5 | Messung | HOCH | Phase-2 | Nein |
| `meereis` | Meereis (Arktis & Antarktis) | klima-grundlagen | 5 | 5 | 5 | Messung | HOCH | **MVP** | Nein |
| `eisschilde` | Eisschilde (Grönland & Antarktis) | klima-grundlagen | 4 | 5 | 5 | Messung | HOCH | Phase-2 | Nein |
| `gebirgsgletscher` | Globale Gebirgsgletscher | klima-grundlagen | 3 | 5 | 4 | Messung | HOCH | Phase-2 | Nein |
| `permafrost` | Permafrost & Kohlenstoffspeicher | klima-grundlagen | 2 | 3 | 4 | Messung, Modell | MITTEL | Phase-3 | **JA** |
| `schneedecke` | Schneedecke (Nordhalbkugel) | klima-grundlagen | 3 | 4 | 3 | Messung | HOCH | Phase-3 | Nein |
| `ozeanversauerung` | Ozeanversauerung | klima-grundlagen | 3 | 5 | 4 | Messung | HOCH | Phase-2 | Nein |
| `amoc-golfstrom` | Atlantische Umwälzströmung (AMOC) **[NEU]** | klima-grundlagen | 4 | 3 | 4 | Messung, Proxy, Modell | MITTEL | Phase-3 | **JA** |
| `eiszeiten-milankovic` | Eiszeiten & Milanković-Zyklen | palaeo | 5 | 5 | 5 | Proxy | HOCH | **MVP** | Nein |
| `holozaen-2000-jahre` | Holozän & letzte 2000 Jahre | palaeo | 5 | 4 | 5 | Proxy, Messung | HOCH | Phase-2 | Nein |
| `fruehere-warmzeiten` | Frühere Warmzeiten & Tiefzeit | palaeo | 4 | 3 | 4 | Proxy, Modell | MITTEL | Phase-3 | **JA** |
| `isotopen-kohlenstoffbudget` | Isotopen-Signatur & Kohlenstoffbudget | ursachen | 5 | 5 | 5 | Messung | HOCH | **MVP** | Nein |
| `atmosphaerische-fingerabdruecke` | Atmosphärische Fingerabdrücke | ursachen | 3 | 5 | 5 | Messung | HOCH | Phase-2 | Nein |
| `extremwetter-attribution` | Extremwetter & Attributionsforschung | folgen | 5 | 3 | 5 | Messung, Reanalyse, Modell | MITTEL | Phase-2 | **JA** |
| `hitze-gesundheit` | Hitzewellen & Hitzetote | folgen | 4 | 3 | 5 | Messung, Modell | MITTEL | Phase-2 | **JA** |
| `duerre-wasserknappheit` | Dürren & Bodenfeuchte | folgen | 4 | 3 | 4 | Messung, Reanalyse | MITTEL | Phase-3 | **JA** |
| `starkregen-hochwasser` | Starkregen & Überschwemmungen | folgen | 4 | 3 | 4 | Messung | MITTEL | Phase-3 | **JA** |
| `waldbraende` | Wald- und Vegetationsbrände | folgen | 5 | 3 | 4 | Messung | MITTEL | Phase-3 | **JA** |
| `landwirtschaft-ernten` | Landwirtschaft, Ernten & CO₂-Düngung | folgen | 5 | 4 | 5 | Messung, Modell | HOCH | Phase-2 | **JA** |
| `korallenriffe` | Korallenriffe & Korallenbleiche | folgen | 4 | 4 | 4 | Messung | HOCH | Phase-2 | Nein |
| `phaenologie-jahreszeiten` | Phänologie & Jahreszeiten **[NEU]** | folgen | 2 | 5 | 4 | Messung, Proxy | HOCH | Phase-2 | Nein |
| `kipppunkte-erdsystem` | Kipppunkte im Erdsystem **[NEU]** | folgen | 4 | 3 | 5 | Proxy, Modell | MITTEL | Phase-3 | **JA** |
| `modell-trefferquote` | Trefferquote früherer Klimaprognosen | modelle | 5 | 5 | 5 | Messung, Modell | HOCH | Phase-2 | Nein |
| `klimasensitivitaet` | Klimasensitivität (ECS & TCR) | modelle | 4 | 4 | 4 | Proxy, Messung, Modell | HOCH | Phase-3 | **JA** |
| `konsens-peer-review` | Wissenschaftlicher Konsens & Peer-Review | konsens | 5 | 4 | 5 | Meta-Analyse | HOCH | Phase-2 | Nein |
| `methoden-datenarten` | Messung, Proxy, Reanalyse, Modell **[NEU]** | konsens | 4 | 5 | 5 | Methodik | HOCH | Phase-2 | Nein |
| `erneuerbare-energien` | Erneuerbare Energien | loesungen | 5 | 4 | 4 | Messung, Modell | HOCH | Phase-3 | **JA** |
| `elektromobilitaet` | Elektroautos & Lebenszyklus | loesungen | 5 | 4 | 4 | Messung, Modell | HOCH | Phase-3 | **JA** |
| `waermepumpen` | Wärmepumpen im Bestand | loesungen | 5 | 4 | 4 | Messung | HOCH | Phase-3 | Nein |
| `kosten-klimaschutz` | Kosten: Klimaschutz vs. Schäden | loesungen | 5 | 3 | 4 | Modell | MITTEL | Phase-3 | **JA** |
| `luftqualitaet` | Luftqualität (Feinstaub, NOx, Ozon) | umwelt | 4 | 5 | 5 | Messung | HOCH | Phase-2 | Nein |
| `plastik-mikroplastik` | Plastikmüll & Mikroplastik | umwelt | 3 | 3 | 5 | Messung, Modell | MITTEL | Phase-2 | **JA** |
| `wasserqualitaet-grundwasser` | Wasserqualität & Grundwasser | umwelt | 2 | 4 | 4 | Messung | HOCH | Phase-3 | Nein |
| `boeden-degradation` | Böden, Erosion & Versiegelung | umwelt | 2 | 4 | 4 | Messung | HOCH | Phase-3 | Nein |
| `pestizide-insekten` | Pestizide & Insektenrückgang | umwelt | 4 | 3 | 5 | Messung | MITTEL | Phase-3 | **JA** |
| `ozonloch-erfolgsgeschichte` | Ozonloch & Montreal-Protokoll | umwelt | 4 | 5 | 5 | Messung | HOCH | **MVP** | Nein |
| `saurer-regen-erfolgsgeschichte` | Saurer Regen & Entschwefelung | umwelt | 3 | 5 | 4 | Messung | HOCH | Phase-2 | Nein |
| `biodiversitaetsverlust` | Artensterben & Biodiversitätsverlust | umwelt | 4 | 4 | 5 | Messung, Modell | HOCH | Phase-2 | **JA** |
| `entwaldung-landnutzung` | Entwaldung & Landnutzung | umwelt | 3 | 5 | 5 | Messung | HOCH | Phase-2 | Nein |
| `pfas-ewigkeitschemikalien` | PFAS („Ewigkeitschemikalien“) **[NEU]** | umwelt | 3 | 3 | 5 | Messung | MITTEL | Phase-3 | **JA** |
| `stickstoff-ueberduengung` | Stickstoffkreislauf & Nitrat **[NEU]** | umwelt | 3 | 4 | 5 | Messung | HOCH | Phase-3 | Nein |
| `kondensstreifen-geoengineering` | Kondensstreifen & „Chemtrails“ **[NEU]** | umwelt | 4 | 4 | 2 | Messung | HOCH | nicht-aufnehmen | **JA** |
| `lichtverschmutzung` | Lichtverschmutzung & Lärm **[NEU]** | umwelt | 1 | 5 | 3 | Messung | HOCH | nicht-aufnehmen | Nein |
| `regional-dach-klima-gletscher` | Regional DACH: Klima & Alpengletscher | regional | 5 | 5 | 5 | Messung | HOCH | **MVP** | Nein |

*(Hinweis: „Artensterben“ aus dem Kandidatenblock Folgen und „Biodiversitätsverlust“ aus Umwelt wurden zur Vermeidung von Doppelungen in `biodiversitaetsverlust` zusammengeführt.)*

---

## Die 10 neu ergänzten Bereiche (Begründung)

1. **`waermeinseleffekt-messdaten` (Phase-2):** Der Vorwurf „Stationen stehen an Flughäfen / Rohdaten werden nach oben manipuliert“ zählt zu den wirkmächtigsten Einwänden gegen Temperaturreihen. Die Rohdaten-vs.-Homogenisiert-Vergleiche (z. B. Berkeley Earth, ländliche vs. städtische Stationen) lassen sich hervorragend grafisch belegen.
2. **`aerosole-verdunkelung` (Phase-2):** Ohne Sulfat-Aerosole ist weder die leichte Abkühlungsphase ~1940–1975 noch die beschleunigte Erwärmung nach strengeren Schwefelregeln in der Schifffahrt (IMO 2020) verständlich.
3. **`amoc-golfstrom` (Phase-3):** Häufig verzerrt durch beide Extreme („Europa friert bald ein“ vs. „Nur Panikmache“). Wichtig für realistische Risiko-Einordnung.
4. **`phaenologie-jahreszeiten` (Phase-2):** Über 100 Jahre alte Beobachtungsreihen (Apfelblüte, Kirschblüte Kyoto, Weinlese) liefern einen biologischen, völlig thermometerunabhängigen Nachweis der Erwärmung.
5. **`kipppunkte-erdsystem` (Phase-3):** Zentraler Begriff der Klimadebatte, der oft zwischen Verharmlosung und Fatalismus („Alles zu spät“) zerrieben wird.
6. **`methoden-datenarten` (Phase-2):** Entkräftet das Totschlagargument „Das sind doch alles nur Computermodelle“ und erklärt die Daten-Tags der gesamten Webseite.
7. **`pfas-ewigkeitschemikalien` (Phase-3):** Eines der größten aktuellen Umweltthemen im DACH-Raum mit hoher Relevanz für Trinkwasser und Gesundheit.
8. **`stickstoff-ueberduengung` (Phase-3):** Überschrittene planetare Belastungsgrenze mit direktem DACH-Bezug (Nitrat im Grundwasser, Eutrophierung von Ostsee und Seen), die im Schatten der CO₂-Debatte oft übersehen wird.
9. **`kondensstreifen-geoengineering` (`nicht-aufnehmen`):** Bewusst geprüft und ausgegrenzt: Hohe Verbreitung im Verschwörungsmilieu, würde das Projekt aber vom Kernthema Klimakrise/Umweltverschmutzung in allgemeine Verschwörungsdebatten abdrängen.
10. **`lichtverschmutzung` (`nicht-aufnehmen`):** Bewusst geprüft und ausgegrenzt: Exzellente Satellitendaten, aber praktisch keine organisierten Leugnungsmythen.

---

## Risikobereiche: Wo eine einfache Widerlegung NICHT trägt

In diesen Bereichen führt eine verkürzte Widerlegung zu wissenschaftlich angreifbaren Aussagen. Sie brauchen zwingend breite Unsicherheitsbänder, genaue Begriffsdefinitionen und eine prominente Box „Was man hier leicht falsch versteht“.

* **`extremwetter-attribution`:** Ein einzelnes Unwetter ist nie „zu 100 % durch den Klimawandel verursacht“. Attributionsstudien liefern **Wahrscheinlichkeitsfaktoren** und **Intensitätsänderungen** – beides mit großen Konfidenzintervallen.
* **`waldbraende`:** Global nimmt die verbrannte Gesamtfläche laut Satellitendaten (MODIS) sogar leicht ab, vor allem durch veränderte Landnutzung in afrikanischen Savannen. Gleichzeitig nehmen Fläche und Intensität von **Waldbränden** in borealen und mediterranen Regionen deutlich zu. Wer „Brände nehmen überall zu“ behauptet, ist sofort widerlegbar.
* **`duerre-wasserknappheit` & `starkregen-hochwasser`:** Meteorologische, landwirtschaftliche und hydrologische Dürre folgen teils unterschiedlichen Trends. Hochwasserschäden hängen massiv von Flussverbauung, Versiegelung und Bebauung in Überschwemmungsgebieten ab – steigende Schäden beweisen allein noch keinen Niederschlagstrend.
* **`hitze-gesundheit`:** Hitzetote werden statistisch als Übersterblichkeit modelliert, nicht auf Totenscheinen gezählt. Zudem kursiert das Gegenargument „Es sterben mehr Menschen an Kälte als an Hitze“ – eine seriöse Darstellung muss Nettoeffekte, demografische Alterung und Anpassung sauber trennen.
* **`landwirtschaft-ernten`:** Der CO₂-Düngeeffekt existiert tatsächlich (vor allem bei C3-Pflanzen wie Weizen) und globale Gesamternten sind durch Züchtung und Düngung gestiegen. Der Fehlschluss liegt in der Gleichsetzung von Ertragszuwachs durch Technik mit einem Netto-Vorteil der Erwärmung (Hitzestress, Dürre, sinkender Nährstoffgehalt).
* **`wasserdampf-wolken` & `klimasensitivitaet`:** Wolken-Rückkopplungen bilden die größte Unsicherheitsquelle in Klimamodellen. Eine Widerlegung muss offen zeigen, dass die Gleichgewichts-Klimasensitivität eine Spanne (sehr wahrscheinlich ca. 2–5 °C) und keine einzelne Zahl ist.
* **`amoc-golfstrom`, `permafrost` & `kipppunkte-erdsystem`:** Direkte AMOC-Messungen (RAPID-Array) laufen erst seit 2004; Kipppunkt-Schwellenwerte haben breite Spannen. Überzogene Weltuntergangs-Daten schaden der Glaubwürdigkeit genauso wie Verharmlosung.
* **`fruehere-warmzeiten`:** Tiefzeit-Proxies (Millionen Jahre) haben hohe zeitliche und thermische Unsicherheiten und andere Kontinentalkonfigurationen. Vergleichbarkeit mit heutiger Änderungsrate ist entscheidend.
* **`plastik-mikroplastik` & `pfas-ewigkeitschemikalien`:** Die Verbreitung in Umwelt und menschlichem Gewebe ist gut belegt, konkrete Kausalnachweise zu Krankheitsbildern beim Menschen (besonders bei Mikroplastik) sind jedoch noch im Fluss.
* **`pestizide-insekten` & `biodiversitaetsverlust`:** Der Insektenrückgang ist multikausal (Lebensraumverlust, intensive Landwirtschaft, Pestizide, Licht, Klima); Krefelder Daten werden oft unzulässig auf ganz Europa verallgemeinert. Der Living Planet Index misst durchschnittliche Populationsveränderungen untersuchter Wirbeltierpopulationen, nicht den Anteil ausgestorbener Arten.
* **`erneuerbare-energien`, `elektromobilitaet` & `kosten-klimaschutz`:** Ergebnisse hängen stark von Systemgrenzen, Strommix (DE vs. AT vs. CH), Betrachtungsjahr und ökonomischen Diskontraten ab. Hoher Aktualisierungsbedarf.

---

## Übergabe an P2, P3 und P8

* **An P2 (Mythen pro Bereich):** Zuerst die **9 MVP-Bereiche** bearbeiten; für jeden Bereich 3–6 der häufigsten DACH-Mythen mit dem „Was daran stimmt“-Kern und dem konkreten Fehlschluss ausarbeiten. Bei allen mit `Risiko: JA` markierten Bereichen vorab die häufigsten Übertreibungen *beider* Seiten notieren.
* **An P3 (Datensatz-Kandidaten & Quellenprüfung):** Alle `kandidaten_datensaetze` und `quellen` aus `research/01-themen.yaml` (aktuell durchgängig `[UNGEPRÜFT]`) live abrufen, exakte Versionsnummern, DOIs, Lizenzen, Update-Zyklen und Rohdaten-Überschneidungen prüfen. Priorität auf die 9 MVP-Bereiche (Ziel: mindestens zwei unabhängige Primärquellen je Grafik).
* **An P8 (Redaktion, UX & Architektur):** Daten-Typ-Badges (`Messung`, `Proxy`, `Reanalyse`, `Modell`) und das Pflichtmodul „Was man hier leicht falsch versteht“ als feste Komponenten einplanen – besonders für Risikobereiche und die Brücken-Seite `methoden-datenarten`.

---

## Fragen an den Projektinhaber

1. **Betreiberland (DE, AT oder CH):** Welches Land gilt rechtlich (Impressum) und redaktionell als Hauptanker? Dies steuert u. a. die Priorisierung zwischen DWD/UBA, GeoSphere/UBA AT und MeteoSchweiz/BAFU.
2. **Scope „Lösungen & Energie“ (`erneuerbare-energien`, `elektromobilitaet`, `waermepumpen`, `kosten-klimaschutz`):** Sollen diese ab Phase 3 aufgenommen werden (erhöhter Wartungsaufwand, länderspezifische Strommixe DE/AT/CH, stärkere Politisierung) oder soll das Projekt strikt bei naturwissenschaftlichen Klima- und Umweltdaten bleiben?
3. **MVP-Zuschnitt (9 Bereiche):** Passt die bewusste Aufnahme von `ozonloch-erfolgsgeschichte` (Umweltverschmutzung/Erfolgsbeispiel) und `regional-dach-klima-gletscher` im MVP, oder soll der MVP rein global-klimaphysikalisch starten?
4. **Abgrenzung Verschwörungsmythen (`kondensstreifen-geoengineering`):** Einverstanden mit `nicht-aufnehmen`, um keine Angriffsfläche außerhalb des Kernthemas zu öffnen?
5. **Lizenz-Policy für das GitHub-Repository:** Sollen für P3 ausschließlich Datensätze mit explizit offener Weiterverbreitungslizenz (z. B. CC-BY, CC0, US Public Domain, Open Government Data DACH) zugelassen werden, damit Rohdaten rechtssicher mit Prüfsumme im Repo gespeichert werden können?
6. **Priorisierung von `waermeinseleffekt-messdaten` und `methoden-datenarten`:** Sollen diese beiden Vertrauens- und Einordnungsbausteine ggf. von Phase-2 als Begleitseiten in den MVP vorgezogen werden (dann 10–11 Bereiche)?
