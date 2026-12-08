import { test, expect } from "@playwright/test";

const base = "http://127.0.0.1:4173";

test("desktop sections, projects, filters and modal work", async ({ page }) => {
  await page.goto(base);
  await expect(page).toHaveTitle(/Zulqarnain Saeed/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Zulqarnain");
  await expect(page.getByText("3.53 / 4.00").first()).toBeVisible();

  await page.getByRole("link", { name: "Projects", exact: true }).first().click();
  await expect(page).toHaveURL(/#projects$/);

  await page.getByRole("button", { name: "View details for Nexus Grid" }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog.getByRole("heading", { name: "Nexus Grid" })).toBeVisible();
  await expect(dialog.getByRole("link", { name: "View source" })).toHaveAttribute("href", /Nexus-Grid-Recommendation-System/);
  await dialog.getByRole("button", { name: "Close project details" }).click();
  await expect(dialog).toHaveCount(0);

  await page.getByRole("button", { name: /Explore 12 more projects/ }).click();
  await expect(page.getByRole("heading", { name: "More work and experiments" })).toBeVisible();
  await page.getByRole("button", { name: "Web & UI" }).click();
  await expect(page.getByRole("heading", { name: "Zentorix Website" })).toBeVisible();
  await page.getByRole("button", { name: "C++ & systems" }).click();
  await expect(page.getByRole("heading", { name: "Zakat Calculator" })).toBeVisible();
  await page.getByRole("button", { name: "All projects" }).click();
  await expect(page.locator("article.project-card")).toHaveCount(15);

  const thumbnails = page.locator("article.project-card img");
  const imageCount = await thumbnails.count();
  for (let index = 0; index < imageCount; index++) {
    const element = thumbnails.nth(index);
    await element.scrollIntoViewIfNeeded();
    await expect.poll(async () => element.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true);
  }
  await page.screenshot({ path: "test-results/desktop-full.png", fullPage: true });
});

test("certificates and contact actions work", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"], { origin: base });
  await page.goto(base);
  await page.getByRole("button", { name: "View all 9 certificates" }).click();
  await expect(page.getByRole("heading", { name: "Python Data Structures" })).toBeVisible();

  await page.getByLabel("Your name").fill("Portfolio Tester");
  await page.getByLabel("Your email").fill("tester@example.com");
  await page.getByLabel("Message", { exact: true }).fill("Hello. I'd like to discuss a software engineering internship.");
  await page.getByRole("button", { name: "Copy message" }).click();
  const copied = await page.evaluate(() => navigator.clipboard.readText());
  expect(copied).toContain("Portfolio Tester");
  expect(copied).toContain("zulqarnainsaeed2005@gmail.com");
  await page.getByRole("button", { name: "Copy email address" }).click();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe("zulqarnainsaeed2005@gmail.com");
});

test("printable resume is current and print action is wired", async ({ page }) => {
  await page.goto(base + "/resume.html");
  await expect(page.getByRole("heading", { name: "ZULQARNAIN SAEED" })).toBeVisible();
  await expect(page.getByText("CGPA: 3.53/4.00")).toBeVisible();
  await page.evaluate(() => {
    (window as any).__printCalled = false;
    window.print = () => { (window as any).__printCalled = true; };
  });
  await page.getByRole("button", { name: "Print / Save as PDF" }).click();
  expect(await page.evaluate(() => (window as any).__printCalled)).toBe(true);
  const pdf = await page.pdf({ format: "A4", printBackground: true });
  const pages = (pdf.toString("latin1").match(/\/Type\s*\/Page\b/g) || []).length;
  expect(pages).toBe(1);
  await page.screenshot({ path: "test-results/resume-preview.png", fullPage: true });
});

test.describe("mobile navigation", () => {
  test.use({ viewport: { width: 375, height: 812 } });
  test("menu opens, navigates and closes", async ({ page }) => {
    await page.goto(base);
    await page.getByRole("button", { name: "Open navigation menu" }).click();
    await expect(page.getByRole("button", { name: "Close navigation menu" })).toHaveAttribute("aria-expanded", "true");
    await page.getByRole("navigation", { name: "Mobile navigation" }).getByRole("link", { name: "Education" }).click();
    await expect(page).toHaveURL(/#education$/);
    await expect(page.getByRole("button", { name: "Open navigation menu" })).toHaveAttribute("aria-expanded", "false");
    await expect(page.getByRole("navigation", { name: "Mobile navigation" })).toHaveCount(0);
    await page.screenshot({ path: "test-results/mobile-full.png", fullPage: true });
  });
});
