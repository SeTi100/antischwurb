/**
 * Kurze Erfolgs-Rückmeldung («Kopiert ✓», «Grafik gespeichert ✓»), UX-Paket E5.
 * Bewusst die einzige «übertriebene» Rückmeldung der Seite: klein, 1,5 s sichtbar,
 * per aria-live angesagt, bei reduzierter Bewegung ohne Einblenden.
 */
export const RUECKMELDUNG_MS = 1500;

let region: HTMLElement | null = null;
let timer: ReturnType<typeof setTimeout> | undefined;

export function zeigeRueckmeldung(text: string, dokument: Document = document): void {
  if (!region || !region.isConnected) {
    region = dokument.createElement("div");
    region.className = "rueckmeldung";
    region.setAttribute("role", "status");
    region.setAttribute("aria-live", "polite");
    dokument.body.append(region);
  }
  region.textContent = `${text} ✓`;
  region.dataset.offen = "";
  clearTimeout(timer);
  timer = setTimeout(() => {
    if (region) delete region.dataset.offen;
  }, RUECKMELDUNG_MS);
}

/** Kopiert einen Link und meldet den Erfolg; ohne Clipboard-API bleibt der Link einfach sichtbar. */
export async function kopiereLink(url: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(url);
    zeigeRueckmeldung("Link kopiert");
    return true;
  } catch {
    return false;
  }
}
