# 11 – Review Look, Bewegung und Interaktion (Stand 29.11.2026)

**Auftrag:** Arbeit des MVP-Bau-Agents prüfen und Verbesserungen vorschlagen: professioneller Look, die Animationsprinzipien und die UX-Gesetze. Erst nach Freigabe umsetzen, dann ein PR pro Paket.

## 0. Kurzfassung

**Was gut ist:** Der Bau-Agent hat M0 sauber abgeschlossen. Alle 12 PRs sind gemergt (#1–#12), es gibt keine offenen PRs. Das Fundament ist für gute Interaktion bereits richtig gelegt:

- System-Schriften, keine fremden Dienste, strikte CSP (`public/_headers`).
- Hell- und Dunkelmodus über CSS-Variablen (`src/styles/basis.css:2–18`); die Kontraste stimmen (Akzent hell 7,1:1, dunkel 8,3:1, eigene Rechnung nach WCAG-Formel).
- Lesebreite 42 rem und Zeilenhöhe 1,6 (`basis.css:25, 30`) sind gut für lange Texte.
- Die Spezifikation in `06-technik.md` Kap. 4 denkt Tastatur, Touch, `prefers-reduced-motion` und No-JS schon mit.

**Was fehlt:** Sichtbare Oberfläche gibt es noch kaum. Die Startseite ist ein Platzhalter (`src/pages/index.astro`), alle UI-Komponenten (ChartIsland, CitationLink, DachSwitcher, Navigation) sind offene Arbeitspakete ab WP-015. Darum prüft dieses Review vor allem **den Code der Basis und die Spezifikation der kommenden Pakete**. Der richtige Zeitpunkt ist jetzt: Was hier festgelegt wird, kostet später keine Umbauten.

**Die drei wichtigsten Punkte:**

1. **Bewegungs- und Design-Grundlage fehlt** (Paket A). Es gibt keine Tokens für Abstände, Schriftgrössen und Bewegung, keine globale Regel für `prefers-reduced-motion`, keinen sichtbaren Fokus-Stil und keinen «Zum Inhalt»-Link. Jede spätere Komponente würde sonst eigene Werte erfinden.
2. **900 ms Hover-Verzögerung beim Quellen-Hinweis ist zu lang** (Paket C). Fachliche Richtwerte liegen bei 0,3–0,5 s. Das ist eine Änderung an E-005 und braucht deine Entscheidung.
3. **ECharts animiert standardmässig 1 Sekunde lang und ignoriert `prefers-reduced-motion`** (Paket D). Das muss in WP-015 fest eingebaut werden.

## 1. Massstab

Seriöse Wissenschaftsseite: Bewegung erklärt Zustandswechsel, sie schmückt nicht. Daraus folgen vier Regeln für alle Pakete:

| Regel | Wert | Beleg |
| :--- | :--- | :--- |
| Sichtbare Rückmeldung auf jede Eingabe | ≤ 100 ms | [NN/g: Timing Guidelines for Exposing Hidden Content](https://www.nngroup.com/articles/timing-exposing-content) («within 0.1 seconds») |
| Antwort des Systems | < 400 ms | [Laws of UX: Doherty Threshold](https://lawsofux.com/doherty-threshold/) |
| Dauer von Übergängen | 100–300 ms; über 400 ms wirkt träge | [Material Design: Duration & easing](https://m1.material.io/motion/duration-easing.html) (Desktop 150–200 ms, Mobil 225 ms rein / 195 ms raus) |
| Reduzierte Bewegung | alle Übergänge aus, Zustände trotzdem sichtbar | [MDN: prefers-reduced-motion](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion), [WCAG 2.2 SC 2.3.3](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions) |

### Die Animationsprinzipien auf dieser Seite

| Prinzip | Einsatz hier | Bewusst nicht |
| :--- | :--- | :--- |
| Squash & Stretch | Nur als Druck-Feedback: Schaltflächen `:active` auf `scale(0.98)`, 80 ms | Kein Federn, kein Hüpfen von Text oder Grafiken |
| Anticipation | Beim Überfahren eines Quellen-Links wird die Unterstreichung sofort dicker und der Punkt grösser – das kündigt die Vorschau an | Keine Ausholbewegung vor dem Öffnen |
| Staging | Pro Seite eine Hauptgrafik; beim Überfahren einer Kurve werden die anderen abgeblendet; «Was daran stimmt» visuell klar als eigener Block | Keine bewegten Nebenelemente neben der Grafik |
| Pose to Pose | Grafik-Presets sind Schlüsselposen; der Wechsel interpoliert Achse und Kurven in 300 ms | Kein freies «Weiterlaufen» der Achse |
| Follow Through | Vorschau-Kärtchen gleitet 4 px nach oben und kommt ohne Überschwingen zur Ruhe; Auswahl-Markierung im DachSwitcher gleitet zum neuen Land | Kein Nachwippen |
| Slow in & Slow out | Einheitliche Easing-Tokens: rein `cubic-bezier(0,0,.2,1)`, raus `cubic-bezier(.4,0,1,1)`, Wechsel `cubic-bezier(.4,0,.2,1)` ([Material](https://m1.material.io/motion/duration-easing.html)) | Kein `linear` für UI-Bewegung |
| Secondary Action | Legende hebt die Serie mit hervor, die in der Grafik überfahren wird; Fadenkreuz im Tooltip | Keine dekorativen Partikel oder Zähler |
| Exaggeration | Nur bei kleinen Erfolgen: «Link kopiert ✓», «Grafik gespeichert ✓» kurz sichtbar | Keine übertriebenen Datenanimationen – die Daten sollen nicht dramatisiert wirken |
| Snappy Timing | Schliessen schneller als Öffnen (100 vs. 150 ms); Tooltip in Grafiken ohne Verzögerung | Keine Übergänge über 300 ms ausser Preset-Wechsel |

## 2. Vorschläge nach Paket (Priorität absteigend)

Jedes Paket wird ein eigener PR. A und B sind klein und können sofort kommen; C, D, E und F fliessen als ergänzte Abnahmekriterien in die bestehenden Arbeitspakete.

### Paket A – Design- und Bewegungsgrundlage (sofort, vor WP-015) · Aufwand S

Datei `src/styles/basis.css`, ggf. aufgeteilt in `tokens.css` + `basis.css`.

| # | Befund (Stelle) | Vorschlag | Gesetz/Prinzip |
| :--- | :--- | :--- | :--- |
| A1 | Nur 5 Farb-Variablen, keine Abstands-, Schrift- oder Radius-Skala (`basis.css:2–9`) | Tokens: `--abstand-1…6` (0,25–3 rem), Schriftskala `--schrift-klein/-basis/-h3/-h2/-h1` (Verhältnis ≈ 1,25), `--radius: 6px`, `--schatten-1` | professioneller Look |
| A2 | Keine Bewegungs-Tokens | `--dauer-sofort: 80ms; --dauer-kurz: 150ms; --dauer-mittel: 200ms; --dauer-lang: 300ms;` plus die drei Easing-Tokens aus Kap. 1 | Snappy, Slow in/out |
| A3 | Keine globale Regel für reduzierte Bewegung | `@media (prefers-reduced-motion: reduce) { :root { --dauer-…: 0ms } *, ::before, ::after { scroll-behavior: auto !important; transition-duration: 0ms !important; animation-duration: 0ms !important; } }`. Zustände (Farbe, Unterstreichung) bleiben, nur der Weg dazwischen fällt weg | WCAG 2.3.3 |
| A4 | Kein `:focus-visible`-Stil; Browser-Standard ist im Dunkelmodus schwach | `:focus-visible { outline: 2px solid var(--akzent); outline-offset: 2px; border-radius: 2px; }` (entspricht 06-technik Kap. 4) | Barrierefreiheit, Jakob |
| A5 | Kein «Zum Inhalt springen»-Link (`BaseLayout.astro:24–26`) | Erstes Element im `<body>`, sichtbar bei Fokus; `<main id="inhalt">` | [WCAG 2.4.1](https://www.w3.org/WAI/WCAG22/Understanding/bypass-blocks) |
| A6 | Klickfläche des Logos ist nur die Textzeile (`basis.css:33–34`: Padding sitzt am Container, nicht am Link) | Padding auf den Link verlegen, `display:inline-block; min-height:44px; padding-block:…` | Fitts, grössere Klickfläche |
| A7 | Links ohne Feinschliff (`basis.css:29`) | `text-underline-offset: .18em; text-decoration-thickness: 1px;` Hover: `2px` in `--dauer-sofort` | Anticipation, Feedback ≤ 100 ms |
| A8 | Zahlen springen in Tabellen und Tooltips | `font-variant-numeric: tabular-nums` für Tabellen, Badges, Grafik-Beschriftungen | professioneller Look |
| A9 | Lange deutsche Wörter brechen schlecht (Schmalbild) | `hyphens: auto` (wirkt dank `lang="de-CH"`), `h1,h2 { text-wrap: balance }`, `p { text-wrap: pretty }` | professioneller Look |
| A10 | Akzent `#0b5c8a` (`basis.css:6`) weicht vom Okabe-Ito-Blau `#0072B2` der Spezifikation ab (06-technik Kap. 4, 08 Kap. 4) | Festlegen: UI-Akzent bleibt `#0b5c8a` (Kontrast 7,1:1), Grafiken nutzen Okabe-Ito. Im Dunkelmodus erreicht `#0072B2` auf `#141516` nur 3,5:1 – für Linien genügt das ([WCAG 1.4.11](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast), 3:1), für Text nicht | Konsistenz |
| A11 | Kein Test für Bewegung | Playwright-Smoke (WP-023) zusätzlich mit `reducedMotion: 'reduce'`: berechnete `transition-duration` = 0 | Absicherung |

### Paket B – Seitenrahmen: Kopf, Navigation, Fuss, Seitenwechsel · Aufwand S–M

Gehört zu WP-039, den Rahmen aber besser jetzt bauen, damit WP-018 und WP-021 ihn nutzen.

| # | Befund | Vorschlag | Gesetz/Prinzip |
| :--- | :--- | :--- | :--- |
| B1 | Kopf hat nur das Logo (`BaseLayout.astro:25`) | Logo links, 5 Menüpunkte rechts (08 Kap. 1.2). Das ist das Muster, das Lesende von anderen Seiten kennen | [Jakob](https://lawsofux.com/jakobs-law/) |
| B2 | – | Bei 5 Punkten **kein Hamburger-Menü**: auf dem Handy umbrechende Zeile oder horizontal scrollbar; jeder Punkt ≥ 44 px hoch, `aria-current="page"` mit Unterstrich | [Hick](https://lawsofux.com/hicks-law/), [Miller](https://lawsofux.com/millers-law/) (5 Punkte sind gut überschaubar), Fitts |
| B3 | Fuss nennt nur die Lizenz (`BaseLayout.astro:29`) | Fussnavigation aus 08 Kap. 1.2 (Impressum, Datenschutz, Lizenzen, Bald verfügbar), Links mit 44 px Zeilenhöhe | Jakob |
| B4 | Seitenwechsel blitzen hart | Reines CSS: `@view-transition { navigation: auto; }` mit 150 ms Überblendung, unter reduzierter Bewegung aus. Kein JavaScript, CSP bleibt unberührt. Browser ohne Unterstützung wechseln wie bisher ([MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/@view-transition): «Limited availability»; [WebKit-Blog](https://webkit.org/blog/16967/two-lines-of-cross-document-view-transitions-code-you-can-use-on-every-website-today/)) | Slow in/out, Staging |
| B5 | 404 bietet nur die Startseite (`src/pages/404.astro`) | Zusätzlich Links auf Behauptungen, Themen, Quellen; Weiterleitungen für naheliegende Tippfehler und Umlaut-Schreibweisen in `public/_redirects` (z. B. `/behauptung/*` → `/behauptungen/:splat`) | [Postel](https://lawsofux.com/postels-law/) |

### Paket C – Quellen-Hinweis (CitationLink, WP-019) · Aufwand M · **braucht Entscheidung**

Die Grundidee (echter Link, Vorschau, Zwei-Stufen-Tap, Tastatur sofort) ist gut. Drei Werte in der Spezifikation (`06-technik.md` Kap. 4, `00-entscheidungen.md` E-005, `10-backlog.yaml` WP-019) würde ich ändern:

| # | Heute | Vorschlag | Beleg |
| :--- | :--- | :--- | :--- |
| C1 | Hover-Vorschau nach **900 ms** (Korridor 800–1000 ms) | **400 ms** Verzögerung (Korridor 300–500 ms), aber **sofort** (≤ 100 ms) sichtbares Feedback am Link: dickere Unterstreichung, Punkt 4 → 7 px. Das ist die Anticipation – man sieht, dass gleich etwas kommt | [NN/g](https://www.nngroup.com/articles/timing-exposing-content): sofortiges Feedback, dann 0,3–0,5 s; [Doherty](https://lawsofux.com/doherty-threshold/) |
| C2 | Kein Wert fürs Schliessen | Vorschau bleibt offen, bis Zeiger Link **und** Kärtchen länger als 300–500 ms verlassen hat – so erreicht man das Kärtchen auch auf schrägem Weg. Wer von einer Vorschau zur nächsten fährt, bekommt die zweite ohne Wartezeit | [NN/g](https://www.nngroup.com/articles/timing-exposing-content) (0,5 s) |
| C3 | Unsichtbares Touch-Ziel **44 × 44 px** um jedes Wort | Bei Zeilenhöhe 1,6 × 17 px ≈ 27 px überlappen 44 px hohe Ziele die Zeile darüber und darunter: Ein Tipp kann den falschen Beleg treffen. Vorschlag: Ziel nur seitlich erweitern und vertikal auf die Zeilenhöhe begrenzen. Für Links im Satz verlangt WCAG das ausdrücklich nicht; Schaltflächen (Bottom-Sheet, Presets, DachSwitcher) bleiben ≥ 44 px | [WCAG 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum): 24 px, Ausnahme «in a sentence … constrained by the line-height» |
| C4 | Zwei-Stufen-Tap: 1. Tipp öffnet Vorschau statt Link | Beibehalten, aber Erwartung sichtbar machen: Punkt dauerhaft sichtbar (schon spezifiziert), Kärtchen erscheint in ≤ 100 ms, grosser Knopf «Quelle & Beleg öffnen →». Ein Link, der beim ersten Tipp nicht navigiert, widerspricht der Gewohnheit – das Feedback muss das sofort erklären | [Jakob](https://lawsofux.com/jakobs-law/) |
| C5 | – | Kärtchen: rein 150 ms (`opacity` + 4 px `translateY`, Easing «rein»), raus 100 ms. Bottom-Sheet mobil: 200 ms rein, 150 ms raus. Unter reduzierter Bewegung: sofort da | Follow Through, Snappy |

### Paket D – Grafiken (ChartIsland, WP-015 bis WP-017) · Aufwand M

| # | Befund | Vorschlag | Gesetz/Prinzip |
| :--- | :--- | :--- | :--- |
| D1 | ECharts animiert den ersten Aufbau standardmässig **1000 ms**, Updates 500 ms, beides `cubicInOut` (gepinnte Version 6.1.0: `node_modules/echarts/lib/model/globalDefault.js`; ältere [ECharts-Doku](https://apache.googlesource.com/echarts-doc/+/refs/tags/4.8.0/en/option/partial/animation.md) nannte 1000/300 ms) | Aufbau 400 ms; Preset-Wechsel `animationDurationUpdate: 300`, `animationEasingUpdate: 'cubicInOut'` | Doherty, Snappy |
| D2 | ECharts liest `prefers-reduced-motion` nicht selbst aus | In ChartIsland: `matchMedia('(prefers-reduced-motion: reduce)')` → `animation: false`; auf Änderung reagieren. Als Unit-Test auf die erzeugte Option (wie die Antarktis-Achsen-Prüfung in WP-016) | WCAG 2.3.3 |
| D3 | Lazy-Laden bei Sichtbarkeit ist geplant | Die build-zeitige SVG-Vorschau sofort zeigen und nach dem Laden in 150 ms zur Canvas-Grafik überblenden; gleiche `aspect-ratio`, damit nichts springt (CLS 0, schon Abnahme in WP-015) | Doherty |
| D4 | Bis 4 Serien plus Bänder pro Grafik | `emphasis: { focus: 'series' }`: beim Überfahren werden die anderen Serien abgeblendet; die Legende hebt mit hervor | Staging, Secondary Action |
| D5 | Leitgrafik hat **6 Presets** (08 Kap. 4.1) | Als Segment-Schalter in zwei Gruppen: «Gesamtbild» (800k gestreckt, 800k linear) und «Ausschnitte» (Ende der Eiszeit, 12 000, 2 000, ab 1850); Standard vorgewählt. Jeder Knopf ≥ 44 px, Tastatur wie DachSwitcher | Hick, Fitts |
| D6 | Wechsel 800k gestreckt ↔ linear ist der «Ehrlichkeitscheck» | Hier darf die Bewegung erklären: Achse und Kurven in 300 ms von einer Pose zur anderen interpolieren, damit sichtbar wird, wie die Streckung wirkt. Nur hier etwas Betonung, sonst nüchtern | Pose to Pose, Exaggeration mit Mass |
| D7 | Zoom-Schieber auf dem Handy | `dataZoom`-Griffe gross genug zum Greifen (≥ 24 px Griff, 44 px Greifzone) | Fitts |
| D8 | Tooltip-Reaktion | Tooltip ohne Verzögerung folgen lassen: `tooltip.transitionDuration: 0` (Standard in 6.1.0 ist 0,4 s, geprüft in `node_modules/echarts/lib/component/tooltip/TooltipModel.js`) | Snappy |

### Paket E – Kleine Bedienelemente (WP-020, WP-022, WP-035) · Aufwand S

| # | Element | Vorschlag | Gesetz/Prinzip |
| :--- | :--- | :--- | :--- |
| E1 | DachSwitcher | Segment-Schalter, Markierung gleitet in 200 ms zum gewählten Land; Ansage über `aria-live` (schon spezifiziert) | Follow Through |
| E2 | DachSwitcher-Parameter | `?land=` auch klein und als Name annehmen (`ch`, `Schweiz`, `de`, `Deutschland`, `at`, `Österreich`); unbekannte Werte still auf CH | Postel |
| E3 | `<details>` (Nachfragen, Datentabellen) | Pfeil dreht in 150 ms; Aufklappen mit `::details-content` / `interpolate-size` als reine Verbesserung (wo nicht unterstützt: klappt sofort) | Slow in/out |
| E4 | Schaltflächen allgemein | `:active { transform: scale(.98) }` in 80 ms; Mindesthöhe 44 px | Squash (dezent), Fitts |
| E5 | Kopieren / PNG-Export einer Grafik | Kurzes «Kopiert ✓» für 1,5 s, per `aria-live` angesagt | Exaggerated Feedback |
| E6 | PWA-Update-Banner «Neue Daten verfügbar» | Von unten 200 ms herein, verschwindet nicht von selbst, Knopf ≥ 44 px | Doherty, Fitts |
| E7 | FreshnessBadge | Status nie nur über Farbe: Symbol + Text (z. B. «● aktuell», «▲ überfällig») | WCAG 1.4.1 |

### Paket F – Übersichten und Startseite (WP-021, WP-039) · Aufwand M

| # | Stelle | Vorschlag | Gesetz/Prinzip |
| :--- | :--- | :--- | :--- |
| F1 | Themen-Kacheln (10) und Behauptungs-Karten (6) auf der Startseite | Ganze Karte klickbar über **einen** Link mit `::after`-Fläche (kein Link-Wirrwarr für Screenreader); Hover: 2 px anheben + Schatten in 150 ms | Fitts, Secondary Action |
| F2 | `/behauptungen/` mit 19 Einträgen und Filter | Filter nach Bereich als Chips (≥ 44 px); Treffer «7 von 19» per `aria-live`; Filter reagiert in < 100 ms ohne Netz | Hick, Doherty |
| F3 | Filter/Suche | Tolerant: Gross/klein, «CO2» = «CO₂», «ae» = «ä», «ss» = «ß» | Postel |
| F4 | Behauptungsseite mit 11 Abschnitten (08 Kap. 2) | Optisch in drei Bänder gliedern (Kern: Fakt, Behauptung, Kurzantwort, Grafik · Einordnung: Was stimmt, Fehlschluss, Sicher/unsicher, Missverständnisse · Vertiefung: Nachfragen, Fazit, Quellen). Reihenfolge bleibt exakt wie vorgegeben | Miller, Staging |
| F5 | MythBox | Behauptung als ruhiger, grauer Kasten mit «…»; «Was daran stimmt» mit Akzent-Linie links. Kein Rot, kein Durchstreichen – sonst wirkt die Seite belehrend | Staging, Ton der Seite (05-kommunikation) |

## 3. Was dieses Review nicht prüfen konnte

- Die Cloudflare-Vorschau (`antischwurb.seti100m.workers.dev`) ist aus der Arbeitsumgebung nicht erreichbar. Sie zeigt aber ohnehin nur die Platzhalterseite.
- Lighthouse- und axe-Werte gibt es erst mit echten Seiten (Abnahme WP-021).

## 4. Entscheid (29.11.2026, E-040)

F-32: **400 ms** angenommen. F-33: **nur Paket A** wird jetzt umgesetzt; B–F bleiben Vorschläge.

## 5. Ursprünglicher Vorschlag zum Vorgehen

1. Du gibst die Pakete frei (oder streichst einzelne Punkte).
2. Paket A und B als eigene PRs sofort.
3. C bis F: Ich ergänze die Abnahmekriterien in `research/10-backlog.yaml` (WP-015, -016, -019, -020, -021, -022, -023, -035, -039), damit der Bau-Agent sie beim jeweiligen Paket umsetzt. Bei C zusätzlich Nachtrag zu E-005 in `00-entscheidungen.md`.
