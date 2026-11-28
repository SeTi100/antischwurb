# `research/04-proxys.md` – Proxys und Paläoklima

> *(Hinweis P0: Der Anfang des Dokuments vor Abschnitt 2 wurde im Chat-Output abgeschnitten; Abschnitt 1 wurde deshalb originalgetreu aus `research/04-proxys.yaml` ergänzt.)*

---

## 1. Eisbohrkerne – Eingeschlossene Gasblasen (`eisbohrkerne-gasblasen`)

* **Physikalisches Prinzip:** Neuschnee in der Antarktis wird über Jahrzehnte durch darüberliegenden Schnee zu porösem Firn und schließlich zu gasdichtem Eis zusammengepresst. In etwa 50 bis 120 Metern Tiefe schließen sich die Luftkanäle zu winzigen Blasen, die echte Proben der damaligen Luft einschließen. Im Labor werden diese Gase aus dem Eis gelöst und direkt auf CO₂, Methan und Lachgas gemessen. Weil sich CO₂ weltweit rasch in der Atmosphäre mischt, spiegelt ein staubarmer antarktischer Eiskern den globalen CO₂-Gehalt der Erde wider.
* **Eichung:** Direkte Laboranalyse (Gaschromatographie, Massenspektrometrie oder Laserspektroskopie) nach trockener mechanischer Extraktion im Vakuum (vermeidet Karbonat-Reaktionen im Schmelzwasser). Gegenprobe über direkten Überlappungszeitraum 1958–1978 zwischen schneereichen Kernen (Law Dome) und direkten Luftmessungen (Mauna Loa / Südpol): Übereinstimmung auf ca. ± 1 bis 2 ppm.
* **Zeitliche Auflösung & Datierungsgenauigkeit:** Stark abhängig von der Schneefallrate: ca. 10–20 Jahre in küstennahen Kernen mit viel Schnee (Law Dome), ca. 20–50 Jahre in WAIS Divide, ca. 200–600 Jahre im extrem trockenen Inneren der Ostantarktis (EPICA Dome C, Vostok) während Eiszeiten. Eisalter über Jahreslagenzählung (junge Schichten), Vulkanhorizonte, $^{10}\text{Be}$-Spitzen und Eisflussmodelle (Unsicherheit wenige Jahre im Spätholozän bis ± 1 000–6 000 Jahre nahe 800 000 BP). Entscheidend ist die Gas-Eis-Altersdifferenz (Delta-age: Gas ist jünger als umgebendes Eis, ca. 30–40 Jahre in Law Dome bis 2 000–5 000 Jahre in Dome C während Eiszeiten), eingegrenzt über Stickstoffisotope ($\delta^{15}\text{N}$) im Firn.
* **Grenzen:**
  * *Firn-Glättung:* Offene Luftdiffusion im Firn mittelt jede Blase über Jahrzehnte bis Jahrhunderte; sehr kurze mehrjährige Spitzen werden in tiefen Ostantarktis-Kernen verwischt (nicht in Law Dome).
  * *Delta-age-Unsicherheit:* Da Gas jünger ist als das umgebende Eis, erfordert der zeitliche Vergleich zwischen CO₂ und Eistemperatur präzise Firn- und $\delta^{15}\text{N}$-Korrekturen.
  * *Staub-Artefakte in Grönland:* Kalkhaltiger Staub im Grönland-Eis kann in-situ zusätzliches CO₂ erzeugen; belastbare CO₂-Kurven stammen daher nur aus der Antarktis ($\text{CH}_4$ ist in beiden Polen nutzbar).
  * *Clathrat-Umwandlung:* Unter hohem Druck in großer Tiefe bilden sich feste Gashydrate, was sorgfältige Probenbehandlung erfordert.
* **Unabhängige Bestätigung:** `synthese-eiskerne-800k-co2`, `meeressedimente`, `eisbohrkerne-isotope`.
* **Typische Fehlinterpretationen:**
  * `co2-folgt-temperatur`: Am Ende früherer Eiszeiten stießen Erdbahnzyklen zunächst eine leichte Erwärmung an, woraufhin CO₂ aus den Ozeanen freigesetzt wurde. Der früher oft zitierte 800-Jahres-Verzug war jedoch größtenteils eine Folge von Delta-age-Unsicherheiten (neuere $\delta^{15}\text{N}$-Datierungen zeigen in der Antarktis einen Verzug unter ~200 Jahren), und über 90 Prozent der weltweiten Erwärmung folgten erst nach dem CO₂-Anstieg als Rückkopplungs-Verstärker.
  * `klima-gab-es-schon-immer`: Ein längerer Anstieg auf heutige Werte (426,69 ppm im Okt. 2026) wäre selbst bei 500-jähriger Glättung in Dome C deutlich sichtbar – und hochauflösende Kerne (Law Dome, WAIS Divide) schließen schnelle unbemerkte Sprünge im Holozän und am letzten Eiszeitende aus.
* **Vertrauensstufe:** MITTEL (vorläufig – unstrittiger Fachkonsens; Primärdatensätze EPICA/Law Dome/WAIS im aktuellen Lauf `[UNGEPRÜFT]` für P3; NOAA-Überlappung in P2 geprüft).

---

## 2. Eisbohrkerne – Wasserisotope (`eisbohrkerne-isotope`)

* **Physikalisches Prinzip:** Wassermoleküle gibt es in leichteren und schwereren Varianten, je nachdem, ob normaler Sauerstoff ($^{16}\text{O}$) und Wasserstoff ($^{1}\text{H}$) oder die schwereren Isotope $^{18}\text{O}$ und Deuterium ($^{2}\text{H}$ bzw. $\text{D}$) eingebaut sind. Verdunstet Meerwasser und zieht als feuchte Luft Richtung Pol, kondensieren die schwereren Moleküle bevorzugt aus und fallen unterwegs als Regen oder Schnee. Je kälter es auf diesem Weg und über dem Eisschild ist, desto weniger schwere Isotope bleiben im fallenden Schnee zurück. Das gemessene Verhältnis ($\delta^{18}\text{O}$ oder $\delta\text{D}$) im Eis dient daher als natürliches Paläo-Thermometer für den jeweiligen Pol.
* **Eichung:** Zunächst wird der Zusammenhang zwischen heutiger lokaler Jahrestemperatur und Isotopenverhältnis im Oberflächenschnee bestimmt. Weil sich über Eiszeiten hinweg auch Herkunftsgebiet der Luft, Meereisgrenze und Schneefall-Saisonalität ändern, wird diese räumliche Eichung durch zwei unabhängige physikalische Methoden kalibriert: Bohrloch-Thermometrie (Temperaturprofil tief im Eis speichert frühere Oberflächentemperaturen) und Stickstoff-/Argon-Isotope ($\delta^{15}\text{N}$, $\delta^{40}\text{Ar}$) in Luftblasen (messen die genaue Größe abrupter Temperatursprünge).
* **Zeitliche Auflösung & Datierungsgenauigkeit:** In den obersten Jahrhunderten bis wenigen Jahrtausenden (v. a. Grönland, WAIS Divide) jahresgenau bis saisonal; in großer Tiefe drückt das Eis die Jahresschichten extrem dünn, sodass in 400 000–800 000 Jahre altem Dome-C-Eis eine Probe mehrere Jahrzehnte bis Jahrhunderte mittelt. Datierung über Jahreslagen (bis ca. 60 000 J. in Grönland), Vulkanhorizonte, kosmogene Isotope ($^{10}\text{Be}$) und Eisflussmodelle (Unsicherheit von wenigen Jahren in der Neuzeit bis ±3 000–6 000 Jahre nahe 800 000 BP).
* **Grenzen:**
  * *Regional statt global & polare Verstärkung:* Ein Eiskern misst nur die Temperatur über dem jeweiligen Eisschild (Antarktis oder Grönland). Weil sich Polarregionen etwa doppelt so stark ändern wie der globale Durchschnitt, entspricht ein Eiszeit-Sprung von ~9–10 °C in Dome C nur etwa 4–6 °C im weltweiten Mittel.
  * *Eisschild-Höhe:* Wächst oder schrumpft der Eisschild um hunderte Meter, wird es oben allein wegen der Höhenlage kälter oder wärmer.
  * *Niederschlags-Saisonalität:* Der Eiskern zeichnet Temperaturen nur an Tagen auf, an denen tatsächlich Schnee fällt; verschiebt sich der Schneefall stärker in den Sommer oder Winter, verschiebt sich das Signal.
  * *Diffusion im Eis:* In sehr tiefem, älterem Eis wandern Wassermoleküle langsam zwischen Schichten und glätten kurzfristige Schwankungen.
* **Unabhängige Bestätigung:** `meeressedimente`, `tropfsteine`, `synthese-holozaen-12k`, `synthese-pages2k`, sowie Bohrloch-Thermometrie.
* **Typische Fehlinterpretationen:**
  * `klima-gab-es-schon-immer`: „Am Ende der letzten Eiszeit gab es auch rasante Sprünge von 8–10 °C in wenigen Jahrzehnten (Dansgaard-Oeschger-Ereignisse) – die heutige Erwärmung ist nichts Besonderes.“ Diese abrupten Sprünge im Grönland-Eiskern waren regional auf den Nordatlantik begrenzt und gingen auf plötzliche Umstellungen der atlantischen Meeresströmung zurück – während es im Norden schlagartig wärmer wurde, kühlte die Südhalbkugel (Antarktis) leicht ab („bipolare Wippe“). Heute erwärmt sich die Erde weltweit gleichzeitig.
  * `klima-mittelalterliche-warmzeit`: „Der GISP2-Eiskern aus Grönland zeigt, dass es heute kühler ist als im Mittelalter!“ Ein verbreiteter Grafik-Trick: Der bekannte GISP2-Datensatz endet bereits im Jahr 1855 (oft fälschlich als „1950“ oder „heute“ beschriftet) und spiegelt zudem nur Zentralgrönland, nicht die globale Temperatur.
  * `erwaermung-ist-angenehm`: Wer Antarktis-Werte (-9 °C) unkommentiert mit globalen Werten vergleicht, verzerrt das Gefühl dafür, wie massiv schon +2 °C im globalen Mittel sind.
* **Vertrauensstufe:** MITTEL (vorläufig – Fachkonsens; Primärdatensätze EPICA/GISP2/NGRIP `[UNGEPRÜFT]` für P3; IPCC AR6 WGI in P2 geprüft).

---

## 3. Meeressedimente (`meeressedimente`)

* **Physikalisches Prinzip:** Auf dem Meeresboden lagern sich seit Millionen Jahren Schalen winziger Organismen (Foraminiferen) und organische Reste von Kalkalgen Schicht für Schicht ab. Drei unabhängige chemische Spuren lesen daraus das frühere Meeresklima aus: (1) Das Sauerstoffisotopenverhältnis ($\delta^{18}\text{O}$) in Kalkschalen von Foraminiferen steigt, wenn das Meer kälter ist und wenn viel leichtes Wasser in kontinentalen Eisschilden gebunden ist. (2) Das Magnesium-zu-Calcium-Verhältnis ($\text{Mg/Ca}$) in denselben Schalen steigt fast rein mit der Wassertemperatur. (3) Alkenone ($U^{K'}_{37}$) sind robuste Fettmoleküle von Algen, die in kaltem Wasser mehr Doppelbindungen einbauen, damit ihre Zellmembranen flexibel bleiben.
* **Eichung:** Moderne Kernoberflächen (Core-Tops) weltweit sowie Labor-Kulturen lebender Foraminiferen und Algen werden gegen gemessene Meerwassertemperaturen geeicht (z. B. globale Core-Top-Kalibrierung für $U^{K'}_{37}$ mit ca. ±1,0–1,5 °C Standardfehler; für Mg/Ca artenspezifische Exponentialkurven). Durch die Kombination von Mg/Ca (reine Temperatur) und $\delta^{18}\text{O}$ (Temperatur + Eisvolumen) am selben Sedimentkern lassen sich Temperatur und globaler Eisstand rechnerisch sauber trennen.
* **Zeitliche Auflösung & Datierungsgenauigkeit:** Stark abhängig von der Ablagerungsrate: In der offenen Tiefsee wächst der Schlamm oft nur 1–3 cm pro 1 000 Jahre (Auflösung 500–2 000 Jahre); in küstennahen, sauerstoffarmen Becken (z. B. Cariaco-Becken, Santa-Barbara-Becken) bis auf Jahre bis Jahrzehnte. Datierung für die letzten ~45 000 Jahre über Radiokarbon ($^{14}\text{C}$, korrigiert um den ozeanischen Reservoireffekt von typisch ~400 Jahren, Unsicherheit ±100–500 Jahre); für ältere Kerne über Magnetfeld-Umkehrungen, Aschelagen und Abstimmung auf die bekannten Erdbahnzyklen (Orbital Tuning, Unsicherheit typisch ±4 000 bis ±10 000 Jahre).
* **Grenzen:**
  * *Bioturbation:* Bodenlebende Würmer und Krebse durchwühlen die obersten 5–10 cm des Meeresbodens und vermischen so ältere und jüngere Schichten – schnelle Klimasprünge über wenige Jahrzehnte werden in Tiefseekernen komplett weggeglättet.
  * *Mischsignal bei $\delta^{18}\text{O}$:* Allein betrachtet vermischt $\delta^{18}\text{O}$ Temperatur, globales Eisvolumen und lokalen Salzgehalt.
  * *Ökologische Verschiebungen:* Foraminiferen und Algen können ihre bevorzugte Wassertiefe oder Blütezeit (z. B. Frühjahr vs. Herbst) verschieben; in großen Tiefen löst sich Kalk teilweise wieder auf und verfälscht Mg/Ca.
* **Unabhängige Bestätigung:** `eisbohrkerne-isotope`, `eisbohrkerne-gasblasen`, `tropfsteine`, `korallen`, `synthese-holozaen-12k`.
* **Typische Fehlinterpretationen:**
  * `klima-gab-es-schon-immer`: „Vor Millionen Jahren war es viel wärmer und das CO₂ lag über 1 000 ppm – die Erde hat das überlebt.“ Meeressediment-Stacks (wie LR04 und CENOGRID) bestätigen warme Tiefzeiten, zeigen aber ebenso eisfreie Pole mit dutzenden Metern höherem Meeresspiegel und Änderungsraten über Jahrzehntausende bis Millionen Jahre – nicht innerhalb eines Menschenlebens.
  * `ozeanversauerung-mythos`: „Korallen und Schalentiere lebten bei früheren hohen CO₂-Werten auch prächtig.“ Bei sehr langsamen geologischen CO₂-Anstiegen pufferte Gesteinsverwitterung den Ozean-pH ab; bei den seltenen geologisch raschen CO₂-Pulsen (wie dem PETM vor 56 Mio. Jahren) zeigen Meeressedimente hingegen massive Kalkauflösung und Artensterben am Meeresboden.
* **Vertrauensstufe:** MITTEL (vorläufig – Fachkonsens; Primärdatensätze LR04/CENOGRID/Snyder `[UNGEPRÜFT]` für P3).

---

## 4. Baumringe (`baumringe`)

* **Physikalisches Prinzip:** Bäume in gemäßigten und kühlen Klimazonen legen jedes Jahr unter der Rinde einen neuen Holzring an. Im Frühjahr entstehen weite, helle Zellen (Frühholz), im Spätsommer engere, dickwandige, dunklere Zellen (Spätholz). An der Kältegrenze des Waldes (Hochgebirge wie die Alpen oder hohe nördliche Breiten) bestimmt vor allem die Sommertemperatur, wie breit ein Ring wird und wie dicht die Zellwände im Spätholz sind (maximale Spätholzdichte, MXD). An trockenen Standorten spiegelt die Ringbreite dagegen den Niederschlag und die Bodenfeuchte wider.
* **Eichung:** Durch Überlappen charakteristischer Muster aus lebenden Bäumen, historischen Balken und konservierten Stämmen (Cross-dating) entstehen auf das exakte Kalenderjahr datierte Chronologien. Weil junge Bäume von Natur aus breitere Ringe bilden als alte, wird dieser biologische Alterstrend statistisch entfernt (moderne Verfahren wie RCS – Regional Curve Standardisation erhalten dabei auch mehrhundertjährige Klimatrends). Anschließend wird die Reihe im 19./20. Jahrhundert gegen umliegende Wetterstationen geeicht und auf einem unabhängigen Teilzeitraum überprüft (Calibration/Verification-Split).
* **Zeitliche Auflösung & Datierungsgenauigkeit:** Exakt 1 Jahr (teilweise intra-saisonal über Spätholzdichte oder Zellstruktur). Datierungsgenauigkeit durch Kreuzdatierung praktisch ±0 Jahre über die letzten 2 000 Jahre (in Mitteleuropa und den Alpen reichen Eichen- und Kiefernchronologien lückenlos über 10 000 Jahre zurück).
* **Grenzen:**
  * *Saisonalität:* Bilden fast ausschließlich die Wachstumsperiode ab (meist Mai–August); strenge Winter zeigen sich kaum.
  * *Räumliche Lücke:* Konzentriert auf Landflächen der mittleren und hohen Breiten der Nordhalbkugel; fehlen auf Ozeanen und weitgehend in den immerfeuchten Tropen (keine klaren Jahresringe).
  * *Überlagerung & Alterstrend-Entfernung:* Schädlingsbefall, Dürrestress, forstliche Konkurrenz und Nährstoffeintrag überlagern das Temperatursignal; zu aggressive statistische Alterstrend-Entfernung kann sehr langsame Jahrtausendtrends abschwächen (Segment Length Curse).
  * *Divergenzproblem:* Seit etwa 1960 reagieren die Ringbreiten an einigen nördlichen Hochbreiten-Standorten schwächer auf die gemessene Erwärmung (vermutlich durch zunehmenden Trockenstress, veränderte Schneeschmelze oder Luftschadstoffe) – MXD und viele andere Standorte sind deutlich weniger betroffen.
* **Unabhängige Bestätigung:** `historische-dokumente-phaenologie`, `gletscher-ausdehnung`, `korallen`, `eisbohrkerne-isotope`, `seesedimente-pollen`, `synthese-pages2k`.
* **Typische Fehlinterpretationen:**
  * `klima-mittelalterliche-warmzeit` & `klima-daten-manipuliert`: „Die Hockeyschläger-Kurve war gefälscht – die Forscher haben einen Temperaturabfall versteckt ('Hide the Decline')!“ Der aus gestohlenen E-Mails von 1999 zitierte Ausdruck bezog sich auf das offen in Fachartikeln dokumentierte Divergenzproblem bestimmter Baumring-Breitenreihen nach 1960 – nicht auf gemessene Temperaturen! Weil jene einzelnen Baumring-Reihen ab 1960 die real gemessene Erwärmung fälschlich unterschätzten, wurden sie für die Zeit nach 1960 nicht für eine Übersichtsgrafik verwendet; unabhängige spätere Synthesen (`synthese-pages2k`) bestätigen die Hockeyschläger-Form auch völlig ohne Baumringe.
* **Vertrauensstufe:** MITTEL (vorläufig – Fachkonsens; Primärdatensätze ITRDB/PAGES 2k/Büntgen `[UNGEPRÜFT]` für P3; IPCC AR6 WGI in P2 geprüft).

---

## 5. Tropische Korallen (`korallen`)

* **Physikalisches Prinzip:** Riffbildende Steinkorallen (z. B. *Porites*) scheiden in tropischen Flachmeeren ein Kalkskelett (Aragonit) ab, das sichtbare Jahresbänder bildet – ähnlich wie Baumringe unter Wasser. Die chemische Zusammensetzung dieses Kalks hängt von den Wasserbedingungen beim Wachstum ab: Bei wärmerem Wasser bauen Korallen weniger Strontium im Verhältnis zu Calcium ($\text{Sr/Ca}$) ein. Das Sauerstoffisotopenverhältnis ($\delta^{18}\text{O}$) reagiert zugleich auf die Wassertemperatur und auf den Salzgehalt, der wiederum durch Regen und Verdunstung gesteuert wird.
* **Eichung:** Aus einem angebohrten Korallenskelett werden entlang der Wachstumsachse winzige Proben (im Sub-Millimeter-Abstand) gefräst und chemisch analysiert. Über den Zeitraum der letzten Jahrzehnte werden $\text{Sr/Ca}$ und $\delta^{18}\text{O}$ direkt mit gemessenen Meeresoberflächentemperaturen (Bojen, Schiffe, Satelliten) und Salzgehaltsdaten geeicht. Die Kombination beider Signale erlaubt es, Temperatur und Niederschlag (Salinität) voneinander zu trennen.
* **Zeitliche Auflösung & Datierungsgenauigkeit:** Extrem hoch – monatlich bis zweiwöchentlich. Damit sind Korallen das wichtigste Paläo-Archiv für schnelle Klimaphänomene wie El Niño / La Niña (ENSO). Datierung in lebenden Kolonien über Röntgen-Dichtebänder und saisonale Geochemie-Zyklen auf ±1–2 Jahre genau; fossile Korallen älterer Zeitfenster werden mittels Uran-Thorium (U-Th) auf wenige Jahrzehnte bis Jahrhunderte genau datiert.
* **Grenzen:**
  * *Kurze Einzelreihen:* Lebende Kolonien decken meist nur 100 bis 400 Jahre lückenlos ab; weiter zurückliegende Zeiten liefern meist nur „Schnappschüsse“ (fossile Korallen) statt durchgängiger Kurven.
  * *Geografische Begrenzung:* Nur tropische und subtropische Flachmeere (etwa 30° Nord bis 30° Süd).
  * *Biologische Effekte & Diagenese:* Individuelle Wachstumsraten („Vitaleffekte“) beeinflussen den Chemismus; nachträgliche Umkristallisation des Kalks (Diagenese) kann Temperaturwerte verfälschen und muss mikroskopisch ausgeschlossen werden; schwere Korallenbleichen unterbrechen das Wachstum.
* **Unabhängige Bestätigung:** `baumringe`, `eisbohrkerne-isotope` (tropische Gletscher), `meeressedimente`, `synthese-pages2k` sowie direkte Ozean-Messungen (HadISST/ERSST/Argo).
* **Typische Fehlinterpretationen:**
  * `klima-mittelalterliche-warmzeit`: „Im Mittelalter war es überall auf der Welt wärmer als heute.“ Tropische Korallenarchive (zusammengeführt u. a. in `synthese-pages2k`) schließen die Datenlücke der Ozeane und belegen, dass der Tropische Pazifik und große Teile der Südhalbkugel im Mittelalter keine global synchrone Warmphase zeigten, sondern heute deutlich wärmer sind.
* **Vertrauensstufe:** MITTEL (vorläufig – Fachkonsens; Primärdatensätze CoralHydro2k/PAGES 2k `[UNGEPRÜFT]` für P3).

---

## 6. Tropfsteine / Speläotheme (`tropfsteine`)

* **Physikalisches Prinzip:** Regenwasser nimmt im Boden CO₂ auf, löst auf seinem Weg durch Kalkgestein Calciumcarbonat und tropft in darunterliegenden Höhlen wieder ab. Beim Entweichen von CO₂ scheidet sich Schicht für Schicht Kalk als Stalagmit am Höhlenboden ab. Das Sauerstoffisotopenverhältnis ($\delta^{18}\text{O}$) im Kalk bewahrt Informationen über Temperatur, Herkunft und vor allem Stärke der damaligen Niederschläge (z. B. Monsun-Intensität), während Kohlenstoffisotope ($\delta^{13}\text{C}$) anzeigen, wie dicht die Vegetation und wie aktiv die Böden über der Höhle waren.
* **Eichung:** Über mehrjähriges Höhlen-Monitoring (Messung von Regenwasser, Tropfwasser, Höhlentemperatur und aktuell wachsenden Kalkplättchen) wird bestimmt, wie lokal Temperatur und Regenmenge das Isotopensignal steuern. Im Gegensatz zu Baumringen ist ein Stalagmit selten ein einfaches direktes Thermometer; häufig dient er primär als hochpräzises Archiv für Niederschlag, Luftströmungen und den exakten Zeitpunkt abrupten Klimawandels.
* **Zeitliche Auflösung & Datierungsgenauigkeit:** Auflösung reicht von einzelnen Jahren (bei sichtbaren Jahreslagen) bis zu Jahrzehnten. Die große Stärke ist die Uran-Thorium-Datierung (U-Th): Gelöstes Uran wird beim Wachstum eingebaut, kaum aber Thorium; aus dem radioaktiven Zerfall lässt sich das Alter bis etwa 600 000 Jahre zurück mit einer Präzision von oft 0,1 bis 1 Prozent (z. B. ±20–100 Jahre bei 10 000 Jahre altem Kalk) direkt bestimmen – ganz ohne Annahmen über Erdbahnzyklen oder Eisfluss.
* **Grenzen:**
  * *Kein reines Thermometer:* Oft dominiert die Niederschlagsmenge (z. B. in asiatischen Monsun-Höhlen) oder die Herkunft der Wolken über die lokale Temperatur.
  * *Wachstumslücken (Hiatus):* In extremer Dürre oder bei Dauerfrost (Permafrost in den Alpen während Eiszeiten) versiegt das Tropfwasser – der Tropfstein stoppt sein Wachstum.
  * *Karst-Glättung & Verdunstung:* Das Wasser mischt sich teils Jahre im Gestein (Glättung), und schnelle Verdunstung in schlecht belüfteten Höhlen kann Isotope verfälschen (Kontrolle durch Vergleich mehrerer Stalagmiten derselben Höhle).
* **Unabhängige Bestätigung:** `eisbohrkerne-isotope`, `eisbohrkerne-gasblasen` (Methan-Synchronisation mit asiatischen Monsun-Stalagmiten), `meeressedimente`, `synthese-pages2k`.
* **Typische Fehlinterpretationen:**
  * `klima-gab-es-schon-immer`: „Die Datierung alter Klimakurven ist doch nur Zirkelschluss, weil alles an die Milanković-Kurven angepasst wird.“ U-Th-datierte Tropfsteine (z. B. aus chinesischen, europäischen und südamerikanischen Höhlen) liefern eine völlig unabhängige radiometrische Uhr über hunderttausende Jahre, die die Zeitskalen von Eisbohrkernen und Meeressedimenten eigenständig absichert.
* **Vertrauensstufe:** MITTEL (vorläufig – Fachkonsens; Primärdatensatz SISAL-Datenbank `[UNGEPRÜFT]` für P3).

---

## 7. Seesedimente & Pollen (`seesedimente-pollen`)

* **Physikalisches Prinzip:** In tiefen, windgeschützten Seen sinken jedes Jahr mineralische Partikel, Algen, Blütenstaub (Pollen) und Chitin-Reste von Wasserinsekten auf den Grund. Weil die Pflanzenarten rund um den See bestimmte Temperatur- und Feuchteansprüche haben, zeigt die Zusammensetzung der Pollenkörner in jeder Schlammschicht das damalige Klima. Ergänzend liefern fossile Kopfkapseln von Zuckmücken-Larven (Chironomiden) ein besonders sensibles Maß für die Sommertemperatur, während molekulare Boden-Biomarker (z. B. brGDGTs) und biogene Kieselsäure weitere Klimaspuren bewahren.
* **Eichung:** Für Pollen und Chironomiden werden Transferfunktionen erstellt: Man sammelt moderne Oberflächenproben aus hunderten Seen entlang heutiger Temperatur- und Höhengradienten (z. B. quer durch die Alpen und Europa) und verknüpft die Artenzusammensetzung statistisch mit gemessenen Sommertemperaturen. Typische Schätzfehler liegen bei etwa ±1,0 bis ±1,5 °C.
* **Zeitliche Auflösung & Datierungsgenauigkeit:** In sauerstoffarmen Seen ohne Bodenwürmer entstehen helle und dunkle Jahresschichten (Warven) mit 1-Jahres-Auflösung; in normalen Seen meist 20 bis 200 Jahre. Datierung über Warvenzählung, Vulkanaschen (Tephra) und Radiokarbon ($^{14}\text{C}$) an terrestrischen Pflanzenresten (typisch ±50 bis ±300 Jahre im Holozän; Vorsicht vor zu alten scheinbaren Altern durch gelösten Altkalk – „Hartwassereffekt“ – bei Wasserpflanzen).
* **Grenzen:**
  * *Vegetations-Trägheit:* Bäume und Sträucher wandern nach einer Erwärmung erst über Jahrzehnte bis Jahrhunderte ein; Pollen reagieren deshalb verzögert und glätten rasche Änderungen.
  * *Menschliche Landnutzung:* Ab der Jungsteinzeit und Bronzezeit (ca. 4 000–6 000 BP in Mitteleuropa) verfälschen Rodung, Ackerbau und Weidewirtschaft das Pollenbild massiv – späte Holozän-Pollendaten sind deshalb kein sauberes reines Klimasignal mehr.
  * *Saisonalität & lokale Effekte:* Chironomiden und Pollen reagieren primär auf die Sommertemperatur (wichtig für das „Holozän-Temperatur-Conundrum“); lokale Hangrutschungen oder Seestandsänderungen können Sedimentkerne stören.
* **Unabhängige Bestätigung:** `gletscher-ausdehnung`, `baumringe`, `tropfsteine`, `meeressedimente`, `synthese-holozaen-12k`.
* **Typische Fehlinterpretationen:**
  * `klima-gab-es-schon-immer` & `alpengletscher-waren-frueher-schon-klein`: „Pollen aus den Alpen zeigen, dass die Waldgrenze vor 6 000 Jahren höher lag – also war es im Mittelholozän weltweit wärmer als heute.“ Richtig ist, dass die Sommersonneneinstrahlung auf der Nordhalbkugel vor ~9 000–6 000 Jahren erdbahnbedingt höher war, was die Sommer in den Alpen erwärmte und die Waldgrenze anhob. Das bedeutet aber nicht, dass das weltweite Jahresmittel damals wärmer war als heute – genau diese Verwechslung von regionalem Sommer-Proxy und globalem Jahresmittel ist der Kern des Missverständnisses.
* **Vertrauensstufe:** MITTEL (vorläufig – Fachkonsens; Primärdatensätze Neotoma/Temperature 12k `[UNGEPRÜFT]` für P3).

---

## 8. Gletscher-Ausdehnung, Moränen & subfossiles Holz (`gletscher-ausdehnung`)

* **Physikalisches Prinzip:** Ein Gebirgsgletscher wächst, wenn im Winter mehr Schnee fällt als im Sommer schmilzt, und schrumpft, wenn die Sommerschmelze überwiegt. Bei Vorstößen schiebt das Eis Schutt und Felsblöcke zu Wällen (Moränen) zusammen, die seine damalige Maximalausdehnung in der Landschaft markieren. Schmilzt ein Gletscher heute stark zurück, gibt er oft jahrtausendealte Baumstämme und Torfschichten (subfossiles Holz) frei, die belegen, dass diese Höhenlage früher zeitweise eisfrei und bewaldet war. Seit dem 16./17. Jahrhundert ergänzen Gemälde, Karten und ab dem späten 19. Jahrhundert direkte Längen- und Massenbilanzmessungen (in der Schweiz u. a. GLAMOS) das Bild.
* **Eichung:** Direkte Massenbilanzmessungen (Schneezuwachs vs. Schmelze an Messpegeln, u. a. GLAMOS) sowie historische Längenänderungen werden mit homogenisierten Gebirgswetterstationen (z. B. MeteoSchweiz ab 1864, GeoSphere Austria Gipfelreihe ab 1851) und Gletscherfluss-Modellen gekoppelt. Subfossile Baumstämme werden per Jahrring-Kreuzdatierung (`baumringe`) und Radiokarbon ($^{14}\text{C}$) datiert; Moränenblöcke über kosmogene Nuklide ($^{10}\text{Be}$), die sich ab dem Moment ansammeln, in dem ein Block an der Oberfläche der kosmischen Strahlung ausgesetzt ist.
* **Zeitliche Auflösung & Datierungsgenauigkeit:** Direkte Messungen: jährlich (Längen seit ~1880, Massenbilanzen seit Mitte 20. Jh.). Historische Bild-/Schriftquellen: Jahrzehnte. Moränen & subfossile Hölzer im Holozän: einzelne Zeitfenster mit Datierungsgenauigkeit von ±10–100 Jahren ($^{14}\text{C}$ / Jahrringe bei Holz) bis ±200–1 000 Jahren ($^{10}\text{Be}$ bei Moränen).
* **Grenzen:**
  * *Reaktionszeit / Trägheit:* Kleine Gletscher reagieren binnen weniger Jahre, riesige Talgletscher (wie der Große Aletschgletscher) erst mit Jahrzehnten Verzögerung – ein kurzer Vorstoß kann noch auf eine frühere kühle oder schneereiche Dekade zurückgehen.
  * *Mischsignal Temperatur + Schnee:* Viel Winterschnee kann einen warmen Sommer teilweise ausgleichen, umgekehrt verstärkt ein schneearmer Winter den Verlust.
  * *Bulldozer-Effekt:* Große spätere Vorstöße (wie das Maximum der Kleinen Eiszeit um 1850) schieben ältere, kleinere Moränen weg – frühere Rückzugsphasen sind daher lückenhaft überliefert.
  * *Einzelgletscher vs. Gesamtbestand:* Einzelne durch Schutt geschützte oder dynamisch vorstoßende Gletscher (z. B. Surging Glaciers) spiegeln nicht den regionalen oder globalen Trend.
* **Unabhängige Bestätigung:** `baumringe`, `seesedimente-pollen`, `historische-dokumente-phaenologie` sowie direkte Temperatur- und Nullgradgrenzen-Messungen (MeteoSchweiz, DWD, GeoSphere Austria).
* **Typische Fehlinterpretationen:**
  * `alpengletscher-waren-frueher-schon-klein`: „Unter einem Schweizer Gletscher (z. B. Tsanfleuronpass) kamen Römer-Funde bzw. alte Bäume zum Vorschein – also ist der heutige Schwund ganz normal.“ Richtig ist, dass manche hochalpine Pässe und Gletscherzungen im mittleren Holozän und teils vor ~2 000 Jahren kleiner waren als im kühlen 19. Jahrhundert. Der Fehlschluss ignoriert Tempo und Ursache: Damals wirkten langsame natürliche Zyklen über Jahrhunderte, während die Schweizer Gletscher heute durch die globale CO₂-Erwärmung allein zwischen 2021 und 2026 fast 20 Prozent ihres gesamten Volumens verloren haben (noch ca. 42,6 km³ Eis; über 30 km³ weniger als im Jahr 2000; -5,5 % allein in 2025/2026 laut GLAMOS 2026).
  * `klima-waermeinseleffekt`: Alpengletscher bis über 3 800 m ü. M. liegen weit abseits jeder Stadt und jedes Flughafens – ihr rapider Schwund widerlegt den Einwand, die Erwärmung sei bloß ein Messfehler städtischer Wetterstationen.
* **Vertrauensstufe:** HOCH für den instrumentellen Zeitraum seit dem 19./20. Jh. (gestützt auf in P2 geprüfte unabhängige Quellen: GLAMOS 2026, MeteoSchweiz 2026, IPCC AR6 WGI); MITTEL (vorläufig) für holozäne Moränen- und subfossile Holzrekonstruktionen (`[UNGEPRÜFT]` für P3).

---

## 9. Historische Dokumente & Phänologie (`historische-dokumente-phaenologie`)

* **Physikalisches Prinzip:** Lange bevor es flächendeckende Thermometer gab, hielten Menschen genau fest, wann Naturereignisse im Jahreslauf stattfanden: den Beginn der Weinlese in Burgund und der Schweiz, die Kirschblüte am Kaiserhof in Kyoto (seit 812 CE), das Austreiben der offiziellen Kastanie in Genf (seit 1808) oder das Zufrieren großer Seen und Häfen. Da Pflanzenentwicklung und Eisbildung stark von den Temperaturen der vorangegangenen Wochen und Monate abhängen, bilden diese Aufzeichnungen ein rein biologisches bzw. alltagsnahes Thermometer.
* **Eichung:** Die dokumentierten Kalenderdaten (z. B. Tag des Jahres der Vollblüte oder Weinlese) werden über lange gemeinsame Zeiträume (oft 100 bis 200 Jahre) mit direkten Temperaturmessungen korreliert (z. B. rückt die Kirschblüte in Kyoto um ca. 3–4 Tage pro +1 °C Frühjahrserwärmung vor). Für beschreibende Chroniken (Witterungstagebücher, Ernte- und Hochwasserberichte) werden standardisierte Intensitätsskalen (z. B. Pfister-Index von -3 = extrem kalt bis +3 = extrem warm) gebildet und an frühen Messreihen geeicht.
* **Zeitliche Auflösung & Datierungsgenauigkeit:** Exakt 1 Jahr, oft saisonal oder monatsgenau. Datierungsgenauigkeit in historischen Quellen ±0 Jahre, sofern Kalenderumstellungen (Julianischer → Gregorianischer Kalender, in katholischen vs. evangelischen Gebieten der Schweiz und Deutschlands zu unterschiedlichen Zeitpunkten zwischen 1582 und 1700/1812!) korrekt umgerechnet werden.
* **Grenzen:**
  * *Kulturelle & landwirtschaftliche Änderungen:* Im Weinbau veränderten sich Rebsorten, Anbaumethoden und der gewünschte Zuckergehalt (z. B. spätere Lese für süßere Weine); nach 1950 muss zudem in Großstädten wie Kyoto oder Genf der lokale städtische Wärmeinseleffekt sauber herausgerechnet werden.
  * *Saisonalität:* Erfassen meist nur Frühjahr (Blüte) oder Frühjahr/Sommer (Weinlese), nicht das ganze Jahr.
  * *Quellenkritik & Räumlichkeit:* Beschränkt auf Regionen mit langer Schriftkultur (Europa, Ostasien); Chronisten notieren eher spektakuläre Extreme als normale Jahre, und unkritische Abschriften späterer Jahrhunderte müssen quellenkritisch aussortiert werden.
* **Unabhängige Bestätigung:** `baumringe`, `gletscher-ausdehnung`, `synthese-pages2k`, sowie frühe instrumentelle Messreihen (GeoSphere Austria ab 1767, MeteoSchweiz ab 1864, DWD ab 1881).
* **Typische Fehlinterpretationen:**
  * `klima-mittelalterliche-warmzeit`: „Im Mittelalter wuchs Wein in England und Norddeutschland – also war es wärmer als heute!“ Weinbau hing damals stark von Handelswegen, klösterlichem Messwein-Bedarf und geringeren Geschmacksansprüchen (saurer Wein) ab; heute wächst übrigens wieder erfolgreich Wein in England, Dänemark und Norddeutschland, und selbst mittelalterliche Chroniken belegen nur regionale europäische Wärme, kein globales Maximum.
  * `klima-daten-manipuliert` & `dach-erwaermt-sich-kaum`: Ein Kirschbaum oder ein Apfelbaum lässt sich nicht „homogenisieren“ oder „manipulieren“ – dass Blüh- und Weinlesetermine in der Schweiz, Deutschland und Japan heute rund zwei bis drei Wochen früher liegen als im 19. Jahrhundert, bestätigt die gemessene Erwärmung völlig thermometerunabhängig.
* **Vertrauensstufe:** MITTEL (vorläufig – Fachkonsens; Primärdatensätze Aono/Kyoto, Pfister/Euro-Climhist, DWD/MeteoSchweiz Phänologie `[UNGEPRÜFT]` für P3).

---

## Die großen Synthesen und Multi-Proxy-Rekonstruktionen

Einzelne Proxy-Archive haben stets regionale oder saisonale Grenzen. Die moderne Paläoklimatologie kombiniert daher hunderte unabhängige Archive weltweit mit unterschiedlichen statistischen Verfahren. Für `antischwurb` sind drei Synthese-Säulen zentral:

### 10. Antarktisches 800 000-Jahre-CO₂-Komposit (`synthese-eiskerne-800k-co2`)

* **Aufbau & Autoren (zu prüfen in P3):** Zusammenführung der besten verfügbaren antarktischen Eiskern-CO₂-Messungen (u. a. Law Dome, WAIS Divide, Siple Dome, TALDICE, EDML, Vostok und EPICA Dome C) auf eine einheitliche, konsistente Zeitskala (AICC2012), u. a. durch Bereiter et al. (2015) (*Geophysical Research Letters*), aufbauend auf Lüthi et al. (2008) (*Nature*) und Petit et al. (1999) (*Nature*) `[UNGEPRÜFT]`.
* **Kernbefund:** Über acht vollständige Eiszeit-Warmzeit-Zyklen (800 000 Jahre) schwankte der CO₂-Gehalt der Erde stets zwischen ca. 170–185 ppm (Eiszeit-Tiefstände) und 280–300 ppm (Warmzeit-Höchststände). Mit 426,69 ppm (Mauna Loa, Oktober 2026) liegt die heutige Konzentration mehr als 40 % über dem höchsten natürlichen Wert der letzten 800 000 Jahre, und die Anstiegsgeschwindigkeit ist grob 100-mal schneller als am Ende der letzten Eiszeit.
* **Eichung & Nahtstelle:** Im Zeitraum 1958–1978 überlappt der höchstauflösende antarktische Kern (Law Dome) direkt mit den instrumentellen Messungen (Mauna Loa / Südpol) – ideal, um den Übergang in der Hauptgrafik sichtbar zu belegen.

### 11. PAGES 2k Globale Temperaturrekonstruktion (`synthese-pages2k`)

* **Aufbau & Autoren (zu prüfen in P3):** Internationales Konsortium (PAGES 2k Consortium, 2019, *Nature Geoscience* & Neukom et al., 2019, *Nature* `[UNGEPRÜFT]`). Kombiniert 692 qualitätsgeprüfte Proxy-Reihen aus 648 Standorten (Baumringe, Korallen, Eiskerne, Meeres- und Seesedimente, Tropfsteine, historische Dokumente) über die Jahre 1 bis 2000 CE mithilfe von sieben unabhängigen Rekonstruktionsmethoden (von klassischer Regression bis zu physikbasierter Paläoklima-Datenassimilation).
* **Kernbefund:** Alle sieben Methoden zeigen eine übereinstimmende „Hockeyschläger“-Kurve: langsame leichte Abkühlung über fast zwei Jahrtausende, gefolgt von einem beispiellos steilen, weltweiten Anstieg ab dem späten 19./20. Jahrhundert. Räumliche Karten (Neukom et al., 2019 `[UNGEPRÜFT]`) belegen: Keine frühere Klimaphase der letzten 2 000 Jahre (Römische Warmzeit, Mittelalterliche Klimaanomalie, Kleine Eiszeit) trat global gleichzeitig auf – im Mittelalter lagen die regionalen Höhepunkte Jahrhunderte auseinander, während die jüngste Erwärmung über 98 % der Erdoberfläche gleichzeitig erfasst.
* **Grenzen:** Datendichte nimmt vor dem Jahr 1000 CE ab (Fehlerbänder werden sichtbar breiter); Landflächen der Nordhalbkugel (Baumringe) sind stärker vertreten als Ozeane und Südhalbkugel – genau deshalb zeigt das Ensemble der 7 Methoden ein breites 5.–95.-Perzentil-Unsicherheitsband.

### 12. Holozän- & Eiszeit-Übergangs-Rekonstruktionen (`synthese-holozaen-12k`)

* **Aufbau & Autoren (zu prüfen in P3):**
  * **Temperature 12k** (Kaufman et al., 2020, *Scientific Data / Nature* `[UNGEPRÜFT]`): 1 319 Proxy-Reihen weltweit (v. a. Meeres- und Seesedimente, Pollen, Eiskerne) für die letzten 12 000 Jahre (Holozän) – löst die ältere Synthese von Marcott et al. (2013) (*Science*, 73 Reihen `[UNGEPRÜFT]`) als umfassendste Datenbank ab.
  * **Shakun et al. (2012)** (*Nature* `[UNGEPRÜFT]`): 80 globale Temperatur-Proxys über den letzten Eiszeit-Übergang (22 000–7 000 BP) im direkten Vergleich mit antarktischem CO₂.
  * **LGMR** (Osman et al., 2021, *Nature* `[UNGEPRÜFT]`): Paläoklima-Datenassimilation über 24 000 Jahre, die globale Meeressediment-Proxys mit einem Klimamodell physikalisch konsistent verbindet (auch relevant als Vergleichsreihe zu Snyder, 2016, *Nature* `[UNGEPRÜFT]` über 2 Mio. Jahre).
* **Wichtige fachliche Transparenz („Holozän-Temperatur-Conundrum“):** Reine Proxy-Synthesen (Marcott 2013, Kaufman 2020) zeigen vor ca. 6 500 Jahren ein leicht wärmeres „Holozänes Temperaturmaximum“ (~+0,5 bis +0,7 °C gegenüber 1850–1900, mit breiter Unsicherheit), gefolgt von einer leichten Abkühlung; neuere Datenassimilationen (Osman et al. 2021) und saisonbereinigte Auswertungen weisen darauf hin, dass dieser mittelholozäne Gipfel teils ein Nordhalbkugel-Sommer-Bias von Pollen- und Sedimentproxys war und das globale Jahresmittel sanfter verlief. Für `antischwurb` gilt: Beide Verläufe zeigen, dass die aktuelle Erwärmung bereits im Bereich oder oberhalb des gesamten Holozäns liegt – und die offene Darstellung dieser Unsicherheitspanne im Mittelholozän macht die Grafik unangreifbar.

---

## Regeln zur Kombination von Proxy- und Messreihen in EINER Grafik (Spezifikation für P6 / Apache ECharts v6.1.0)

Die zentrale Grafik-Vision von `antischwurb` ist eine interaktive Langzeit-Zeitreihe von 800 000 Jahren vor heute bis zur Gegenwart (Vorbild `temperaturerecord.org`), technisch umgesetzt in **Apache ECharts v6.1.0**. Damit Laien nichts falsch verstehen und Fachleute nichts beanstanden können, gelten fünf verbindliche Regeln:

### Regel 1: Strenge Baseline-Harmonisierung (Referenzperiode & Skalen-Ehrlichkeit)
* **Einheitliche Temperatur-Referenzperiode:** Alle globalen Temperaturreihen (Proxys wie Messungen) werden auf die IPCC-AR6-Referenzperiode **1850–1900 = 0,0 °C** umgerechnet.
* **Rechenregel:** Hat ein Proxy eine andere eigene Basis (z. B. 1961–1990 bei PAGES 2k), wird er über den exakt bekannten Offset der instrumentellen Referenzreihe zwischen 1961–1990 und 1850–1900 verschoben ($\Delta T_{\text{1850-1900}} = \Delta T_{\text{1961-1990}} + \delta_{\text{Offset}}$). Der verwendete Offset und seine Unsicherheit werden im Daten-Pipeline-Skript dokumentiert.
* **Kein Vermischen von regionaler Antarktis-Temperatur mit globaler Temperatur:**
  * Die EPICA-Dome-C-Temperaturkurve schwankt um ~9–10 °C (polare Verstärkung), die globale Temperatur um ~4–6 °C.
  * **Verboten:** Dome-C-Temperatur direkt an HadCRUT5/GISTEMP anzukleben.
  * **Erlaubt (Option A – empfohlen für globale 800k-Temperaturgrafik):** Nutzung einer explizit globalen Paläo-Temperaturrekonstruktion (z. B. Snyder 2016 / Shakun et al. 2012 / LGMR Osman et al. 2021 / Kaufman 2020 / PAGES 2k) auf gemeinsamer globaler °C-Achse – mit deutlich breiterem Fehlerband im Tiefzeit-Abschnitt!
  * **Erlaubt (Option B – für die spezielle Eiskern-Grafik „CO₂ & Antarktis-Temperatur“):** Zwei getrennte Y-Achsen (CO₂ [ppm] absolut vs. Antarktis-Temperatur ΔT [°C]) und expliziter Hinweis in „Was man hier leicht falsch versteht“ auf die ca. 2-fache polare Verstärkung.
* **CO₂-Achse:** Absolute Einheit `ppm` – keine Anomalie-Umrechnung nötig. Direkter, lückenloser Anschluss über die Überlappung von Law Dome (1006–1978) und NOAA Mauna Loa / Global Mean (1958–heute).

### Regel 2: Auflösungs-Gerechtigkeit (Keine „Äpfel mit Birnen“ bei Glättung)
* **Problem:** Ein einzelnes extremes Messjahr (z. B. El-Niño-Jahr 2024) zeigt die volle Jahresschwankung, während ein 500 000 Jahre alter Eis- oder Sediment-Proxy über Jahrhunderte geglättet ist. Stellt man nur scharfe Einzeljahre neben eine extrem geglättete Kurve, entsteht der Vorwurf unfairer Darstellung.
* **Verbindliche Darstellung:**
  * Messdaten immer zweischichtig zeigen: (a) dezente Einzeljahres-Punkte/dünne Linie (`opacity: 0.35`, Label: `Messung (Einzeljahre)`) plus (b) auflösungsangepasste geglättete Kurve (30-Jahres-Mittel bzw. 10-Jahres-Mittel für die jüngste Beschleunigung, klar beschriftet).
  * Auf der 800 000-Jahres-Übersicht wird im Tooltip zu jedem Datenpunkt die effektive zeitliche Auflösung ausgegeben (z. B. `Auflösung: ~200–500 Jahre (Proxy)` vs. `Auflösung: 1 Jahr (Messung)`).

### Regel 3: Sichtbarer Übergang statt „stillschweigendem Zusammenkleben“
* Proxy-Reihe und Messreihe sind in ECharts immer **getrennte `series`** – niemals zu einem einzigen Zahlen-Array verschmolzen.
* **Visuelle Trennung:**
  * Proxy-Reihe: gedämpfte Farbpalette + breites halbtransparentes Unsicherheitsband (5.–95. Perzentil bzw. $\pm 1\sigma / \pm 2\sigma$, per gestapelter `line`-`areaStyle`-Technik oder `custom`-Series; bei barrierefreiem `decal`-Modus mit Schraffur).
  * Messreihe: kontraststarke Farbe + schmales Unsicherheitsband + eindeutiges Badge `Messung` vs. `Rekonstruktion (Proxy)` (`E-002`).
* **Sichtbare Überlappungszone:** Wo sich Proxy und Messung überlappen (1850–2000 bei PAGES 2k vs. HadCRUT5/GISTEMP; 1958–1978 bei Law Dome vs. Mauna Loa), werden beide Kurven parallel gezeichnet und durch eine dezente `markArea` („Überlappung & Eichkontrolle“) hervorgehoben. Das zeigt Skeptiker:innen visuell, dass Proxy und Messgerät im selben Zeitraum übereinstimmen.
* **LTTB-Schutzregel für ECharts:** `sampling: 'lttb'` darf **nicht** auf Fehlerband-Serien (obere/untere Grenze) und nicht auf kurze Übergangsbereiche angewendet werden, da sonst Minima/Maxima der Unsicherheitsbänder abgeschnitten werden. Vorab-Reduktion großer Rohreihen erfolgt deterministisch im Build-Skript (z. B. Min-Max-Envelope pro Bin für Bänder).

### Regel 4: Stückweise lineare (nicht-lineare) Zeitachse von 800 000 BP bis heute für Apache ECharts (v6.1.0)
* **Warum stückweise linear statt `type: 'log'`?** Eine logarithmische Zeitachse bricht bei $t = 0$ („heute“) zusammen, erschwert intuitive Kalenderjahre (1850, 1958, 2026), verzerrt die jüngsten Jahrzehnte und erschwert sauberes Touch-`dataZoom`. Auf einer rein linearen 800 000-Jahres-Achse wiederum nähme der gesamte Zeitraum 1850–2026 nur 0,022 % der Bildbreite ein (weniger als 1 Pixel auf einem 4K-Monitor).
* **Programmierbare Lösung für P6:** Alle Zeitpunkte werden im internen Jahr-Format $t$ in astronomischen Jahren CE gespeichert (2026 = 2026 n. Chr., 1950 = 0 BP, -798050 = 800 000 BP, allgemein $t = 1950 - \text{BP}$). Eine streng monotone, stückweise lineare Funktion $u = f(t)$ bildet $t$ auf eine normierte ECharts-`value`-Achse $u \in [0, 100]$ ab.

**Verbindliche Segment-Tabelle (Standard-Übersicht „800 000 Jahre bis heute“)**

| Segment | Zeitraum (Anzeige) | Jahr $t_{\min}$ (CE) | Jahr $t_{\max}$ (CE) | Achsenbereich $u$ | Anteil Breite | Maßstab (Jahre je 1 % Breite) | Inhaltlicher Fokus |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **S1** | 800 000 – 20 000 BP | -798050 | -18050 | 0 – 35 | 35 % | 22 286 J./% | 8 Eiszeit-Warmzeit-Zyklen (EPICA Dome C / Vostok) |
| **S2** | 20 000 BP – 1000 CE | -18050 | 1000 | 35 – 55 | 20 % | 952,5 J./% | Ende letzter Eiszeit (Deglaziation) & Holozän |
| **S3** | 1000 – 1850 CE | 1000 | 1850 | 55 – 72 | 17 % | 50,0 J./% | Mittelalterliche Klimaanomalie, Kleine Eiszeit (PAGES 2k) |
| **S4** | 1850 – 1958 CE | 1850 | 1958 | 72 – 84 | 12 % | 9,0 J./% | Beginn Thermometer-Reihen & Law-Dome-Brücke |
| **S5** | 1958 – `maxYear` (z. B. 2026) | 1958 | 2026 | 84 – 100 | 16 % | 4,25 J./% | Mauna Loa, Satellitenära, moderne Beschleunigung |

**Mathematische Transformationsfunktionen (direkt für P6 in TypeScript)**

```typescript
export interface AxisSegment {
  id: string;
  tMin: number; // Jahr CE (BP = 1950 - t)
  tMax: number;
  uMin: number; // 0..100
  uMax: number;
  label: string;
}

export function buildSegments(maxYear: number = 2026): AxisSegment[] {
  return [
    { id: 'S1', tMin: -798050, tMax: -18050, uMin: 0,  uMax: 35,  label: '800k–20k BP' },
    { id: 'S2', tMin: -18050,  tMax: 1000,   uMin: 35, uMax: 55,  label: '20k BP–1000' },
    { id: 'S3', tMin: 1000,    tMax: 1850,   uMin: 55, uMax: 72,  label: '1000–1850' },
    { id: 'S4', tMin: 1850,    tMax: 1958,   uMin: 72, uMax: 84,  label: '1850–1958' },
    { id: 'S5', tMin: 1958,    tMax: maxYear,uMin: 84, uMax: 100, label: `1958–${maxYear}` },
  ];
}

export function yearToAxisU(t: number, segments: AxisSegment[]): number {
  const clamped = Math.max(segments[0].tMin, Math.min(segments[segments.length - 1].tMax, t));
  const seg = segments.find(s => clamped >= s.tMin && clamped <= s.tMax) ?? segments[segments.length - 1];
  return seg.uMin + ((clamped - seg.tMin) / (seg.tMax - seg.tMin)) * (seg.uMax - seg.uMin);
}

export function axisUToYear(u: number, segments: AxisSegment[]): number {
  const clamped = Math.max(0, Math.min(100, u));
  const seg = segments.find(s => clamped >= s.uMin && clamped <= s.uMax) ?? segments[segments.length - 1];
  return seg.tMin + ((clamped - seg.uMin) / (seg.uMax - seg.uMin)) * (seg.tMax - seg.tMin);
}

export function formatPaleoYear(t: number): string {
  if (t < -50) {
    const bp = Math.round(1950 - t);
    return bp >= 10000 ? `${Math.round(bp / 1000)}k v. h.` : `${bp.toLocaleString('de-CH')} v. h.`;
  }
  return `${Math.round(t)}`;
}
```

**Konkretes ECharts-Option-Muster (für P6)**

```typescript
// Feste Ticks (u-Koordinaten) werden gezielt über customTicks vorgegeben,
// da gleichmäßige u-Abstände sonst "krumme" Jahreszahlen erzeugen würden.
const majorYears = [-798050, -598050, -398050, -198050, -18050, -8050, 1000, 1500, 1850, 1958, 2000, 2026];
const breakUs = [35, 55, 72, 84]; // Exakte Maßstabswechsel-Grenzen

const option = {
  xAxis: {
    type: 'value',
    min: 0,
    max: 100,
    // In ECharts 6: custom tick positions via min/max + axisLabel.formatter oder
    // diskrete Hilfs-Series / custom axisTicks an majorYears.map(y => yearToAxisU(y, segments))
    splitLine: { show: false },
    axisLabel: {
      formatter: (u: number) => formatPaleoYear(axisUToYear(u, segments)),
    },
  },
  dataZoom: [
    { type: 'inside', xAxisIndex: 0, filterMode: 'none' },
    {
      type: 'slider',
      xAxisIndex: 0,
      filterMode: 'none',
      labelFormatter: (u: number) => formatPaleoYear(axisUToYear(u, segments)),
    },
  ],
  tooltip: {
    trigger: 'axis',
    formatter: (params: any[]) => {
      const u = params[0].value[0];
      const t = axisUToYear(u, segments);
      // Zeigt IMMER: Kalenderjahr / BP, Wert + Unsicherheit, Datenart (Proxy vs. Messung),
      // zeitliche Auflösung des Datenpunkts und Hinweis auf aktuelle Änderungsrate.
      return `<strong>${formatPaleoYear(t)}</strong> ...`;
    },
  },
  series: [
    {
      id: 'scale-breaks',
      type: 'line',
      silent: true,
      data: [],
      markLine: {
        symbol: 'none',
        lineStyle: { type: 'dashed', color: '#888', width: 1 },
        label: { formatter: 'Maßstabswechsel', position: 'insideEndTop', fontSize: 10 },
        data: breakUs.map(u => ({ xAxis: u })),
      },
      markArea: {
        silent: true,
        itemStyle: { color: 'rgba(0, 0, 0, 0.03)' },
        data: [
          [{ xAxis: 35 }, { xAxis: 55 }], // Wechselnde Hintergrundtönung pro Segment
          [{ xAxis: 72 }, { xAxis: 84 }],
        ],
      },
    },
    // + Proxy-Unsicherheitsband (unterer + gestapelter oberer Bereich, sampling: 'none')
    // + Proxy-Zentrallinie (Datenart: Rekonstruktion (Proxy))
    // + Mess-Unsicherheitsband
    // + Mess-Einzeljahre (transparent) & Mess-30J-Mittel (Datenart: Messung)
  ],
};
```

### Regel 5: Pflicht-Schutz gegen optische Täuschung an Maßstabswechseln
* **Sichtbare Brüche:** Jede Segmentgrenze (`u = 35, 55, 72, 84`) erhält eine gestrichelte vertikale Trennlinie, wechselnde dezente Hintergrundschattierung der Segmente und ein kleines Achsen-Bruchsymbol (`//`), ergänzt um den Bannerhinweis: *„Zeitskala ist links stark gestaucht – jeder Abschnitt hat einen eigenen Maßstab.“*
* **Ein-Klick-Umschalter auf lineare Teilansichten (Preset-Tabs):**
  * `800 000 Jahre (Übersicht, gestreckte Achse)` → stückweise linear wie oben
  * `800 000 Jahre (streng linear)` → zeigt ehrlich die senkrechte „Wand“ am rechten Rand, damit niemand eine Manipulation der Steigung unterstellen kann!
  * `12 000 Jahre (linear)` → Holozän-Ansicht ohne Maßstabsbruch
  * `2 000 Jahre (linear)` → PAGES 2k + Messdaten ohne Maßstabsbruch
  * `Ab 1850 (linear)` → reine Mess-Ära mit Einzeljahren & 30-Jahres-Mittel
* **Pflicht-Box „Was man hier leicht falsch versteht“ direkt unter jeder kombinierten Grafik:**
  * Erklärt den Maßstabswechsel (Warum sieht der heutige Anstieg rechts flacher aus als er auf einer linearen Skala wäre?).
  * Erklärt Glättung (Warum schwankt die Messkurve stärker als die Proxy-Kurve?).
  * Erklärt das Unsicherheitsband (Warum wird das Band in der Vergangenheit breiter?).
  * Nennt die Änderungsrate pro Jahrhundert im Vergleich (z. B. Eiszeit-Ende ~1–2 ppm CO₂/100 J. vs. heute >200 ppm CO₂/100 J. hochgerechnet).

---

## Fragen an den Projektinhaber

1. **800 000-Jahres-Temperatur-Hauptgrafik (Option A vs. Option B):** Soll die 800 000-Jahres-Einstiegsgrafik im MVP (a) CO₂ (global, Antarktis-Komposit + Mauna Loa) als absolute Leitkurve und dazu Antarktis-Temperatur (EPICA Dome C) klar getrennt mit Hinweis auf 2× polare Verstärkung zeigen, oder (b) direkt eine globale 800k-Temperaturrekonstruktion (z. B. Snyder 2016 + Osman 2021 / PAGES 2k + HadCRUT5/GISTEMP) auf einer durchgehenden globalen °C-Achse kombinieren? *(Empfehlung P4: Für den MVP zuerst CO₂ 800k + Mauna Loa als unangreifbare, exakt eichbare Leitgrafik und für Temperatur zwei gekoppelte Ansichten: 2 000 Jahre global [PAGES 2k + Messungen] sowie 800 000 Jahre Eiszeit-Zyklus mit expliziter Skalenerklärung.)*
2. **Holozän-Temperatur-Conundrum im MVP oder erst Phase 2:** Soll die offene Fachdebatte zum Mittelholozän (Kaufman 2020 vs. Osman 2021) bereits kurz im 800k-Zoom (`S2`) sichtbar gemacht werden (als zwei Linien / breiteres Band) oder vertieft erst auf der Phase-2-Seite `holozaen-2000-jahre`?
3. **P3-Prüfliste (Live-Verifikation):** Alle in `research/04-proxys.yaml` mit `[UNGEPRÜFT]` markierten Primärstudien, DOIs und NCEI/PANGAEA-Download-Links (insbesondere Bereiter et al. 2015, Jouzel et al. 2007, PAGES 2k 2019, Kaufman et al. 2020, Shakun et al. 2012, Parrenin et al. 2013, Lisiecki & Raymo 2005) müssen durch P3 live geprüft und samt Lizenz an P7 übergeben werden.

*(Maschinenlesbarer Teil: `research/04-proxys.yaml`)*
