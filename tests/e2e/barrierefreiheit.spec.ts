// L-02 (research/12-launch-plan.md, Gate G7): Barrierefreiheit automatisch prüfen.
// 1. axe-core: 0 Verstösse gegen WCAG 2.2 A/AA auf jeder gebauten Seite, hell und dunkel.
// 2. Reduzierte Bewegung: kein Element hat eine Übergangs- oder Animationsdauer > 0,01 ms.
// 3. Ohne JavaScript: Hauptinhalt sichtbar, gleiche Überschriften wie mit JavaScript.
import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { gebauteSeiten } from "./seiten.ts";

const SEITEN = gebauteSeiten();
const WCAG = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

async function axeVerstoesse(page: Page) {
  const ergebnis = await new AxeBuilder({ page }).withTags(WCAG).analyze();
  return ergebnis.violations.map((v) => ({
    regel: v.id,
    wirkung: v.impact,
    hilfe: v.helpUrl,
    stellen: v.nodes.map((n) => n.target.join(" ")),
  }));
}

for (const pfad of SEITEN) {
  test.describe(`Seite ${pfad}`, () => {
    for (const farbschema of ["light", "dark"] as const) {
      test(`axe: 0 Verstösse (${farbschema})`, async ({ page }) => {
        await page.emulateMedia({ colorScheme: farbschema });
        await page.goto(pfad);
        expect(await axeVerstoesse(page)).toEqual([]);
      });
    }

    test("reduzierte Bewegung: keine Übergänge und Animationen", async ({ page }) => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.goto(pfad);
      const bewegt = await page.evaluate(() => {
        const sekunden = (wert: string) =>
          Math.max(...wert.split(",").map((t) => (t.trim().endsWith("ms") ? parseFloat(t) / 1000 : parseFloat(t))));
        const treffer: string[] = [];
        for (const el of document.querySelectorAll("*")) {
          for (const pseudo of [null, "::before", "::after"]) {
            const stil = getComputedStyle(el, pseudo);
            const uebergang = sekunden(stil.transitionDuration);
            const animation = stil.animationName === "none" ? 0 : sekunden(stil.animationDuration);
            if (uebergang > 0.00001 || animation > 0.00001) {
              const name = el.tagName.toLowerCase() + (el.id ? `#${el.id}` : "") + (pseudo ?? "");
              treffer.push(`${name}: transition ${stil.transitionDuration}, animation ${stil.animationDuration}`);
            }
          }
        }
        return treffer;
      });
      expect(bewegt).toEqual([]);
    });

    test("ohne JavaScript vollständig lesbar", async ({ browser }) => {
      const ueberschriften = (page: Page) => page.locator("main :is(h1, h2, h3)").allInnerTexts();

      const mitJs = await browser.newPage();
      await mitJs.goto(pfad);
      const erwartet = await ueberschriften(mitJs);
      await mitJs.close();

      const kontext = await browser.newContext({ javaScriptEnabled: false });
      const ohneJs = await kontext.newPage();
      await ohneJs.goto(pfad);
      await expect(ohneJs.locator("main")).toBeVisible();
      await expect(ohneJs.locator("main h1")).toHaveCount(1);
      expect((await ohneJs.locator("main").innerText()).trim().length).toBeGreaterThan(0);
      expect(await ueberschriften(ohneJs)).toEqual(erwartet);
      await kontext.close();
    });
  });
}

test("Seitenliste ist nicht leer", () => {
  expect(SEITEN).toContain("/");
});
