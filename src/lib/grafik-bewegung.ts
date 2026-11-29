/**
 * Gemeinsame Bewegungs- und Hervorhebungs-Optionen für alle ECharts-Grafiken (UX-Paket D).
 * ChartIsland (WP-015) mischt diese Werte in jede Grafik-Option, damit alle Grafiken gleich reagieren.
 *
 * Standardwerte von ECharts 6.1.0 (node_modules/echarts/lib/model/globalDefault.js und
 * component/tooltip/TooltipModel.js): Aufbau 1000 ms, Update 500 ms, Tooltip folgt mit 0,4 s.
 * Für eine nüchterne Wissenschaftsseite ist das zu träge (Doherty < 400 ms).
 */

/** Dauer in ms; Preset-Wechsel ist die einzige längere Bewegung (Pose to Pose). */
export const GRAFIK_ZEITEN = {
  aufbau: 400,
  presetWechsel: 300,
  ueberblendungSvg: 150,
} as const;

export type BewegungsOptionen = {
  animation: boolean;
  animationDuration: number;
  animationEasing: string;
  animationDurationUpdate: number;
  animationEasingUpdate: string;
};

/** Globale Animations-Optionen; bei reduzierter Bewegung alles aus (WCAG 2.3.3). */
export function bewegung(reduziert: boolean): BewegungsOptionen {
  return {
    animation: !reduziert,
    animationDuration: reduziert ? 0 : GRAFIK_ZEITEN.aufbau,
    animationEasing: "cubicOut",
    animationDurationUpdate: reduziert ? 0 : GRAFIK_ZEITEN.presetWechsel,
    animationEasingUpdate: "cubicInOut",
  };
}

/** Tooltip folgt ohne Verzögerung (Snappy); Fadenkreuz als Nebenbewegung (Secondary Action). */
export const TOOLTIP = {
  trigger: "axis",
  transitionDuration: 0,
  axisPointer: { type: "cross", snap: true },
  confine: true,
} as const;

/**
 * Staging: Beim Überfahren einer Serie werden die anderen abgeblendet; die Legende hebt mit hervor.
 * Bänder (Unsicherheit) bleiben dabei sichtbar, aber leiser.
 */
export const HERVORHEBUNG = {
  emphasis: { focus: "series", blurScope: "coordinateSystem" },
  blur: { lineStyle: { opacity: 0.25 }, itemStyle: { opacity: 0.25 }, areaStyle: { opacity: 0.1 } },
} as const;

/** Zoom-Schieber gut greifbar (Fitts): Leiste 32 px, Griff über volle Höhe, Verschiebe-Griff 12 px. */
export const ZOOM_SCHIEBER = {
  type: "slider",
  height: 32,
  handleSize: "100%",
  moveHandleSize: 12,
  brushSelect: false,
} as const;

type Objekt = Record<string, unknown>;

/**
 * Mischt Bewegung, Tooltip und Hervorhebung in eine Grafik-Option, ohne Vorgaben der Grafik
 * zu überschreiben (Werte der Grafik gewinnen). Gibt ein neues Objekt zurück.
 */
export function mitBewegung<T extends Objekt>(option: T, reduziert: boolean): T {
  const serien = (option.series as Objekt[] | undefined)?.map((s) => ({
    ...HERVORHEBUNG,
    ...s,
    emphasis: { ...HERVORHEBUNG.emphasis, ...(s.emphasis as Objekt | undefined) },
    blur: { ...HERVORHEBUNG.blur, ...(s.blur as Objekt | undefined) },
  }));
  return {
    ...bewegung(reduziert),
    ...option,
    tooltip: { ...TOOLTIP, ...(option.tooltip as Objekt | undefined) },
    ...(serien ? { series: serien } : {}),
  } as T;
}

/** Minimale Schnittstelle einer ECharts-Instanz, damit diese Datei ohne ECharts testbar bleibt. */
export interface GrafikInstanz {
  setOption(option: Objekt): void;
}

/**
 * Hält eine Grafik mit der Systemeinstellung «Bewegung reduzieren» synchron, auch wenn sie
 * sich ändert, während die Seite offen ist. Gibt eine Abmelde-Funktion zurück.
 */
export function folgeReduzierterBewegung(grafik: GrafikInstanz, mq: MediaQueryList): () => void {
  const anwenden = () => grafik.setOption(bewegung(mq.matches));
  anwenden();
  mq.addEventListener("change", anwenden);
  return () => mq.removeEventListener("change", anwenden);
}
