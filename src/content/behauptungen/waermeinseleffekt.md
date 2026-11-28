---
id: klima-waermeinseleffekt
slug: waermeinseleffekt
bereich_id: waermeinseleffekt-messdaten
sekundaer_bereiche:
- globale-temperatur
gruppe: klima
kategorie: Messdaten
phase: mvp
vertrauensstufe: HOCH
risiko_flag: false
entwurf: false
titel_h1: Auch fern von Städten steigt die Temperatur
haeufige_behauptung: «Die steigenden Temperaturen kommen nur daher, dass Messstationen heute in wachsenden
  Städten stehen.»
varianten:
- «Beton und Asphalt heizen die Thermometer auf, nicht das Klima.»
- «Auf dem Land wird es gar nicht wärmer.»
kurzantwort: Städte sind tatsächlich wärmer als ihr Umland. [Ländliche Stationen allein ergeben aber praktisch
  denselben Erwärmungstrend wie alle Stationen zusammen]{cite="wickham-2013#laendlich-gleicher-trend"}.
hauptgrafik:
  grafik_id: stadt-land-hochgebirge-ch
  datenart:
  - messung
  fehlerband_vorhanden: true
  quelle_ids:
  - hadcrut-5-2-0-0
  - meteoschweiz-ogd-nbcn
  - noaa-star-msu-v5-tlt
fehlschluss:
  typ: Falsche Ursache
  label: Ausblenden unabhängiger Daten
fakten_fazit: Städte sind wärmer, doch die Erwärmung zeigt sich auch auf Bergen, im Meer, an Gletschern
  und in Satellitendaten. Die Stadtwärme erklärt den globalen Trend nicht.
quellen_rohdaten:
- meteoschweiz-ogd-nbcn
- noaa-ncei-ohc
- noaa-star-msu-v5-tlt
- wickham-2013
- glamos-bericht-2026
- hadcrut-5-2-0-0
- meteoschweiz-homogen
grafik_ids:
- stadt-land-hochgebirge-ch
stand: '2026-11-28'
---

## Was daran stimmt

Städte sind oft spürbar wärmer als das Land rundherum, besonders in der Nacht. Beton, Asphalt und Gebäude speichern Wärme. Dazu kommt Abwärme aus Verkehr und Heizungen. Man nennt das den städtischen Wärmeinseleffekt. Er ist seit Jahrzehnten gut bekannt und messbar.

## Wo der Fehlschluss liegt

Das Argument nimmt eine echte Ursache und erklärt damit zu viel. Die Stadtwärme ist bekannt und wird in den Messreihen korrigiert. Entscheidend ist ein Gegentest mit Orten ohne Stadt. [Stationen in Städten und auf Bergen zeigen beide einen klaren Temperaturanstieg]{cite="meteoschweiz-ogd-nbcn#stadt-und-berg"}. Messbojen im offenen Meer stehen weit weg von jedem Asphalt. [Der Wärmeinhalt der Ozeane steigt trotzdem seit Jahrzehnten]{cite="noaa-ncei-ohc#anstieg-0-2000m"}. Auch die Gletscher verlieren Eis. [Die gemessenen Schweizer Gletscher reichen bis 3 800 m ü. M.]{cite="glamos-bericht-2026#hochalpin-bis-3800"}. Schliesslich messen Satelliten die Luft aus dem All. [Auch dort erwärmt sich die untere Lufthülle]{cite="noaa-star-msu-v5-tlt#tlt-erwaermung"}.

## Was wir sicher wissen – und was unsicher bleibt

Gesichert ist: Land, Meer, Gletscher und Satelliten zeigen denselben Erwärmungstrend. Unsicher ist, wie stark die Stadtwärme einzelne Stationen beeinflusst. Das hängt von Lage und Bauweise ab. Städte bedecken zudem nur einen kleinen Teil der Erdoberfläche. Für das globale Mittel ist der Effekt deshalb klein. [Auch ohne Stadtstationen bleibt der Trend praktisch gleich]{cite="wickham-2013#laendlich-gleicher-trend"}.

## Was man hier leicht falsch versteht

- Die Werte sind Abweichungen vom Mittel 1864–1900 jeder Station. Absolut ist es auf dem Säntis natürlich viel kälter als in Basel.
- Bergstationen liegen weit weg von Beton und Asphalt. Zeigen sie denselben Anstieg, kann die Stadtwärme den Trend nicht erklären.
- Die Satellitenkurve im unteren Teil misst die Luft selbst aus dem All. Diese Messung nutzt keine Bodenstation.

## Häufige Nachfragen

### Viele Stationen stehen an Flughäfen. Verfälscht das die Daten?

Flughäfen können lokal wärmer sein als ihre Umgebung. Für den globalen Trend spielt das kaum eine Rolle. [Ländliche Stationen allein ergeben praktisch denselben Trend]{cite="wickham-2013#laendlich-gleicher-trend"}. Zudem fliessen Meeresmessungen ein, die mit Flughäfen nichts zu tun haben.

### Warum wird dann nicht nur auf dem Land gemessen?

Viele lange Messreihen begannen in Städten, weil dort Wetterdienste und Universitäten sassen. Diese alten Reihen sind wertvoll, weil sie weit zurückreichen. Deshalb werden sie behalten und die Stadtwärme wird korrigiert. [MeteoSchweiz veröffentlicht dazu Original- und korrigierte Reihen zum Vergleich]{cite="meteoschweiz-homogen#original-vs-homogen"}.

### Wie werden Stadtstationen korrigiert?

Fachleute vergleichen eine Stadtstation mit Stationen in der Umgebung. Steigt sie über Jahre schneller als ihre Nachbarn, wird der Unterschied als Messbruch erkannt. Danach wird die Reihe angepasst. Diese Schritte sind öffentlich beschrieben und lassen sich mit den Rohdaten nachprüfen.
