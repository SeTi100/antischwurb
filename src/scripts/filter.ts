/**
 * Filter für Übersichtslisten (/behauptungen/, WP-039, UX-Paket F2/F3).
 * Markup (ohne JS ist die ganze Liste sichtbar, Filter verborgen):
 *   <div data-filter> <input data-filter-suche> <fieldset data-filter-chips> <input type=radio value=""> …
 *   <p data-filter-ansage aria-live="polite"> <ul> <li data-filter-text="…" data-bereich="…"> …
 * Reagiert ohne Netz in einem Frame (Doherty).
 */
import { passt, trefferText } from "../lib/suche.ts";

export function verbindeFilter(wurzel: ParentNode): void {
  for (const box of wurzel.querySelectorAll<HTMLElement>("[data-filter]")) {
    const suche = box.querySelector<HTMLInputElement>("[data-filter-suche]");
    const ansage = box.querySelector<HTMLElement>("[data-filter-ansage]");
    const eintraege = Array.from(box.querySelectorAll<HTMLElement>("[data-filter-text]"));
    const einheit = box.dataset.filterEinheit ?? "Behauptungen";
    box.querySelectorAll<HTMLElement>("[data-filter-steuerung]").forEach((el) => (el.hidden = false));

    const anwenden = () => {
      const bereich = box.querySelector<HTMLInputElement>("[data-filter-chips] input:checked")?.value ?? "";
      const anfrage = suche?.value ?? "";
      let treffer = 0;
      for (const e of eintraege) {
        const sichtbar = (!bereich || (e.dataset.bereich ?? "").split(" ").includes(bereich)) && passt(e.dataset.filterText ?? "", anfrage);
        e.hidden = !sichtbar;
        if (sichtbar) treffer++;
      }
      if (ansage) ansage.textContent = trefferText(treffer, eintraege.length, einheit);
    };
    box.addEventListener("input", anwenden);
    box.addEventListener("change", anwenden);
    anwenden();
  }
}
