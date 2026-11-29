/**
 * DOM-Anbindung der Quellen-Vorschau (WP-019, UX-Paket C). Progressive Enhancement:
 * Ohne JavaScript bleibt jeder Beleg ein normaler Link auf /quellen/<id>/#<zitat_id>.
 */
import { ZitatVorschauSteuerung, type Art } from "./zitat-vorschau-logik.ts";

const links = Array.from(document.querySelectorAll<HTMLAnchorElement>("a.cite"));
const karte = document.getElementById("zitat-vorschau");

if (links.length > 0 && karte) {
  const feld = (name: string) => karte.querySelector<HTMLElement>(`[data-feld="${name}"]`)!;
  const knopf = karte.querySelector<HTMLAnchorElement>("[data-feld=knopf]")!;
  const ohneHover = window.matchMedia("(hover: none)");

  const setzeText = (name: string, wert: string | undefined) => {
    const el = feld(name);
    el.textContent = wert ?? "";
    el.hidden = !wert;
  };

  const platziere = (link: HTMLAnchorElement) => {
    const r = link.getBoundingClientRect();
    const breite = karte.offsetWidth;
    const hoehe = karte.offsetHeight;
    const rand = 8;
    let links_ = Math.min(Math.max(rand, r.left), window.innerWidth - breite - rand);
    let oben = r.bottom + 6;
    if (oben + hoehe > window.innerHeight - rand && r.top - hoehe - 6 > rand) oben = r.top - hoehe - 6;
    karte.style.left = `${Math.round(links_ + window.scrollX)}px`;
    karte.style.top = `${Math.round(oben + window.scrollY)}px`;
  };

  const steuerung = new ZitatVorschauSteuerung<HTMLAnchorElement>({
    zeige(link: HTMLAnchorElement, art: Art) {
      for (const l of links) {
        if (l !== link) {
          l.removeAttribute("data-state");
          l.removeAttribute("aria-describedby");
          if (l.hasAttribute("aria-expanded")) l.setAttribute("aria-expanded", "false");
        }
      }
      const d = link.dataset;
      setzeText("titel", d.sourceTitle);
      setzeText("institution", d.sourceInstitution);
      setzeText("art", d.sourceKind);
      setzeText("kernaussage", d.quoteSummary);
      setzeText("abschnitt", d.quoteSection ? `Stelle: ${d.quoteSection}` : "");
      knopf.href = link.href;
      karte.dataset.art = art;
      karte.setAttribute("role", art === "sheet" ? "dialog" : "tooltip");
      if (art === "sheet") karte.setAttribute("aria-label", "Quelle");
      else karte.removeAttribute("aria-label");
      link.dataset.state = "active";
      link.setAttribute("aria-describedby", "zitat-vorschau");
      if (art === "sheet") link.setAttribute("aria-expanded", "true");
      karte.removeAttribute("style");
      karte.dataset.offen = "";
      if (art === "popover") platziere(link);
    },
    verberge() {
      delete karte.dataset.offen;
      for (const l of links) {
        l.removeAttribute("data-state");
        l.removeAttribute("aria-describedby");
        if (l.hasAttribute("aria-expanded")) l.setAttribute("aria-expanded", "false");
      }
    },
  });

  for (const link of links) {
    link.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") steuerung.zeigerRein(link); });
    link.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") steuerung.zeigerRaus(); });
    link.addEventListener("focus", () => { if (link.matches(":focus-visible")) steuerung.fokus(link); });
    link.addEventListener("blur", () => steuerung.fokusWeg(link));
    link.addEventListener("click", (e) => {
      // Zwei-Stufen-Tap nur auf Geräten ohne Hover; Maus und Tastatur navigieren sofort.
      if (!ohneHover.matches) return;
      if (!link.hasAttribute("aria-expanded")) link.setAttribute("aria-expanded", "false");
      if (!steuerung.tipp(link)) e.preventDefault();
    });
  }

  karte.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") steuerung.karteRein(); });
  karte.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") steuerung.zeigerRaus(); });
  karte.querySelector("[data-feld=schliessen]")?.addEventListener("click", () => steuerung.schliesse());

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && steuerung.offen) {
      const link = steuerung.offen;
      const warSheet = steuerung.art === "sheet";
      steuerung.schliesse();
      if (warSheet) link.focus();
    }
  });
  document.addEventListener("pointerdown", (e) => {
    if (steuerung.art !== "sheet") return;
    const ziel = e.target as Node;
    if (!karte.contains(ziel) && !links.some((l) => l.contains(ziel))) steuerung.schliesse();
  });
}
