/**
 * Gleitende Markierung und Ansage für SegmentSchalter (UX-Pakete D/E).
 * Ohne dieses Skript funktioniert der Schalter trotzdem (Radio-Knöpfe, Markierung per CSS).
 */
export function verbindeSegmente(wurzel: ParentNode): void {
  for (const feld of wurzel.querySelectorAll<HTMLFieldSetElement>("[data-segment]:not([data-verbunden])")) {
    feld.dataset.verbunden = "";
    const ansage = feld.querySelector<HTMLElement>("[data-segment-ansage]");

    const setzeMarkierung = () => {
      for (const leiste of feld.querySelectorAll<HTMLElement>(".segment-leiste")) {
        const gewaehlt = leiste.querySelector<HTMLInputElement>("input:checked");
        const label = gewaehlt?.closest<HTMLElement>(".segment-option");
        if (!label) {
          leiste.removeAttribute("data-aktiv");
          continue;
        }
        leiste.style.setProperty("--x", `${label.offsetLeft}px`);
        leiste.style.setProperty("--y", `${label.offsetTop}px`);
        leiste.style.setProperty("--b", `${label.offsetWidth}px`);
        leiste.style.setProperty("--h", `${label.offsetHeight}px`);
        leiste.dataset.aktiv = "";
      }
    };

    setzeMarkierung();
    // Erst nach der ersten Platzierung gleiten lassen, sonst «fliegt» die Markierung beim Laden ein.
    requestAnimationFrame(() => feld.classList.add("segment--gleitend"));
    feld.addEventListener("change", (e) => {
      setzeMarkierung();
      const input = e.target as HTMLInputElement;
      if (ansage) ansage.textContent = `Gewählt: ${input.dataset.ansage ?? input.value}`;
    });
    new ResizeObserver(setzeMarkierung).observe(feld);
  }
}
