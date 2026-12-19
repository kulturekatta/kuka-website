import { expect, test } from "@playwright/test";
import { preparePage, publicRoutes } from "./helpers/site";

test.beforeEach(async ({ page }) => {
  await preparePage(page);
});

test("@exhaustive CONTENT-01 utility contact and search destinations are exact", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1366, height: 768 });
  await page.goto("/");

  const header = page.locator("body > div").first();
  await expect(page.locator('a[href="https://wa.me/919730244996"]').first()).toContainText(
    "+91 97302 44996",
  );
  await expect(page.locator('a[href="mailto:hey@kulturekatta.com"]').first()).toContainText(
    "hey@kulturekatta.com",
  );
  await expect(page.getByRole("search")).toHaveAttribute("action", "/search");
  await expect(header).toBeAttached();
});

test("@exhaustive CONTENT-02 footer exposes every required section and destination", async ({
  page,
}) => {
  await page.goto("/");
  const footer = page.locator("footer");
  await footer.scrollIntoViewIfNeeded();

  const requiredHeadings = [
    "Experiences",
    "Connect",
    "Legal",
  ];
  for (const heading of requiredHeadings) {
    await expect(footer.getByRole("heading", { name: heading, exact: true })).toBeVisible();
  }

  const requiredLinks: Array<[string, string]> = [
    ["All Experiences", "/experiences"],
    ["Moods & Moments", "/moods-and-moments"],
    ["For Organizations", "/for-organizations"],
    ["Private Experiences", "/private-experiences"],
    ["Home", "/"],
    ["About Us", "/about"],
    ["Connect", "/contact"],
    ["Privacy Policy", "/privacy-policy"],
    ["Terms of Use", "/terms-of-use"],
    ["Cookie Policy", "/cookie-policy"],
  ];

  for (const [name, href] of requiredLinks) {
    await expect(
      footer.getByRole("link", { name, exact: true }).first(),
      `Missing footer link: ${name}`,
    ).toHaveAttribute("href", href);
  }

  await expect(footer).toContainText(
    "KultureKatta is operated by BuffyFish (OPC) Private Limited.",
  );
});

test("@exhaustive CONTENT-02A desktop footer copy never overlaps or wraps incorrectly", async ({
  page,
}) => {
  for (const width of [1024, 1280, 1366]) {
    await test.step(`${width}px viewport`, async () => {
      await page.setViewportSize({ width, height: 768 });
      await page.goto("/");

      const footer = page.locator("footer");
      await footer.scrollIntoViewIfNeeded();

      const description = footer.getByText(
        "Culture-led experiences, thoughtfully designed for organizations, teams, private groups, celebrations, and curious people.",
        { exact: true },
      );
      const tagline = footer.getByText("Culture is what we do.", { exact: true });
      const brandIdentity = footer.getByRole("link", {
        name: "Partner With KuKa",
        exact: true,
      });
      const socialMedia = footer.getByRole("link", {
        name: "For Organizations",
        exact: true,
      });

      await expect(description).toBeVisible();
      await expect(tagline).toBeVisible();
      await expect(brandIdentity).toBeVisible();
      await expect(socialMedia).toBeVisible();

      const descriptionBox = await description.boundingBox();
      const taglineBox = await tagline.boundingBox();
      const brandIdentityBox = await brandIdentity.boundingBox();
      const socialMediaBox = await socialMedia.boundingBox();

      expect(descriptionBox).not.toBeNull();
      expect(taglineBox).not.toBeNull();
      expect(brandIdentityBox).not.toBeNull();
      expect(socialMediaBox).not.toBeNull();
      expect(taglineBox!.y).toBeGreaterThanOrEqual(
        descriptionBox!.y + descriptionBox!.height,
      );
      // Footer links may share a row in separate columns. Assert that their
      // actual rectangles do not overlap instead of assuming vertical stacking.
      const horizontalOverlap = Math.min(
        brandIdentityBox!.x + brandIdentityBox!.width,
        socialMediaBox!.x + socialMediaBox!.width,
      ) - Math.max(brandIdentityBox!.x, socialMediaBox!.x);
      const verticalOverlap = Math.min(
        brandIdentityBox!.y + brandIdentityBox!.height,
        socialMediaBox!.y + socialMediaBox!.height,
      ) - Math.max(brandIdentityBox!.y, socialMediaBox!.y);
      expect(
        horizontalOverlap > 1 && verticalOverlap > 1,
        `Footer links overlap at ${width}px viewport`,
      ).toBe(false);

      const brandIdentityLineCount = await brandIdentity.evaluate((element) => {
        const range = document.createRange();
        range.selectNodeContents(element);
        const lineTops = [...range.getClientRects()]
          .filter((rect) => rect.width > 0 && rect.height > 0)
          .map((rect) => Math.round(rect.top));

        return new Set(lineTops).size;
      });

      expect(brandIdentityLineCount).toBe(1);
    });
  }
});

test("@exhaustive CONTENT-02B mobile footer uses a compact two-column layout", async ({
  page,
}) => {
  for (const width of [320, 360, 390, 430]) {
    await test.step(`${width}px viewport`, async () => {
      await page.setViewportSize({ width, height: 844 });
      await page.goto("/");

      const footer = page.locator("footer");
      await footer.scrollIntoViewIfNeeded();

      const sectionBox = async (name: string) =>
        footer
          .getByRole("heading", { name, exact: true })
          .locator("..")
          .boundingBox();

      const experiencesBox = await sectionBox("Experiences");
      const kultureKattaBox = await sectionBox("KultureKatta");
      const connectBox = await sectionBox("Connect");
      const legalBox = await sectionBox("Legal");

      expect(experiencesBox).not.toBeNull();
      expect(kultureKattaBox).not.toBeNull();
      expect(connectBox).not.toBeNull();
      expect(legalBox).not.toBeNull();

      expect(Math.abs(experiencesBox!.y - kultureKattaBox!.y)).toBeLessThanOrEqual(1);
      expect(kultureKattaBox!.x).toBeLessThan(experiencesBox!.x);
      expect(connectBox!.y).toBeGreaterThan(experiencesBox!.y);
      expect(Math.abs(connectBox!.y - legalBox!.y)).toBeLessThanOrEqual(1);
      expect(connectBox!.x).toBe(kultureKattaBox!.x);
      expect(legalBox!.x).toBe(experiencesBox!.x);

      await expect(footer.locator('a[href="/privacy-policy"]:visible')).toHaveCount(1);
      await expect(
        footer.getByRole("button", { name: "Cookie Settings", exact: true }),
      ).toHaveCount(1);

      const footerWidth = await footer.evaluate((element) => ({
        client: element.clientWidth,
        scroll: element.scrollWidth,
      }));
      expect(footerWidth.scroll).toBeLessThanOrEqual(footerWidth.client);

      if (width === 390) {
        const footerBox = await footer.boundingBox();
        expect(footerBox).not.toBeNull();
        expect(footerBox!.height).toBeLessThan(1400);
      }
    });
  }
});

test("private experience CTA label keeps all words intact on mobile", async ({ page }) => {
  await page.goto("/private-experiences");
  const label = page.getByRole("link", { name: "Plan a private experience", exact: true }).first();
  await expect(label).toBeVisible();
  await page.evaluate(() => document.fonts.ready);

  for (const width of [320, 360, 390, 430]) {
    await page.setViewportSize({ width, height: 844 });
    const wordLayouts = await label.evaluate((element) => {
      const text = element.firstChild!;
      const range = document.createRange();
      const labelBox = element.getBoundingClientRect();

      return Array.from(text.textContent!.matchAll(/\S+/g), (word) => {
        range.setStart(text, word.index);
        range.setEnd(text, word.index + word[0].length);
        const rects = Array.from(range.getClientRects());
        return {
          word: word[0],
          lines: rects.length,
          fits: rects.every((rect) => rect.left >= labelBox.left - 1 && rect.right <= labelBox.right + 1),
        };
      });
    });
    expect(wordLayouts, `${width}px viewport`).toEqual([
      { word: "Plan", lines: 1, fits: true },
      { word: "a", lines: 1, fits: true },
      { word: "private", lines: 1, fits: true },
      { word: "experience", lines: 1, fits: true },
    ]);
  }
});

test("@exhaustive CONTENT-03 external links use approved URLs and safe new-tab attributes", async ({
  page,
}) => {
  await page.goto("/");

  const expected = [
    "https://www.instagram.com/kulturekatta/",
    "https://www.linkedin.com/company/kulturekatta/",
    "https://wa.me/919730244996",
  ];

  for (const href of expected) {
    const links = page.locator(`a[href="${href}"]`);
    await expect(links.first(), `Missing external destination ${href}`).toBeAttached();

    for (let index = 0; index < (await links.count()); index += 1) {
      const link = links.nth(index);
      await expect(link).toHaveAttribute("target", "_blank");
      await expect(link).toHaveAttribute("rel", /noopener/);
      await expect(link).toHaveAttribute("rel", /noreferrer/);
      await expect(link).toHaveAccessibleName(/\S+/);
    }
  }
});

test("@exhaustive CONTENT-04 homepage hero and primary destinations match the refreshed site", async ({
  page,
}) => {
  await page.goto("/");

  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    /Culture-led experiences\.\s*Meaningful time together\./,
  );
  await expect(
    page.getByRole("link", { name: "Plan for an Organization" }),
  ).toHaveAttribute("href", "/for-organizations");
  await expect(
    page.getByRole("link", { name: "Plan a Private Experience" }).first(),
  ).toHaveAttribute("href", "/private-experiences");
});

test("@exhaustive CONTENT-05 every approved 'Choose your Katta' card is linked", async ({
  page,
}) => {
  await page.goto("/");

  const section = page
    .locator("section")
    .filter({ hasText: "Choose your Katta" })
    .first();

  await expect(section).toBeVisible();

  const expectedDestinations = [
  "/experiences/upcoming",
  "/private-experiences",
  "/for-organizations",
];

  for (const href of expectedDestinations) {
    await expect(
      section.locator(`a[href="${href}"]`),
      `Missing homepage card ${href}`,
    ).toHaveCount(1);
  }
});

test("@exhaustive CONTENT-06 contact details remain consistent on representative surfaces", async ({
  page,
}) => {
  for (const route of ["/", "/contact"]) {
    await test.step(route, async () => {
      await page.goto(route);
      await expect(page.locator('a[href="mailto:hey@kulturekatta.com"]').first()).toBeAttached();
      await expect(page.locator('a[href="https://wa.me/919730244996"]').first()).toBeAttached();
      expect(await page.locator('a[href^="mailto:"]').evaluateAll((links) => [
        ...new Set(
          links.map((link) =>
            (link.getAttribute("href") || "")
              .slice("mailto:".length)
              .split("?")[0]
              .toLowerCase(),
          ),
        ),
      ])).toEqual(["hey@kulturekatta.com"]);
      expect(await page.locator('a[href*="wa.me/"]').evaluateAll((links) => [
        ...new Set(links.map((link) => link.getAttribute("href"))),
      ])).toEqual(["https://wa.me/919730244996"]);
    });
  }
});

test("@exhaustive CONTENT-07 public pages contain no placeholders, localhost URLs, or doubled CTA labels", async ({
  page,
}) => {
  test.setTimeout(150_000);

  const forbiddenText = /\b(?:lorem ipsum|todo|tbd|replace me|placeholder date)\b/i;

  for (const route of publicRoutes) {
    await test.step(route, async () => {
      await page.goto(route, { waitUntil: "domcontentloaded" });
      const mainText = (await page.locator("main#main-content").innerText()).replace(/\s+/g, " ");
      expect(mainText, `${route} contains placeholder copy`).not.toMatch(forbiddenText);

      const localLinks = await page.locator('a[href*="localhost"], a[href*="127.0.0.1"]').count();
      expect(localLinks, `${route} exposes a local-only URL`).toBe(0);

      const doubledLabels = await page.locator("main#main-content a").evaluateAll((links) =>
        links.flatMap((link) => {
          const text = (link.textContent || "").replace(/\s+/g, " ").trim();
          const words = text.split(" ").filter(Boolean);
          if (words.length < 2 || words.length % 2 !== 0) return [];
          const half = words.length / 2;
          return words.slice(0, half).join(" ") === words.slice(half).join(" ")
            ? [text]
            : [];
        }),
      );
      expect(doubledLabels, `${route} contains a duplicated link label`).toEqual([]);
    });
  }
});

test("@exhaustive CONTENT-08 legal pages publish current ownership, revision and archive status", async ({
  page,
}) => {
  const legalPages = [
    ["/privacy-policy", "Privacy Policy"],
    ["/terms-of-use", "Terms of Use"],
    ["/disclaimer", "Disclaimer"],
    ["/cookie-policy", "Cookie Policy"],
  ] as const;

  for (const [route, title] of legalPages) {
    await test.step(route, async () => {
      await page.goto(route, { waitUntil: "domcontentloaded" });
      const main = page.locator("main#main-content");

      await expect(main.getByRole("heading", { level: 1, name: title })).toBeVisible();
      await expect(
        main.getByText("Last updated: December 19, 2026", { exact: true }),
      ).toBeVisible();
      await expect(main).toContainText("BuffyFish (OPC) Private Limited");
      await expect(main.locator('a[href^="mailto:hey@kulturekatta.com"]')).not.toHaveCount(0);
      await expect(main.getByText("Katta Studio", { exact: true })).toHaveCount(0);

      const related = main
        .getByRole("heading", { name: "You may also want to read" })
        .locator("xpath=ancestor::section[1]");
      await expect(related.locator('a[href^="/"]')).toHaveCount(4);
    });
  }

  await page.goto("/experiences/kirigami-paper-cutting-2026-nov/terms", {
    waitUntil: "domcontentloaded",
  });
  const eventTerms = page.locator("main#main-content");
  await expect(eventTerms.getByText("Archived event terms", { exact: true })).toBeVisible();
  await expect(
    eventTerms.getByText("Last updated: November 5, 2026", { exact: true }),
  ).toBeVisible();
  await expect(eventTerms.getByText("Katta Studio", { exact: true })).toHaveCount(0);
});
