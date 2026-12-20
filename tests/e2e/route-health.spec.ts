import { expect, test } from "@playwright/test";
import {
  preparePage,
  publicRoutes,
  redirectCases,
} from "./helpers/site";

const retiredRecruitmentRoutes = new Set([
  "/work-with-us",
]);

const retiredStudioRoutes = [
  "/katta-studio",
  "/katta-studio/growth-clinic",
  "/katta-studio/festive-business",
  "/katta-studio/work-with-us",
];

test.beforeEach(async ({ page }) => {
  await preparePage(page);
});

for (const route of publicRoutes.filter((route) => !retiredRecruitmentRoutes.has(route))) {
  test(`route health: ${route}`, async ({ page }) => {
    const pageErrors: string[] = [];
    page.on("pageerror", (error) => pageErrors.push(error.message));

    const response = await page.goto(route, { waitUntil: "domcontentloaded" });

    expect(response, `No navigation response was returned for ${route}`).not.toBeNull();
    expect(response?.status(), `${route} returned an error status`).toBeLessThan(400);
    await expect(page.locator("main#main-content")).toBeVisible();
    await expect(page.locator("h1").first()).toBeVisible();
    await expect(page).toHaveTitle(/\S+/);

    await page.waitForTimeout(150);
    expect(pageErrors, `Browser errors on ${route}`).toEqual([]);
  });
}

test("the intentional missing route returns the 404 response", async ({ page }) => {
  const response = await page.goto(
    "/this-route-should-not-exist-kuka-stabilization-check",
    { waitUntil: "domcontentloaded" },
  );

  expect(response?.status()).toBe(404);
});

test("responses expose build and commit references", async ({ request }) => {
  const response = await request.get("/");
  const commitHeader = response.headers()["x-kulturekatta-commit"];
  const buildHeader = response.headers()["x-kulturekatta-build"];

  expect(commitHeader).toMatch(
    /^[a-zA-Z0-9][a-zA-Z0-9._-]{0,79}$/,
  );
  expect(buildHeader).toMatch(
    /^[a-zA-Z0-9][a-zA-Z0-9._-]{0,79}$/,
  );

  if (process.env.COMMIT_REF) {
    expect(commitHeader).toBe(process.env.COMMIT_REF);
  }
  if (process.env.BUILD_ID) {
    expect(buildHeader).toBe(process.env.BUILD_ID);
  }
});

test("public entry points expose no Studio brand links or contact choice", async ({ page }) => {
  for (const route of ["/", "/contact", "/about", "/our-team", "/search?q=studio"]) {
    await page.goto(route, { waitUntil: "domcontentloaded" });
    await expect(page.locator('a[href^="/katta-studio"]')).toHaveCount(0);
    await expect(page.getByText("Katta Studio", { exact: true })).toHaveCount(0);
    await expect(page.locator('option[value="studio"]')).toHaveCount(0);
  }
});

for (const [source, destination] of redirectCases) {
  test(`redirect: ${source} → ${destination}`, async ({ page }) => {
    const response = await page.goto(source, { waitUntil: "domcontentloaded" });

    expect(response?.status()).toBeLessThan(400);
    const { pathname, hash } = new URL(page.url());
    expect(pathname + hash).toBe(destination);
  });
}

for (const route of retiredRecruitmentRoutes) {
  test(`retired recruitment route returns 404: ${route}`, async ({ page }) => {
    const response = await page.goto(route, { waitUntil: "domcontentloaded" });
    expect(response?.status()).toBe(404);
  });
}

for (const route of retiredStudioRoutes) {
  test(`retired Studio route returns 404 without an interim redirect: ${route}`, async ({ page }) => {
    const response = await page.goto(route, { waitUntil: "domcontentloaded" });
    expect(response?.status()).toBe(404);
    expect(new URL(page.url()).pathname).toBe(route);
  });
}

for (const endpoint of ["/api/growth-clinic", "/api/festive-business"]) {
  test(`retired Studio endpoint is unavailable: ${endpoint}`, async ({ request }) => {
    const response = await request.post(endpoint, { data: {} });
    expect(response.status()).toBe(404);
  });
}

test("retired recruitment submission endpoint rejects public applications", async ({ request }) => {
  const response = await request.post("/api/work-with-us", { data: {} });
  expect(response.status()).toBe(410);
});
