---
projekt: antischwurb
rolle: P6 (Senior-Webentwickler:in – Datenvisualisierung, PWA, Barrierefreiheit)
dokument: research/06-technik.md
stand: 2026-11-28
status: Verbindliche Architektur-Fassung (2. Lauf, Runde 3 – harmonisiert mit P1–P5, P7 & E-001 bis E-022)
bezug:
  - research/00-entscheidungen.md (E-001 bis E-022)
  - research/03-datenquellen.md & research/03-datenquellen.yaml
  - research/04-proxys.md & research/04-proxys.yaml
  - research/05-kommunikation.md & research/05-kommunikation.yaml
  - research/07-recht.md
---

# Technik-Konzept & Architektur-Spezifikation (`06-technik.md`)

Dieses Dokument legt die verbindliche technische Architektur für `antischwurb` fest: eine statische, schnelle, offline-fähige, trackingfreie Webseite mit interaktiven Langzeit-Grafiken (800 000 Jahre bis heute), barrierefreiem Quellen-Hinweis-System und lizenzkonformer Python-Datenpipeline. Alle Bibliotheks-Versionen und Lizenzen stammen aus dem geprüften 1. Lauf (`2026-11-28`) und sind hier mit den Ergebnissen aus P3 (`03-datenquellen.yaml`), P4 (`04-proxys.md`), P5 (`05-kommunikation.yaml`), P7 (`07-recht.md`) sowie den Projektentscheidungen `E-001` bis `E-022` harmonisiert. Punkte ohne erneuten Live-Webabruf im 2. Lauf sind ausdrücklich mit `[UNGEPRÜFT]` markiert.

---

## 1. Seitenaufbau (Static Site Generator vs. reines HTML/JS)

**Vertrauensstufe:** `HOCH` (etablierte Open-Source-Standards; Versionen und Lizenzen am `2026-11-28` geprüft).

### Optionen

1. **Astro (`v7.4.13`, MIT-Lizenz):** Static Site Generator (SSG) mit „Islands Architecture“ (standardmäßig 0 KB Client-JS; JS nur für interaktive Inseln wie Grafiken) und nativen Content Collections (Markdown/MDX + YAML/JSON mit Zod-Schema-Validierung beim Build).
2. **Eleventy / 11ty (`v3.1.2` stabil, `v4.0.0-alpha.11` in Entwicklung, MIT-Lizenz):** Minimalistischer Node.js-SSG mit flexibler Data Cascade, benötigt für modernes JS-Bundling der Grafik-Bibliothek jedoch ein zusätzliches Vite-Setup.
3. **Hugo (`v0.170.1`, Apache-2.0-Lizenz):** Go-basierter SSG mit sehr schneller Build-Zeit (< 1 s) und integriertem `esbuild`, jedoch mit Go-Templating und weniger nativer TypeScript-Schema-Prüfung für verschachtelte Content-Referenzen.
4. **Reines HTML/CSS/JS:** Keine Build-Abhängigkeiten, skaliert bei 46+ Widerlegungen, 78+ Datensätzen, Quellenseiten, Querverweisen und automatischen Aktualitäts-Checks jedoch sehr schlecht.



### Vergleichstabelle

| Kriterium | Astro (`v7.4.13`) | Eleventy (`v3.1.2`) | Hugo (`v0.170.1`) | Reines HTML/JS |
| --- | --- | --- | --- | --- |
| **Lizenz** | MIT | MIT | Apache-2.0 | – |
| **Einfachheit (Einstieg)** | Hoch (HTML-nahe Komponenten) | Hoch (sehr simpel) | Mittel (Go-Templates) | Sehr hoch (zu Beginn) |
| **Wartbarkeit (1 Person)** | Sehr hoch (Schema-Prüfung, klare Struktur) | Hoch (JS-Bundling extra) | Hoch (1 Binary) | Niedrig (manuelle Duplikation) |
| **Build-Zeit (~100 Seiten)** | Schnell (~2–5 s) | Sehr schnell (~1–3 s) | Extrem schnell (< 1 s) | 0 s |
| **Markdown & YAML** | Exzellent (Content Collections + Zod) | Sehr gut (Data Cascade) | Sehr gut (Frontmatter/Data) | Nicht nativ |
| **Interaktive Grafiken** | Ideal (Vite eingebaut, `client:visible`) | Gut (mit Vite-Plugin) | Gut (`esbuild` eingebaut) | Manuelles Bundling |



### Verbindliche Entscheidung: **Astro (`v7.4.13`, MIT-Lizenz)** (`E-005`)

* **Begründung:** Astro liefert auf allen Text-, Methoden- und Quellenseiten 0 KB JavaScript aus und lädt interaktive Grafik-Inseln per `client:visible` erst beim Hineinscrollen. Über Content Collections werden sämtliche Bezüge zwischen Behauptungen, P1-`bereich_id`s (`E-003`), Zitatstellen, Grafiken und Lizenzflags (`E-010`, `E-021`) bereits zur Build-Zeit hart validiert.


* **Risiken:** Astro 7 erfordert Node.js `>= 22.23.4` und bringt regelmäßige Major-Updates im JS-Ökosystem mit. *Gegenmaßnahme:* Reines Astro + Vanilla-TypeScript ohne zusätzliches UI-Framework (kein React/Vue), gepinnte Abhängigkeiten über `package-lock.json`.



---

## 2. Grafik-Bibliothek & 800 000-Jahre-Zeitachse (`zeit_gemischt`)

**Vertrauensstufe:** `HOCH` (Versionen und Lizenzen geprüft; Paläo-Achsenkonzept abgestimmt mit `04-proxys.md` und `05-kommunikation.yaml`).

### 2.1 Bibliotheksvergleich

| Kriterium | Apache ECharts (`v6.1.0`) | uPlot (`v1.6.32`) | Chart.js (`v4.6.2`) | Observable Plot (`v0.6.19`) | Vega-Lite (`v6.5.0`) |
| --- | --- | --- | --- | --- | --- |
| **Lizenz** | Apache-2.0 | MIT | MIT | ISC | BSD-3-Clause |
| **Rendering** | Canvas / SVG | Canvas (2D) | Canvas (2D) | SVG | Canvas / SVG |
| **Leistung (10 000+ Pkt.)** | Sehr gut (`lttb`-Sampling) | Exzellent (~60 fps) | Gut (Decimation-Plugin) | Schwach (SVG-DOM träge) | Mittel bis gut (Canvas) |
| **Zoom/Pan (Handy)** | Eingebaut (`dataZoom` Touch + Slider) | Nur via Hooks/Plugins | Plugin (`chartjs-plugin-zoom`) | Nicht nativ | Eingebaut (`selection`) |
| **Fehlerbänder** | Gut (gestapelte Area / Custom Series) | Exzellent (`bands` nativ) | Gut (`fill` zwischen Serien) | Exzellent (`areaY`) | Exzellent (`errorband`) |
| **Log / umgekehrte / Custom-Achsen** | Ja (`value` mit Custom-Transform, `inverse`, `log`) | Ja (Custom Scale) | Ja (`reverse`, `logarithmic`) | Ja (`reverse`, `log`) | Ja (`reverse`, `log`) |
| **Barrierefreiheit** | Sehr gut (`aria`-Modul + `decal`-Muster) | Basis (selbst ergänzen) | Basis (Fallback nötig) | Gut (SVG + `aria-label`) | Gut (ARIA generierbar) |
| **Dateigröße (min+gzip)** | ~100–150 KB (Tree-Shaken) | ~15–20 KB (~50 KB min) | ~65 KB (+ Zoom-Plugin) | ~70 KB (inkl. D3-Teile) | ~150–250 KB (inkl. Vega) |
| **Client-Bild-Export** | Eingebaut (`getDataURL()` PNG/SVG) | `canvas.toDataURL()` | `toBase64Image()` | SVG-Serialisierung | `view.toImageURL()` |



### Verbindliche Entscheidung: **Apache ECharts (`v6.1.0`, Apache-2.0)** (`E-005`)

* **Begründung:** Eingebautes Touch-`dataZoom` (Pinch-to-Zoom + Zeitachsen-Slider), natives `aria`- und `decal`-Modul (erfüllt WCAG 2.1 SC 1.4.1 ohne reine Farbcodierung), lokaler PNG/SVG-Export via `getDataURL()` ohne Fremdserver und volle Kontrolle über numerische Custom-Achsen. **uPlot (`v1.6.32`, MIT)** bleibt als dokumentierte Rückfalloption für extrem leichte Einzellinien-Charts bestehen.


* **Risiken:** Größeres JS-Bundle (~120 KB gzipped) als uPlot; gleichzeitige Initialisierung vieler Charts belastet schwache Mobilgeräte. *Gegenmaßnahme:* Striktes Tree-Shaking (nur `LineChart`, `BarChart`, `CustomChart`, `GridComponent`, `TooltipComponent`, `DataZoomComponent`, `MarkLineComponent`, `MarkAreaComponent`, `AriaComponent`, `CanvasRenderer`), `client:visible`-Lazy-Loading und maximal 1–2 interaktive Grafiken pro Seite.



### 2.2 Technische Ausarbeitung: 800 000-Jahre-Zeitachse (`zeit_gemischt`) in ECharts (Zusatzauftrag 1)

**Warum JavaScript `Date` ausscheidet:** Der ECMAScript-`Date`-Typ speichert Zeitstempel innerhalb von $\pm 8{,}64 \times 10^{15}\text{ ms}$ um `1970-01-01`, was nur ca. **$\pm 271\,821$ Jahren** (ungefähr `-271 821` bis `+275 760 CE`) entspricht. Die 800 000-Jahre-Eisbohrkernreihen (`epica-bereiter-800kyr-co2` bis `798 893 yr BP`, `epica-jouzel-800kyr-temp` bis `801 662 yr BP`) und der 5,32-Mio.-Jahre-Sedimentstack (`lr04-benthic-stack`) sprengen `Date` vollständig. Ebenso scheidet eine rein logarithmische Achse aus (Singularität bei „heute“, unintuitive Kalenderjahre) und auf einer rein linearen 800 000-Jahre-Achse nähme die gesamte Messära `1850–2026` nur `0,022 %` der Bildbreite ein (< 1 Pixel).

**Interne Zeitrepräsentation & stückweise lineare Skalierung (`u = f(t)`):**

* Alle Zeitpunkte werden in `data/processed/*.json` einheitlich als **astronomische Jahre CE** ($t = 1950 - \text{BP}$) gespeichert: `800 000 BP = -798050`, `1950 CE = 1950`, `2026 CE = 2026` (monatliche Werte als Dezimaljahr, z. B. `2026.79` für Oktober 2026).


* Für die Übersichts-Ansicht (`zeit_gemischt`) bildet eine streng monotone, stückweise lineare Funktion $u = f(t)$ die Zeit $t$ auf eine normierte ECharts-`value`-Achse $u \in [0, 100]$ ab:



| Segment | Anzeige-Zeitraum | $t_{\min}$ (CE) | $t_{\max}$ (CE) | Achse $u$ | Breite | Maßstab (J. / 1 % Breite) | Schwerpunkt & Primärdatensätze (P3) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **S1** | 800 000 – 20 000 BP | `-798050` | `-18050` | `0 – 35` | 35 % | `22 286` | 8 Eiszeitzyklen (`epica-bereiter-800kyr-co2`, `epica-jouzel-800kyr-temp`) |
| **S2** | 20 000 BP – 1000 CE | `-18050` | `1000` | `35 – 55` | 20 % | `952,5` | Deglaziation & Holozän (`kaufman-temp12k-2020`, `pages2k-neukom-2019`) |
| **S3** | 1000 – 1850 CE | `1000` | `1850` | `55 – 72` | 17 % | `50,0` | Mittelalter & Kleine Eiszeit (`pages2k-neukom-2019`, `epica-bereiter-800kyr-co2`) |
| **S4** | 1850 – 1958 CE | `1850` | `1958` | `72 – 84` | 12 % | `9,0` | Frühe Messära (`hadcrut-5-2-0-0`, `nasa-gistemp-v4`, `noaa-globaltemp-v6`) |
| **S5** | 1958 – `maxYear` (2026) | `1958` | `2026` | `84 – 100` | 16 % | `4,25` | Mauna Loa & Satelliten (`noaa-gml-co2-mlo`, `scripps-co2-mlo`, `noaa-star-msu-v5-tlt`) |



**TypeScript-Transformationsmodul (`src/lib/paleo-axis.ts`):**

```typescript
export interface AxisSegment {
  id: 'S1' | 'S2' | 'S3' | 'S4' | 'S5';
  tMin: number; // Astronomisches Jahr CE (BP = 1950 - t)
  tMax: number;
  uMin: number; // Normierte ECharts-Koordinate [0..100]
  uMax: number;
  label: string;
}

export function buildPaleoSegments(maxYear: number): AxisSegment[] {
  return [
    { id: 'S1', tMin: -798050, tMax: -18050, uMin: 0,  uMax: 35,  label: '800k–20k v. h.' },
    { id: 'S2', tMin: -18050,  tMax: 1000,   uMin: 35, uMax: 55,  label: '20k v. h.–1000' },
    { id: 'S3', tMin: 1000,    tMax: 1850,   uMin: 55, uMax: 72,  label: '1000–1850' },
    { id: 'S4', tMin: 1850,    tMax: 1958,   uMin: 72, uMax: 84,  label: '1850–1958' },
    { id: 'S5', tMin: 1958,    tMax: maxYear, uMin: 84, uMax: 100, label: `1958–${maxYear}` },
  ];
}

export function yearToAxisU(t: number, segments: AxisSegment[]): number {
  const minT = segments[0].tMin;
  const maxT = segments[segments.length - 1].tMax;
  const clamped = Math.max(minT, Math.min(maxT, t));
  const seg = segments.find(s => clamped >= s.tMin && clamped <= s.tMax) ?? segments[segments.length - 1];
  return seg.uMin + ((clamped - seg.tMin) / (seg.tMax - seg.tMin)) * (seg.uMax - seg.uMin);
}

export function axisUToYear(u: number, segments: AxisSegment[]): number {
  const clamped = Math.max(0, Math.min(100, u));
  const seg = segments.find(s => clamped >= s.uMin && clamped <= s.uMax) ?? segments[segments.length - 1];
  return seg.tMin + ((clamped - seg.uMin) / (seg.uMax - seg.uMin)) * (seg.tMax - seg.tMin);
}

export function formatPaleoYear(t: number, compact = false): string {
  if (t < 0) {
    const bp = Math.round(1950 - t);
    if (bp >= 10000) return `${Math.round(bp / 1000)}k v. h.`;
    return compact ? `${(bp / 1000).toFixed(1)}k v. h.` : `${bp.toLocaleString('de-CH')} v. h.`;
  }
  return `${Math.round(t)}`;
}

```



**Konkrete ECharts-Umsetzung für Custom-Ticks, Übergänge & Ehrlichkeitsschutz:**

1. **Saubere Ticks statt krummer Zahlen:** Da gleichmäßige Abstände auf $u \in [0, 100]$ unrunde Jahreszahlen ergäben, werden vordefinierte Zieljahre (`[-798050, -598050, -398050, -198050, -18050, -8050, 1000, 1500, 1850, 1958, 2000, 2026]`) über `yearToAxisU()` positioniert und per unsichtbarer `scatter`/`custom`-Tick-Hilfsserie (oder ECharts-`axisLabel.customValues` [UNGEPRÜFT: Verfügbarkeit der Option `customValues` exakt in ECharts `6.1.0` vor Implementierung prüfen; Fallback: diskrete `markLine`/Custom-Achsen-Labels]) an exakt diesen `u`-Positionen gerendert.


2. **Sichtbare Maßstabswechsel & Pflicht-Presets (`04-proxys.md` Regel 5):** An den exakten Segmentgrenzen `u = 35, 55, 72, 84` liegen gestrichelte vertikale `markLine`-Linien mit Label „Maßstabswechsel“, alternierende `markArea`-Hintergrundtönung (`rgba(0,0,0,0.03)`) sowie ein sichtbarer Hinweisbanner. Direkt über dem Chart stehen **fünf Ein-Klick-Presets**, die zwischen `zeit_gemischt` und streng linearen Ansichten umschalten (bei linearen Presets läuft die `xAxis` direkt über das numerische Jahr `t`, ohne `u`-Transformation):
* `800 000 Jahre (Übersicht, S1–S5)` — stückweise linear
* `800 000 Jahre (streng linear)` — zeigt die reale senkrechte Flanke rechts als Ehrlichkeitscheck
* `12 000 Jahre (linear)` — Holozän (`kaufman-temp12k-2020`)
* `2 000 Jahre (linear)` — `pages2k-neukom-2019` + Messreihen
* `Ab 1850 (linear)` — reine Messära (`hadcrut-5-2-0-0`, `nasa-gistemp-v4`, `noaa-globaltemp-v6`, `noaa-gml-co2-mlo`)




3. **Verbindliche Übergangs- & Baseline-Regeln (P3 & P4):**
* **Kein stillschweigendes Splicing:** Proxy-Reihen und Messreihen sind immer getrennte ECharts-`series` mit eigenem Datenart-Badge (`Rekonstruktion (Proxy)` vs. `Messung` nach `E-002`).
* **Sichtbare Überlappungszonen (`markArea`):** `1958–1978` (Law Dome vs. Mauna Loa CO₂) und `1850–2000` (PAGES 2k vs. HadCRUT5/GISTEMP) werden parallel gerendert und als „Überlappung & Eichkontrolle“ hervorgehoben.
* **Re-Basing in der Python-Pipeline:** Alle globalen Temperaturreihen mit unterschiedlichen Original-Baselines (`nasa-gistemp-v4` & `berkeley-earth-hr`: `1951–1980`; `hadcrut-5-2-0-0` & `pages2k-neukom-2019`: `1961–1990`; `noaa-globaltemp-v6`: `1971–2000`; `era5-climate-pulse`: `1991–2020`) werden deterministisch in `process_data.py` auf die einheitliche Referenzperiode **`1850–1900 = 0,0 °C`** umgerechnet (Offset im JSON-Header dokumentiert).
* **Keine Vermischung von Antarktis- und Global-Temperatur:** `epica-jouzel-800kyr-temp` (ca. 2× polare Verstärkung) wird niemals 1:1 an globale Messreihen angeklebt, sondern nur auf eigener regionaler Y-Achse mit explizitem Hinweis dargestellt.
* **Zweischichtige Messdaten & LTTB-Schutz:** Messdaten erscheinen als dezente Einzeljahre (`opacity: 0.35`) plus 30-Jahres-Mittel (bzw. 10-Jahres-Mittel). `sampling: 'lttb'` darf in ECharts **nicht** auf Fehlerband-Grenzen (`lower`/`upper`) und nicht auf Übergangszonen angewendet werden; für sehr dichte Reihen berechnet Python deterministische Min-Max-Envelopes pro Bin.
* **Pflicht-Tooltip:** Zeigt immer (1) Jahr (`CE` / `v. h.`), (2) Wert + Unsicherheitsspanne, (3) Datenart (`E-002`), (4) effektive zeitliche Auflösung (z. B. `~200–500 Jahre` vs. `1 Jahr`) und (5) Kontext-Änderungsrate.
* **Barrierefreie Farben (`05-kommunikation.yaml`):** Okabe-Ito-Palette als Standard (`#0072B2` Primärlinie 5,19:1, `#D55E00` Sekundär/Warnung 3,87:1, `#009E73` Tertiär 3,42:1, `#CC79A7` Proxy/Modell 3,06:1, `#999999` bei 20–30 % Deckkraft für Unsicherheitsbänder; `#E69F00` und `#56B4E9` nur als konturierte Fläche oder im Dark Mode, da auf Weiß < 3:1; kontinuierlich nur `viridis`/`cividis`, niemals `jet`/`rainbow`) kombiniert mit Linienstilen und ECharts-`decal`-Mustern.





### 2.3 No-JS- und Druck-Fallback für `ChartIsland.astro` (Zusatzauftrag 5b)

`ChartIsland.astro` arbeitet nach dem Prinzip **Progressive Enhancement** und stellt sicher, dass jede Grafik auch ohne JavaScript, mit Screenreadern und auf Papier vollständig nutzbar bleibt:

* **Build-zeitige statische SVG-Vorschau:** Während des Astro-Builds erzeugt ein kleines Node-/Python-Hilfsskript aus `data/processed/<id>.json` eine leichte, barrierefreie Vektor-Grafik (`<figure><svg role="img" aria-labelledby="...">`) mit Achsen, Hauptkurve, Unsicherheitsband, Datenart-Badge und Okabe-Ito-Farben (~5–15 KB). Diese SVG dient als **sofort sichtbarer Platzhalter** (garantiert `CLS = 0.00` vor ECharts-Hydration) und als vollständiger **No-JS-Fallback**. Sobald ECharts via `client:visible` geladen ist, ersetzt das interaktive Canvas die SVG-Vorschau.
* **Semantische HTML-Datentabelle (ohne JS nutzbar):** Direkt unter der Grafik rendert `ChartIsland.astro` ein natives `<details>`-Element („Daten als Tabelle anzeigen“) mit einer semantischen `<table>` (`<caption>`, `<th scope="col">`, `<th scope="row">`). Bei langen Zeitreihen enthält die Tabelle die aussagekräftigen Stützpunkte (z. B. Dekadenmittel + jüngste 10 Einzeljahre + Min/Max + Unsicherheitsspanne), ergänzt um direkte Download-Links für die vollständige `data/processed/<id>.json`/`.csv` sowie Lizenz- und Quellenverweise.
* **Druck-Stylesheet (`@media print`):**
* Interaktive Bedienelemente (Preset-Buttons, `dataZoom`-Slider, Export-Button, Canvas-Container) werden im Druck ausgeblendet (`display: none`).
* Die build-zeitige **Vektor-SVG-Vorschau** wird im Druck eingeblendet (`display: block; break-inside: avoid`), sodass Zeitreihen gestochen scharf gedruckt werden.
* Die Pflichtabschnitte „Was man hier leicht falsch versteht“, Unsicherheitserklärung, Datenart-Badge sowie Lizenz- und `NC`-Hinweise bleiben im Druck vollständig erhalten; Quellen-URLs werden per CSS `a[href]::after` im Quellenblock mit ausgedruckt.



---

## 3. PWA & Offline-Fähigkeit (Zusatzauftrag 4)

**Vertrauensstufe:** `HOCH` (Web-Standards; eigene Service-Worker-Architektur eliminiert die offene Plugin-Abhängigkeit).

### Verbindliche Entscheidung: **Eigener Service Worker (`public/sw.js`) statt `@vite-pwa/astro`**

* **Auflösung der `[UNGEPRÜFT]`-Notiz aus dem 1. Lauf:** Im 1. Lauf war die Kompatibilität von `@vite-pwa/astro` unter Astro 7 offen (`[UNGEPRÜFT]`). Da unsere Caching-Regeln rein statisch und extrem überschaubar sind, legen wir uns **verbindlich auf einen eigenen, schlanken Service Worker (`public/sw.js`, ~90–120 Zeilen Vanilla-JS, 0 externe Laufzeit-Abhängigkeiten)** fest.


* **Automatische Build-Integration:** Eine kleine, projektinterne Astro-Build-Integration (`src/integrations/sw-manifest.ts`) liest nach jedem `astro build` alle erzeugten statischen Assets (`dist/**/*.html`, gebündelte CSS/JS-Dateien mit Content-Hash, lokale Fonts, `data/processed/*.json`, `data/status.json`) ein, berechnet eine eindeutige Build-Version (`CACHE_VERSION = "antischwurb-<git-sha>"`) und injiziert die Precache-Liste direkt in `dist/sw.js`.
* **Caching-Strategien:**
* **App-Shell (HTML, CSS, JS, lokale Schriften, Icons):** `Precache` bei Installation + `Cache-First` für dateinamensgehashte Assets (`/_astro/*`), `Stale-While-Revalidate` für HTML-Seiten.
* **Grafikdaten (`/data/processed/*.json`) & `status.json`:** `Network-First` (Timeout 3 s) mit sofortigem Cache-Fallback für Offline-Nutzung, sodass neue Daten bei Verbindung direkt erscheinen, aber auch im Flugmodus oder Keller alles funktioniert.




* **Installation (Android & iOS):**
* `public/manifest.webmanifest` (`display: "standalone"`, `lang: "de"`, `start_url: "/"`, Icons `192×192`, `512×512`, `maskable`).
* iOS Safari unterstützt keinen nativen Install-Prompt -> `<meta name="apple-mobile-web-app-capable" content="yes">`, `apple-touch-icon` plus eine dezente, einklappbare Hilfekarte („Als Offline-App speichern: Teilen → Zum Home-Bildschirm“).




* **Speichergrenzen & Offline-Budget:**
* Gesamte Offline-App (HTML, CSS, Tree-Shaken ECharts, kompakte JSON-Zeitreihen, SVG-Vorschauen, keine Videos) bleibt unter **10–15 MB**.


* Safari auf iOS löscht ungenutzten Browser-Cache nach 7 Tagen Inaktivität, **nicht** jedoch bei auf dem Home-Bildschirm installierten PWAs.




* **Update-Verhalten bei neuen Daten:**
* Neuer Service Worker installiert im Hintergrund (`waiting`), ohne laufendes Lesen zu unterbrechen. Ein dezenter Banner unten meldet *„Neue Daten verfügbar – Aktualisieren“*; erst auf Klick sendet die Seite `postMessage({ type: 'SKIP_WAITING' })` und lädt sauber neu.




* **Risiken:** Ein selbst geschriebener Service Worker erfordert sauberes Cache-Aufräumen im `activate`-Event (`caches.delete()` für alte Versionen) und einen automatisierten Smoke-Test (Playwright/Vitest), damit keine veraltete `sw.js` hängen bleibt (`Cache-Control: no-cache` auf `/sw.js` über Cloudflare Workers Headers).

---

## 4. Quellen-Hinweis im Text (Kernfunktion)

**Vertrauensstufe:** `HOCH` (WCAG 2.2 AA, Progressive Enhancement, abgestimmt mit `E-001`, `E-005` und `05-kommunikation.md`).

### UX-Spezifikation (Zeiten, Zustände, Touch & Tastatur)

1. **Semantik & Ruhezustand (Progressive Enhancement):**
* Jedes belegte Wort / jede belegte Zahl ist ein echter HTML-Link (`<a class="cite-ref" href="/quellen/noaa-gml-co2-mlo#mlo-2026-10" data-cite-id="noaa-gml-co2-mlo#mlo-2026-10">`), sodass Navigation auch komplett ohne JS funktioniert.
* Visuelle Kennzeichnung nie nur über Farbe (WCAG 1.4.1): feine gepunktete Unterstreichung (`1px dotted`, Kontrast $\ge 3:1$) + kleiner hochgestellter Punkt (`4px × 4px`) direkt nach dem Wort.




2. **Desktop-Verhalten (Maus / Pointer mit Hover):**
* `pointerenter` startet einen Verweil-Timer von **`400 ms`** (konfigurierbarer Korridor `300–500 ms`, `E-040` statt früher `900 ms`). Sofort (≤ `100 ms`) wird die Unterstreichung dicker und der Punkt grösser. Die Vorschau schliesst erst, wenn Zeiger Link und Kärtchen länger als `300–500 ms` verlassen hat. Verlässt der Zeiger das Element vorher, wird der Timer abgebrochen.


* Nach `400 ms` wechselt das Element auf `data-state="active"`: Punkt wächst auf `7px × 7px`, Text färbt sich in Akzentblau (Okabe-Ito `#0072B2` im Hellmodus, Kontrast `5,19:1`; helleres Blau mit Kontrast $\ge 4,5:1$ im Dunkelmodus), und ein dezentes Popover erscheint mit Quellenname, Datenart-Badge (`Messung` etc.), Datenstand und Hinweis *„Klicken für Beleg & Aktualitäts-Check“*.


* Ein direkter Klick (auch vor Ablauf von `400 ms`) öffnet sofort die projektinterne Quellenseite an der exakten Zitatstelle (`/quellen/<quelle-id>#<zitat-id>`).




3. **Handy / Touch-Verhalten (kein Hover – konkret & begründet):**
* *Ausgangsproblem:* Auf Touchscreens existiert kein Hover; ein sofortiger Seitenwechsel beim ersten Tippen führt beim Scrollen zu ungewollten Sprüngen und unterbricht skeptische Lesende, die nur schnell die Herkunft prüfen wollen.


* *Lösung (Zwei-Stufen-Tap mit kompaktem Vorschau-Kärtchen):*
1. Unter `@media (hover: none)` sind gepunktete Linie und Punkt dauerhaft sichtbar; das unsichtbare Touch-Ziel wird über CSS-Pseudoelemente/Padding auf mindestens **`44 × 44 px`** erweitert (`E-005`).


2. **1. Tippen:** Verhindert die Navigation (`preventDefault()`), setzt `data-state="active"` (blauer Text, vergrößerter Punkt) und öffnet am unteren Bildschirmrand (Bottom-Sheet) ein kompaktes Kärtchen mit Quellenname, Institution, Datenart, Datenstand, Vertrauensstufe und einem großen Button **„Quelle & Beleg öffnen →“** (`min-height: 44px`).
3. **2. Tippen** auf das Wort oder Tippen auf den Button navigiert zu `/quellen/<quelle-id>#<zitat-id>`. Tippen außerhalb oder `Escape` schließt das Kärtchen.




* *Begründung:* Schützt vor versehentlichem Wegnavigieren auf kleinen Displays, vermittelt sofortige Quellen-Transparenz mitten im Satz und bleibt vollständig ohne Hover bedienbar.




4. **Tastatur, Screenreader, `prefers-reduced-motion` & Hell/Dunkel-Modus:**
* Regulär per `Tab` fokussierbar mit deutlichem `:focus-visible`-Rahmen (`2px solid`, Offset `2px`).
* Bei Tastaturfokus erscheint das Popover **sofort** (0 ms Wartezeit), verbunden über `aria-describedby` (plus `aria-expanded="true|false"` für die Touch-/Vorschau-Ansicht); `Enter` öffnet die Quellenseite, `Escape` schließt das Popover.


* Bei `@media (prefers-reduced-motion: reduce)` entfallen sämtliche Übergangsanimationen (`transition: none`).


* Hell- und Dunkelmodus über CSS Custom Properties (`prefers-color-scheme`) plus optionalem manuellem Umschalter (`localStorage` nur nach explizitem Klick, keine Cookies).





### Einheitliche Markdown-Inline-Syntax (abgestimmt mit P5)

Autoren notieren belegte Aussagen direkt im Markdown-Fließtext über eine einzige verbindliche Syntax (Remark-Plugin `src/plugins/remark-citations.ts`, angelehnt an Pandoc/MD-Attribute):

```markdown
Im Oktober 2026 lag das Monatsmittel am Mauna Loa bei [426,69 ppm]{cite="noaa-gml-co2-mlo#mlo-2026-10"}.

```

Das Plugin prüft beim Build zwingend, ob die `quelle_id` (`noaa-gml-co2-mlo`) und die `zitatstelle.id` (`mlo-2026-10`) existieren; andernfalls bricht `astro build` ab. *(Hinweis: Die in `05-kommunikation.md` als Beispiel gezeigte `{.source-ref}`-Link-Notation wird redaktionell vollständig durch diese typsichere `[Text]{cite="quelle#zitat"}`-Syntax vereinheitlicht.)*

---

## 5. Quellen-Seiten mit Aktualitäts-Check

**Vertrauensstufe:** `HOCH` (bestätigt durch Live-CORS-Test aller 78 Datensätze in `03-datenquellen.md`).

### Bestätigung durch P3-CORS-Prüfung

Der Live-Test von P3 am `2026-11-28` belegt: **34 von 78 Primärservern** (darunter NASA GISTEMP, Met Office HadCRUT5, Berkeley Earth, NSIDC, GLAMOS, DWD, Scripps CO₂/O₂, ECMWF Climate Pulse ERA5, Ember) senden **keinen** `Access-Control-Allow-Origin`-Header (`cors: nein`). Ein direkter Abruf im Browser würde scheitern, IP-Adressen an Drittserver senden (Verstoß gegen „Kein Tracking“) und offline nicht funktionieren.

### Verbindliche Lösung: Serverseitiger Job (GitHub Actions) → statisches `data/status.json` (`E-005`)

* Ein geplanter Python-Job in GitHub Actions prüft jede automatisierte Primärquelle serverseitig, erkennt gemäß dem P3-Feld `aktualisierung.stand_erkennen` den neuesten Datenpunkt (z. B. letzte nicht-`***`-Zelle, STAC-Metadaten, Verzeichnisindex oder `HTTP Last-Modified`) und vergleicht ihn mit `update_intervall` + `karenz_tage`:


* `aktuell`: neuester Datenpunkt innerhalb des erwarteten Intervalls.
* `ueberfaellig`: erwartetes Update-Datum überschritten (Anzeige: seit wann).
* `fehler`: Server nicht erreichbar, HTTP-Fehler oder Parser-/Plausibilitätsbruch (alte geprüfte Daten bleiben live, Status-Hinweis erscheint).
* `statisch`: abgeschlossene historische Referenzdatensätze (z. B. `epica-bereiter-800kyr-co2`, `pages2k-neukom-2019`, `hallmann-2017-insekten`) erhalten ein neutrales Badge „Abgeschlossener Referenzdatensatz“ statt falscher Überfälligkeitswarnung.


* `manuell`: jährlich manuell gepflegte Datensätze wie `gcb-2025-*` (`E-019`) zeigen das letzte Importdatum und den nächsten erwarteten November-Termin.




* Das erzeugte `data/status.json` wird beim Astro-Build direkt als statisches HTML in `FreshnessBadge.astro` gerendert.



---

## 6. Daten-Pipeline, Lizenz-Fallback (`E-010`) & CI-Qualitätssicherung (Zusatzaufträge 3 & 5a)

**Vertrauensstufe:** `HOCH` (Entscheidungen `E-010`, `E-012`, `E-017`–`E-021`, P3-Live-Tests und P7-Lizenzprüfung vollständig integriert).

### 6.1 Verbindliche Pipeline-Sprache & MVP-Scope (`E-012`, `E-018`, `E-019`)

* **Sprache (`E-012`):** Verbindlich **Python 3.12+** (`pandas`, `numpy`, `requests`, `xarray`/`netCDF4` für NOAA-TSI-NetCDFs, `openpyxl` für BAFU-/PSI-XLSX, `pytest` für Plausibilitätsprüfungen) in GitHub Actions.


* **Keine API-Secrets im MVP (`E-018`):** `nasa-ceres-ebaf-ed4-2`, `nasa-glossac-v2-24` (beide HTTP 403 ohne NASA-Earthdata-Token) und `carbon-majors-db` (Login-Schranke) bleiben im MVP in der Pipeline auf `import_modus: deaktiviert_mvp`. Stattdessen bedient die Pipeline im MVP die offenen, live geprüften Alternativen (`noaa-ncei-ohc`, `bfs-bafu-thg-fussabdruck-ch`, `bafu-thg-inventar-ch`). *(Hinweis aus `E-018`: Die exakte Gültigkeitsdauer von NASA-Earthdata-Bearer-Tokens – im Kontext mit 60 Tagen benannt – ist `[UNGEPRÜFT]`, da im 2. Lauf kein Live-Webabruf stattfindet; sie wird erst bei einer optionalen Phase-2-Aktivierung verifiziert.)*


* **Manueller Jahresimport für `gcb-2025` (`E-019`):** `gcb-2025-global-budget` und `gcb-2025-national-fossil` (ICOS-Lizenzcookie-Gate) werden nicht headless gescrapt, sondern einmal jährlich im **November** manuell heruntergeladen, mit `scripts/import_manual.py` geprüft (SHA-256, Zitation, Abrufdatum) und committet (`import_modus: manuell_jaehrlich`).



### 6.2 Dreistufige Speicher- & Fallback-Architektur für `data/raw/` (`E-010`, `E-020`, P7)

Auf Basis der Einzelprüfung aller 78 Datensätze in `07-recht.md` (62 `mirror_erlaubt: ja`, 16 `mirror_erlaubt: fallback`) und der `10 MB`-Grenze (`E-020`) trennt das Repository strikt drei Speicherklassen:

| Speicherklasse | Gilt für (Anzahl laut P7 / P3) | Im Git-Repo unter `data/raw/` | In `data/processed/` | Besonderheiten & Guardrails |
| --- | --- | --- | --- | --- |
| **A. Direkt-Mirror** (`mirror_erlaubt: ja` & `<= 10 MB`) | **56** offene Datensätze (z. B. `nasa-gistemp-v4`, `hadcrut-5-2-0-0`, `noaa-gml-co2-mlo`, `epica-*`, `era5-climate-pulse`, `meteoschweiz-ogd-nbcn`, `bfe-ogd35`) | Unveränderte Rohdatei in `data/raw/mirrored/<id>/` + Manifest `.meta.json` (URL, Datum, SHA-256, Lizenz) | Kompakte Spalten-JSON (`<id>.json`) | `data/raw/LICENSES.md` listet alle Upstream-Lizenzen; Copernicus-Pflichttext für `era5-climate-pulse` automatisch im UI |
| **B. Ephemerer CI-Filter** (`mirror_erlaubt: ja` & `> 10 MB`, `E-020`) | **5** große offene Archive (`psmsl-rlr-monthly` 18,97 MB, `wgms-fog-2026` 39,1 MB, `ceds-v2025-emissions` 62,7 MB, `gfed5-1-fire-emissions` 304 MB–1,74 GB, `socat-v2026` GB) + Sonderfall `nasa-gistemp-v4-ensemble` (12,46 GB) | **Keine Rohdatei im Repo!** Nur Manifest `data/raw/manifests/<id>.meta.json` (Upstream-URL, Abrufdatum, Roh-SHA-256, Filter-Skript-Version) | Nur gefilterte, kompakte Auszüge (`< 1 MB`) | **Ausnahme `nasa-gistemp-v4-ensemble` (12,46 GB ZIP):** sprengt Standard-Runner (~14 GB frei). **MVP-Festlegung (Option b nach `E-020`):** laufende Temperatur-Unsicherheit direkt aus `hadcrut-5-2-0-0` (2,5 %/97,5 %-CI bis 2026-09) beziehen; optional einmalig lokal filtern |
| **C. Lizenz-Fallback** (`mirror_erlaubt: fallback`, `E-010`) | **16** Datensätze aus P7 (`berkeley-earth-hr`, `uah-msu-v6-1-tlt`, `glamos-massbalance`, `bafu-thg-inventar-ch`, `silso-sunspot-v2`, `oulu-cosmic-rays-phi`, `iap-cas-ohc-v4-2`, `piomas-sea-ice-volume`, `hot-aloha-surface-co2`, `faostat-crops-livestock`, `carbon-majors-db`, `bafu-empa-kunststoffe-ch`, `blv-pfas-milk-ch`, `climdex-hadex3-ghcndex`, `bag-hitzemonitoring-ch`, `literatur-konsens-strahlungsphysik`) | **Strikt keine Rohdaten im Repo!** Nur Abruf-Skript (`scripts/fetchers/<id>.py`) + Manifest `data/raw/manifests/<id>.meta.json` (Link, Datum, Roh-SHA-256, Lizenz) | Rechtlich zulässige abgeleitete Fakten-/Grafikwerte (`<id>.json`) | Bei `NC`-Quellen (`berkeley-earth-hr`, `silso-sunspot-v2`, `glamos-massbalance`, `faostat-crops-livestock`, `bafu-empa-kunststoffe-ch`): automatisches `nc_ausnahme: true` -> Hinweis unter Grafik & Ausschluss in `CONTENT-LICENSE.md` (`E-021`) |



**Technische Absicherung (CI-Guard):**

* `.gitignore` blockiert temporäre Downloads (`tmp/downloads/`).
* Ein Prüfschritt `scripts/check_licenses.py` in `ci.yml` bricht jeden Pull Request und Daten-Commit hart ab (`exit 1`), falls (a) in `data/raw/mirrored/` Dateien eines `fallback`-Datensatzes liegen, (b) eine Rohdatei `> 10 MB` committet wurde oder (c) ein `NC`-Datensatz in einer Grafik ohne `nc_hinweis` verwendet wird.



### 6.3 P3-Parser-Anforderungen & Plausibilitätsprüfung

Die Python-Fetcher (`scripts/fetchers/`) berücksichtigen verbindlich die von P3 dokumentierten Eigenheiten der Primärserver:

* **Dynamische Dateinamen-/Index-Discovery:** Verzeichnislisting parsen für `noaa-globaltemp-v6` (`*v6.0.0.YYYYMM.asc`), `noaa-ncei-tsi-cdr-v03` (`*cYYYYMMDD.nc`), `noaa-star-msu-v5-tlt` (`S*-EYYYYYMM*.txt`), `hadcrut-5-2-0-0` (`/data/HadCRUT.5.x.x.x/`), STAC-API für `meteoschweiz-ogd-nbcn`, Zenodo-Concept-DOI-API für `agage-12box-halocarbons` / `gfed5-1-fire-emissions` sowie Jahres-URL-Prüfung für `glamos-massbalance` und `bafu-thg-inventar-ch`.


* **Format-Besonderheiten:** GISTEMP `skiprows=1` & `*** -> NaN`; UAH Textfußzeile am Dateiende ignorieren; BLV PFAS `;`-Trennzeichen, UTF-8 BOM & `<0.010` (LOQ-Flag); Eurostat SDMX-TSV `:` & Buchstaben-Flags (`p`, `b`) bereinigen; GFZ GravIS trotz MIME-Type `application/pgp-keys` als Klartext-ASCII mit `#`-Header parsen und Missionslücke `2017–2018` explizit als `null` (Unterbrechung, keine Interpolation) behalten; ERA5 `status: PRELIMINARY` in Grafikdaten kennzeichnen; LASP TSIS-1 per `?&format_time(yyyy-MM-dd)` direkt im ISO-Format anfordern.


* **Plausibilitäts-Suite (`pytest` in `scripts/validate_data.py`):** Schema-, Datentyp- und Einheitenprüfung, Lückenprüfung, Sprung-Grenzen (verhindert z. B. °F statt °C), historische Stabilitätstoleranz sowie Fehler-Alarm per automatisch eröffnetem GitHub Issue (keine Veröffentlichung fehlerhafter Daten).



### 6.4 Automatisierter Text-Linter direkt in `ci.yml` (`E-017`)

Bei jedem Pull Request führt `.github/workflows/ci.yml` zusätzlich `scripts/lint_content.py` gegen `research/05-kommunikation.yaml` aus:

* **Harter Build-Fehler (`exit 1`):** Vorkommen eines Wortes aus `sperrwoerter_und_ersatz.hart_gesperrt` (z. B. „Schwurbler“, „Klimaleugner“, „Weltuntergang“, „100 % bewiesen“) oder Fehlen eines der elf Pflichtabschnitte (`seiten_vorlage_widerlegung`, Nr. 1–11) in einer Widerlegungsseite.
* **PR-Warnung (GitHub Annotations `::warning::`, blockiert Build nicht):** Flesch-Amstad `< 60`, mittlere Satzlänge `> 15` Wörter, Einzelsatz `> 25` Wörter oder Treffer aus `warnung_pruefen` (z. B. „vielleicht“, „dramatisch“, „innert“).



### 6.5 GitHub-Actions-Grenzen & 60-Tage-Inaktivitätsregel (Zusatzauftrag 5a)

* **Geprüfte Grenzen (Stand `2026-11-28`):** Standard-Runner sind in öffentlichen Repositories kostenlos ohne monatliches Minutenlimit; maximale Job-Laufzeit 6 Stunden (unsere Pipeline benötigt ca. 1–3 Minuten); empfohlene Repo-Größe $\le 1\text{ GB}$, Einzeldatei-Blockade ab `100 MB`, freier Runner-Speicher ca. `14 GB`.


* **Präzisierung der 60-Tage-Inaktivitätsregel:** GitHub deaktiviert geplante (`on: schedule`) Workflows in öffentlichen Repositories automatisch nach **60 Tagen ohne Repository-Aktivität** (Commits/PRs). **Entscheidend:** Ein reiner Cron-Prüflauf, der keine geänderten Rohdaten findet und deshalb **keinen Commit** erzeugt, zählt **nicht** als Aktivität und verhindert das Pausieren nach 60 Tagen **nicht**.
* **Verbindliche Gegenmaßnahme (dreistufig):**
1. **Automatischer Heartbeat-Commit (`>= 45 Tage`):** `update-data.yml` erzeugt einen regulären Commit immer dann, wenn sich Rohdaten geändert haben **oder** wenn der letzte Commit auf `main` mindestens **45 Tage** zurückliegt – in diesem Fall wird ausschließlich `data/status.json` mit dem aktuellen `letzter_abruf`-Zeitstempel aktualisiert und committet. So bleibt der Git-Verlauf sauber (maximal 1 Heartbeat-Commit alle 45 Tage bei Daten-Stillstand), aber das 60-Tage-Limit wird nie gerissen.
2. **Sichtbare Überalterungs-Anzeige:** `FreshnessBadge.astro` zeigt auf `/quellen/` immer das Datum `letzter_abruf` an und blendet ab `> 35 Tagen` ohne Lauf automatisch einen Warnhinweis ein.
3. **Manueller Trigger:** `workflow_dispatch` bleibt in `update-data.yml` aktiviert, um Läufe jederzeit per Klick auszulösen.



---

## 7. Hosting & Datenschutz-Konfiguration (Zusatzauftrag 3, `E-016`, `E-022`)

**Vertrauensstufe:** `HOCH` (Rechts- und DPF-Prüfung in `07-recht.md`, Plattform-Entscheidung `E-016` und DPA-Nachweis `E-022`; einzelne Workers-Static-Assets-Plattform-Limits als `[UNGEPRÜFT]` markiert).

### Vergleichstabelle (Free Plans für öffentliche Projekte)

| Kriterium | **Cloudflare Workers (Static Assets)** *(gewählt, `E-016`)* | Cloudflare Pages *(vorher `E-011`)* | GitHub Pages | Netlify |
| --- | --- | --- | --- | --- |
| **Status / Entscheidung** | **Verbindlich gewählt (`E-016`)** | Vorgänger-Option (ersetzt durch Workers Static Assets) | Minimale Rückfalloption | **Ausgeschlossen (`E-005`)** |
| **Start-Adresse / Domain** | `antischwurb.seti100m.workers.dev`; spätere `.ch`/`.org` über Cloudflare-DNS ohne Code-Änderung | `*.pages.dev` + Custom Domain | `*.github.io` + Custom Domain | `*.netlify.app` + Custom Domain |
| **Bandbreite / Requests** | Statische Assets ohne Bandbreiten-Limit `[UNGEPRÜFT: exaktes Free-Request-/Asset-Limit für Workers Static Assets vor Go-Live in Cloudflare-Doku prüfen]` | Unbegrenzt | 100 GB/Monat (Soft-Limit, HTTP 429) | 300 Credits/Monat (~15 GB) -> **Seite wird pausiert** |
| **Datenschutz (`CH`/`EU`)** | `Cloudflare, Inc.` EU-U.S. & Swiss-U.S. DPF (bis `2027-09-15`); Customer DPA automatisch aktiv (`E-022`) | Identisch (`Cloudflare, Inc.`) | `GitHub, Inc.` DPF (bis `2027-08-03`), aber DPA primär für bezahlte Konten | US-Anbieter |
| **Analytics / Tracking** | Web Analytics deaktiviert (`E-022`) | Web Analytics deaktiviert | Kein eigenes Tracking-Skript | Kein eigenes Tracking-Skript |
| **Deployment-Konfiguration** | `wrangler.jsonc` mit `assets: { directory: "./dist" }` (rein statisch, kein Worker-Skript nötig) | GitHub-Connect / Wrangler | GitHub Actions (`deploy-pages`) | GitHub-Connect |



### Verbindliche Entscheidung: **Cloudflare Workers (Static Assets)** (`E-016`, `E-022`)

* **Begründung:** Bietet das aktuelle statische Hosting-Modell von Cloudflare ohne eigenen Domain-Zwang zum Start (`antischwurb.seti100m.workers.dev`), spätere nahtlose Anbindung einer `.ch`- oder `.org`-Domain ohne Code-Änderung sowie die datenschutzrechtlich saubere Grundlage aus `07-recht.md` und `E-022` (Customer DPA deckt Swiss FADP und Swiss-U.S. DPF ab; Cloudflare Web Analytics bleibt deaktiviert).


* **Pflichtmaßnahmen im Build & Hosting (`07-recht.md`, `E-022`):**
1. Sämtliche Schriften, Apache ECharts und Icons strikt **lokal** aus `dist/` ausliefern (0 Drittanbieter-Requests, kein Cookie-Banner nötig).
2. Sicherheits- und Cache-Header über `public/_headers` setzen: `Cache-Control: public, max-age=31536000, immutable` für `/_astro/*`, `Cache-Control: no-cache` für `/sw.js`, restriktive `Content-Security-Policy` (`default-src 'self'`).
3. Pflichtseiten `/impressum` (Kontakt/Impressum CH) und `/datenschutz` (Art. 19 DSG / Art. 13 DSGVO mit Hinweis auf `Cloudflare, Inc.` & Swiss-U.S./EU-U.S. DPF) im globalen Footer verlinken.




* **Risiken:** Bei einer späteren eigenen Domain müssen die Nameserver auf Cloudflare umgestellt werden (`E-016`); zudem sollten die genauen Dateianzahl- und Einzeldateigrößen-Limits von Cloudflare Workers Static Assets im Free-Plan vor Phase 2 geprüft werden (`[UNGEPRÜFT]`). Ein Wechsel zu GitHub Pages bleibt dank rein statischem Astro-Output jederzeit innerhalb von 10 Minuten möglich.



---

## 8. Leistung auf schwachen Handys & Ladezeit-Budget

**Vertrauensstufe:** `HOCH`.

### Verbindliches Ladezeit-Budget (4G / schwaches Mittelklasse-Android)

* **Initiales HTML + CSS + Core-JS (ohne Grafik):** $\le 50\text{ KB}$ (brotli/gzip).
* **Interaktive Grafik-Insel (lazy geladen bei Sichtbarkeit):** $\le 150\text{ KB}$ JS (ECharts Tree-Shaken) + $\le 100\text{ KB}$ Spalten-JSON pro Grafik.
* **First Contentful Paint (FCP):** $< 1{,}0\text{ s}$; **Largest Contentful Paint (LCP):** $< 1{,}8\text{ s}$; **Cumulative Layout Shift (CLS):** `0.00` (durch feste `aspect-ratio` + build-zeitige SVG-Vorschau).

### Umsetzungsregeln

1. **Lokale Schriften:** System-Font-Stack oder maximal eine lokal gehostete, auf Latein/Deutsch subsetted Variable-Font (`woff2`, $< 30\text{ KB}$); kein Google Fonts.


2. **Spalten-Arrays statt Objekt-Arrays:** `{"t": [1880, ...], "y": [-0.12, ...], "lo": [...], "hi": [...]}` statt `[{"year": 1880, "temp": -0.12}, ...]` (spart ca. 60 % Dateigröße und Parse-Zeit).


3. **0 KB JS auf Textseiten:** Startseite, Methodikseite (`methoden-datenarten`), Impressum, Datenschutz und Quellenseiten benötigen kein JavaScript (außer minimalem Inline-Script < 3 KB für Quellen-Hinweis-Popover und Theme-Umschalter).



---

## 9. Skizze der Ordnerstruktur des Repositories

```text
antischwurb/
├── .github/
│   └── workflows/
│       ├── ci.yml                     # PR-Check: Astro-Build, Schema, Text-Linter (E-017), Lizenz-Guard (E-010)
│       ├── update-data.yml            # Geplanter Python-Abruf (E-012), Validierung, 45-Tage-Heartbeat (5a)
│       └── deploy.yml                 # Deploy von dist/ nach Cloudflare Workers Static Assets (E-016)
├── LICENSE                            # MIT-Lizenz für Code & Daten-Pipeline (E-021)
├── CONTENT-LICENSE.md                 # CC-BY-4.0 für eigene Texte/Grafiken + NC-Ausnahmeklausel (E-021)
├── wrangler.jsonc                     # Cloudflare Workers Static Assets Config (directory: ./dist)
├── data/
│   ├── raw/
│   │   ├── LICENSES.md                # Dokumentiert Upstream-Lizenzen aller gespiegelten Rohdaten (E-021)
│   │   ├── mirrored/                  # NUR mirror_erlaubt: ja & <= 10 MB (Rohdatei + .meta.json)
│   │   │   └── nasa-gistemp-v4/
│   │   └── manifests/                 # Für Fallback-Datensätze (16) & >10-MB-Archive (6): NUR .meta.json (keine Rohdaten!)
│   │       ├── berkeley-earth-hr.meta.json
│   │       └── wgms-fog-2026.meta.json
│   ├── processed/                     # Kompakte Spalten-JSONs (+ optional CSV) für ECharts & Datentabellen
│   └── status.json                    # Automatischer Aktualitäts-Check aller Quellen (inkl. letzter_abruf)
├── scripts/
│   ├── requirements.txt               # Gepinnte Python-Abhängigkeiten (pandas, numpy, xarray, openpyxl, pytest)
│   ├── fetch_data.py                  # Orchestriert automatische Fetcher, prüft SHA-256, hält >10 MB & Fallback ephemer
│   ├── fetchers/                      # Datensatz-spezifische Abrufmodule (Discovery, STAC, Zenodo, SDMX)
│   ├── import_manual.py               # Manueller Jahresimport im November (gcb-2025, E-019)
│   ├── process_data.py                # Deterministische Aufbereitung, Re-Basing auf 1850–1900, Spalten-JSON, SVG-Preview
│   ├── validate_data.py               # pytest-Suite: Schema, Lücken, Sprünge, historische Stabilität
│   ├── check_licenses.py              # CI-Guard: blockiert Fallback-Rohdaten in mirrored/ & Dateien > 10 MB
│   └── lint_content.py                # Text-Linter gegen research/05-kommunikation.yaml (E-017)
├── src/
│   ├── content.config.ts              # Zod-Schemas (harmonisiert mit P1, P2, P3, P5, P7)
│   ├── content/
│   │   ├── bereiche/                  # P1-Themenbereiche (bereich_id, gruppe, prioritaet)
│   │   ├── behauptungen/              # Widerlegungen als Markdown (11 Pflichtabschnitte nach P5)
│   │   ├── quellen/                   # Primärquellen inkl. Zitatstellen & Lizenzmetadaten
│   │   └── grafiken/                  # YAML-Grafik-Definitionen (inkl. zeit_gemischt, Presets, NC-Hinweis)
│   ├── components/
│   │   ├── ChartIsland.astro          # Lazy-ECharts + statische SVG-Vorschau + <details>-Tabelle + Print-CSS
│   │   ├── CitationLink.astro         # Quellen-Hinweis (400 ms Desktop-Hover, 2-Stufen-Tap Touch, ARIA)
│   │   ├── FreshnessBadge.astro       # Aktualitäts-Check-Anzeige + >35-Tage-Warnung
│   │   └── DachSwitcher.astro         # CH/DE/AT-Umschalter (MVP nur für regional-dach-klima-gletscher, E-009)
│   ├── integrations/
│   │   └── sw-manifest.ts             # Injiziert Build-Hash & Precache-Liste in dist/sw.js
│   ├── lib/
│   │   └── paleo-axis.ts              # Stückweise lineare 800k-Zeitachse (S1–S5), Formatierungs-Callbacks
│   ├── plugins/
│   │   └── remark-citations.ts        # Parst [Text]{cite="quelle#zitat"} & validiert beim Build
│   ├── layouts/
│   │   └── BaseLayout.astro
│   └── pages/
│       ├── index.astro
│       ├── methodik.astro             # MVP-Begleitseite methoden-datenarten (E-002, E-006)
│       ├── behauptungen/[slug].astro
│       ├── quellen/index.astro
│       ├── quellen/[id].astro
│       ├── impressum.astro
│       └── datenschutz.astro
├── public/
│   ├── _headers                       # Cache-Control (/sw.js no-cache, /_astro immutable) & CSP
│   ├── manifest.webmanifest           # PWA-Manifest
│   ├── sw.js                          # Eigener Service Worker (0 Fremd-Plugins)
│   └── icons/                         # PWA-Icons (192, 512, maskable, apple-touch-icon)
├── astro.config.mjs
└── package.json

```



---

## 10. Harmonisiertes Datenmodell (YAML / JSON-Schema-Spezifikation, Zusatzauftrag 2)

Alle fünf Kern-Entitäten sind vollständig mit der P1-Taxonomie (`E-003`), dem P2-Behauptungskatalog, dem P3-Datensatzschema, den P5-Pflichtabschnitten und den P7-Lizenzentscheidungen abgestimmt und werden über `src/content.config.ts` (Zod) beim Build geprüft:

```yaml
# =============================================================================
# 1. QUELLE (src/content/quellen/<id>.yaml) – harmonisiert mit P3 & P7
# =============================================================================
id: "noaa-gml-co2-mlo"
titel: "NOAA GML Atmospheric CO2 at Mauna Loa Observatory"
institution: "NOAA Global Monitoring Laboratory (GML)"
rang: 1                               # 1=Primärdatensatz | 2=Fachartikel | 3=Sachstandsbericht | 4=Amt | 5=Sekundär
datenart: "messung"                   # messung | proxy-rekonstruktion | reanalyse | modell (E-002)
datenart_label: "Messung"             # Messung | Rekonstruktion (Proxy) | Reanalyse | Modell
zitat: "Lan, X., Tans, P. & Thoning, K. W. (2026), NOAA GML Mauna Loa CO2 Monthly Data."
doi: "10.15138/9N0H-ZH07"             # optional / null
landing_url: "https://gml.noaa.gov/ccgg/trends/"
download_url: "https://gml.noaa.gov/webdata/ccgg/trends/co2/co2_mm_mlo.csv"
lizenz: "CC0 1.0 / US Public Domain"
lizenz_pflichten: "Quellenangabe NOAA GML, Lan, Tans & Thoning (2026), DOI 10.15138/9N0H-ZH07"
mirror_erlaubt: "ja"                  # ja | fallback (E-010, verbindlich laut 07-recht.md)
nc_ausnahme: false                    # true bei CC-BY-NC / scientific-non-commercial (E-021)
ephemeral_filter: false               # true bei Rohdateien > 10 MB (E-020)
import_modus: "automatisch"           # automatisch | manuell_jaehrlich | statisch | deaktiviert_mvp
baseline: null                        # z. B. "1961-1990" oder null bei Absolutwerten
einfache_erklaerung: "Direkte Luftmessungen des CO2-Gehalts auf 3 397 m Höhe auf Hawaii seit 1958."
rohdaten_basis: ["Mauna-Loa-NDIR-CRDS"] # Zur Prüfung auf Unabhängigkeit (E-002)
unabhaengigkeit_hinweis: "Eigenes NOAA-Messsystem; unabhängig vom parallel laufenden Scripps-Programm."
update_intervall: "monatlich"         # taeglich | monatlich | quartalsweise | jaehrlich | statisch
karenz_tage: 20

# 3. ZITATSTELLE (eingebettet in der Quellen-Datei unter zitatstellen[])
zitatstellen:
  - id: "mlo-2026-10"
    abschnitt: "co2_mm_mlo.csv, Zeile 2026-10, Spalte average"
    kernaussage: "Monatsmittel CO2 am Mauna Loa im Oktober 2026: 426,69 ppm."
    anker_text: "Aktuellster geprüfter Monatswert in der Mauna-Loa-Reihe."

# =============================================================================
# 2. DATENSATZ-MANIFEST (data/raw/mirrored/<id>/<file>.meta.json ODER
#    data/raw/manifests/<id>.meta.json – automatisch durch Pipeline gepflegt)
# =============================================================================
datensatz_id: "noaa-gml-co2-mlo"
quelle_id: "noaa-gml-co2-mlo"
speicherklasse: "mirrored"            # mirrored | ephemeral_filtered | fallback
mirror_erlaubt: "ja"                  # ja | fallback
rohdatei_im_repo: "data/raw/mirrored/noaa-gml-co2-mlo/co2_mm_mlo.csv" # null bei fallback/ephemeral
abruf_skript: "scripts/fetchers/noaa_gml_co2_mlo.py"
abruf_url: "https://gml.noaa.gov/webdata/ccgg/trends/co2/co2_mm_mlo.csv"
abruf_datum: "2026-11-28T06:00:00Z"
roh_sha256: "e3b0c44298fc1c149afbf4c8996fb924..."
processed_datei: "data/processed/noaa-gml-co2-mlo.json"
daten_von: "1958-03"
daten_bis: "2026-10"
naechstes_update_erwartet: "2026-12-20"
status: "aktuell"                     # aktuell | ueberfaellig | fehler | statisch | manuell

# =============================================================================
# 4. BEHAUPTUNG (src/content/behauptungen/<slug>.md – Frontmatter)
#    Vollständig harmonisiert mit P1 (Taxonomie), P2 (Katalog) & P5 (Vorlage)
# =============================================================================
id: "klima-gab-es-schon-immer"
slug: "klima-gab-es-schon-immer"
bereich_id: "eiszeiten-milankovic"    # Pflicht-Referenz auf P1 01-themen.yaml (E-003)
sekundaer_bereiche: ["globale-temperatur", "treibhausgase"] # Gebündeltes Mapping (E-013)
gruppe: "klimaphysik-grundlagen"      # P1-Gruppe (E-003)
kategorie: "klima"                    # klima | umweltverschmutzung (optional nach E-003)
phase: "mvp"                          # mvp | phase-2 | phase-3
titel_h1: "Das Klima wandelte sich schon früher – heute aber viel schneller und durch unsere Treibhausgase"
haeufige_behauptung: "Das Klima hat sich auf der Erde schon immer gewandelt."
varianten:
  - "Klimawandel gab es schon immer, das ist völlig natürlich."
  - "Vor Millionen Jahren war es viel wärmer, ganz ohne Menschen."
verbreitung:
  stufe: "hoch"                       # hoch | mittel | niedrig
  rang: 1                             # optional aus P2-Ranking
  beleg: "Dauerbrenner in DACH-Faktenchecks und Befragungen"
vertrauensstufe: "HOCH"               # HOCH | MITTEL | NIEDRIG (E-004)
antwort_ein_satz: "Frühere Klimawandel hatten natürliche Auslöser und dauerten meist Jahrtausende; die heutige Erwärmung läuft viel schneller ab und passt zu unseren Treibhausgasen."
was_stimmt: "Das Erdklima war tatsächlich nie starr; Erdbahnzyklen, Vulkane und Sonne führten über Millionen Jahre zu Eis- und Warmzeiten."
fehlschluss:
  typ: "falsche-ursache-und-massstab" # P2/P5 Fehlschluss-Typ-Badge
  label: "Falsche Ursache & falscher Maßstab"
  erklaerung: "Frühere natürliche Ursachen schließen den Menschen heute nicht aus; entscheidend sind Ursache und Tempo."
gegen_gegenargumente:                 # Gerendert im Akkordeon "Häufige Nachfragen" (P5)
  - frage: "Glätten Eisbohrkerne schnelle Sprünge in der Vergangenheit nicht einfach weg?"
    antwort: "Tiefe Kerne glätten tatsächlich über Jahrhunderte, weshalb wir ihr Unsicherheitsband zeigen; hochauflösende Kerne (Law Dome) und Baumringe schließen aber unbemerkte Sprünge aus."
benoetigte_belege:
  - "epica-bereiter-800kyr-co2"
  - "noaa-gml-co2-mlo"
  - "hadcrut-5-2-0-0"
risiko_flag: false                    # true bei sensiblen Themen (z. B. Gesundheit, Politik, NC-Daten)
quellen_ids: ["epica-bereiter-800kyr-co2", "noaa-gml-co2-mlo", "hadcrut-5-2-0-0"]
grafik_ids: ["co2-800k-jahre"]
stand: "2026-11-28"

# =============================================================================
# 5. GRAFIK (src/content/grafiken/<id>.yaml) – inkl. zeit_gemischt & Fallbacks
# =============================================================================
id: "co2-800k-jahre"
titel: "CO2-Gehalt der Luft: 800 000 Jahre bis heute"
datenarten: ["proxy-rekonstruktion", "messung"] # E-002 Badges über der Grafik
datensaetze:
  - id: "epica-bereiter-800kyr-co2"
    label: "Antarktische Eisbohrkerne (Proxy)"
    datenart: "proxy-rekonstruktion"
    farbe: "#CC79A7"                  # Okabe-Ito Reddish Purple (WCAG >= 3:1)
    hat_fehlerband: true
    lttb_erlaubt: false               # P4-Schutzregel für Fehlerbänder
  - id: "noaa-gml-co2-mlo"
    label: "Direkte Luftmessung Mauna Loa (Messung)"
    datenart: "messung"
    farbe: "#0072B2"                  # Okabe-Ito Blue (WCAG 5.19:1)
    hat_fehlerband: true
    lttb_erlaubt: false
x_achse:
  typ: "zeit_gemischt"                # zeit | numerisch | log | zeit_gemischt
  umgekehrt: false
  einheit: "Jahr (CE / v. h.)"
  segmente_preset: "paleo-5-segmente" # Referenziert S1–S5 aus src/lib/paleo-axis.ts
  presets:
    - id: "800k-gestreckt"
      label: "800 000 Jahre (Übersicht)"
      modus: "zeit_gemischt"
    - id: "800k-linear"
      label: "800 000 Jahre (streng linear)"
      modus: "linear"
      t_min: -798050
      t_max: 2026
    - id: "2k-linear"
      label: "2 000 Jahre (linear)"
      modus: "linear"
      t_min: 1
      t_max: 2026
    - id: "1850-linear"
      label: "Ab 1850 (linear)"
      modus: "linear"
      t_min: 1850
      t_max: 2026
ueberlappungen:
  - label: "Überlappung & Eichkontrolle (1958–1978)"
    t_von: 1958
    t_bis: 1978
y_achse:
  einheit: "ppm (CO2-Anteil in trockener Luft)"
  beginnt_bei_null: false
dach_umschalter: false                # true im MVP NUR bei regional-dach-klima-gletscher (E-009)
nc_hinweis: null                      # String bei NC-Fallback-Datensätzen (E-021)
unsicherheit_erklaerung: "Das graue Band zeigt die Messunsicherheit der Eiskern-Luftblasen (± 1–2 ppm) sowie die Altersunsicherheit im Tiefzeit-Abschnitt."
leicht_falsch_verstanden:             # 2–3 Pflicht-Stichpunkte gemäß 05-kommunikation.yaml
  - "Die Zeitskala ist links stark gestaucht – jeder Abschnitt hat einen eigenen Maßstab. Der Knopf 'streng linear' zeigt die reale Steilheit am rechten Rand."
  - "Vor 1958 stammen die Werte aus eingeschlossenen Luftblasen in Eisbohrkernen (Rekonstruktion / Proxy), ab 1958 direkt von Messgeräten."
  - "Die jährlichen Zacken ab 1958 sind der natürliche Pflanzen-Jahreszyklus der Nordhalbkugel, nicht Messfehler."
no_js_fallback:
  svg_datei: "charts/co2-800k-jahre.svg"
  tabelle_aggregat: "stuetzpunkte"    # stuetzpunkte | vollstaendig

```



---

## 11. Offene technische Restpunkte für den Projektinhaber

Die Kernfragen aus dem 1. Lauf (`F-06`, `F-06b`, `F-07`, `F-16`–`F-19`, `F-23`, `F-24`) sind über `E-011` bis `E-022` verbindlich entschieden. Für die Implementierungsphase nach `P10` verbleiben aus technischer Sicht nur zwei knappe Bestätigungen:

1. **Verifikation der Cloudflare-Workers-Static-Assets-Limits vor Go-Live (`[UNGEPRÜFT]`):** Da im 2. Lauf kein Live-Abruf stattfand, werden die exakten Free-Plan-Grenzen (Dateianzahl, maximale Einzeldateigröße, tägliche Requests) von Cloudflare Workers Static Assets zu Beginn der Implementierung einmalig an der offiziellen Cloudflare-Doku gegengeprüft.
2. **Bestätigung MVP-Ausnahme `nasa-gistemp-v4-ensemble` (`E-020`):** Einverstanden, im MVP verbindlich **Option (b)** umzusetzen (laufendes 95-%-Temperatur-Konfidenzband aus `hadcrut-5-2-0-0`, ohne Download des 12,46-GB-ZIPs), sodass GitHub Actions vollständig ohne manuelles Vorfiltern auskommt?

---

## 12. Maschinenlesbare Zusammenfassung (YAML)

```yaml
technik_spezifikation:
  stand: "2026-11-28"
  lauf: 2
  status: "verbindlich"
  ssg:
    name: "Astro"
    version: "7.4.13"
    lizenz: "MIT"
    node_min: "22.23.4"
    vertrauensstufe: "HOCH"
  grafik_bibliothek:
    primaer:
      name: "Apache ECharts"
      version: "6.1.0"
      lizenz: "Apache-2.0"
      vertrauensstufe: "HOCH"
    alternative_minimal:
      name: "uPlot"
      version: "1.6.32"
      lizenz: "MIT"
    paleo_zeitachse:
      typ: "zeit_gemischt"
      internes_format: "astronomisches_jahr_ce (t = 1950 - BP)"
      segmente: 5
      pflicht_presets_linear: 5
      lttb_auf_fehlerbaendern: false
      farbpalette: "Okabe-Ito + WCAG 2.1 SC 1.4.11 + ECharts decal"
      no_js_und_druck_fallback: "Build-zeitige Vektor-SVG + <details>-HTML-Datentabelle + @media print"
  hosting:
    plattform: "Cloudflare Workers (Static Assets)"
    start_url: "antischwurb.seti100m.workers.dev"
    eigene_domain_start: false
    dpa_und_dpf_status: "aktiv (EU-U.S. & Swiss-U.S. DPF bis 2027-09-15; Customer DPA automatisch Bestandteil)"
    analytics_deaktiviert: true
    abgelehnt: "Netlify (300-Credit-Pausierung)"
  pwa:
    service_worker: "eigener Vanilla-JS Service Worker (public/sw.js + src/integrations/sw-manifest.ts)"
    vite_pwa_astro_genutzt: false
    offline_budget_mb: 15
    ios_install_hinweis: true
  daten_pipeline:
    runner: "GitHub Actions (Public Repo)"
    sprache: "Python 3.12+ (pandas, xarray, openpyxl, pytest)"
    aktualitaets_check: "Geplanter Job -> data/status.json (kein Browser-CORS)"
    inaktivitaets_schutz_60d: "Automatischer Heartbeat-Commit auf data/status.json nach >= 45 Tagen ohne Commit"
    api_secrets_mvp: false
    gcb_2025_import: "manuell jaehrlich im November (scripts/import_manual.py)"
    rohdaten_speicherklassen:
      mirrored_ja_bis_10mb: 56
      ephemeral_ja_ueber_10mb: 5
      ausnahme_12gb_ensemble_mvp: "hadcrut-5-2-0-0 CI statt nasa-gistemp-v4-ensemble"
      fallback_keine_rohdaten_im_repo: 16
    ci_checks_in_ci_yml:
      - "Astro Build + Zod-Content-Schema"
      - "Text-Linter gegen research/05-kommunikation.yaml (hart: Sperrwoerter/Abschnitte; warnung: Lesbarkeit)"
      - "Lizenz- & Mirror-Guard (scripts/check_licenses.py)"
  lizenzen_projekt:
    code: "MIT (LICENSE)"
    eigene_inhalte_und_grafiken: "CC-BY-4.0 (CONTENT-LICENSE.md, mit NC-Ausnahme)"
    fremde_rohdaten: "Upstream-Lizenzen dokumentiert in data/raw/LICENSES.md"
  quellen_hinweis:
    markdown_syntax: '[Text]{cite="quelle_id#zitat_id"}'
    desktop_hover_ms: 400
    touch_verhalten: "Zwei-Stufen-Tap (1. Tippen = Bottom-Sheet-Vorschau, 2. Tippen/Button = Quellenseite; Ziel >= 44x44 px)"
    barrierefreiheit: "WCAG 2.2 AA (Tab-Fokus 0 ms, ARIA, nicht nur Farbe, prefers-reduced-motion)"

```



---

## Quellenverzeichnis (übernommen aus geprüften Projektdokumenten, Stand `2026-11-28`)

1. **Astro Releases (`v7.4.13`, MIT):** [https://github.com/withastro/astro/releases](https://github.com/withastro/astro/releases) (geprüft am `2026-11-28` in Lauf 1).
2. **Eleventy / 11ty (`v3.1.2` / `v4.0.0-alpha.11`, MIT):** [https://github.com/11ty/eleventy/releases](https://github.com/11ty/eleventy/releases) & [https://github.com/11ty/11ty-website/blob/main/LICENSE](https://github.com/11ty/11ty-website/blob/main/LICENSE) (geprüft `2026-11-28`).
3. **Hugo (`v0.170.1`, Apache-2.0):** [https://gohugo.io/](https://gohugo.io/) & [https://github.com/gohugoio/hugo](https://github.com/gohugoio/hugo) (geprüft `2026-11-28`).
4. **Apache ECharts (`v6.1.0`, Apache-2.0):** [https://www.npmjs.com/package/echarts](https://www.npmjs.com/package/echarts) & [https://github.com/apache/echarts/blob/master/LICENSE](https://github.com/apache/echarts/blob/master/LICENSE) (geprüft `2026-11-28`).
5. **uPlot (`v1.6.32`, MIT):** [https://github.com/leeoniya/uPlot/releases](https://github.com/leeoniya/uPlot/releases) & [https://github.com/leeoniya/uPlot/blob/main/LICENSE](https://github.com/leeoniya/uPlot/blob/main/LICENSE) (geprüft `2026-11-28`).
6. **Chart.js (`v4.6.2`, MIT):** [https://www.npmjs.com/package/chart.js](https://www.npmjs.com/package/chart.js) & [https://github.com/chartjs/Chart.js/blob/master/LICENSE.md](https://github.com/chartjs/Chart.js/blob/master/LICENSE.md) (geprüft `2026-11-28`).
7. **Observable Plot (`v0.6.19`, ISC):** [https://github.com/observablehq/plot](https://github.com/observablehq/plot) (geprüft `2026-11-28`).
8. **Vega-Lite (`v6.5.0`, BSD-3-Clause):** [https://www.npmjs.com/package/vega-lite](https://www.npmjs.com/package/vega-lite) & [https://github.com/vega/vega-lite/blob/main/LICENSE](https://github.com/vega/vega-lite/blob/main/LICENSE) (geprüft `2026-11-28`).
9. **GitHub Pages & Actions Limits:** [https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) & [https://docs.github.com/en/actions/concepts/billing-and-usage](https://docs.github.com/en/actions/concepts/billing-and-usage) (geprüft `2026-11-28`).
10. **Cloudflare Pages Limits, DPA & DPF:** [https://developers.cloudflare.com/pages/platform/limits/](https://developers.cloudflare.com/pages/platform/limits/), [https://www.cloudflare.com/cloudflare-customer-dpa/](https://www.cloudflare.com/cloudflare-customer-dpa/), [https://www.dataprivacyframework.gov/participant/5666](https://www.dataprivacyframework.gov/participant/5666) (geprüft `2026-11-28` in Lauf 1 & `07-recht.md`).
11. **Netlify Pricing & Free Plan Credits:** [https://www.netlify.com/pricing/](https://www.netlify.com/pricing/) (geprüft `2026-11-28`).
12. **Interne Projekt-Referenzen (Stand `2026-11-28`):** `research/00-entscheidungen.md` (`E-001`–`E-022`), `research/03-datenquellen.md`/`.yaml`, `research/04-proxys.md`/`.yaml`, `research/05-kommunikation.md`/`.yaml`, `research/07-recht.md`.
