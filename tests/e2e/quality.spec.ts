import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const PAGES = [
  "/",
  "/work/document-ai-law-firm/",
  "/work/bilingual-knowledge-platform/",
  "/work/ai-health-coach/",
  "/work/sourcely/",
  "/nothing-here/",
];

for (const theme of ["light", "dark"] as const) {
  for (const path of PAGES) {
    test(`${path} has no accessibility problems (${theme})`, async ({ page }) => {
      await page.addInitScript((value) => localStorage.setItem("theme", value), theme);
      await page.emulateMedia({ reducedMotion: "reduce" }); // judge the settled page, not mid-animation
      await page.goto(path);
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();
      expect(results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(", ")}`)).toEqual(
        [],
      );
    });
  }
}

test("pages are sent with security headers and a content security policy", async ({ request }) => {
  const response = await request.get("/");
  const headers = response.headers();
  expect(headers["content-security-policy"]).toContain("default-src 'self'");
  expect(headers["content-security-policy"]).toContain("frame-ancestors 'none'");
  expect(headers["x-content-type-options"]).toBe("nosniff");
  expect(headers["x-frame-options"]).toBe("DENY");
  expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
});

test("every page has a title, description and canonical link for search and sharing", async ({ page }) => {
  for (const path of PAGES.slice(0, -1)) {
    await page.goto(path);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /.{40,}/);
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute("content", /.+/);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /^https:\/\//);
    await expect(page.locator('meta[http-equiv="Content-Security-Policy"]')).toHaveCount(1);
  }
});

test("search engines get a sitemap with every page and a robots file", async ({ request }) => {
  const sitemap = await (await request.get("/sitemap.xml")).text();
  for (const path of PAGES.slice(0, -1)) expect(sitemap).toContain(`${path}</loc>`);
  expect(await (await request.get("/robots.txt")).text()).toContain("Sitemap:");
});
