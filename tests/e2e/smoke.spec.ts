import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const ROUTES = ["/", "/playground", "/network", "/how-it-works", "/privacy", "/terms"] as const;

test.describe("smoke, layout, SEO, and accessibility", () => {
  for (const route of ROUTES) {
    test(`renders ${route} cleanly without errors, overflow, or WCAG AA violations`, async ({
      page,
    }) => {
      const consoleErrors: string[] = [];
      const pageErrors: string[] = [];
      const serverErrors: string[] = [];

      page.on("console", (msg) => {
        if (msg.type() === "error") {
          consoleErrors.push(msg.text());
        }
      });
      page.on("pageerror", (err) => {
        pageErrors.push(err.message);
      });
      page.on("response", (res) => {
        if (res.status() >= 500) {
          serverErrors.push(`${res.status()} ${res.url()}`);
        }
      });

      const response = await page.goto(route, { waitUntil: "networkidle" });
      expect(response).not.toBeNull();
      expect(response?.status()).toBeLessThan(400);

      const title = await page.title();
      expect(title.length).toBeLessThan(60);
      const description = await page.locator('meta[name="description"]').getAttribute("content");
      expect(description?.length).toBeGreaterThanOrEqual(150);
      expect(description?.length).toBeLessThanOrEqual(160);
      await expect(page.locator("h1")).toHaveCount(1);

      const hasHorizontalOverflow = await page.evaluate(() => {
        return document.documentElement.scrollWidth > window.innerWidth;
      });
      expect(hasHorizontalOverflow).toBe(false);

      const a11y = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();
      const severe = a11y.violations.filter(
        (v) => v.impact === "critical" || v.impact === "serious",
      );
      expect(severe).toEqual([]);

      expect(consoleErrors).toEqual([]);
      expect(pageErrors).toEqual([]);
      expect(serverErrors).toEqual([]);
    });
  }

  test("health endpoint, OpenAPI spec, llms.txt, robots.txt, sitemap.xml, and real 404 work", async ({
    request,
  }) => {
    const healthRes = await request.get("/api/health");
    expect(healthRes.status()).toBe(200);
    const health = (await healthRes.json()) as { status?: string; ok?: boolean; service?: string };
    expect(["ok", "healthy"]).toContain(health.status);
    expect(health.ok).toBe(true);
    expect(health.service).toBe("aegisflood");

    const openapiRes = await request.get("/api/openapi.json");
    expect(openapiRes.status()).toBe(200);
    const spec = (await openapiRes.json()) as { openapi?: string };
    expect(spec.openapi).toBe("3.1.0");

    const robotsRes = await request.get("/robots.txt");
    expect(robotsRes.status()).toBe(200);
    const robotsTxt = await robotsRes.text();
    expect(robotsTxt).not.toMatch(/^Disallow:\s*\/\s*$/m);
    expect(robotsTxt).toContain("GPTBot");
    expect(robotsTxt).toContain("Allow: /api/openapi.json");

    const sitemapRes = await request.get("/sitemap.xml");
    expect(sitemapRes.status()).toBe(200);

    const llmsRes = await request.get("/llms.txt");
    expect(llmsRes.status()).toBe(200);
    expect(await llmsRes.text()).toContain("# AegisFlood");

    const notFoundRes = await request.get("/definitely-not-a-page-404-check");
    expect(notFoundRes.status()).toBe(404);
  });

  test("crawlers can read the API docs without JavaScript", async ({ request }) => {
    const docsRes = await request.get("/api-docs");
    expect(docsRes.status()).toBe(200);
    expect(await docsRes.text()).toContain("<h1>");
  });

  test("homepage offers the demo video with captions and a poster", async ({ page, request }) => {
    await page.goto("/");
    const video = page.locator("#video video");
    await expect(video).toBeVisible();
    for (const path of [
      await video.getAttribute("poster"),
      await video.locator("source").getAttribute("src"),
      await video.locator("track").getAttribute("src"),
    ]) {
      const res = await request.head(path ?? "");
      expect(res.status(), `${path}`).toBe(200);
    }
  });

  test("homepage exposes a working 1200×630 social preview card", async ({ page, request }) => {
    await page.goto("/");
    const ogImage = await page.locator('meta[property="og:image"]').first().getAttribute("content");
    expect(ogImage, "missing og:image (add src/app/opengraph-image.tsx)").toBeTruthy();
    await expect(page.locator('meta[property="og:image:width"]').first()).toHaveAttribute(
      "content",
      "1200",
    );
    await expect(page.locator('meta[property="og:image:height"]').first()).toHaveAttribute(
      "content",
      "630",
    );
    await expect(page.locator('meta[name="twitter:card"]').first()).toHaveAttribute(
      "content",
      "summary_large_image",
    );

    // og:image is absolute on the production domain (metadataBase); fetch the same path locally.
    const { pathname, search } = new URL(ogImage ?? "", page.url());
    const imageRes = await request.get(`${pathname}${search}`);
    expect(imageRes.status()).toBe(200);
    expect(imageRes.headers()["content-type"]).toContain("image/");
  });

  test("footer renders dynamic year, author/support/legal links, and live system status", async ({
    page,
  }) => {
    await page.goto("/", { waitUntil: "networkidle" });
    const footer = page.locator("footer");
    await expect(footer).toBeVisible();
    await expect(footer).toContainText(String(new Date().getFullYear()));
    await expect(footer.locator('a[href^="https://tanisheesh.in"]')).toBeVisible();
    await expect(footer.locator('a[href^="https://github.com/sponsors/tanisheesh"]')).toBeVisible();
    await expect(footer.locator('a[href^="https://buymeacoffee.com/tanisheesh"]')).toBeVisible();
    await expect(footer.locator('a[href="/api-docs"]')).toBeVisible();
    await expect(footer.locator('a[href="/privacy"]')).toBeVisible();
    await expect(footer.locator('a[href="/terms"]')).toBeVisible();
    await expect(footer).toContainText(/All Systems Functional/i);
  });

  test("playground interactive Kalman debris rejection, OTA flash, and CAP broadcast work", async ({
    page,
  }) => {
    await page.goto("/playground", { waitUntil: "networkidle" });

    await page.getByRole("button", { name: /SONAR DEBRIS SPIKE/i }).click();
    await expect(page.getByText(/DEBRIS SPIKE DETECTED/i)).toBeVisible();

    await page.getByRole("tab", { name: /C\+\+ PATCHER/i }).click();
    await page.getByRole("button", { name: /FLASH OTA FIRMWARE/i }).click();
    await expect(page.getByRole("status")).toContainText(/FLASHED ESP32-S3 OTA/i);

    await page.getByRole("tab", { name: /CAP & TELEGRAM/i }).click();
    await page.getByRole("button", { name: /DISPATCH CAP \/ TELEGRAM ALERT/i }).click();
    await expect(page.getByRole("status")).toContainText(/SIMULATED_CAP_BROADCAST/i);
  });
});
