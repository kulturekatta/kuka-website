import { expect, test } from "@playwright/test";

const ACTIVE_FORM_ENDPOINTS = [
  "/api/contact",
  "/api/floating-contact",
  "/api/organization-inquiry",
  "/api/partner-with-us",
  "/api/private-experiences",
] as const;

test("pages expose the enforced security policy without blocking app assets", async ({ page }) => {
  const failedAppResources: string[] = [];
  const isAppAsset = (url: string, resourceType: string) => {
    const pathname = new URL(url).pathname;
    return (
      ["script", "stylesheet"].includes(resourceType) &&
      pathname.startsWith("/_next/static/")
    );
  };

  page.on("requestfailed", (request) => {
    if (isAppAsset(request.url(), request.resourceType())) {
      failedAppResources.push(
        `${request.resourceType()}: ${request.url()} — ${request.failure()?.errorText}`,
      );
    }
  });
  page.on("response", (assetResponse) => {
    const request = assetResponse.request();
    if (
      isAppAsset(assetResponse.url(), request.resourceType()) &&
      assetResponse.status() >= 400
    ) {
      failedAppResources.push(
        `${request.resourceType()}: ${assetResponse.status()} ${assetResponse.url()}`,
      );
    }
  });

  const response = await page.goto("/", { waitUntil: "load" });

  expect(response?.status()).toBe(200);
  expect(failedAppResources).toEqual([]);
  expect(
    await page.evaluate(() =>
      Array.from(document.styleSheets).some((sheet) =>
        sheet.href?.includes("/_next/static/"),
      ),
    ),
    "A first-party Next.js stylesheet should be applied",
  ).toBe(true);

  const headers = await response!.allHeaders();
  const csp = headers["content-security-policy"];

  expect(csp).toContain("default-src 'self'");
  expect(csp).toContain(
    "script-src 'self' 'unsafe-inline'",
  );
  expect(csp).toContain("https://connect.facebook.net");
  expect(csp).toContain(
    "connect-src 'self' https://connect.facebook.net https://www.facebook.com",
  );
  expect(csp).toContain("object-src 'none'");
  expect(csp).toContain("form-action 'self'");
  expect(csp).toContain("frame-ancestors 'none'");
  expect(csp).not.toContain("*");

  expect(headers["referrer-policy"]).toBe(
    "strict-origin-when-cross-origin",
  );
  expect(headers["x-content-type-options"]).toBe("nosniff");
  expect(headers["x-frame-options"]).toBe("DENY");
  expect(headers["x-dns-prefetch-control"]).toBe("off");
  expect(headers["origin-agent-cluster"]).toBe("?1");
  expect(headers["permissions-policy"]).toContain("camera=()");
  expect(headers["permissions-policy"]).toContain("geolocation=()");
  expect(headers["permissions-policy"]).toContain("microphone=()");
  expect(headers["permissions-policy"]).toContain("payment=()");
});

for (const endpoint of ACTIVE_FORM_ENDPOINTS) {
  test(`${endpoint} rejects unsupported content types`, async ({ request }) => {
    const response = await request.post(endpoint, {
      data: "{}",
      headers: { "content-type": "text/plain" },
    });

    expect(response.status()).toBe(415);
    expect(await response.json()).toEqual({
      success: false,
      message: "Invalid submission format.",
    });
    expect(response.headers()["x-content-type-options"]).toBe("nosniff");
  });

  test(`${endpoint} rejects malformed JSON without exposing internals`, async ({
    request,
  }) => {
    const response = await request.post(endpoint, {
      data: "{not-json",
      headers: { "content-type": "application/json" },
    });

    expect(response.status()).toBe(400);
    const body = await response.json();
    expect(body).toEqual({
      success: false,
      message: "Invalid submission data.",
    });
    expect(JSON.stringify(body)).not.toMatch(/stack|resend|api[_ -]?key/i);
  });

  test(`${endpoint} rejects oversized JSON before form processing`, async ({
    request,
  }) => {
    const response = await request.post(endpoint, {
      data: JSON.stringify({ payload: "x".repeat(33 * 1024) }),
      headers: { "content-type": "application/json" },
    });

    expect(response.status()).toBe(413);
    expect(await response.json()).toEqual({
      success: false,
      message: "Submission is too large.",
    });
  });
}

