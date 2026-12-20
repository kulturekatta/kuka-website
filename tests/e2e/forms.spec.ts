import { expect, test, type Locator, type Page } from "@playwright/test";
import {
  completionFormCases,
  openCompletionForm,
  prepareValidCompletionForm,
} from "./helpers/completion";
import {
  COOKIE_CONSENT_KEY,
  fillRequiredFields,
  preparePage,
} from "./helpers/site";

type FormCase = {
  name: string;
  route: string;
  formSelector: string;
  endpoint: string;
  success: RegExp;
  formId: string;
};

const formCases: FormCase[] = [
  {
    name: "main contact form",
    route: "/contact",
    formSelector: "#main-content form",
    endpoint: "/api/contact",
    success: /Thank you for getting in touch\. We’ve received your inquiry\./i,
    formId: "general-contact",
  },
  {
    name: "organization inquiry form",
    route: "/for-organizations#organization-inquiry",
    formSelector: "#organization-inquiry form",
    endpoint: "/api/organization-inquiry",
    success: /Your inquiry has been received/i,
    formId: "organization-inquiry",
  },
  {
    name: "private experience inquiry form",
    route: "/private-experiences",
    formSelector: "#private-enquiry form",
    endpoint: "/api/private-experiences",
    success: /Your inquiry has been sent/i,
    formId: "private-experiences",
  },
  {
    name: "collaboration inquiry form",
    route: "/partner-with-us",
    formSelector: "#partner-enquiry form",
    endpoint: "/api/partner-with-us",
    success: /Thank you for introducing yourself\. We’ve received your inquiry\./i,
    formId: "partner-with-us",
  },
];

const floatingCompletionFormCase = completionFormCases.find(
  (formCase) => formCase.floating,
);

if (!floatingCompletionFormCase) {
  throw new Error("Floating contact completion case is missing");
}

async function mockSuccessfulSubmission(page: Page, endpoint: string) {
  await page.route(`**${endpoint}`, async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        success: true,
        message: "Mock submission accepted.",
      }),
    });
  });
}

async function submitForm(form: Locator) {
  await form
    .locator('button[type="submit"], input[type="submit"]')
    .last()
    .click();
}

async function enableAdvertisingMeasurement(page: Page) {
  await page.route("https://connect.facebook.net/**", async (route) => {
    await route.abort();
  });

  await page.evaluate((consentKey) => {
    window.localStorage.setItem(consentKey, "accepted");
    window.dispatchEvent(new Event("kuka:cookie-consent-changed"));
  }, COOKIE_CONSENT_KEY);
}

async function getTrackedLeadFormIds(page: Page) {
  return page.evaluate(() => {
    const fbq = (
      window as typeof window & {
        fbq?: { queue?: unknown[][] };
      }
    ).fbq;

    return (fbq?.queue || [])
      .filter((entry) => entry[0] === "track" && entry[1] === "Lead")
      .map((entry) => {
        const details = entry[2] as { form_id?: string } | undefined;
        return details?.form_id;
      });
  });
}

async function prepareValidForm(form: Locator) {
  await fillRequiredFields(form);

  const quickCheck = form
    .locator(
      'input[placeholder*="Enter the answer" i], input[type="number"][required]:visible',
    )
    .first();

  if ((await quickCheck.count()) > 0) {
    await quickCheck.fill("9");
    await expect(quickCheck).toHaveValue("9");
  }

}

test.beforeEach(async ({ page }) => {
  await preparePage(page);
});

for (const formCase of formCases) {
  test(`${formCase.name}: required validation blocks an empty submission`, async ({
    page,
  }) => {
    let apiRequests = 0;
    page.on("request", (request) => {
      if (new URL(request.url()).pathname === formCase.endpoint) {
        apiRequests += 1;
      }
    });

    await page.goto(formCase.route);
    const form = page.locator(formCase.formSelector).first();
    await expect(form).toBeVisible();

    await submitForm(form);

    expect(
      await form.evaluate((element) =>
        (element as HTMLFormElement).checkValidity(),
      ),
    ).toBe(false);
    expect(
      await form.locator(":invalid").count(),
      `${formCase.name} should expose at least one invalid required field`,
    ).toBeGreaterThan(0);
    expect(apiRequests).toBe(0);
  });

  test(`${formCase.name}: mocked successful submission reaches the success state`, async ({
    page,
  }) => {
    await mockSuccessfulSubmission(page, formCase.endpoint);
    await page.goto(formCase.route);
    await enableAdvertisingMeasurement(page);

    const form = page.locator(formCase.formSelector).first();
    await expect(form).toBeVisible();
    await prepareValidForm(form);

    const requestPromise = page.waitForRequest((request) => {
      return (
        request.method() === "POST" &&
        new URL(request.url()).pathname === formCase.endpoint
      );
    });

    await submitForm(form);
    await requestPromise;

    await expect(
      page.locator("#main-content").getByText(formCase.success).first(),
    ).toBeVisible();
    await expect.poll(() => getTrackedLeadFormIds(page)).toEqual([
      formCase.formId,
    ]);
  });

  test(`${formCase.name}: privacy link is present and correctly linked`, async ({
    page,
  }) => {
    await page.goto(formCase.route);
    const form = page.locator(formCase.formSelector).first();
    const privacyLink = form
      .getByRole("link", { name: "Privacy Policy" })
      .first();

    await expect(privacyLink).toBeVisible();
    await expect(privacyLink).toHaveAttribute("href", "/privacy-policy");
  });
}

test("main contact form shows a server error without losing the page", async ({
  page,
}) => {
  await page.route("**/api/contact", async (route) => {
    await route.fulfill({
      status: 500,
      contentType: "application/json",
      body: JSON.stringify({
        success: false,
        message: "Mock server error for automated testing.",
      }),
    });
  });

  await page.goto("/contact");
  const form = page.locator("#main-content form").first();
  await fillRequiredFields(form);
  await submitForm(form);

  await expect(form.getByRole("alert")).toContainText("Please try again or contact us by email or WhatsApp.");
  await expect(page.locator("main#main-content")).toBeVisible();
});

test("floating contact form validates and submits safely with a mocked API", async ({
  page,
}) => {
  await mockSuccessfulSubmission(page, "/api/floating-contact");
  const form = await openCompletionForm(page, floatingCompletionFormCase);
  await enableAdvertisingMeasurement(page);
  const dialog = page.getByRole("dialog", { name: "Let’s start a conversation." });

  await submitForm(form);
  expect(
    await form.evaluate((element) =>
      (element as HTMLFormElement).checkValidity(),
    ),
  ).toBe(false);

  await prepareValidCompletionForm(form);
  const requestPromise = page.waitForRequest((request) => {
    return (
      request.method() === "POST" &&
      new URL(request.url()).pathname === "/api/floating-contact"
    );
  });
  await submitForm(form);
  await requestPromise;

  await expect(dialog.getByRole("status")).toBeVisible();
  await expect.poll(() => getTrackedLeadFormIds(page)).toEqual([
    "floating-contact",
  ]);
});

test("successful inquiry does not emit a Lead event without optional-cookie consent", async ({
  page,
}) => {
  await mockSuccessfulSubmission(page, "/api/contact");
  await page.goto("/contact");

  const form = page.locator("#main-content form").first();
  await prepareValidForm(form);
  await submitForm(form);

  await expect(
    page.locator("#main-content").getByText(/We’ve received your inquiry/i).first(),
  ).toBeVisible();
  await expect.poll(() => getTrackedLeadFormIds(page)).toEqual([]);
});
