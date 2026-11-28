# Primärdatenquellen-Katalog (`03-datenquellen.md`)

**Projekt:** antischwurb | **Rolle:** P3 Daten-Kurator:in | **Stand / Abrufdatum aller Live-Tests:** `2026-11-28`  
**Maschinenlesbarer Katalog:** [03-datenquellen.yaml](file:///c:/Users/timkl/Desktop/Coding/antischwurb/research/03-datenquellen.yaml)  
**Bezug:** [00-entscheidungen.md](file:///c:/Users/timkl/Desktop/Coding/antischwurb/research/00-entscheidungen.md) (`E-002`, `E-004`, `E-005`, `E-006`, `E-007`, `E-009`, `E-010`), [01-themen.yaml](file:///c:/Users/timkl/Desktop/Coding/antischwurb/research/01-themen.yaml), [02-behauptungen.yaml](file:///c:/Users/timkl/Desktop/Coding/antischwurb/research/02-behauptungen.yaml)

---

## 1. Executive Summary & Live-Prüfungsbilanz

Am `2026-11-28` wurden **78 Datensätze** kuratiert, über direkte HTTP-/FTP-/API-Abfragen auf Verfügbarkeit, Dateiformate, Spalten, Fehlwerte, Baselines, Unsicherheitsangaben, Lizenzen und Browser-CORS-Header (`Origin: https://example.org`) getestet und exakt gegen die P1-Taxonomie sowie alle **46 Behauptungen aus P2** verknüpft.

| Kennzahl | Ergebnis |
|---|---|
| Kuratierte Datensätze gesamt | **78** (100 % der 46 Behauptungen abgedeckt, 0 ungültige Taxonomie-IDs) |
| Vollständig live verifiziert (`geprueft: "ja"`) | **70** (89,7 %) |
| Transparent `[UNGEPRÜFT]` (Zugriffsschranke / Portal) | **8** (ICOS GCB Cookie-Gate, NASA Earthdata 403 für CERES & GloSSAC, Carbon Majors Login, SOCAT NCEI-Manifest, CEDA HadEX3, EFFIS Portal) |
| Datenarten (`E-002`) | `messung`: **62** \| `proxy-rekonstruktion`: **5** \| `reanalyse`: **2** \| `modell`: **9** |
| Browser-CORS (`Access-Control-Allow-Origin`) | `ja`: **41** \| `nein`: **34** \| `unbekannt`: **3** |
| Git-Mirroring (`E-010` `mirror_erlaubt`) | `ja`: **61** \| `pruefung_p7`: **16** \| `nein`: **1** (`faostat-crops-livestock`) |
| P2 `[UNGEPRÜFT]`-Prüfpunkte | Alle **21** fachlichen Prüfpunkte + 1 Verbreitungsnotiz (**22 Behauptungen / 23 Stellen**) geprüft; **5–6 von 7** `MITTEL`-Quellenfällen auf `HOCH` hochstufbar |

> [!IMPORTANT]
> **Bestätigung der Pipeline-Architektur (`E-005`):** Weil zentrale Primärserver (NASA GISTEMP, Met Office HadCRUT5, Berkeley Earth, NSIDC, GLAMOS, DWD, Scripps, Copernicus Climate Pulse ERA5, Ember) keinen offenen CORS-Header senden (`cors: nein`), **müssen die Rohdaten bzw. abgeleiteten JSON-/CSV-Reihen durch einen geplanten Job (z. B. GitHub Actions) abgerufen werden**, statt direkt aus dem Browser der Besucher:innen.

---

## 2. Abdeckungs- und Unabhängigkeitsmatrix (`E-002`, `E-006`, `E-007`, `E-009`)

Alle **10 MVP-Bereiche** plus **`methoden-datenarten`** verfügen über jeweils **mindestens 2 (zumeist 4–18)** live geprüfte (`geprueft == "ja"`) Datensätze aus physisch oder methodisch unterschiedlichen Quellen.

| Bereich (Gruppe / Prio) | Live-geprüfte Datensätze (`geprueft: ja`) | Unabhängige Mess-/Methodenpfade (`E-002`) | Länder-Scope (`E-009`) |
|---|---|---|---|
| **`globale-temperatur`** (MVP) | **18** (`nasa-gistemp-v4`, `hadcrut-5-2-0-0`, `noaa-globaltemp-v6`, `berkeley-earth-hr`, `era5-climate-pulse`, `noaa-star-msu-v5-tlt`, `uah-msu-v6-1-tlt`, + DACH/OHC/Paleo) | Oberfläche (GHCN/CRUTEM/ERSST/HadSST) vs. Satelliten-Mikrowellen (MSU/AMSU) vs. Reanalyse (ERA5 — **nicht** rohdatenunabhängig!) vs. Ozeanwärme | Global |
| **`waermeinseleffekt-messdaten`** (MVP-Begleiter) | **7** (`noaa-ghcnm-v4-qcu-qcf`, `noaa-uscrn-monthly`, `meteoschweiz-ogd-nbcn`, `berkeley-earth-hr`, `hadcrut-5-2-0-0`, `noaa-star-msu-v5-tlt`, `glamos-massbalance`) | Ländliche Referenzstationen (USCRN, Alpine NBCN) vs. Stadt/Land-Split vs. unbereinigt (`qcu`) vs. homogenisiert (`qcf`) vs. Satelliten & Gletscher | Global + CH |
| **`treibhausgase`** (MVP) | **9** (`noaa-gml-co2-mlo`, `noaa-gml-ghg-global`, `scripps-co2-mlo`, `noaa-aggi`, `agage-12box-halocarbons`, + EPICA/O2/d13C) | In-situ NDIR/CRDS auf Mauna Loa (NOAA & Scripps parallel) vs. globales Flask-Netz vs. AGAGE vs. Eisbohrkern-Luftblasen | Global + CH (Jungfraujoch) |
| **`eiszeiten-milankovic`** (MVP) | **3** (`epica-bereiter-800kyr-co2`, `epica-jouzel-800kyr-temp`, `lr04-benthic-stack`) | Antarktische Eis-Gasblasen vs. Eis-Wasserisotope ($\delta\mathrm{D}$) vs. marines Tiefseesediment ($\delta^{18}\mathrm{O}$ aus 57 Bohrkernen) | Global / Antarktis |
| **`isotopen-kohlenstoffbudget`** (MVP) | **6** (+ 2 ICOS GCB 2025 mit Cookie-Gate) (`scripps-o2-mlo`, `noaa-sil-d13c-mlo`, `bfs-bafu-thg-fussabdruck-ch`, `bafu-thg-inventar-ch`, `ember-yearly-electricity`, `noaa-gml-co2-mlo`) | Stöchiometrischer $\mathrm{O}_2$-Verbrauch (`per meg`) vs. $^{13}\mathrm{C}$-Isotopenverdünnung (Suess-Effekt) vs. Energiestatistiken (GCB/Ember/BAFU/BFS) | Global + CH |
| **`sonnenaktivitaet`** (MVP, Prio 1) | **6** (`nasa-lasp-tsis1-tsi`, `noaa-ncei-tsi-cdr-v03`, `pmod-tsi-zenodo-composite`, `silso-sunspot-v2`, `oulu-cosmic-rays-phi`, `noaa-star-msu-v5-tlt`) | Direkte Weltraum-Radiometer (TSIS-1, PMOD, NRLTSI2) vs. Sonnenflecken (ab 1749) vs. kosmische Strahlung (Oulu) vs. Stratosphären-Abkühlung (STAR TLS) | Global / Sonne |
| **`ozeanwaerme`** (MVP) | **2** (+ `nasa-ceres-ebaf-ed4-2`) (`noaa-ncei-ohc`, `iap-cas-ohc-v4-2`) | NOAA Levitus vs. IAP/CAS Ensemble Optimal Interpolation (Argo/XBT/CTD); komplementär NASA CERES Strahlungsbudget | Global |
| **`meereis`** (MVP, inkl. `eisschilde`) | **5** (`nsidc-sea-ice-index-v4`, `eumetsat-osisaf-sea-ice-v3`, `piomas-sea-ice-volume`, `imbie-ice-sheets`, `gfz-gravis-ice-sheets`) | Passiv-Mikrowellen (NSIDC NASA-Team vs. OSI SAF Bristol) vs. Eisvolumen-Reanalyse (`piomas` — **nicht** rohdatenunabhängig!) vs. GRACE-Gravimetrie (`GravIS`) vs. `IMBIE` | Arktis / Antarktis / Grönland |
| **`ozonloch-erfolgsgeschichte`** (MVP) | **4** (`nasa-ozone-watch`, `noaa-hats-cfc`, `noaa-odgi`, `agage-12box-halocarbons`) | UV-Satelliten (TOMS/OMI/OMPS) vs. zwei unabhängige FCKW-Bodenmessnetze (NOAA HATS vs. AGAGE inkl. Jungfraujoch) | Antarktis / Global |
| **`regional-dach-klima-gletscher`** (MVP) | **9** (`meteoschweiz-ogd-nbcn`, `glamos-massbalance`, `dwd-regional-averages-de`, `geosphere-histalp-at`, `geosphere-spartacus-v3`, `wgms-fog-2026`, u. a.) | Drei nationale Wetterdienste (MeteoSchweiz, DWD, GeoSphere AT) + direkte glaziologische Massenbilanz (GLAMOS, WGMS) | **DACH (`CH`, `DE`, `AT`)** |
| **`methoden-datenarten`** (MVP-Begleiter) | **15** (über alle 4 Datenarten: `messung`, `reanalyse`, `proxy-rekonstruktion`, `modell`) | Direkter Methodenvergleich inkl. `hausfather-oldmodels-2020`, `era5-climate-pulse`, `noaa-ghcnm-v4-qcu-qcf`, `epica-*` | Global |

---

## 3. Kuratiertes Quellenverzeichnis nach Bereichen

*(Vollständige Spaltenlisten, Fehlwertcodes, genaue HTTP-Header und Parser-Hinweise stehen pro ID in [03-datenquellen.yaml](file:///c:/Users/timkl/Desktop/Coding/antischwurb/research/03-datenquellen.yaml).)*

### 3.1 MVP-Bereich 1: `globale-temperatur`
- **`nasa-gistemp-v4`** ([Download CSV](https://data.giss.nasa.gov/gistemp/tabledata_v4/GLB.Ts+dSST.csv)) — `messung`, `1880`–`2026-10`, Baseline `1951–1980`, Fehlwerte `***`, US Public Domain (`mirror_erlaubt: ja`, CORS `nein`). *Hinweis:* erste CSV-Zeile überspringen; Unsicherheitsdatei auf NASA-Server liefert HTTP 401 -> Ensemble-Konfidenzband über **`nasa-gistemp-v4-ensemble`** (Zenodo `13343336`, CC-BY-4.0, 12,46 GB ZIP) bzw. HadCRUT5.
- **`hadcrut-5-2-0-0`** ([Download CSV](https://www.metoffice.gov.uk/hadobs/hadcrut5/data/HadCRUT.5.2.0.0/analysis/diagnostics/HadCRUT.5.2.0.0.analysis.summary_series.global.monthly.csv)) — `messung`, `1850-01`–`2026-09`, Baseline `1961–1990`, **mit expliziten 2,5 %- & 97,5 %-CI-Spalten**, OGL v3.0 (`mirror_erlaubt: ja`, CORS `nein`). *Achtung:* Version auf `5.2.0.0` aktualisiert!
- **`noaa-globaltemp-v6`** ([Download ASC](https://www.ncei.noaa.gov/data/noaa-global-surface-temperature/v6/access/timeseries/aravg.mon.land_ocean.90S.90N.v6.0.0.202512.asc)) — `messung`, `1850-01`–`2025-12`, Baseline `1971–2000`, Fehlervarianzspalten, DOI `10.25921/rzxg-p717`, US PD (`mirror_erlaubt: ja`, CORS `ja`). *P6:* Verzeichnisindex für aktuelles `YYYYMM` parsen.
- **`berkeley-earth-hr`** ([Download TXT](https://storage.googleapis.com/berkeley-earth-temperature-hr/global/Global_TAVG_monthly.txt)) — `messung`, `1850-01`–`2026-10`, Baseline `1951–1980`, mit 95 %-`Unc.`, **CC-BY-NC 4.0** (`mirror_erlaubt: pruefung_p7`, CORS `nein`). *Achtung:* Alter S3-Pfad endet 2024-12; neuer GCS-Pfad `berkeley-earth-temperature-hr` ist aktiv.
- **`era5-climate-pulse`** ([Download CSV](https://sites.ecmwf.int/data/climatepulse/data/series/era5_daily_series_2t_global.csv)) — **`reanalyse`** (**nicht rohdatenunabhängig!**, `E-002`), `1940-01-01`–`2026-11-26` (`FINAL`/`PRELIMINARY`), Baseline `1991–2020`, Copernicus-Lizenz (`mirror_erlaubt: pruefung_p7`, CORS `nein`).
- **`noaa-star-msu-v5-tlt`** ([Download TXT](https://www.star.nesdis.noaa.gov/data/mscat/MSU_AMSU_v5.0/Monthly_Atmospheric_Layer_Mean_Temperature/Global_Mean_Anomaly_Time_Series/NESDIS-STAR_TCDR_TLT_Combined_With_TMT_TUT_TLS_Monthly_S198101-E202507_V5.0_Regional_Means_Anomaly.txt)) — `messung` (Satelliten-Mikrowellen, unabhängig von Bodenthermometern), TLT `1981-01`–`2025-07` & TLS `1978-12`–`2025-07`, US PD (`mirror_erlaubt: ja`, CORS `ja`).
- **`uah-msu-v6-1-tlt`** ([Download TXT](https://www.nsstc.uah.edu/data/msu/v6.1/tlt/uahncdc_lt_6.1.txt)) — `messung`, `1978-12`–`2026-10`, unklare Lizenz (`mirror_erlaubt: pruefung_p7`, CORS `nein`). *Einordnung:* Zeigt trotz abweichender Diurnal-Drift-Korrektur klaren Erwärmungstrend.

### 3.2 MVP-Bereich 2: `waermeinseleffekt-messdaten`
- **`noaa-ghcnm-v4-qcu-qcf`** ([Download QCU](https://www.ncei.noaa.gov/pub/data/ghcn/v4/ghcnm.tavg.latest.qcu.tar.gz)) — unbereinigte Rohdaten (`qcu`) vs. homogenisierte (`qcf`), `1701`–`2026-10`, US PD (`mirror_erlaubt: ja`, CORS `ja`). Belegt gemeinsam mit **Hausfather et al. (2017)** (`10.1126/sciadv.1601207`) und **Wickham et al. (2013)** (`10.4172/2327-4581.1000104`), dass Korrekturen keine künstliche Erwärmung erzeugen.
- **`noaa-uscrn-monthly`** ([Referenzverzeichnis](https://www.ncei.noaa.gov/pub/data/uscrn/products/monthly01/)) — rein ländliche US-Referenzstationen (`2001`–`2026-10`, US PD, CORS `ja`).
- **`meteoschweiz-ogd-nbcn`** ([STAC](https://data.geo.admin.ch/api/stac/v1/collections/ch.meteoschweiz.ogd-nbcn)) — ländliche/alpine Schweizer Reihen (z. B. Altdorf ab 1864, Säntis) vs. Städte (Basel ab 1755), CC-BY / CH-OGD.

### 3.3 MVP-Bereich 3: `treibhausgase`
- **`noaa-gml-co2-mlo`** ([Download CSV](https://gml.noaa.gov/webdata/ccgg/trends/co2/co2_mm_mlo.csv)) — Mauna Loa `1958-03`–`2026-10` (`426,69 ppm`), mit `sdev`/`unc`, CC0/PD (`mirror_erlaubt: ja`, CORS `ja`).
- **`noaa-gml-ghg-global`** ([CO2 global](https://gml.noaa.gov/webdata/ccgg/trends/co2/co2_mm_gl.csv), plus `ch4_mm_gl.csv`, `n2o_mm_gl.csv`) — global `1979`/`1983`/`2001`–`2026-08`, CC0/PD, CORS `ja`.
- **`scripps-co2-mlo`** ([Download CSV](https://keelinglabsites.ucsd.edu/websitedatao2/monthly_co2_mlo.csv)) — unabhängige Keeling-Reihe (`1958`–`2026`, CC-BY-4.0, CORS `nein`; alte `scrippsco2.ucsd.edu`-URL war 404).
- **`noaa-aggi`** ([Download CSV](https://gml.noaa.gov/aggi/AGGI_Table.csv)) — Strahlungsantrieb langlebiger THG `1979`–`2025` (US PD, CORS `ja`).
- **`agage-12box-halocarbons`** ([Download ZIP](https://zenodo.org/api/records/21924959/files/agage_release_20260814.zip/content)) — unabhängiges Netz inkl. Empa Jungfraujoch (Release `2026-08-14`, CC-BY-4.0, CORS `ja`).

### 3.4 MVP-Bereich 4: `eiszeiten-milankovic` (+ `holozaen-2000-jahre`)
- **`epica-bereiter-800kyr-co2`** ([Download TXT](https://www.ncei.noaa.gov/pub/data/paleo/icecore/antarctica/antarctica2015co2domec-noaa.txt)) — `798'893`–`805 yr BP`, mit `co2_1s_ppm`, DOI `10.25921/n8y4-bp27`, US PD, CORS `ja`.
- **`epica-jouzel-800kyr-temp`** ([Download TXT](https://www.ncei.noaa.gov/pub/data/paleo/icecore/antarctica/epica_domec/edc3deuttemp2007-noaa.txt)) — `801'662`–`38 yr BP`, Deuterium & Antarktis-Temperatur, DOI `10.1126/science.1141038`, US PD, CORS `ja`. *Hinweis Phasing:* **Shakun et al. (2012)** (`10.1038/nature10915`) und **Parrenin et al. (2013)** (`10.1126/science.1226368`) prüfen den globalen Vorlauf von CO2 nach Milanković-Initialzündung.
- **`lr04-benthic-stack`** ([Download TXT](https://www.ncei.noaa.gov/pub/data/paleo/contributions_by_author/lisiecki2005/lisiecki2005-d18o-stack-noaa.txt)) — Tiefsee-$\delta^{18}\mathrm{O}$-Stack über `5,32 Mio. Jahre` mit Standardfehler, unabhängig von Eisbohrkernen.
- **`pages2k-neukom-2019`** ([Download TXT](https://www.ncei.noaa.gov/pub/data/paleo/pages2k/neukom2019temp/recons/Full_ensemble_median_and_95pct_range.txt)) & **`kaufman-temp12k-2020`** ([Download CSV](https://www.ncei.noaa.gov/pub/data/paleo/reconstructions/kaufman2020/temp12k_allmethods_percentiles.csv)) — Multi-Proxy-Rekonstruktionen `1–2017 CE` bzw. `12'000 yr BP–0`, beide mit expliziten 95 %- bzw. 5/95 %-Perzentilbändern (NOAA Paleo, CORS `ja`).

### 3.5 MVP-Bereich 5: `isotopen-kohlenstoffbudget`
- **`scripps-o2-mlo`** ([Download CSV](https://keelinglabsites.ucsd.edu/websitedatao2/monthly_o2_mlo.csv)) — `1991`–`2026`, $\mathrm{O}_2/\mathrm{N}_2$-Abnahme in `per meg`, CC-BY-4.0 (`mirror_erlaubt: ja`, CORS `nein`). Unabhängiger stöchiometrischer Nachweis fossiler Verbrennung.
- **`noaa-sil-d13c-mlo`** ([Download TXT](https://gml.noaa.gov/aftp/data/trace_gases/co2c13/flask/surface/co2c13_mlo_surface-flask_1_sil_month.txt)) — $\delta^{13}\mathrm{C}$-Abnahme (Suess-Effekt) `1990`–`2014-12` (US PD, CORS `ja`). *Hinweis:* Dieses öffentliche Standalone-AFTP-Archiv endet 2014 (`-8.429` Permille).
- **`gcb-2025-global-budget` & `gcb-2025-national-fossil`** (DOI `10.18160/gcp-2025`, CC-BY-4.0) — aktuelles Globales Kohlenstoffbudget 2025 (ersetzt 2024!). *Technischer Hinweis:* `data.icos-cp.eu` schaltet ein HTML-Lizenzcookie vor die XLSX-Objekte (`geprueft: "[UNGEPRÜFT] ..."` für unbeaufsichtigten Bulk-Get).
- **`bafu-thg-inventar-ch`** ([Download XLSX 2026](https://www.bafu.admin.ch/dam/de/sd-web/C71YhQGTyfR7/Tabelle-Inventar-2026_DE.xlsx)) & **`bfs-bafu-thg-fussabdruck-ch`** ([Download CSV](https://dam-api.bfs.admin.ch/hub/api/dam/assets/36327098/master)) — Territoriales Inventar (`1990`–`2024`) vs. konsumbasierter Fussabdruck (`2000`–`2023`, CH OGD `terms_by`).
- **`ember-yearly-electricity`** ([Download CSV](https://files.ember-energy.org/public-downloads/generation/outputs/release_generation_yearly_global.csv)) — globale Stromerzeugung `2000`–`2025`, CC-BY-4.0 (`mirror_erlaubt: ja`, CORS `nein`), zentral für China-/Indien-Einordnung.

### 3.6 MVP-Bereich 6: `sonnenaktivitaet` (MVP-Prio 1)
- **`nasa-lasp-tsis1-tsi`** ([Download CSV](https://lasp.colorado.edu/lisird/latis/dap/tsis_tsi_24hr.csv)) — tägliche TSI `2018`–`2026-11`, mit `measurement_uncertainty_1au`, DOI `10.25810/93zt-nr31`, US PD, CORS `ja`.
- **`noaa-ncei-tsi-cdr-v03`** ([Download NetCDF](https://www.ncei.noaa.gov/data/total-solar-irradiance/access/yearly/tsi_v03r00_yearly_s1610_e2025_c20260305.nc)) — `1610`–`2025` (jährlich) bzw. `2026-09` (monatlich), mit `TSI_UNC`, US PD, CORS `ja`.
- **`pmod-tsi-zenodo-composite`** ([Zenodo TSI.txt](https://zenodo.org/api/records/5773280/files/TSI.txt/content) & Time Variance Composite `10.5281/zenodo.14976890`) — beide CC-BY-4.0, CORS `ja` (direkter `ftp.pmodwrc.ch` lief in Timeout).
- **`silso-sunspot-v2`** ([Download CSV](https://www.sidc.be/SILSO/DATA/SN_m_tot_V2.0.csv)) — Sonnenflecken `1749-01`–`2026-10`, **CC-BY-NC 4.0** (`mirror_erlaubt: pruefung_p7`, CORS `nein`).
- **`oulu-cosmic-rays-phi`** ([Download TXT](https://cosmicrays.oulu.fi/phi/Phi_mon.txt)) — Kosmische Strahlung `Phi` `1936`–`2025-12` (`mirror_erlaubt: pruefung_p7`, CORS `nein`). *Gegenprobe:* `noaa-star-msu-v5-tlt` (TLS-Datei) belegt gleichzeitige **Abkühlung der Stratosphäre** — unvereinbar mit Erwärmung durch die Sonne.

### 3.7 MVP-Bereich 7: `ozeanwaerme`
- **`noaa-ncei-ohc`** ([0-2000m DAT](https://www.ncei.noaa.gov/data/oceans/woa/DATA_ANALYSIS/3M_HEAT_CONTENT/DATA/basin/3month/h22-w0-2000m1-3.dat) & 0-700m Pentaden seit 1955) — `1955`/`2005`–`2026.125`, mit `WOse`-Fehler, US PD (`mirror_erlaubt: ja`, CORS `ja`).
- **`iap-cas-ohc-v4-2`** ([Download TXT](http://www.ocean.iap.ac.cn/ftp/images_files/IAPv4.2_OHC_estimate_update.txt)) — `1940`–`2025-12`, mit Unsicherheitsspalten, DOI `10.5194/essd-16-3517-2024` (`mirror_erlaubt: pruefung_p7`, CORS `nein`).
- **`nasa-ceres-ebaf-ed4-2`** (DOI `10.5067/TERRA-AQUA-NOAA20/CERES/EBAF-TOA_L3B004.2`) — direktes Strahlungsungleichgewicht an der Obergrenze der Atmosphäre; automatischer OPeNDAP-Abruf erfordert kostenloses **NASA Earthdata Token** (`HTTP 403` ohne Auth).

### 3.8 MVP-Bereich 8: `meereis` & `eisschilde`
- **`nsidc-sea-ice-index-v4`** ([Beispiel Nord Sept CSV](https://noaadata.apps.nsidc.org/NOAA/G02135/north/monthly/data/N_09_extent_v4.0.csv)) — aktualisiert auf **v4.0**, `1978`–`2026`, Open Data (`mirror_erlaubt: ja`, CORS `nein`).
- **`eumetsat-osisaf-sea-ice-v3`** ([NH TXT](https://osisaf-hl.met.no/archive/osisaf/sea-ice-index/v3p0/timeseries/nh/ice_extent_nh_sii-v3p0_monthly.txt) & SH) — `1978`–`2026-11-16`, CC-BY-4.0, DOI `10.15770/EUM_SAF_OSI_0026`, CORS `nein`.
- **`piomas-sea-ice-volume`** ([Download TXT](https://psc.apl.uw.edu/wordpress/wp-content/uploads/schweiger/ice_volume/PIOMAS.2sst.monthly.Current.v2.1.txt)) — **`reanalyse`** (**nicht** rohdatenunabhängig!), `1979-01`–`2026-02`, Arktis-Eisvolumen (`mirror_erlaubt: pruefung_p7`).
- **`imbie-ice-sheets`** ([Antarktis CSV](https://ramadda.data.bas.ac.uk/repository/entry/get/imbie_antarctica_2021_Gt.csv?entryid=synth%3A77b64c55-7166-4a06-9def-2e400398e452%3AL2ltYmllX2FudGFyY3RpY2FfMjAyMV9HdC5jc3Y%3D) & Grönland CSV) — `1992`–`2020`, CC-BY-4.0 / OGL, DOI `10.5285/77b64c55-7166-4a06-9def-2e400398e452` (Otosaka et al. 2023).
- **`gfz-gravis-ice-sheets`** ([Antarktis ASC](https://isdc-data.gfz.de/grace/GravIS/COST-G/Level-3/ICE/AIS/GRAVIS-3_COSTG_0200_AIS_BAVE_AWI_0001.asc) & Grönland GIS) — `2002-04`–`2026-07`, kalibrierte 1-sigma Unsicherheiten, CC-BY-4.0, DOI `10.5880/COST-G.GRAVIS_02_L3_ICE`, CORS `nein`.

### 3.9 MVP-Bereich 9: `ozonloch-erfolgsgeschichte`
- **`nasa-ozone-watch`** ([Download TXT](https://ozonewatch.gsfc.nasa.gov/meteorology/annual_data.txt)) — `1979`–`2025`, Ozonlochfläche & Minimum-DU, US PD, CORS `nein`.
- **`noaa-hats-cfc`** ([CFC-11 TXT](https://gml.noaa.gov/aftp/data/hats/cfcs/cfc11/combined/HATS_global_F11.txt) & `HATS_global_F12.txt`) — `1977`–`2026-06`, mit `sd`-Spalten, US PD, CORS `ja`.
- **`noaa-odgi`** ([Antarktis CSV](https://gml.noaa.gov/odgi/odgi_table1.csv) & mittlere Breiten `table2`) — `1992`–`2023`, EESC & ODGI-Index, US PD, CORS `ja`.
- **`agage-12box-halocarbons`** — zweites unabhängiges Messnetz (inkl. Jungfraujoch), CC-BY-4.0.

### 3.10 MVP-Bereich 10: `regional-dach-klima-gletscher` (CH, DE, AT + Alpen)
- **Schweiz (`CH`):**
  - **`meteoschweiz-ogd-nbcn`** ([STAC](https://data.geo.admin.ch/api/stac/v1/collections/ch.meteoschweiz.ogd-nbcn), z. B. [Basel monatlich](https://data.geo.admin.ch/ch.meteoschweiz.ogd-nbcn/bas/ogd-nbcn_bas_m.csv)) — homogene Reihen ab `1755`/`1864` bis `2026-08` inkl. Hitzetagen `ths30xy0`, CC-BY / CH-OGD, CORS `ja`.
  - **`glamos-massbalance`** ([Download ZIP](https://doi.glamos.ch/data/massbalance/massbalance_2026_r2026.zip)) — Massenbilanz Schweizer Gletscher `1885`–`2025/2026`, DOI `10.18750/massbalance.2026.r2026`. *Lizenzhinweis:* `scientific and non-commercial use` -> **`mirror_erlaubt: pruefung_p7`**.
- **Deutschland (`DE`):** **`dwd-regional-averages-de`** ([Download TXT](https://opendata.dwd.de/climate_environment/CDC/regional_averages_DE/annual/air_temperature_mean/regional_averages_tm_year.txt)) — `1881`–`2025`, Deutschland & Bundesländer, GeoNutzV / Open Data (`mirror_erlaubt: ja`, CORS `nein`).
- **Österreich (`AT`):** **`geosphere-histalp-at`** ([API CSV](https://dataset.api.hub.geosphere.at/v1/station/historical/histalp-v1-1y?parameters=T01&station_ids=152&start=1775-01-01T00:00&end=2025-01-01T00:00&output_format=csv), Wien ab `1775` bis `2022`) + **`geosphere-spartacus-v3`** ([API CSV](https://dataset.api.hub.geosphere.at/v1/timeseries/historical/spartacus-v3-1y-1km?parameters=TM&lat_lon=47.5,14.5&start=1961-01-01T00:00&end=2025-12-31T00:00&output_format=csv), `1961`–`2025`), beide CC-BY-4.0, CORS `ja`.
- **Alpen / Global:** **`wgms-fog-2026`** ([Download ZIP](https://wgms.ch/downloads/DOI-WGMS-FoG-2026-02-10.zip)) — `1885`–`2025`, CC-BY-4.0, DOI `10.5904/wgms-fog-2026-02-10` (39,1 MB ZIP; nur gefilterte DACH-/Global-Summen spiegeln).

### 3.11 Phase 2 (`loesungen` CH-Fokus, Umwelt-Startpaket & verbleibende Top-15/46 Bereiche)
- **Lösungen (`CH` gemäß `E-009`):**
  - `erneuerbare-energien`: **`bfe-ogd35-elektrizitaet-monat`** (`2000-01`–`2026-09`), **`bfe-ogd32-ogd123-erneuerbare-ch`** (`1960`–`2025`), **`energy-charts-ch-api`** (15-min Echtzeit, CC-BY-4.0, CORS `ja`), plus `ember-yearly-electricity`. *Lücke:* ElCom SAIDI-Ausfallzeiten nur als PDF ohne OGD-CSV.
  - `elektromobilitaet`: **`psi-vehicle-lca-ch`** (`zenodo.org/api/records/7788737/files/vehicles_overview_and_LCIA_scores_250323.xlsx/content`, CC-BY-4.0, CORS `ja`) & **`bfs-df-ivs-tech-ch`** (`disseminate.stats.swiss` SDMX, CH-OGD, CORS `ja`).
  - `waermepumpen`: **`basel-ogd-100519-waermepumpen`** (`2020-01`–`2026-10`, CC-BY-4.0, CORS `ja`). *Lücke:* Gesamtschweizerische Statistik (BFE/FWS) und Altbau-Effizienzstudien (Fraunhofer ISE WPsmart) existieren derzeit primär als Berichts-PDFs ohne offene Zeitreihen-CSV.
  - `kosten-klimaschutz`: **`eurostat-sdg-13-40`** (Klimaschäden EU + CH, DE, AT `1980`–`2024`, CORS `ja`) & **`carbon-majors-db`** (Methodik Heede 2014; Bulk-CSV hinter Login).
- **Umwelt-Startpaket (`CH`/EU):**
  - `luftqualitaet`: **`eurostat-sdg-11-52`** (PM2.5 vorzeitige Todesfälle `2005`–`2023`, CORS `ja`) & **`basel-ogd-100081-pm25`** (Smart Climate Basel, CC-BY-4.0, CORS `ja`). BAFU NABEL liefert Daten über ein interaktives Abfrageportal ohne statische Direkt-CSV.
  - `plastik-mikroplastik`: **`oecd-plastics-outlook-sdmx`** (`DF_PU_P` & `DF_PW_P`, CC-BY-4.0, CORS `ja`), **`meijer-2021-river-plastics`** (Figshare, CC-BY-4.0) & **`bafu-empa-kunststoffe-ch`** (BAFU Bericht + Kawecki & Nowack 2019 `10.1021/acs.est.9b02900` + Mennekes 2024 Lib4RI PDF).
  - `pfas-ewigkeitschemikalien` & `stickstoff-ueberduengung`: **`blv-pfas-milk-ch`** (`data.blv.admin.ch` Semikolon-CSV, `2022`–`2025`, CORS `ja`, CKAN `rights=None` -> `pruefung_p7`) & **`bafu-naqua-grundwasser-ch`** (`terms_open`, CORS `ja`; Messstellen-Geodaten-ZIP + BAFU NAQUA/NAWA Portal für Nitrat-/PSM-Reihen).
  - `pestizide-insekten`: **`hallmann-2017-insekten`** (PLOS ONE S1-CSV `1989`–`2016`, CC-BY-4.0) + Seibold et al. (2019) & van Klink et al. (2020).
- **Weitere zentrale Bereiche (alle 46 Behauptungen):**
  - `modell-trefferquote` & `methoden-datenarten`: **`hausfather-oldmodels-2020`** (`combined_temps_Jan_2019.csv`, MIT-Lizenz, CORS `ja`).
  - `meeresspiegel`: **`noaa-star-slr`** (CORS `ja`) & **`psmsl-rlr-monthly`** (`18,97 MB`, CC-BY-4.0).
  - `ozeanversauerung`: **`hot-aloha-surface-co2`** (`1988`–`2024`, `pruefung_p7`) & **`socat-v2026`** (`10.25921/8dba-fr90`).
  - `waldbraende`, `aerosole-verdunkelung`, `vulkanismus`, `landwirtschaft-ernten`, `hitze-gesundheit`, `extremwetter-attribution`, `konsens-peer-review`: abgedeckt durch **`gfed5-1-fire-emissions`**, **`copernicus-effis-jones2022`**, **`ceds-v2025-emissions`**, **`nasa-glossac-v2-24`**, **`faostat-crops-livestock`**, **`bag-hitzemonitoring-ch`** (inkl. Ballester 2023), **`climdex-hadex3-ghcndex`** und **`literatur-konsens-strahlungsphysik`** (Cook 2016, Lynas 2021, Lacis 2010, Zhong & Haigh 2013).

---

## 4. Lizenz-, Zitier- und Mirror-Übersicht für P7 (`E-010`)

- **Direktes Mirroring erlaubt (`mirror_erlaubt: ja`, 61 Datensätze):** CC0 / US Public Domain (NASA, NOAA, EPICA/LR04/PAGES2k via NOAA Paleo), **CC-BY-4.0** (Zenodo-Archive, OSI SAF, PSMSL, GeoSphere HISTALP/SPARTACUS, WGMS, Energy-Charts, Basel OGD, OECD SDMX, Ember, Hallmann 2017), **UK OGL v3.0** (HadCRUT5), **MIT** (Hausfather `OldModels`), **DWD Open Data (GeoNutzV)** sowie verifizierte Schweizer **Open Government Data** (`opendata.swiss/terms-of-use#terms_open` / `#terms_by` für BFE `ogd32`/`ogd35`/`ogd123`, BFS `36327098`/`DF_IVS_1_TECH`, MeteoSchweiz `ogd-nbcn`, BAFU `hydroweb`).
  *Achtung Betriebsgrenze (Git-Größe):* Auch bei erlaubter Lizenz dürfen sehr große Archive (`nasa-gistemp-v4-ensemble` 12,46 GB, `gfed5-1-fire-emissions` 304 MB–1,74 GB, `wgms-fog-2026` 39,1 MB, `ceds-v2025-emissions` 62,7 MB) nicht roh committet werden — nur extrahierte CSV-Aggregate!
- **Kein Rohdaten-Mirror (`mirror_erlaubt: nein`, 1 Datensatz):**
  - `faostat-crops-livestock` — **CC-BY-NC-SA 3.0 IGO** (Non-Commercial + ShareAlike erzwingt Abruf-Skript + Link + zulässige abgeleitete Kennzahlen nach P7-Prüfung).
- **Einzelprüfung durch P7 erforderlich (`mirror_erlaubt: pruefung_p7`, 16 Datensätze):**
  1. **CC-BY-NC 4.0 / CC-BY-NC-ND 4.0:** `berkeley-earth-hr`, `silso-sunspot-v2`, `bafu-empa-kunststoffe-ch` (Kawecki & Nowack 2019 PDF). Prüfen, ob gemeinnützige/nicht-kommerzielle Faktenplattform zulässig ist oder ob nur abgeleitete Werte angezeigt werden.
  2. **Explizite Forschungs-/Nicht-kommerzielle Klausel:** `glamos-massbalance` (`scientific and non-commercial use only`), `uah-msu-v6-1-tlt`, `iap-cas-ohc-v4-2`, `oulu-cosmic-rays-phi`, `piomas-sea-ice-volume`, `hot-aloha-surface-co2`.
  3. **Schweizer Bundesstellen ohne explizite CKAN-OGD-Markierung:** `bafu-thg-inventar-ch` (`Tableau XLSX` auf DAM), `blv-pfas-milk-ch` (CKAN `rights=None`), `bag-hitzemonitoring-ch` (PDF-Berichte Bund + CC-BY Ballester 2023).
  4. **Spezielle Vertrags-/Portalbedingungen:** `era5-climate-pulse` (Copernicus Licence mit Änderungs- & Quellenauflagen), `carbon-majors-db` (Account-/Nutzungsbedingungen), `climdex-hadex3-ghcndex` (CEDA/Akademisch), `literatur-konsens-strahlungsphysik` (Mix aus CC-BY & Science/Wiley).

---

## 5. Prüfprotokoll der `[UNGEPRÜFT]`-Einträge aus P2 (22 Behauptungen / 23 Stellen) und P1

Alle **21 fachlichen `[UNGEPRÜFT]`-Quellenpunkte** plus die ergänzende Verbreitungsnotiz bei `pestizide-ungefaehrlich-unter-grenzwert` (zusammen **22 Behauptungen / 23 Zeilen** in [02-behauptungen.yaml](file:///c:/Users/timkl/Desktop/Coding/antischwurb/research/02-behauptungen.yaml)) wurden systematisch geprüft. Besonderes Augenmerk galt den **7 vorläufigen `MITTEL`-Einstufungen** bei den Fachquellen:

| Behauptungs-ID | P2 vorher | P3-Ergebnis & Primärbelege | P3-Empfehlung Vertrauen |
|---|---|---|---|
| **`sonne-ist-schuld`** *(MVP Prio 1)* | `MITTEL` | **GEPRÜFT:** `nasa-lasp-tsis1-tsi` (bis 2026-11), `noaa-ncei-tsi-cdr-v03` (1610–2026-09), `pmod-tsi-zenodo-composite`, `silso-sunspot-v2`, `oulu-cosmic-rays-phi` + `noaa-star-msu-v5-tlt` (TLS). | **`HOCH`** *(unbedingt hochstufen)* |
| **`klima-mittelalterliche-warmzeit`** | `MITTEL` | **GEPRÜFT:** `pages2k-neukom-2019` (`10.1038/s41561-019-0400-0`, TXT mit 95 %-Band) + `kaufman-temp12k-2020`. | **`HOCH`** *(hochstufen)* |
| **`co2-ist-pflanzennahrung`** | `MITTEL` | **GEPRÜFT:** `IPCC AR6 WG2 Kap. 5` (HTTP 200) + `faostat-crops-livestock` (`1961–2024`) + `noaa-gml-co2-mlo`. | **`HOCH`** *(hochstufen)* |
| **`luft-ist-heute-sauber-genug`** | `MITTEL` | **GEPRÜFT:** `eurostat-sdg-11-52` (PM2.5 Todesfälle inkl. CH/DE/AT) + `basel-ogd-100081-pm25` + `ceds-v2025-emissions` (NABEL interaktiv ergänzend). | **`HOCH`** *(hochstufen)* |
| **`mikroplastik-nur-kosmetik`** | `MITTEL` | **GEPRÜFT:** BAFU Bericht *Kunststoffe in der Umwelt* + Empa Kawecki & Nowack 2019 (`10.1021/acs.est.9b02900`) + Mennekes 2024 (Lib4RI) + `oecd-plastics-outlook-sdmx`. | **`HOCH`** *(hochstufen)* |
| **`wasserdampf-wichtiger`** | `MITTEL` | **GEPRÜFT (DOI/Crossref):** Lacis et al. 2010 (`10.1126/science.1190653`, kein freies PDF im Aufruf) + offene Daten `noaa-aggi` & `era5-climate-pulse`. | **`HOCH`** mit `noaa-aggi`+IPCC AR6, sonst streng **`MITTEL`** belassen |
| **`individuelle-massnahmen-nutzlos`** | `MITTEL` | **TEILWEISE GEPRÜFT:** Carbon Majors Landing & Heede 2014 (`10.1007/s10584-013-0986-y`) geprüft; CSV-Bulk hinter Login. Kombiniert mit `bfs-bafu-thg-fussabdruck-ch`. | **`MITTEL`** *(vorerst belassen bis Login-Abruf)* |

**Übrige 15 P2-`[UNGEPRÜFT]`-Vermerke (14 auf `HOCH` bestätigt + 1 Verbreitungsnotiz):**
- `klima-gab-es-schon-immer` (`epica-bereiter-800kyr-co2`, `epica-jouzel-800kyr-temp`, `lr04-benthic-stack`), `klima-waermeinseleffekt` (Wickham 2013 `10.4172/2327-4581.1000104` + USCRN/BEST/STAR), `klima-daten-manipuliert` (Hausfather 2017 `10.1126/sciadv.1601207` + GHCNm `qcu`/`qcf`), `klima-antarktis-eis-waechst` (`imbie-ice-sheets` + `gfz-gravis-ice-sheets` bis `2026-07`), `co2-folgt-temperatur` (Shakun 2012 `10.1038/nature10915` + Parrenin 2013 `10.1126/science.1226368`), `co2-saettigung` (Zhong & Haigh 2013 `10.1002/wea.2072` + `noaa-aggi` + `noaa-star-msu-v5-tlt` TLS), `erwaermung-ist-angenehm` (`bag-hitzemonitoring-ch` 2026 + Ballester 2023 `10.1038/s41591-023-02419-z` + MeteoSchweiz `ths30xy0`), `meeresspiegel-steigt-kaum` (`noaa-star-slr` + `psmsl-rlr-monthly`), `waldbrand-nur-brandstiftung` (`gfed5-1-fire-emissions` + Jones 2022 `10.1029/2020RG000726` / EFFIS), `ozeanversauerung-mythos` (`hot-aloha-surface-co2` + `socat-v2026`), `deutschland-nur-zwei-prozent` (`bafu-thg-inventar-ch` + `bfs-bafu-thg-fussabdruck-ch`), `china-baut-kohlekraftwerke` (`ember-yearly-electricity` + GEM), `e-autos-schlechter-als-verbrenner` (`psi-vehicle-lca-ch` + `bfe-ogd35-elektrizitaet-monat`), `insektensterben-nur-windschutzscheibe` (`hallmann-2017-insekten` + Seibold 2019 `10.1038/s41586-019-1684-3` + van Klink 2020 `10.1126/science.aax9931` fachlich **HOCH**; P2-Verbreitungsnotiz bleibt Sache der Redaktion), `pestizide-ungefaehrlich-unter-grenzwert` (nur P2-Verbreitungsbeleg `[UNGEPRÜFT]`; fachlich sind `bafu-naqua-grundwasser-ch` sowie Eawag/BAFU NAWA SPEZ [`pestizidcocktail-in-schweizer-fluessen`](https://www.eawag.ch/de/info/portal/aktuelles/news/pestizidcocktail-in-schweizer-fluessen/) [HTTP 200] geprüft).

**Korrigierte veraltete URLs aus P1 (`01-themen.yaml`):**
- Berkeley Earth S3 (`...amazonaws.com`, stoppt 2024-12) -> **`storage.googleapis.com/berkeley-earth-temperature-hr/global/Global_TAVG_monthly.txt`** (`2026-10`).
- Scripps CO2 (`scrippsco2.ucsd.edu/.../monthly_in_situ_co2_mlo.csv` -> 404) -> **`keelinglabsites.ucsd.edu/websitedatao2/monthly_co2_mlo.csv`** (ebenso `monthly_o2_mlo.csv`).
- NSIDC v3 & HadCRUT 5.0 -> aktuell sind **NSIDC Sea Ice Index v4.0** und **HadCRUT 5.2.0.0**.
- MeteoSchweiz alte CHTM `.txt`-Links (404) -> **`data.geo.admin.ch/ch.meteoschweiz.ogd-nbcn/...`** (STAC).
- PMOD/WRC Davos (`ftp.pmodwrc.ch` Timeout) -> **`zenodo.org/records/5773280` & `14976890`** (CC-BY-4.0) + **`nasa-lasp-tsis1-tsi`**.
- AGAGE Zenodo `15372480` -> aktualisiert auf **`21924959`** (`agage_release_20260814.zip`); GloSSAC alte URL (404) -> **`earthdata.nasa.gov/data/catalog/larc-cloud-glossac-2.24`**.

---

## 6. Übergabe-Hinweise für P6, P7, P8 und P9

1. **Für P6 (Datenpipeline / Parser / CI):**
   - **Dynamische Dateinamen:** `noaa-globaltemp-v6` (`aravg...v6.0.0.YYYYMM.asc`), `noaa-ncei-tsi-cdr-v03` (`...cYYYYMMDD.nc`), `noaa-star-msu-v5-tlt` (`S...-EYYYYYMM...txt`), `bafu-thg-inventar-ch` (`sd-web/.../Tabelle-Inventar-YYYY_DE.xlsx`), `glamos-massbalance` (`massbalance_YYYY_rYYYY.zip`), `agage`/`gfed` (Zenodo Concept-DOI) erfordern Verzeichnis-/API-Discovery statt hartcodierter Dateinamen.
   - **Spezielle Parser-Eigenheiten:** GISTEMP erste Zeile überspringen (`***` = `NaN`); UAH hat Textfußzeile; BLV PFAS nutzt `;` mit UTF-8 BOM und `<0.010`; Eurostat SDMX-TSV hat `:` und Buchstaben-Flags; GravIS kommt mit MIME `application/pgp-keys`, ist aber Klartext-ASCII.
   - **Session-/Login-Gates:** `gcb-2025-*` hat ein HTML-Lizenzcookie auf `data.icos-cp.eu`; `nasa-ceres-ebaf-ed4-2` und `nasa-glossac-v2-24` verlangen Earthdata-Token; `carbon-majors-db` Login.
2. **Für P7 (Lizenzprüfung):** Die **16 `pruefung_p7`-Datensätze** und **`faostat-crops-livestock` (`nein`)** gezielt klären — besonders wichtig für das MVP sind **`berkeley-earth-hr` (`CC-BY-NC 4.0`)**, **`silso-sunspot-v2` (`CC-BY-NC 4.0`)**, **`glamos-massbalance`** (*scientific and non-commercial use*), **`era5-climate-pulse`** (Copernicus-Klausel) und **`iap-cas-ohc-v4-2`**.
3. **Für P8 (Texte & Visualisierung):**
   - **Einheitliche Baselines (Re-Basing):** GISTEMP & BEST nutzen `1951–1980`, HadCRUT5 `1961–1990`, NOAA GlobalTemp `1971–2000`, ERA5 `1991–2020`, GravIS `2002-04–2020-03`. Alle Kurven im gemeinsamen Temperatur-Chart sauber auf **1850–1900** (bzw. einheitliche Referenz) umrechnen und die Umrechnung transparent im Tooltip/Methodenteil erklären!
   - **Fehlende Datenpunkte & Unsicherheiten:** In den Grafiken Konfidenz-/Ensemblebänder (`hadcrut-5-2-0-0`, `berkeley-earth-hr`, `pages2k-neukom-2019`, `noaa-ncei-ohc`, `gfz-gravis-ice-sheets`, `wgms-fog-2026`) immer zeichnen und die GravIS-Lücke `2017–2018` sowie vorläufige Werte (`PRELIMINARY` bei ERA5) explizit markieren.
4. **Für P9 (Aktualitäts-Check):** Für jeden Datensatz ist unter `aktualisierung.stand_erkennen` definiert, wie der Automat den jüngsten Datenpunkt plus `HTTP Last-Modified` ausliest.

---

## 7. Fragen an den Projektinhaber

1. **Zugangsdaten / Tokens in GitHub Actions (`F-P3-01`):** Sollen für `nasa-ceres-ebaf-ed4-2` / `nasa-glossac-v2-24` (kostenloser NASA-Earthdata-Account) und `carbon-majors-db` (InfluenceMap-Login) API-Tokens als GitHub Secrets hinterlegt werden, oder verzichten wir automatisiert auf diese Dateien und verweisen auf `noaa-ncei-ohc` / `bfs-bafu-thg-fussabdruck-ch`?
2. **ICOS-Lizenzcookie bei Global Carbon Budget 2025 (`F-P3-02`):** Da `gcb-2025` nur einmal jährlich im November erscheint, genügt ein dokumentiertes manuelles Akzeptieren / jährliches Einchecken der CC-BY-4.0-Excel-Datei im Repo statt komplexem Cookie-Handshake im CI-Skript?
3. **Maximale Rohdateigröße im öffentlichen Repository (`F-P3-03`):** Bei erlaubter Lizenz (`CC-BY-4.0`) sind `wgms-fog-2026` (39,1 MB), `ceds-v2025-emissions` (62,7 MB), `gfed5-1-fire-emissions` (304 MB–1,74 GB) und `nasa-gistemp-v4-ensemble` (12,46 GB) für Git-Repos unpraktisch groß. Einverstanden mit der Regel: *Rohdateien > 10 MB werden in CI geladen, gefiltert/aggregiert und nur als kompakte abgeleitete CSV/JSON (plus SHA-256 & Upstream-Link) ins Repository eingecheckt*?
4. **Schweizer Behörden-Daten ohne Bulk-CSV (`F-P3-04`):** Für `ElCom SAIDI` (Stromausfallstatistik), `FWS / BFE Wärmepumpen-Statistik`, `Fraunhofer ISE WPsmart im Bestand`, `BAFU/Empa Kunststoffe-PDFs`, `BAG Hitzetote-PDF` und `BAFU NABEL` existieren aktuell nur PDF-Berichte oder interaktive Webportale ohne stabile Bulk-CSV-URL. Sollen daraus die offiziellen Tabellenwerte als dokumentierte, quellenverlinkte Projekt-CSVs gepflegt werden (`P6`/`Redaktion`)?
