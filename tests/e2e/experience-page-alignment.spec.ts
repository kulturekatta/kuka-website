import { expect, test } from "@playwright/test";
import { preparePage } from "./helpers/site";

const routes = [
  "/experiences/wellness",
  "/experiences/festive",
  "/experiences/custom-combination",
];

const viewports = [
  { name: "mobile", width: 375, height: 812 },
  { name: "laptop", width: 1024, height: 768 },
];

test.beforeEach(async ({ page }) => {
  await preparePage(page);
});

for (const viewport of viewports) {
  test.describe(`${viewport.name} experience-page alignment`, () => {
    test.use({ viewport: { width: viewport.width, height: viewport.height } });

    for (const route of routes) {
      test(`${route} remains center aligned`, async ({ page }) => {
        await page.goto(route, { waitUntil: "domcontentloaded" });

        const hero = page.locator("main#main-content section").first();
        const heroHeading = hero.locator("h1");
        const heroIntro = hero.locator(".kk-page-intro");
        const heroEyebrow = hero.locator(".kk-page-label");
        const firstCard = page.locator("article.kk-card").first();
        const closingPanel = page.locator(".kk-panel").last();

        for (const element of [
          heroHeading,
          heroIntro,
          heroEyebrow,
          closingPanel.locator("h2"),
          closingPanel.locator("p").first(),
        ]) {
          await expect(element).toBeVisible();
          const textAlign = await element.evaluate(
            (node) => window.getComputedStyle(node).textAlign,
          );
          expect(textAlign).toBe("center");
        }

        for (const element of [firstCard.locator("h3"), firstCard.locator("p")]) {
          await expect(element).toBeVisible();
          const textAlign = await element.evaluate(
            (node) => window.getComputedStyle(node).textAlign,
          );
          expect(["left", "start"]).toContain(textAlign);
        }

        const [eyebrowBox, headingBox, introBox] = await Promise.all([
          heroEyebrow.boundingBox(),
          heroHeading.boundingBox(),
          heroIntro.boundingBox(),
        ]);

        expect(eyebrowBox).not.toBeNull();
        expect(headingBox).not.toBeNull();
        expect(introBox).not.toBeNull();

        const eyebrowCenter = eyebrowBox!.x + eyebrowBox!.width / 2;
        const headingCenter = headingBox!.x + headingBox!.width / 2;
        const introCenter = introBox!.x + introBox!.width / 2;

        expect(Math.abs(eyebrowCenter - headingCenter)).toBeLessThanOrEqual(2);
        expect(Math.abs(headingCenter - introCenter)).toBeLessThanOrEqual(2);
      });
    }
  });
}
