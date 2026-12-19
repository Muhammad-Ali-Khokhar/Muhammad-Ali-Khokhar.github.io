import { expect, test } from "@playwright/test";

test("the home page says who, what and how to get in touch", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/Muhammad Ali Khokhar · AI\/ML Engineer/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("I build AI systems");
  for (const name of ["Problems I've solved", "Demos of what I build", "What I can build for you"]) {
    await expect(page.getByRole("heading", { name })).toBeVisible();
  }
  await expect(page.getByRole("link", { name: /WhatsApp \+92 321 7989537/ })).toBeVisible();
});

test("the CV downloads as a PDF from the hero", async ({ page }) => {
  await page.goto("/");
  const link = page.getByRole("link", { name: "Download CV" }).first();
  await expect(link).toBeVisible();
  const href = await link.getAttribute("href");
  const response = await page.request.get(href ?? "");
  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toContain("application/pdf");
});

test("the menu jumps to sections of the page", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Services" }).click();
  await expect(page).toHaveURL(/#services$/);
  await expect(page.getByRole("heading", { name: "What I can build for you" })).toBeInViewport();
});

test("a case study opens from its card and leads on to the next one", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: /Document AI for a Canadian real-estate law firm/ }).click();
  await expect(page).toHaveURL(/\/work\/document-ai-law-firm\/$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Clerks stopped retyping mortgage files");
  await expect(page.getByRole("heading", { name: "Results" })).toBeVisible();

  await page.getByRole("navigation", { name: "More case studies" }).getByRole("link").first().click();
  await expect(page).toHaveURL(/\/work\/bilingual-knowledge-platform\/$/);
  await page.getByRole("link", { name: "← All work" }).click();
  await expect(page).toHaveURL(/\/#work$/);
});

test("the Sourcely demo card leads to how it is built", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: /How it's built/ }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Extracted data you can check in one click",
  );
  await expect(page.getByText("99.5%")).toBeVisible();
});

test("dark mode is remembered across pages and reloads", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Switch between light and dark" }).click();
  await expect(page.locator("html")).toHaveClass(/dark/);
  await page.reload();
  await expect(page.locator("html")).toHaveClass(/dark/);
  await page.goto("/work/sourcely/");
  await expect(page.locator("html")).toHaveClass(/dark/);
});

test("an unknown address shows a helpful 404", async ({ page }) => {
  const response = await page.goto("/nothing-here/");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "This page doesn't exist" })).toBeVisible();
  await page.getByRole("link", { name: "Back to the home page" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toContainText("I build AI systems");
});

test("on a phone nothing overflows sideways and the menu button still works @mobile", async ({ page }) => {
  for (const path of ["/", "/work/document-ai-law-firm/", "/work/echosign-sign-language/", "/nope/"]) {
    await page.goto(path);
    // Compare with the layout width (clientWidth): on phones innerWidth grows to fit wide content.
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow, path).toBeLessThanOrEqual(0);
  }
  await page.goto("/");
  await page.getByRole("link", { name: "Let's talk" }).click();
  await expect(page.getByRole("heading", { name: /Have documents, data or a process/ })).toBeInViewport();
});

test("on a phone the menu opens, jumps to a section and closes @mobile", async ({ page }) => {
  await page.goto("/");
  const button = page.getByRole("button", { name: "Open menu" });
  await expect(button).toHaveAttribute("aria-expanded", "false");
  await button.click();
  const menu = page.getByRole("navigation", { name: "Sections" });
  await expect(menu).toBeVisible();
  await menu.getByRole("link", { name: "Services" }).click();
  await expect(page).toHaveURL(/#services$/);
  await expect(page.getByRole("heading", { name: "What I can build for you" })).toBeInViewport();
  await expect(menu).toBeHidden();
  await page.getByRole("button", { name: "Open menu" }).click();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("navigation", { name: "Sections" })).toBeHidden();
});

test("on a phone the hero shows the work console @mobile", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText("Documents", { exact: true }).first()).toBeVisible();
});

test("everything is readable without JavaScript", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("/");
  await page.waitForTimeout(1200); // entrance animations are CSS: they finish without scripts
  for (const text of ["I build AI systems", "Problems I've solved", "Have documents, data or a process"]) {
    const opacity = await page
      .getByText(text, { exact: false })
      .first()
      .evaluate((el) => Number(getComputedStyle(el).opacity));
    expect(opacity, text).toBe(1);
  }
  await context.close();
});

test("with motion turned off, nothing animates", async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: "reduce" });
  const page = await context.newPage();
  await page.goto("/");
  const running = await page.evaluate(
    () =>
      document.getAnimations().filter((a) => a.playState === "running" && !(a instanceof CSSTransition))
        .length,
  );
  expect(running).toBe(0);
  await expect(page.getByText("2.5+ yrs").first()).toBeVisible();
  await context.close();
});
