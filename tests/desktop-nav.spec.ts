import { expect, test } from "@playwright/test";

test.describe("Desktop navigation", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("desktop navigation is visible and the hamburger is hidden", async ({ page }) => {
    await expect(page.getByRole("navigation", { name: "Primary" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Open menu" })).toBeHidden();
  });

  test("desktop nav links scroll to the right section", async ({ page }) => {
    const primaryNav = page.getByRole("navigation", { name: "Primary" });

    await primaryNav.getByRole("link", { name: "Skills" }).click();
    await expect(page).toHaveURL(/#skills$/);
    await expect(page.locator("#skills")).toBeInViewport();

    await primaryNav.getByRole("link", { name: "Contact" }).click();
    await expect(page).toHaveURL(/#contact$/);
    await expect(page.locator("#contact")).toBeInViewport();
  });

  test("no horizontal overflow at desktop width", async ({ page }) => {
    const { scrollWidth, clientWidth } = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
    }));
    expect(scrollWidth).toBeLessThanOrEqual(clientWidth + 1);
  });

  test("key sections render without layout breakage", async ({ page }) => {
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.locator("#projects")).toBeVisible();
    await expect(page.locator("#contact")).toBeVisible();
    await expect(page.getByRole("contentinfo")).toBeVisible();
  });

  test("projects render in strict status order: Live, then Completed, then In Development", async ({
    page,
  }) => {
    const titles = await page.locator("#projects h3").allInnerTexts();
    expect(titles).toEqual([
      "Northlake STEM Academy",
      "Crown & Craft Barbershop",
      "Rejuvenate Fitness Club",
      "AI Customer Communication System",
      "SportFlow",
      "Trade-Trust — AI Trade Assistant",
    ]);
  });
});
