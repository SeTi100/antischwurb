---
projekt: antischwurb
rolle: P7 (Rechts- und Lizenzrecherche)
dokument: research/07-recht.md
stand: 2026-11-28
bezug:
  - research/00-entscheidungen.md (E-005, E-009, E-010, E-011)
  - research/03-datenquellen.md
  - research/03-datenquellen.yaml
---

# Rechtliche Rahmenbedingungen & Datenlizenzen (`07-recht.md`)

> **Wichtiger Hinweis (keine Rechtsberatung):** Dieses Dokument fasst rechtliche Rahmenbedingungen und Lizenztexte nach bestem Wissen auf Basis öffentlich zugänglicher Gesetzestexte, Behördenhinweise und Lizenzdokumente (Stand: `2026-11-28`) zusammen. **Es ersetzt ausdrücklich keine Rechtsberatung durch eine zugelassene Rechtsanwältin oder einen Rechtsanwalt.** Punkte, die im Zweifelsfall nur eine Fachperson verbindlich beurteilen kann, sind im Text mit **`[FACHPERSON]`** markiert und in Kapitel 6 gesammelt.

---

## 1. Lizenzen der Datensätze aus P3 (Einzelprüfung gemäß `E-010`)

**Vertrauensstufe:** `HOCH` (für Standardlizenzen wie US Public Domain, CC0, CC-BY-4.0, UK OGL v3.0, MIT, Copernicus Licence, CH OGD `terms_open`/`terms_by`) \| `MITTEL` (für akademische Datensätze ohne explizite SPDX-Lizenz sowie `CC-BY-NC`-Fälle im öffentlichen Repository).

### Kurze Antwort
- **62 von 78 Datensätzen** dürfen rechtlich heruntergeladen, im öffentlichen GitHub-Repository (`data/raw/`) gespeichert, verarbeitet dargestellt und weiterverbreitet werden (**`mirror_erlaubt: ja`**) – jeweils unter Einhaltung der jeweiligen Zitier- und Namensnennungspflichten. Dazu zählt nach Prüfung des offiziellen Copernicus-Lizenztexts nun auch **`era5-climate-pulse`** (Copernicus Licence rev. 12 erlaubt Vervielfältigung, Verbreitung und Bearbeitung ausdrücklich).
- **16 von 78 Datensätzen** fallen unter die **Fallback-Regel (`E-010`)** (**`mirror_erlaubt: fallback`**): keine Rohdaten im öffentlichen GitHub-Repository, sondern ausschließlich Abruf-Skript, direkter Quellenlink (inkl. Metadaten/SHA-256) und rechtlich zulässige abgeleitete Kennzahlen/Faktenwerte. Dies betrifft insbesondere:
  1. **NonCommercial- (`NC`) und ShareAlike-Lizenzen (`NC-SA` / `NC-ND`):** `berkeley-earth-hr`, `silso-sunspot-v2`, `faostat-crops-livestock`, `glamos-massbalance`, `bafu-empa-kunststoffe-ch`. Zwar ist das Projekt selbst privat und nicht-kommerziell; ein Rohdaten-Mirror in einem öffentlich unter CC-BY/MIT stehenden Repository würde jedoch Dritten suggerieren, die Daten seien frei kommerziell nutzbar, und bei `CC-BY-NC-SA` (`faostat-crops-livestock`) zusätzlich eine ShareAlike-Infektion riskieren.
  2. **Fehlende explizite Weiterverbreitungslizenz (akademische/Behörden-Quellen):** `uah-msu-v6-1-tlt`, `oulu-cosmic-rays-phi`, `iap-cas-ohc-v4-2`, `piomas-sea-ice-volume`, `hot-aloha-surface-co2`, `climdex-hadex3-ghcndex`. Ohne ausdrückliche Lizenz ist das Spiegeln der Rohdateien rechtlich unsicher.
  3. **Schweizer Bundesstellen ohne explizite OGD-Kennzeichnung:** `bafu-thg-inventar-ch`, `bag-hitzemonitoring-ch` (unterliegen pauschal dem Copyright-Vorbehalt auf `admin.ch/de/rechtliches`) sowie `blv-pfas-milk-ch` (trotz `/ogd/`-Pfad im CKAN-Feld `rights=None`; Art. 10 Abs. 4 EMBAG sieht zwar freie Weiterverwendung von Bundes-OGD vor, bis zur Klärung greift vorsorglich der Fallback).
  4. **Login-/Vertrags-/Verlags-Schranken:** `carbon-majors-db` (Login-Bedingungen) und `literatur-konsens-strahlungsphysik` (enthält Verlagsartikel von Science/Wiley hinter Paywall).

### Quellen
- Copernicus Climate Data Store: *Licence to Use Copernicus Products (rev. 12)*, Ziff. 4.1–4.2 & 5.1.3 (`https://cds.climate.copernicus.eu/licences/licence-to-use-copernicus-products`, Abruf `2026-11-28`).
- Creative Commons: *Attribution-NonCommercial 4.0 International (CC BY-NC 4.0)* (`https://creativecommons.org/licenses/by-nc/4.0/deed.en`, Abruf `2026-11-28`) und *Compatible Licenses* (`https://creativecommons.org/compatible-licenses/`, Abruf `2026-11-28`).
- Schweizerische Eidgenossenschaft: *Bundesgesetz über den Einsatz elektronischer Mittel zur Erfüllung von Behördenaufgaben (EMBAG)*, SR 172.019, Art. 10 (Open Government Data) (`https://www.fedlex.admin.ch/eli/cc/2023/682/de`, Abruf `2026-11-28`).
- Schweizerische Eidgenossenschaft: *Rechtliches – Der Bundesrat (Copyright-Vorbehalt admin.ch)* (`https://www.admin.ch/de/rechtliches`, Abruf `2026-11-28`).

### Empfehlung & Restrisiko
- **Empfehlung:** Rohdaten in `data/raw/` ausschließlich für die **62 `ja`-Datensätze** ablegen (bei Dateien > 10 MB gemäß P3-Hinweis `F-P3-03` aus technischen Gründen nur gefilterte/aggregierte Auszüge einchecken). Für alle **16 `Fallback`-Datensätze** strikt nur Abruf-Skript, Link, Metadaten/Prüfsumme und daraus abgeleitete Fakten-/Grafikwerte speichern. Auf jeder Quellenseite die exakte Upstream-Lizenz, den Urheber, den DOI/Link und – bei Bearbeitung – einen Änderungsvermerk ausweisen.
- **Restrisiko:** Bei `CC-BY-NC`- und „scientific and non-commercial use“-Datensätzen (`berkeley-earth-hr`, `silso-sunspot-v2`, `glamos-massbalance`) ist die Abgrenzung „nicht-kommerziell“ weltweit nicht einheitlich geregelt; solange die Seite strikt werbe-, spenden- und bezahlfrei bleibt, ist die Nutzung der abgeleiteten Grafikwerte sehr risikoarm. Sollten später Spendenbuttons, Sponsoring oder App-Store-Gebühren hinzukommen, müsste dies neu geprüft werden **`[FACHPERSON]`**. Bei `blv-pfas-milk-ch` und `glamos-massbalance` empfiehlt sich eine kurze E-Mail-Rückfrage an die Institution.

### Vollständige Lizenztabelle (alle 78 Datensätze aus P3)

| # | Datensatz-ID (P3) | Lizenz (gemäß P3 / Prüfung) | Zitier- & Nutzungspflichten | Rohdaten-Mirror in `data/raw/` |
|---|---|---|---|---|
| 1 | `nasa-gistemp-v4` | US Public Domain (NASA Open Data) | Quellenangabe NASA GISS + Lenssen et al. (2019), DOI `10.1029/2018JD029522` | **ja** |
| 2 | `nasa-gistemp-v4-ensemble` | CC-BY-4.0 | Namensnennung Lenssen et al. (2024), DOI `10.5281/zenodo.13343335`, Lizenzlink, Änderungsvermerk | **ja** *(technisch zu groß: 12,46 GB – nur Auszüge)* |
| 3 | `hadcrut-5-2-0-0` | UK Open Government Licence v3.0 (OGL v3.0) | Quellenangabe Met Office Hadley Centre / CRU, Morice et al. (2021), DOI `10.1029/2019JD032361`, OGL-v3-Hinweis | **ja** |
| 4 | `noaa-globaltemp-v6` | US Public Domain / CC0 | Quellenangabe NOAA NCEI, Huang et al. (2024), DOI `10.25921/rzxg-p717` | **ja** |
| 5 | `berkeley-earth-hr` | CC-BY-NC 4.0 | Namensnennung Berkeley Earth, Rohde & Hausfather (2020), DOI `10.5194/essd-12-3469-2020`; **nur nicht-kommerziell** | **Fallback** *(NC-Klausel: kein Mirror in offenem Repo; Grafik mit NC-Hinweis)* |
| 6 | `era5-climate-pulse` | Copernicus Licence (rev. 12) | Pflichttext: *„Contains modified Copernicus Climate Change Service information [Jahr]. Neither the European Commission nor ECMWF is responsible…“* | **ja** *(Copernicus Licence Ziff. 4.2 erlaubt Redistribution)* |
| 7 | `noaa-star-msu-v5-tlt` | US Public Domain (NOAA CDR) | Quellenangabe NOAA NESDIS STAR, Zou et al. (2023), DOI `10.7289/V5057D0D` | **ja** |
| 8 | `uah-msu-v6-1-tlt` | Keine formelle Open-Data-Lizenz | Zitat Spencer, Christy & Braswell (2017/2025), DOI `10.1007/s13143-017-0010-y` | **Fallback** *(fehlende Weiterverbreitungslizenz)* |
| 9 | `noaa-ghcnm-v4-qcu-qcf` | US Public Domain | Quellenangabe NOAA NCEI, Menne et al. (2018), DOI `10.1175/JCLI-D-18-0094.1` | **ja** |
| 10 | `noaa-uscrn-monthly` | US Public Domain | Quellenangabe NOAA NCEI, Diamond et al. (2013), DOI `10.1175/BAMS-D-12-00170.1` | **ja** |
| 11 | `meteoschweiz-ogd-nbcn` | CH OGD / CC-BY-4.0 | Quellenangabe „Quelle: MeteoSchweiz“ (gemäß CH OGD `terms_by`) | **ja** |
| 12 | `glamos-massbalance` | Scientific and non-commercial use only | Zitat GLAMOS (2026), DOI `10.18750/massbalance.2026.r2026`; **nur wissenschaftlich/nicht-kommerziell** | **Fallback** *(restriktive NC-/Forschungsklausel; Rückfrage empfohlen)* |
| 13 | `dwd-regional-averages-de` | DWD Open Data (GeoNutzV) | Quellenvermerk „Deutscher Wetterdienst (DWD)“, Änderungsvermerk bei Bearbeitung | **ja** |
| 14 | `geosphere-histalp-at` | CC-BY-4.0 | Namensnennung GeoSphere Austria, Auer et al. (2007), DOI `10.1002/joc.1377`, Lizenzlink | **ja** |
| 15 | `geosphere-spartacus-v3` | CC-BY-4.0 | Namensnennung GeoSphere Austria, Hiebl & Frei (2016), DOI `10.1007/s00704-015-1411-4`, Lizenzlink | **ja** |
| 16 | `wgms-fog-2026` | CC-BY-4.0 | Namensnennung WGMS (2026), DOI `10.5904/wgms-fog-2026-02-10`, Lizenzlink | **ja** *(technisch groß: 39,1 MB – nur DACH-/Global-Auszug)* |
| 17 | `noaa-gml-co2-mlo` | CC0 1.0 / US Public Domain | Quellenangabe NOAA GML, Lan, Tans & Thoning (2026), DOI `10.15138/9N0H-ZH07` | **ja** |
| 18 | `noaa-gml-ghg-global` | CC0 1.0 / US Public Domain | Quellenangabe NOAA GML, Lan et al. (2026), DOI `10.15138/P86W-1391` | **ja** |
| 19 | `scripps-co2-mlo` | CC-BY-4.0 | Namensnennung Keeling et al. / Scripps Institution of Oceanography, Lizenzlink | **ja** |
| 20 | `noaa-aggi` | US Public Domain / CC0 | Quellenangabe Butler & Montzka (2026), NOAA GML, DOI `10.25925/20201016` | **ja** |
| 21 | `agage-12box-halocarbons` | CC-BY-4.0 | Namensnennung Rigby et al. (2026) / AGAGE, DOI `10.5281/zenodo.21924959`, Lizenzlink | **ja** |
| 22 | `epica-bereiter-800kyr-co2` | US Public Domain (NOAA Paleo) | Quellenangabe Bereiter et al. (2015), NOAA Study 17975, DOI `10.25921/n8y4-bp27` | **ja** |
| 23 | `epica-jouzel-800kyr-temp` | US Public Domain (NOAA Paleo) | Quellenangabe Jouzel et al. (2007), NOAA Study 6090, DOI `10.1126/science.1141038` | **ja** |
| 24 | `lr04-benthic-stack` | US Public Domain (NOAA Paleo) | Quellenangabe Lisiecki & Raymo (2005), NOAA Study 5847, DOI `10.1029/2004PA001071` | **ja** |
| 25 | `pages2k-neukom-2019` | US Public Domain (NOAA Paleo) | Quellenangabe PAGES 2k Consortium (2019), DOI `10.1038/s41561-019-0400-0` | **ja** |
| 26 | `kaufman-temp12k-2020` | US Public Domain (NOAA Paleo) | Quellenangabe Kaufman et al. (2020), DOI `10.1038/s41597-020-0530-7` | **ja** |
| 27 | `gcb-2025-global-budget` | CC-BY-4.0 (ICOS Click-Through) | Namensnennung Friedlingstein et al. (2025/2026), DOI `10.18160/gcp-2025`, Lizenzlink | **ja** *(nach einmaliger Akzeptanz der ICOS-Lizenz)* |
| 28 | `gcb-2025-national-fossil` | CC-BY-4.0 (ICOS Click-Through) | Namensnennung Andrew & Peters (2025), DOI `10.18160/gcp-2025`, Lizenzlink | **ja** *(nach einmaliger Akzeptanz der ICOS-Lizenz)* |
| 29 | `scripps-o2-mlo` | CC-BY-4.0 | Namensnennung Keeling & Manning (2014/2026) / Scripps, Lizenzlink | **ja** |
| 30 | `noaa-sil-d13c-mlo` | US Public Domain (NOAA GML) | Quellenangabe White et al. (2015), INSTAAR / NOAA ESRL GML | **ja** |
| 31 | `bfs-bafu-thg-fussabdruck-ch` | CH OGD (`opendata.swiss terms_by`) | Quellenangabe „Bundesamt für Statistik (BFS) / BAFU“ | **ja** |
| 32 | `bafu-thg-inventar-ch` | Bundescopyright (`admin.ch`, kein OGD-Tag) | Quellenangabe BAFU (2026); ohne OGD-Freigabe keine Rohdatei-Kopie | **Fallback** *(admin.ch Copyright-Vorbehalt; nur Faktenwerte übernehmen)* |
| 33 | `ember-yearly-electricity` | CC-BY-4.0 | Namensnennung Ember (2026), Lizenzlink, Änderungsvermerk | **ja** |
| 34 | `nasa-lasp-tsis1-tsi` | NASA Open Data / US Public Domain | Quellenangabe Richard et al. (2020/2026), LASP LISIRD, DOI `10.25810/93zt-nr31` | **ja** |
| 35 | `noaa-ncei-tsi-cdr-v03` | US Public Domain (NOAA CDR) | Quellenangabe Coddington et al. (2023/2026), NOAA NCEI, DOI `10.25921/k2ff-p712` | **ja** |
| 36 | `pmod-tsi-zenodo-composite` | CC-BY-4.0 | Namensnennung PMOD/WRC Davos, DOI `10.5281/zenodo.14976890` / `5773280`, Lizenzlink | **ja** |
| 37 | `silso-sunspot-v2` | CC-BY-NC 4.0 | Namensnennung WDC-SILSO, Royal Observatory of Belgium, DOI `10.1007/s11207-016-1014-y`; **nur nicht-kommerziell** | **Fallback** *(NC-Klausel: kein Mirror in offenem Repo; Grafik mit NC-Hinweis)* |
| 38 | `oulu-cosmic-rays-phi` | Akademisch (keine Standard-Lizenz) | Zitierpflicht Usoskin et al. (2017), DOI `10.1002/2016JA023819` | **Fallback** *(fehlende Weiterverbreitungslizenz)* |
| 39 | `noaa-ncei-ohc` | US Public Domain (NOAA NCEI) | Quellenangabe Levitus et al. (2012) / NOAA NCEI, DOI `10.1029/2012GL051106` | **ja** |
| 40 | `iap-cas-ohc-v4-2` | Akademisch (keine SPDX-Lizenz im Header) | Zitierpflicht Cheng et al. (2024), DOI `10.5194/essd-16-3517-2024` | **Fallback** *(fehlende Weiterverbreitungslizenz)* |
| 41 | `nasa-ceres-ebaf-ed4-2` | US Public Domain (NASA Earthdata) | Quellenangabe Loeb et al. (2018/2024), NASA Langley ASDC, DOI `10.5067/TERRA-AQUA-NOAA20/CERES/EBAF-TOA_L3B004.2` | **ja** *(rechtlich erlaubt; technisch Earthdata-Token nötig)* |
| 42 | `nsidc-sea-ice-index-v4` | NASA/NOAA NSIDC Open Data / PD | Quellenangabe Fetterer et al. (2017/2025), NSIDC, DOI `10.7265/N5K072F8` | **ja** |
| 43 | `eumetsat-osisaf-sea-ice-v3` | CC-BY-4.0 | Namensnennung Lavergne et al. / EUMETSAT OSI SAF, DOI `10.15770/EUM_SAF_OSI_0026`, Lizenzlink | **ja** |
| 44 | `piomas-sea-ice-volume` | Akademisch (keine SPDX-Lizenz) | Zitat Schweiger et al. (2011), DOI `10.1029/2011JC007084` | **Fallback** *(fehlende Weiterverbreitungslizenz)* |
| 45 | `imbie-ice-sheets` | CC-BY-4.0 / UK OGL | Namensnennung Otosaka et al. (2023) / IMBIE, DOI `10.5285/77b64c55-7166-4a06-9def-2e400398e452`, Lizenzlink | **ja** |
| 46 | `gfz-gravis-ice-sheets` | CC-BY-4.0 | Namensnennung Sasgen / GFZ COST-G GravIS (2026), DOI `10.5880/COST-G.GRAVIS_02_L3_ICE`, Lizenzlink | **ja** |
| 47 | `nasa-ozone-watch` | NASA Open Data / US Public Domain | Quellenangabe NASA Ozone Watch Team / NASA GSFC | **ja** |
| 48 | `noaa-hats-cfc` | US Public Domain (NOAA GML) | Quellenangabe Montzka / Dutton et al. (2026), NOAA GML | **ja** |
| 49 | `noaa-odgi` | US Public Domain (NOAA GML) | Quellenangabe Montzka et al. (2024), NOAA GML | **ja** |
| 50 | `hausfather-oldmodels-2020` | MIT License | Copyright- und MIT-Lizenzhinweis beibehalten; Zitat Hausfather et al. (2020), DOI `10.1029/2019GL085378` | **ja** |
| 51 | `noaa-star-slr` | US Public Domain (NOAA) | Quellenangabe Leuliette / NOAA Laboratory for Satellite Altimetry | **ja** |
| 52 | `psmsl-rlr-monthly` | CC-BY-4.0 | Namensnennung Holgate et al. (2013) / PSMSL, DOI `10.2112/JCOASTRES-D-12-00175.1`, Lizenzlink | **ja** *(technisch 18,97 MB – nur gefilterte Reihen)* |
| 53 | `hot-aloha-surface-co2` | Akademisch / NSF (keine CC-Lizenz) | Zitat Dore et al. (2009/2026), DOI `10.1073/pnas.0906044106` | **Fallback** *(fehlende Weiterverbreitungslizenz)* |
| 54 | `socat-v2026` | CC-BY-4.0 / Fair Data Use (SOCAT) | Namensnennung Bakker et al. (2016/2026) / SOCATv2026, DOI `10.25921/8dba-fr90`, Lizenzlink | **ja** *(technisch mehrere GB – nur aggregiertes Gitter/Auszug)* |
| 55 | `gfed5-1-fire-emissions` | CC-BY-4.0 | Namensnennung van der Werf et al. (2025/2026), DOI `10.5281/zenodo.16794692`, Lizenzlink | **ja** *(technisch 304 MB–1,74 GB – nur aggregierte CSV)* |
| 56 | `ceds-v2025-emissions` | CC-BY-4.0 | Namensnennung Hoesly / O'Rourke et al. (2025), DOI `10.5281/zenodo.15059443`, Lizenzlink | **ja** *(technisch 62,7 MB – nur gefilterte Emissionen)* |
| 57 | `faostat-crops-livestock` | CC-BY-NC-SA 3.0 IGO | Namensnennung FAO (2025/2026); **Non-Commercial + ShareAlike** | **Fallback** *(ShareAlike- & NC-Falle: strikt kein Rohdaten-Mirror)* |
| 58 | `bfe-ogd35-elektrizitaet-monat` | CH OGD (`opendata.swiss terms_by`) | Quellenangabe „Bundesamt für Energie (BFE)“ | **ja** |
| 59 | `bfe-ogd32-ogd123-erneuerbare-ch` | CH OGD (`opendata.swiss terms_by`) | Quellenangabe „Bundesamt für Energie (BFE)“ | **ja** |
| 60 | `energy-charts-ch-api` | CC-BY-4.0 | Namensnennung Burger / Fraunhofer ISE Energy-Charts (ENTSO-E), Lizenzlink | **ja** |
| 61 | `psi-vehicle-lca-ch` | CC-BY-4.0 | Namensnennung Sacchi et al. / PSI (2023), DOI `10.5281/zenodo.7788737`, Lizenzlink | **ja** |
| 62 | `bfs-df-ivs-tech-ch` | CH OGD (`terms_by`) | Quellenangabe „Bundesamt für Statistik (BFS)“ | **ja** |
| 63 | `basel-ogd-100519-waermepumpen` | CC-BY-4.0 | Namensnennung Statistisches Amt Basel-Stadt (OGD 100519), Lizenzlink | **ja** |
| 64 | `eurostat-sdg-13-40` | Eurostat Reuse Policy (CC-BY-4.0-kompatibel) | Quellenangabe „Eurostat / EEA (sdg_13_40)“ | **ja** |
| 65 | `carbon-majors-db` | Login-Nutzungsbedingungen (InfluenceMap) | Zitat InfluenceMap / Heede (2014), DOI `10.1007/s10584-013-0986-y`; AGB-Bindung | **Fallback** *(Login-Schranke & unklare Weiterverbreitungsrechte)* |
| 66 | `eurostat-sdg-11-52` | Eurostat Reuse Policy (CC-BY-4.0-kompatibel) | Quellenangabe „Eurostat / EEA (sdg_11_52)“ | **ja** |
| 67 | `basel-ogd-100081-pm25` | CC-BY-4.0 | Namensnennung Amt für Umwelt und Energie Basel-Stadt (OGD 100081), Lizenzlink | **ja** |
| 68 | `oecd-plastics-outlook-sdmx` | CC-BY-4.0 (OECD Open Data) | Namensnennung OECD (2022/2024), Lizenzlink | **ja** |
| 69 | `meijer-2021-river-plastics` | CC-BY-4.0 | Namensnennung Meijer et al. (2021), DOI `10.1126/sciadv.aaz5803`, Lizenzlink | **ja** |
| 70 | `bafu-empa-kunststoffe-ch` | CC-BY-NC-ND 4.0 (Kawecki 2019) / Bund-PDFs | Zitat Kawecki & Nowack (2019), DOI `10.1021/acs.est.9b02900`, Mennekes (2024), BAFU; **keine Bearbeitung (`ND`)** | **Fallback** *(ND/NC & PDF-Copyright: nur Faktenwerte zitieren, keine PDFs spiegeln)* |
| 71 | `blv-pfas-milk-ch` | BLV OGD (CKAN `rights=None`) | Quellenangabe BLV (2024/2025); OGD-Status formal unmarkiert | **Fallback** *(vorsorglich bis BLV Lizenzfeld ergänzt oder bestätigt)* |
| 72 | `bafu-naqua-grundwasser-ch` | CH OGD (`opendata.swiss terms_open`) | Quellenangabe BAFU NAQUA / Hydroweb | **ja** |
| 73 | `hallmann-2017-insekten` | CC-BY-4.0 (PLOS ONE) | Namensnennung Hallmann et al. (2017), DOI `10.1371/journal.pone.0185809`, Lizenzlink | **ja** |
| 74 | `climdex-hadex3-ghcndex` | OGL / Akademisch (CEDA-Portal) | Zitat Dunn et al. (2020), DOI `10.1029/2019JD032263` / Donat et al. (2013) | **Fallback** *(Portal-Registrierung / uneinheitliche Lizenz)* |
| 75 | `bag-hitzemonitoring-ch` | Bund-PDFs (`admin.ch`) + Ballester (CC-BY-4.0) | Zitat BAG/BAFU/Swiss TPH (2026) & Ballester et al. (2023), DOI `10.1038/s41591-023-02419-z` | **Fallback** *(BAG-PDFs nicht spiegeln; nur Faktenwerte + CC-BY-Daten)* |
| 76 | `copernicus-effis-jones2022` | CC-BY-4.0 (EC JRC / Jones et al. 2022) | Namensnennung Jones et al. (2022), DOI `10.1029/2020RG000726`, EC JRC EFFIS, Lizenzlink | **ja** |
| 77 | `nasa-glossac-v2-24` | NASA Open Data / US Public Domain | Quellenangabe Kovilakam et al. (2020/2026), DOI `10.5067/GLOSSAC-L3-V2.24` | **ja** *(rechtlich erlaubt; technisch Earthdata-Token nötig)* |
| 78 | `literatur-konsens-strahlungsphysik` | Mix: CC-BY (Lynas/Cook) & Science/Wiley | Zitat Cook (2016), Lynas (2021), Lacis (2010), Zhong & Haigh (2013) mit DOIs | **Fallback** *(Verlags-Paywall bei Lacis/Zhong: nur Fakten/Zitate, keine PDFs)* |

---

## 2. Abbildungen, Fotos und Zitate aus Fachartikeln (URG & DE/EU)

**Vertrauensstufe:** `HOCH`

### Kurze Antwort
- **Reine Messwerte, Fakten und wissenschaftliche Erkenntnisse** sind weder nach Schweizer Urheberrecht (URG) noch nach deutschem Recht (UrhG) urheberrechtlich geschützt – geschützt ist nur die individuelle schöpferische Ausdrucksform (Textformulierung, Grafikdesign, Foto). Das eigenständige Neuzeichnen von Zeitreihen aus Primärdaten (mit ECharts) verletzt daher keine fremden Bildrechte.
- **Textzitate und Abbildungen aus Fachartikeln** sind in der Schweiz durch **Art. 25 URG** und in Deutschland durch **§ 51 UrhG** gedeckt, **sofern** ein echter **Zitatzweck (Belegfunktion)** vorliegt: Das Zitat muss zur Erläuterung, als Hinweis oder zur kritischen Auseinandersetzung mit dem eigenen Text dienen, im Umfang verhältnismäßig sein, unverändert bleiben und klar als Zitat mit Quelle und Urheber gekennzeichnet werden.
- **Fotos** (z. B. Gletscherfotos, Extremwetter-Bilder) als bloße Illustration („Schmuckzitat“) sind **nicht** vom Zitatrecht gedeckt. Hierfür dürfen ausschließlich eigene Fotos oder nachweislich frei lizenzierte Bilder (CC0, CC-BY, z. B. Wikimedia Commons mit vollständiger Lizenzangabe) verwendet werden.

### Quellen
- Schweizerisches Urheberrechtsgesetz (URG, SR 231.1), Art. 25 (Zitate), erläutert via Open Access Network Schweiz (`https://open-access.network/informieren/rechtsfragen/rechtsfragen-in-der-schweiz`, Abruf `2026-11-28`).
- Deutsches Urheberrechtsgesetz (UrhG), § 51 (Zitate) (`https://www.gesetze-im-internet.de/urhg/__51.html`, Abruf `2026-11-28`) sowie Praxisleitfaden zu §§ 51, 62, 63 UrhG (`https://www.anwalt.de/rechtstipps/zitatfreiheit-nach-51-urhg-zulaessige-zitate-risiken-und-beispiele-280361.html`, Abruf `2026-11-28`).

### Empfehlung & Restrisiko
- **Empfehlung:** Grafiken grundsätzlich **selbst aus den Primärdaten rendern** (kein Copy-Paste von Verlags-Charts aus Paywall-Artikeln). Kurze Textzitate aus Fachartikeln sparsam und nur mit klarer Belegfunktion einsetzen; eigene Zusammenfassungen in einfachen Worten (Paraphrasieren) sind urheberrechtlich frei. Auf dekorative Fremdfotos im MVP komplett verzichten.
- **Restrisiko:** Gering bei konsequenter Eigenerstellung von Grafiken. Abmahnrisiko (insbesondere in Deutschland) besteht vor allem bei unlizenzierten Fotos oder großflächig übernommenen Verlagsgrafiken ohne Zitatzweck.

---

## 3. Impressumspflicht, Datenschutz & Hosting (CH vs. DACH / EU-DSGVO)

**Vertrauensstufe:** `HOCH` (für Schweizer DSG, Swiss-US DPF, Cloudflare/GitHub DPF-Status) \| `MITTEL` (für die Reichweite deutscher Impressumsnormen wie § 18 MStV auf einen privaten Schweizer Betreiber – hier **`[FACHPERSON]`**).

### Kurze Antwort

**A. Impressumspflicht (`CH`, `DE`, `AT`)**
- **Schweiz (`CH`):** Die Impressumspflicht aus **Art. 3 Abs. 1 lit. s UWG** gilt für Personen, die Waren, Werke oder Leistungen im *elektronischen Geschäftsverkehr* anbieten. Eine rein private, nicht-kommerzielle Informationsseite ohne Werbung, Shop oder Dienstleistungsangebot unterliegt in der Schweiz keiner strengen UWG-Impressumspflicht.
- **Deutschland (`DE`) / Österreich (`AT`):** Weil sich die Seite über die DACH-Umschaltung (`E-009`) gezielt auch an Personen in DE und AT richtet, berührt sie faktisch den dortigen Medienraum. In Deutschland verlangt **§ 18 Abs. 1 MStV** bereits für nicht ausschließlich persönlich/familiäre Angebote Name und Anschrift; bei redaktionell-meinungsbildenden Inhalten verlangt **§ 18 Abs. 2 MStV** zusätzlich einen inhaltlich Verantwortlichen (natürliche Person mit Wohnsitz im Inland). Ob und wie weit deutsche Aufsichtsbehörden dies gegenüber einer privaten Schweizer Person durchsetzen, ist rechtlich umstritten **`[FACHPERSON]`**.

**B. Datenschutz (`CH-DSG` & `EU-DSGVO`)**
- **Schweizer DSG:** Die Ausnahme für den „ausschliesslich persönlichen Gebrauch“ (**Art. 2 Abs. 2 lit. a DSG**) greift bei einer **öffentlichen** Webseite **nicht**. Da beim Seitenaufruf technisch unvermeidbar IP-Adressen in Server-/CDN-Logs verarbeitet werden, greift die **Informationspflicht nach Art. 19 DSG**: Es ist eine gut auffindbare **Datenschutzerklärung** erforderlich (Verantwortlicher/Kontakt, Zweck der technischen Bereitstellung, Empfänger wie Cloudflare/GitHub, Auslandtransfer USA).
- **EU-DSGVO (Marktortprinzip):** Nach **Art. 3 Abs. 2 lit. a DSGVO** gilt die DSGVO auch für Verantwortliche außerhalb der EU, wenn sie Personen in der EU *kostenlose* Dienste offensichtlich gezielt anbieten (Indiz: DACH-Umschaltung mit DE/AT-Daten). Ein EU-Vertreter (**Art. 27 DSGVO**) dürfte gemäß der Ausnahme in **Art. 27 Abs. 2 lit. a DSGVO** entbehrlich sein, weil lediglich gelegentlich/technisch unvermeidbare IP-Logdaten ohne besondere Kategorien (Art. 9/10) und mit geringem Risiko verarbeitet werden – eine verbindliche Bestätigung erfordert jedoch eine **`[FACHPERSON]`**.

**C. Hosting: Cloudflare Pages (`E-011`) vs. GitHub Pages**
- **Angemessenheitsbeschluss USA:** Sowohl die EU (EU-US DPF) als auch der Schweizer Bundesrat (**Swiss-U.S. Data Privacy Framework**, in Kraft seit `15.09.2024`) erkennen zertifizierte US-Unternehmen als Länder/Empfänger mit angemessenem Datenschutzniveau an.
- **Cloudflare Pages (`E-011`):** `Cloudflare, Inc.` ist aktiv unter dem **EU-U.S. DPF** und **Swiss-U.S. DPF** zertifiziert (geprüft auf `dataprivacyframework.gov`, gültig bis `15.09.2027`). Cloudflare stellt ein **Customer Data Processing Addendum (DPA)** inklusive EU-Standardvertragsklauseln bereit. Als Reverse-Proxy/CDN verarbeitet Cloudflare technisch bedingt Besucher-IP-Adressen für Auslieferung und DDoS-Schutz. **Wichtig:** Cloudflare Web Analytics / RUM und optionale Performance-Cookies müssen deaktiviert bleiben; Schriften, ECharts und Assets müssen **lokal** über die eigene Domain ausgeliefert werden (keine externen CDNs, kein Google Fonts, keine YouTube-Embeds).
- **GitHub Pages (Vergleich):** `GitHub, Inc.` ist ebenfalls aktiv unter dem **EU-U.S. DPF** und **Swiss-U.S. DPF** zertifiziert (gültig bis `03.08.2027`) und speichert ebenfalls technische IP-Logs zur Sicherheit. Allerdings richtet sich GitHubs formelles Data Protection Agreement (DPA) primär an kostenpflichtige Enterprise-/Teams-Konten, nicht an kostenlose Privatkonten. **Ergebnis:** **Cloudflare Pages** ist mit aktiviertem/akzeptiertem DPA und abgeschalteten Analytics datenschutzrechtlich sauberer aufstellbar als ein kostenloses GitHub-Pages-Konto.

### Quellen
- Schweizerisches UWG (SR 241), Art. 3 Abs. 1 lit. s (`https://www.fedlex.admin.ch/eli/cc/1988/223_223_223/de`, Abruf `2026-11-28`).
- Schweizerisches DSG (SR 235.1), Art. 2 Abs. 2 lit. a & Art. 19 (`https://www.fedlex.admin.ch/eli/cc/2022/491/de`, Abruf `2026-11-28`; Kommentar Art. 19: `https://onlinekommentar.ch/de/kommentare/dsg19`).
- Bundesrat / EDÖB: *Swiss-U.S. Data Privacy Framework* (`https://www.admin.ch/de/nsb?id=102054`, `https://www.edoeb.admin.ch/de/20240815-swiss-us-dpf`, Abruf `2026-11-28`).
- EU-DSGVO: Art. 3 (`https://dsgvo-gesetz.de/art-3-dsgvo/`, Abruf `2026-11-28`); Art. 3 & Art. 27 Praxisanalysen (`https://www.dr-datenschutz.de/wann-gilt-die-dsgvo-fuer-unternehmen-ausserhalb-der-eu/`, `https://www.dr-datenschutz.de/eu-grundverordnung-datenschutz-vertreter-fuer-unternehmen/`, Abruf `2026-11-28`).
- Deutsches Medienrecht: § 5 DDG & § 18 MStV (`https://dr-dsgvo.de/18-mstv-informationspflichten-und-auskunftsrechte/`, `https://www.it-recht-kanzlei.de/redaktionell-verantwortlicher-online-shop.html`, Abruf `2026-11-28`).
- Cloudflare: *Data Privacy Framework Eintrag* (`https://www.dataprivacyframework.gov/participant/5666`) & *Customer DPA* (`https://www.cloudflare.com/cloudflare-customer-dpa/`, Abruf `2026-11-28`).
- GitHub: *Data Privacy Framework Eintrag* (`https://www.dataprivacyframework.gov/participant/6174`) & *Privacy Statement* (`https://docs.github.com/site-policy/privacy-policies/github-privacy-statement`, Abruf `2026-11-28`).

### Empfehlung & Restrisiko
- **Empfehlung:**
  1. Bei **Cloudflare Pages (`E-011`)** bleiben, im Dashboard das **Cloudflare Customer DPA** akzeptieren/dokumentieren und **Cloudflare Web Analytics deaktivieren**.
  2. Alle Schriften, Skripte und Grafikbibliotheken strikt **lokal** ausliefern (kein Cookie-Banner nötig, da 0 Tracking und 0 Drittanbieter-Requests).
  3. Eine klare, kurze **Datenschutzerklärung** nach Art. 19 DSG / Art. 13 DSGVO publizieren (mit Hinweis auf Cloudflare als Auftragsbearbeiter und Swiss-US/EU-US DPF).
  4. Eine Seite **„Kontakt / Impressum“** mit Name, Ort/Land (`CH`) und funktionierender Kontakt-E-Mail anlegen. Falls die private Wohnadresse nicht veröffentlicht werden soll (Schutz vor Doxxing/Belästigung), mit einer **`[FACHPERSON]`** klären, ob eine ladungsfähige c/o- oder Postfach-/Treuhandadresse ausreicht.
- **Restrisiko:** Gering in der Schweiz; theoretisches Abmahn-/Ordnungswidrigkeitenrisiko in Deutschland bei fehlender Postanschrift oder fehlendem Verantwortlichen nach § 18 MStV, falls das Angebot als journalistisch-redaktionell eingestuft wird.

---

## 4. Behauptungen bestimmter Personen oder Organisationen zitieren & widerlegen

**Vertrauensstufe:** `HOCH`

### Kurze Antwort
- **Zulässig:** Sachliche, durch belegbare Fakten gestützte Kritik an öffentlich geäußerten Aussagen von Personen des öffentlichen Lebens, Parteien oder Organisationen ist grundsätzlich von der Meinungs- und Informationsfreiheit (**Art. 16 BV** Schweiz) gedeckt – vorausgesetzt, die Aussage wird korrekt und unverfälscht wiedergegeben.
- **Risikogrenzen (CH & DE):**
  - **Üble Nachrede / Verleumdung / Beschimpfung:** In der Schweiz **Art. 173 StGB** (ehrenrührige Tatsachenbehauptungen ohne Wahrheitsbeweis), **Art. 174 StGB** (wider besseres Wissen) und **Art. 177 StGB** (Beschimpfung); in Deutschland entsprechend **§§ 185–188 StGB**.
  - **Persönlichkeitsrecht & Kreditschädigung:** In der Schweiz zivilrechtlicher Persönlichkeitsschutz (**Art. 28 ZGB**) und Lauterkeitsrecht bei Herabsetzung im Wettbewerb; in Deutschland **§ 824 BGB** (Kreditgefährdung durch unwahre Tatsachenbehauptungen über Unternehmen/Organisationen).
  - Schon das bloße Zuschreiben von Motiven („lügt bewusst“, „bezahlte Propaganda“, „Schwurbler“) überschreitet schnell die Grenze zur angreifbaren Tatsachenbehauptung oder Schmähkritik und kann zu teuren Unterlassungs- oder Gegendarstellungsforderungen führen.
- **Ohne Namen sicherer?** **Ja, eindeutig.** Wer verbreitete Behauptungen anonymisiert bzw. thematisch formuliert (*„Häufige Behauptung: Die Sonne verursacht die aktuelle Erwärmung“*), greift keine konkreten Persönlichkeits- oder Unternehmensrechte an und reduziert das Prozess- und SLAPP-Risiko praktisch auf null.

### Quellen
- Schweizerische Bundesverfassung (BV, SR 101), Art. 16 (`https://www.fedlex.admin.ch/eli/cc/1999/404/de`, Abruf `2026-11-28`).
- Schweizerisches Strafgesetzbuch (StGB, SR 311.0), Art. 173–177 (`https://www.fedlex.admin.ch/eli/cc/54/757_781_799/de`; Erläuterung: `https://www.teichmann-law.ch/blog/2022/Ueble-Nachrede.html`, Abruf `2026-11-28`).
- Schweizerisches Zivilgesetzbuch (ZGB, SR 210), Art. 28 (`https://www.fedlex.admin.ch/eli/cc/24/233_245_233/de`, Abruf `2026-11-28`).
- Deutsches StGB § 186 (`https://www.gesetze-im-internet.de/stgb/__186.html`) & BGB § 824 (`https://www.gesetze-im-internet.de/bgb/__824.html`, Abruf `2026-11-28`).

### Empfehlung & Restrisiko
- **Empfehlung:** Behauptungen konsequent **ohne Nennung von Privatpersonen, Influencer:innen, Parteien oder Unternehmen** formulieren und widerlegen (entspricht zugleich Kernprinzip 4: sachlich, kein Spott, kein „Schwurbler“). Ausnahmen nur für das neutrale Zitieren wissenschaftlicher Publikationen oder öffentlicher Behördenberichte im fachlichen Kontext.
- **Restrisiko:** Bei konsequenter Anonymisierung der Mythen praktisch **vernachlässigbar**. Falls künftig dennoch konkrete Organisationen oder Personen namentlich kritisiert werden sollen, sollte der konkrete Text vorab juristisch geprüft werden **`[FACHPERSON]`**.

---

## 5. Lizenz für eigene Inhalte & Code (Kompatibilität & ShareAlike-Fallen)

**Vertrauensstufe:** `HOCH`

### Kurze Antwort
- **Eigene Inhalte (Texte, Erklärungen, selbst gerenderte Grafiken):** **`CC-BY-4.0`** (Creative Commons Attribution 4.0 International).
- **Quellcode (Astro-Frontend, Python-Pipeline, Build-Skripte):** **`MIT License`** (alternativ `Apache-2.0`; MIT ist maximal einfach und voll kompatibel zu Astro [MIT] und Apache ECharts [Apache-2.0] aus `E-005`).
- **Warum KEIN `CC-BY-SA`?** Eine ShareAlike-Lizenz (`CC-BY-SA 4.0`) verpflichtet Nachnutzer:innen, Bearbeitungen wieder unter `CC-BY-SA` zu stellen, und ist mit vielen anderen Lizenzen (insbesondere `CC-BY-NC`, `CC-BY-ND` oder proprietären Unterrichtsmaterialien) **inkompatibel**. Mit **`CC-BY-4.0`** bleiben unsere Texte und Grafiken maximal nachnutzbar (z. B. für Schulen, Medien, Wikipedia-Referenzen) und kollidieren nicht mit den `CC-BY-4.0`-, `CC0`- und `OGL`-Datensätzen.
- **Saubere Trennung im Repository:** Im Repository-Root sollte eine `LICENSE` (MIT für Code), eine `CONTENT-LICENSE.md` (CC-BY-4.0 für eigene Texte/Grafiken) und eine `data/raw/LICENSES.md` stehen, die klarstellt: *Fremde Primärdatensätze in `data/raw/` unterliegen weiterhin ihren jeweiligen Original-Lizenzen.* Da alle `NC`- und `SA`-Datensätze (`faostat-crops-livestock`, `berkeley-earth-hr`, `silso-sunspot-v2`, `glamos-massbalance`, `bafu-empa-kunststoffe-ch`) im **Fallback** liegen, bleibt das Repository frei von NC-/ShareAlike-Fallen! Für einzelne Grafiken, die abgeleitete Werte aus einem `CC-BY-NC`-Datensatz visualisieren, wird direkt unter der Grafik vermerkt, dass die Datengrundlage unter `CC-BY-NC 4.0` steht und von der kommerziellen Nachnutzung ausgenommen ist.

### Quellen
- Creative Commons: *Compatible Licenses* (`https://creativecommons.org/compatible-licenses/`, Abruf `2026-11-28`).
- CASRAI: *CC BY vs. CC BY-SA: Key Differences* (`https://casrai.org/compare/cc-by-vs-cc-by-sa`, Abruf `2026-11-28`).
- Projektentscheidung `E-005` (Astro MIT, Apache ECharts Apache-2.0) in `research/00-entscheidungen.md`.

### Empfehlung & Restrisiko
- **Empfehlung:** Dual-Lizenzierung **MIT (Code) + CC-BY-4.0 (eigene Inhalte)** mit explizitem Ausschluss fremder Primärdaten (diese behalten ihre Upstream-Lizenz).
- **Restrisiko:** Sehr gering, sofern die Trennung zwischen eigenem Code, eigenen Inhalten und fremden Roh-/Grafikdaten sauber dokumentiert ist.

---

## 6. Punkte, die nur eine Fachperson verbindlich beantworten kann (`[FACHPERSON]`)

1. **Anonymität / Postadresse im Impressum (`CH` vs. `DE` § 18 MStV):** Ob eine rein private Schweizer Informationsseite mit DACH-Umschaltung gegenüber deutschen Behörden/Abmahnern eine vollständige Wohnadresse (oder eine c/o-/Treuhandadresse) im Impressum benötigt, oder ob Name + Ort (`CH`) + E-Mail ausreichen.
2. **EU-Vertreter nach Art. 27 DSGVO:** Verbindliche Bestätigung, dass die Ausnahme des Art. 27 Abs. 2 lit. a DSGVO bei einer öffentlichen, trackingfreien Info-Webseite mit DE/AT-Ausrichtung greift.
3. **Nutzung von `CC-BY-NC`- und „scientific and non-commercial“-Daten bei späterer Finanzierung:** Falls das Projekt künftig Spenden (z. B. Ko-fi/Patreon), Fördergelder oder eine App-Store-Präsenz erhält, bedarf die Zulässigkeit von `berkeley-earth-hr`, `silso-sunspot-v2` und `glamos-massbalance` einer anwaltlichen Prüfung (oder einer direkten schriftlichen Freigabe der Datenhalter).
4. **Namentliche Kritik an Personen/Organisationen:** Sollte das Projekt jemals vom Grundsatz „Mythen ohne Namen widerlegen“ abweichen, ist eine Einzelfallprüfung nach Art. 173 StGB / Art. 28 ZGB / § 824 BGB erforderlich.

---

## 7. Fragen an den Projektinhaber

1. **Impressums-Angaben (`F-P7-01`):** Bist du bereit, deinen Namen, Wohnort (`CH`) und eine Projekt-E-Mail-Adresse auf einer Kontakt-/Impressumsseite anzugeben, oder soll eine separate Lösung (z. B. Verein / c/o-Adresse) geprüft werden?
2. **Lizenz-Rückfragen bei Schweizer Datenhaltern (`F-P7-02`):** Sollen wir vor dem MVP-Launch eine kurze E-Mail an **GLAMOS** (`glamos-massbalance`) und das **BLV** (`blv-pfas-milk-ch`) senden, um die öffentliche Darstellung abgeleiteter Grafiken bzw. den OGD-Status schriftlich zu klären?
3. **Eigene Lizenzwahl (`F-P7-03`):** Einverstanden mit der empfohlenen Kombination **MIT** (für Code/Pipeline) und **CC-BY-4.0** (für eigene Texte und Grafiken, unter ausdrücklichem Vorbehalt der jeweiligen Primärdaten-Lizenzen)?
4. **Cloudflare DPA & Analytics (`F-P7-04`):** Bestätigung, dass beim Einrichten von Cloudflare Pages (`E-011`) das Cloudflare Customer DPA im Dashboard akzeptiert und sämtliche Cloudflare-Web-Analytics-/Tracking-Optionen deaktiviert bleiben.

---

## 8. Quellenverzeichnis (geprüft am `2026-11-28`)

1. Schweizerische Bundesverfassung (BV, SR 101), Art. 16: `https://www.fedlex.admin.ch/eli/cc/1999/404/de` (Abruf `2026-11-28`).
2. Schweizerisches Bundesgesetz gegen den unlauteren Wettbewerb (UWG, SR 241), Art. 3 Abs. 1 lit. s: `https://www.fedlex.admin.ch/eli/cc/1988/223_223_223/de` (Abruf `2026-11-28`).
3. Schweizerisches Bundesgesetz über den Datenschutz (DSG, SR 235.1), Art. 2 Abs. 2 lit. a & Art. 19: `https://www.fedlex.admin.ch/eli/cc/2022/491/de` & Onlinekommentar Art. 19 DSG `https://onlinekommentar.ch/de/kommentare/dsg19` (Abruf `2026-11-28`).
4. Schweizerisches Bundesgesetz über den Einsatz elektronischer Mittel zur Erfüllung von Behördenaufgaben (EMBAG, SR 172.019), Art. 10 (Open Government Data): `https://www.fedlex.admin.ch/eli/cc/2023/682/de` (Abruf `2026-11-28`).
5. Schweizerische Eidgenossenschaft (Der Bundesrat): *Rechtliches (Copyright-Vorbehalt admin.ch)*: `https://www.admin.ch/de/rechtliches` (Abruf `2026-11-28`).
6. Schweizerischer Bundesrat / EDÖB (2024): *Swiss-U.S. Data Privacy Framework*: `https://www.admin.ch/de/nsb?id=102054` & `https://www.edoeb.admin.ch/de/20240815-swiss-us-dpf` (Abruf `2026-11-28`).
7. Open Access Network (2026): *Rechtsfragen in der Schweiz (Art. 25 URG Zitatrecht)*: `https://open-access.network/informieren/rechtsfragen/rechtsfragen-in-der-schweiz` (Abruf `2026-11-28`).
8. Schweizerisches Strafgesetzbuch (StGB, SR 311.0), Art. 173–177: `https://www.fedlex.admin.ch/eli/cc/54/757_781_799/de` (Abruf `2026-11-28`).
9. Schweizerisches Zivilgesetzbuch (ZGB, SR 210), Art. 28: `https://www.fedlex.admin.ch/eli/cc/24/233_245_233/de` (Abruf `2026-11-28`).
10. Deutsches Urheberrechtsgesetz (UrhG), § 51: `https://www.gesetze-im-internet.de/urhg/__51.html` (Abruf `2026-11-28`).
11. Deutsches Strafgesetzbuch (StGB), § 186: `https://www.gesetze-im-internet.de/stgb/__186.html` (Abruf `2026-11-28`).
12. Deutsches Bürgerliches Gesetzbuch (BGB), § 824: `https://www.gesetze-im-internet.de/bgb/__824.html` (Abruf `2026-11-28`).
13. EU-DSGVO, Art. 3: `https://dsgvo-gesetz.de/art-3-dsgvo/` (Abruf `2026-11-28`); Marktortprinzip & Art. 27: `https://www.dr-datenschutz.de/wann-gilt-die-dsgvo-fuer-unternehmen-ausserhalb-der-eu/` & `https://www.dr-datenschutz.de/eu-grundverordnung-datenschutz-vertreter-fuer-unternehmen/` (Abruf `2026-11-28`).
14. Deutsches Medienrecht (§ 5 DDG / § 18 MStV): `https://dr-dsgvo.de/18-mstv-informationspflichten-und-auskunftsrechte/` & `https://www.it-recht-kanzlei.de/redaktionell-verantwortlicher-online-shop.html` (Abruf `2026-11-28`).
15. U.S. Department of Commerce – Data Privacy Framework Program: *Cloudflare, Inc.* (`https://www.dataprivacyframework.gov/participant/5666`) & *GitHub, Inc.* (`https://www.dataprivacyframework.gov/participant/6174`, Abruf `2026-11-28`).
16. Cloudflare: *Customer Data Processing Addendum (DPA)* (`https://www.cloudflare.com/cloudflare-customer-dpa/`, Abruf `2026-11-28`).
17. ECMWF / Copernicus Climate Data Store: *Licence to Use Copernicus Products (rev. 12)*: `https://cds.climate.copernicus.eu/licences/licence-to-use-copernicus-products` (Abruf `2026-11-28`).
18. Creative Commons: *CC BY-NC 4.0* (`https://creativecommons.org/licenses/by-nc/4.0/deed.en`) & *Compatible Licenses* (`https://creativecommons.org/compatible-licenses/`, Abruf `2026-11-28`).

---

## 9. Maschinenlesbarer Teil (YAML)

```yaml
meta:
  projekt: antischwurb
  rolle: P7
  dokument: research/07-recht.md
  stand: '2026-11-28'
  betreiberland: CH
  zielpublikum:
    - CH
    - DE
    - AT
  keine_rechtsberatung: true

projekt_lizenzen_empfehlung:
  code: MIT
  eigene_inhalte_und_grafiken: CC-BY-4.0
  fremde_rohdaten_regel: Original-Lizenz des jeweiligen Datensatzes in data/raw/LICENSES.md dokumentieren; NC-/SA-Datensaetze strikt im Fallback (kein Rohdaten-Mirror).

hosting_bewertung:
  plattform: Cloudflare Pages (E-011)
  dpf_status: aktiv (EU-U.S. DPF & Swiss-U.S. DPF bis 2027-09-15)
  avv_dpa_verfuegbar: true
  pflichtmassnahmen:
    - Cloudflare Customer DPA im Dashboard akzeptieren
    - Cloudflare Web Analytics / RUM und optionale Cookies deaktivieren
    - Schriften und Bibliotheken (ECharts) lokal hosten, keine externen CDNs/Embeds
    - Datenschutzerklaerung nach Art. 19 DSG / Art. 13 DSGVO publizieren

datensaetze_lizenzentscheidung:
  statistik:
    gesamt: 78
    mirror_ja: 62
    mirror_fallback: 16
  eintraege:
    - id: nasa-gistemp-v4
      lizenz: US Public Domain (NASA Open Data)
      mirror_erlaubt: ja
      pflichten: Quellenangabe NASA GISS + Lenssen et al. (2019), DOI 10.1029/2018JD029522
    - id: nasa-gistemp-v4-ensemble
      lizenz: CC-BY-4.0
      mirror_erlaubt: ja
      pflichten: Namensnennung Lenssen et al. (2024), DOI 10.5281/zenodo.13343335, Lizenzlink
      hinweis: Technisch zu gross (12.46 GB) - nur Auszuege ins Repo
    - id: hadcrut-5-2-0-0
      lizenz: UK Open Government Licence v3.0
      mirror_erlaubt: ja
      pflichten: Quellenangabe Met Office Hadley Centre / CRU, DOI 10.1029/2019JD032361, OGL-v3-Hinweis
    - id: noaa-globaltemp-v6
      lizenz: US Public Domain / CC0
      mirror_erlaubt: ja
      pflichten: Quellenangabe NOAA NCEI, DOI 10.25921/rzxg-p717
    - id: berkeley-earth-hr
      lizenz: CC-BY-NC 4.0
      mirror_erlaubt: fallback
      pflichten: Namensnennung Berkeley Earth, DOI 10.5194/essd-12-3469-2020, NonCommercial-Hinweis an Grafik
    - id: era5-climate-pulse
      lizenz: Copernicus Licence (rev. 12)
      mirror_erlaubt: ja
      pflichten: Pflichtvermerk "Contains modified Copernicus Climate Change Service information [Jahr]. Neither the European Commission nor ECMWF is responsible..."
    - id: noaa-star-msu-v5-tlt
      lizenz: US Public Domain (NOAA CDR)
      mirror_erlaubt: ja
      pflichten: Quellenangabe NOAA NESDIS STAR, DOI 10.7289/V5057D0D
    - id: uah-msu-v6-1-tlt
      lizenz: Keine formelle Open-Data-Lizenz
      mirror_erlaubt: fallback
      pflichten: Zitat Spencer, Christy & Braswell (2017/2025), DOI 10.1007/s13143-017-0010-y
    - id: noaa-ghcnm-v4-qcu-qcf
      lizenz: US Public Domain
      mirror_erlaubt: ja
      pflichten: Quellenangabe NOAA NCEI, DOI 10.1175/JCLI-D-18-0094.1
    - id: noaa-uscrn-monthly
      lizenz: US Public Domain
      mirror_erlaubt: ja
      pflichten: Quellenangabe NOAA NCEI, DOI 10.1175/BAMS-D-12-00170.1
    - id: meteoschweiz-ogd-nbcn
      lizenz: CH OGD / CC-BY-4.0
      mirror_erlaubt: ja
      pflichten: Quellenangabe MeteoSchweiz
    - id: glamos-massbalance
      lizenz: Scientific and non-commercial use only
      mirror_erlaubt: fallback
      pflichten: Zitat GLAMOS (2026), DOI 10.18750/massbalance.2026.r2026; Rueckfrage empfohlen
    - id: dwd-regional-averages-de
      lizenz: DWD Open Data (GeoNutzV)
      mirror_erlaubt: ja
      pflichten: Quellenvermerk Deutscher Wetterdienst (DWD) + Aenderungsvermerk
    - id: geosphere-histalp-at
      lizenz: CC-BY-4.0
      mirror_erlaubt: ja
      pflichten: Namensnennung GeoSphere Austria, DOI 10.1002/joc.1377, Lizenzlink
    - id: geosphere-spartacus-v3
      lizenz: CC-BY-4.0
      mirror_erlaubt: ja
      pflichten: Namensnennung GeoSphere Austria, DOI 10.1007/s00704-015-1411-4, Lizenzlink
    - id: wgms-fog-2026
      lizenz: CC-BY-4.0
      mirror_erlaubt: ja
      pflichten: Namensnennung WGMS (2026), DOI 10.5904/wgms-fog-2026-02-10, Lizenzlink
      hinweis: Technisch 39.1 MB - nur gefilterte Auszuege ins Repo
    - id: noaa-gml-co2-mlo
      lizenz: CC0 1.0 / US Public Domain
      mirror_erlaubt: ja
      pflichten: Quellenangabe NOAA GML, DOI 10.15138/9N0H-ZH07
    - id: noaa-gml-ghg-global
      lizenz: CC0 1.0 / US Public Domain
      mirror_erlaubt: ja
      pflichten: Quellenangabe NOAA GML, DOI 10.15138/P86W-1391
    - id: scripps-co2-mlo
      lizenz: CC-BY-4.0
      mirror_erlaubt: ja
      pflichten: Namensnennung Keeling et al. / Scripps Institution of Oceanography, Lizenzlink
    - id: noaa-aggi
      lizenz: US Public Domain / CC0
      mirror_erlaubt: ja
      pflichten: Quellenangabe Butler & Montzka (2026), NOAA GML, DOI 10.25925/20201016
    - id: agage-12box-halocarbons
      lizenz: CC-BY-4.0
      mirror_erlaubt: ja
      pflichten: Namensnennung Rigby et al. (2026) / AGAGE, DOI 10.5281/zenodo.21924959, Lizenzlink
    - id: epica-bereiter-800kyr-co2
      lizenz: US Public Domain (NOAA Paleo)
      mirror_erlaubt: ja
      pflichten: Quellenangabe Bereiter et al. (2015), DOI 10.25921/n8y4-bp27
    - id: epica-jouzel-800kyr-temp
      lizenz: US Public Domain (NOAA Paleo)
      mirror_erlaubt: ja
      pflichten: Quellenangabe Jouzel et al. (2007), DOI 10.1126/science.1141038
    - id: lr04-benthic-stack
      lizenz: US Public Domain (NOAA Paleo)
      mirror_erlaubt: ja
      pflichten: Quellenangabe Lisiecki & Raymo (2005), DOI 10.1029/2004PA001071
    - id: pages2k-neukom-2019
      lizenz: US Public Domain (NOAA Paleo)
      mirror_erlaubt: ja
      pflichten: Quellenangabe PAGES 2k Consortium (2019), DOI 10.1038/s41561-019-0400-0
    - id: kaufman-temp12k-2020
      lizenz: US Public Domain (NOAA Paleo)
      mirror_erlaubt: ja
      pflichten: Quellenangabe Kaufman et al. (2020), DOI 10.1038/s41597-020-0530-7
    - id: gcb-2025-global-budget
      lizenz: CC-BY-4.0 (ICOS Click-Through)
      mirror_erlaubt: ja
      pflichten: Namensnennung Friedlingstein et al. (2025/2026), DOI 10.18160/gcp-2025, Lizenzlink
    - id: gcb-2025-national-fossil
      lizenz: CC-BY-4.0 (ICOS Click-Through)
      mirror_erlaubt: ja
      pflichten: Namensnennung Andrew & Peters (2025), DOI 10.18160/gcp-2025, Lizenzlink
    - id: scripps-o2-mlo
      lizenz: CC-BY-4.0
      mirror_erlaubt: ja
      pflichten: Namensnennung Keeling & Manning / Scripps, Lizenzlink
    - id: noaa-sil-d13c-mlo
      lizenz: US Public Domain (NOAA GML)
      mirror_erlaubt: ja
      pflichten: Quellenangabe White et al. (2015), INSTAAR / NOAA ESRL GML
    - id: bfs-bafu-thg-fussabdruck-ch
      lizenz: CH OGD (opendata.swiss terms_by)
      mirror_erlaubt: ja
      pflichten: Quellenangabe BFS / BAFU
    - id: bafu-thg-inventar-ch
      lizenz: Bundescopyright (admin.ch, kein OGD-Tag)
      mirror_erlaubt: fallback
      pflichten: Quellenangabe BAFU (2026); keine Rohdatei spiegeln
    - id: ember-yearly-electricity
      lizenz: CC-BY-4.0
      mirror_erlaubt: ja
      pflichten: Namensnennung Ember (2026), Lizenzlink, Aenderungsvermerk
    - id: nasa-lasp-tsis1-tsi
      lizenz: NASA Open Data / US Public Domain
      mirror_erlaubt: ja
      pflichten: Quellenangabe Richard et al. (2020/2026), DOI 10.25810/93zt-nr31
    - id: noaa-ncei-tsi-cdr-v03
      lizenz: US Public Domain (NOAA CDR)
      mirror_erlaubt: ja
      pflichten: Quellenangabe Coddington et al. (2023/2026), DOI 10.25921/k2ff-p712
    - id: pmod-tsi-zenodo-composite
      lizenz: CC-BY-4.0
      mirror_erlaubt: ja
      pflichten: Namensnennung PMOD/WRC Davos, DOI 10.5281/zenodo.14976890, Lizenzlink
    - id: silso-sunspot-v2
      lizenz: CC-BY-NC 4.0
      mirror_erlaubt: fallback
      pflichten: Namensnennung WDC-SILSO, DOI 10.1007/s11207-016-1014-y, NonCommercial-Hinweis an Grafik
    - id: oulu-cosmic-rays-phi
      lizenz: Akademisch (keine Standard-Lizenz)
      mirror_erlaubt: fallback
      pflichten: Zitat Usoskin et al. (2017), DOI 10.1002/2016JA023819
    - id: noaa-ncei-ohc
      lizenz: US Public Domain (NOAA NCEI)
      mirror_erlaubt: ja
      pflichten: Quellenangabe Levitus et al. (2012) / NOAA NCEI, DOI 10.1029/2012GL051106
    - id: iap-cas-ohc-v4-2
      lizenz: Akademisch (keine SPDX-Lizenz)
      mirror_erlaubt: fallback
      pflichten: Zitat Cheng et al. (2024), DOI 10.5194/essd-16-3517-2024
    - id: nasa-ceres-ebaf-ed4-2
      lizenz: US Public Domain (NASA Earthdata)
      mirror_erlaubt: ja
      pflichten: Quellenangabe Loeb et al. (2018/2024), DOI 10.5067/TERRA-AQUA-NOAA20/CERES/EBAF-TOA_L3B004.2
    - id: nsidc-sea-ice-index-v4
      lizenz: NASA/NOAA NSIDC Open Data / PD
      mirror_erlaubt: ja
      pflichten: Quellenangabe Fetterer et al. (2017/2025), DOI 10.7265/N5K072F8
    - id: eumetsat-osisaf-sea-ice-v3
      lizenz: CC-BY-4.0
      mirror_erlaubt: ja
      pflichten: Namensnennung Lavergne et al. / EUMETSAT OSI SAF, DOI 10.15770/EUM_SAF_OSI_0026, Lizenzlink
    - id: piomas-sea-ice-volume
      lizenz: Akademisch (keine SPDX-Lizenz)
      mirror_erlaubt: fallback
      pflichten: Zitat Schweiger et al. (2011), DOI 10.1029/2011JC007084
    - id: imbie-ice-sheets
      lizenz: CC-BY-4.0 / UK OGL
      mirror_erlaubt: ja
      pflichten: Namensnennung Otosaka et al. (2023), DOI 10.5285/77b64c55-7166-4a06-9def-2e400398e452, Lizenzlink
    - id: gfz-gravis-ice-sheets
      lizenz: CC-BY-4.0
      mirror_erlaubt: ja
      pflichten: Namensnennung Sasgen / GFZ COST-G GravIS, DOI 10.5880/COST-G.GRAVIS_02_L3_ICE, Lizenzlink
    - id: nasa-ozone-watch
      lizenz: NASA Open Data / US Public Domain
      mirror_erlaubt: ja
      pflichten: Quellenangabe NASA Ozone Watch Team / NASA GSFC
    - id: noaa-hats-cfc
      lizenz: US Public Domain (NOAA GML)
      mirror_erlaubt: ja
      pflichten: Quellenangabe Montzka / Dutton et al. (2026), NOAA GML
    - id: noaa-odgi
      lizenz: US Public Domain (NOAA GML)
      mirror_erlaubt: ja
      pflichten: Quellenangabe Montzka et al. (2024), NOAA GML
    - id: hausfather-oldmodels-2020
      lizenz: MIT License
      mirror_erlaubt: ja
      pflichten: MIT-Lizenztext beibehalten; Zitat Hausfather et al. (2020), DOI 10.1029/2019GL085378
    - id: noaa-star-slr
      lizenz: US Public Domain (NOAA)
      mirror_erlaubt: ja
      pflichten: Quellenangabe Leuliette / NOAA Laboratory for Satellite Altimetry
    - id: psmsl-rlr-monthly
      lizenz: CC-BY-4.0
      mirror_erlaubt: ja
      pflichten: Namensnennung Holgate et al. (2013) / PSMSL, DOI 10.2112/JCOASTRES-D-12-00175.1, Lizenzlink
      hinweis: Technisch 18.97 MB - nur gefilterte Reihen ins Repo
    - id: hot-aloha-surface-co2
      lizenz: Akademisch / NSF (keine CC-Lizenz)
      mirror_erlaubt: fallback
      pflichten: Zitat Dore et al. (2009/2026), DOI 10.1073/pnas.0906044106
    - id: socat-v2026
      lizenz: CC-BY-4.0 / Fair Data Use
      mirror_erlaubt: ja
      pflichten: Namensnennung Bakker et al. / SOCATv2026, DOI 10.25921/8dba-fr90, Lizenzlink
      hinweis: Technisch mehrere GB - nur Auszuege ins Repo
    - id: gfed5-1-fire-emissions
      lizenz: CC-BY-4.0
      mirror_erlaubt: ja
      pflichten: Namensnennung van der Werf et al. (2025/2026), DOI 10.5281/zenodo.16794692, Lizenzlink
      hinweis: Technisch 304 MB-1.74 GB - nur aggregierte CSV ins Repo
    - id: ceds-v2025-emissions
      lizenz: CC-BY-4.0
      mirror_erlaubt: ja
      pflichten: Namensnennung Hoesly / O'Rourke et al. (2025), DOI 10.5281/zenodo.15059443, Lizenzlink
      hinweis: Technisch 62.7 MB - nur gefilterte Daten ins Repo
    - id: faostat-crops-livestock
      lizenz: CC-BY-NC-SA 3.0 IGO
      mirror_erlaubt: fallback
      pflichten: Namensnennung FAO (2025/2026); strikt kein Rohdaten-Mirror (NC + ShareAlike)
    - id: bfe-ogd35-elektrizitaet-monat
      lizenz: CH OGD (opendata.swiss terms_by)
      mirror_erlaubt: ja
      pflichten: Quellenangabe Bundesamt fuer Energie (BFE)
    - id: bfe-ogd32-ogd123-erneuerbare-ch
      lizenz: CH OGD (opendata.swiss terms_by)
      mirror_erlaubt: ja
      pflichten: Quellenangabe Bundesamt fuer Energie (BFE)
    - id: energy-charts-ch-api
      lizenz: CC-BY-4.0
      mirror_erlaubt: ja
      pflichten: Namensnennung Burger / Fraunhofer ISE Energy-Charts, Lizenzlink
    - id: psi-vehicle-lca-ch
      lizenz: CC-BY-4.0
      mirror_erlaubt: ja
      pflichten: Namensnennung Sacchi et al. / PSI (2023), DOI 10.5281/zenodo.7788737, Lizenzlink
    - id: bfs-df-ivs-tech-ch
      lizenz: CH OGD (terms_by)
      mirror_erlaubt: ja
      pflichten: Quellenangabe Bundesamt fuer Statistik (BFS)
    - id: basel-ogd-100519-waermepumpen
      lizenz: CC-BY-4.0
      mirror_erlaubt: ja
      pflichten: Namensnennung Statistisches Amt Basel-Stadt (OGD 100519), Lizenzlink
    - id: eurostat-sdg-13-40
      lizenz: Eurostat Reuse Policy (CC-BY-4.0-kompatibel)
      mirror_erlaubt: ja
      pflichten: Quellenangabe Eurostat / EEA (sdg_13_40)
    - id: carbon-majors-db
      lizenz: Login-Nutzungsbedingungen (InfluenceMap)
      mirror_erlaubt: fallback
      pflichten: Zitat InfluenceMap / Heede (2014), DOI 10.1007/s10584-013-0986-y
    - id: eurostat-sdg-11-52
      lizenz: Eurostat Reuse Policy (CC-BY-4.0-kompatibel)
      mirror_erlaubt: ja
      pflichten: Quellenangabe Eurostat / EEA (sdg_11_52)
    - id: basel-ogd-100081-pm25
      lizenz: CC-BY-4.0
      mirror_erlaubt: ja
      pflichten: Namensnennung Amt fuer Umwelt und Energie Basel-Stadt (OGD 100081), Lizenzlink
    - id: oecd-plastics-outlook-sdmx
      lizenz: CC-BY-4.0 (OECD Open Data)
      mirror_erlaubt: ja
      pflichten: Namensnennung OECD (2022/2024), Lizenzlink
    - id: meijer-2021-river-plastics
      lizenz: CC-BY-4.0
      mirror_erlaubt: ja
      pflichten: Namensnennung Meijer et al. (2021), DOI 10.1126/sciadv.aaz5803, Lizenzlink
    - id: bafu-empa-kunststoffe-ch
      lizenz: CC-BY-NC-ND 4.0 (Kawecki 2019) / Bund-PDFs
      mirror_erlaubt: fallback
      pflichten: Zitat Kawecki & Nowack (2019), DOI 10.1021/acs.est.9b02900, Mennekes (2024), BAFU; keine PDFs spiegeln
    - id: blv-pfas-milk-ch
      lizenz: BLV OGD (CKAN rights=None)
      mirror_erlaubt: fallback
      pflichten: Quellenangabe BLV (2024/2025); vorsorglich Fallback bis BLV OGD-Lizenzfeld setzt
    - id: bafu-naqua-grundwasser-ch
      lizenz: CH OGD (opendata.swiss terms_open)
      mirror_erlaubt: ja
      pflichten: Quellenangabe BAFU NAQUA / Hydroweb
    - id: hallmann-2017-insekten
      lizenz: CC-BY-4.0 (PLOS ONE)
      mirror_erlaubt: ja
      pflichten: Namensnennung Hallmann et al. (2017), DOI 10.1371/journal.pone.0185809, Lizenzlink
    - id: climdex-hadex3-ghcndex
      lizenz: OGL / Akademisch (CEDA-Portal)
      mirror_erlaubt: fallback
      pflichten: Zitat Dunn et al. (2020), DOI 10.1029/2019JD032263
    - id: bag-hitzemonitoring-ch
      lizenz: Bund-PDFs (admin.ch) + Ballester (CC-BY-4.0)
      mirror_erlaubt: fallback
      pflichten: Zitat BAG/BAFU/Swiss TPH (2026) & Ballester et al. (2023), DOI 10.1038/s41591-023-02419-z
    - id: copernicus-effis-jones2022
      lizenz: CC-BY-4.0 (EC JRC / Jones et al. 2022)
      mirror_erlaubt: ja
      pflichten: Namensnennung Jones et al. (2022), DOI 10.1029/2020RG000726, EC JRC EFFIS, Lizenzlink
    - id: nasa-glossac-v2-24
      lizenz: NASA Open Data / US Public Domain
      mirror_erlaubt: ja
      pflichten: Quellenangabe Kovilakam et al. (2020/2026), DOI 10.5067/GLOSSAC-L3-V2.24
    - id: literatur-konsens-strahlungsphysik
      lizenz: Mix CC-BY (Lynas/Cook) & Science/Wiley
      mirror_erlaubt: fallback
      pflichten: Zitat Cook (2016), Lynas (2021), Lacis (2010), Zhong & Haigh (2013) mit DOIs; keine Verlags-PDFs spiegeln
```
