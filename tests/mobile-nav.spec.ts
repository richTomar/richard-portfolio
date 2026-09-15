import { expect, test, type Page } from "@playwright/test";

// The toggle button's accessible name flips between "Open menu" and "Close
// menu" as state changes, so it can't be captured once by getByRole(name)
// and reused — that locator would stop matching after the first tap. This
// helper always resolves against the stable aria-controls attribute instead.
function getToggle(page: Page) {
  return page.locator('button[aria-controls="mobile-nav"]');
}

test.describe("Mobile navigation", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("hamburger opens the menu", async ({ page }) => {
    const toggle = getToggle(page);
    await expect(toggle).toBeVisible();
    await expect(toggle).toHaveAttribute("aria-expanded", "false");

    await toggle.tap();

    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    await expect(toggle).toHaveAccessibleName("Close menu");
    await expect(page.getByRole("navigation", { name: "Mobile" })).toBeVisible();
  });

  test("tapping the hamburger again closes the menu", async ({ page }) => {
    const toggle = getToggle(page);
    await toggle.tap();
    await expect(page.getByRole("navigation", { name: "Mobile" })).toBeVisible();

    await toggle.tap();

    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await expect(page.getByRole("navigation", { name: "Mobile" })).toBeHidden();
  });

  test("tapping outside the menu closes it", async ({ page }) => {
    const toggle = getToggle(page);
    await toggle.tap();
    await expect(page.getByRole("navigation", { name: "Mobile" })).toBeVisible();

    // Tap (real touch, not a mouse click) a point guaranteed to be outside
    // the panel but inside the dismissible backdrop area below it.
    const viewport = page.viewportSize();
    if (!viewport) throw new Error("no viewport size available");
    await page.touchscreen.tap(viewport.width / 2, viewport.height - 10);

    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await expect(page.getByRole("navigation", { name: "Mobile" })).toBeHidden();
  });

  test("a navigation link closes the menu and scrolls to the right section", async ({ page }) => {
    const toggle = getToggle(page);
    await toggle.tap();

    const mobileNav = page.getByRole("navigation", { name: "Mobile" });
    await mobileNav.getByRole("link", { name: "Projects" }).tap();

    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await expect(page).toHaveURL(/#projects$/);
    await expect(page.locator("#projects")).toBeInViewport();
  });

  test("every nav link scrolls to a real, matching section", async ({ page }) => {
    const sections = [
      ["About", "#about"],
      ["Data & AI", "#data-ai"],
      ["Projects", "#projects"],
      ["Skills", "#skills"],
      ["Education", "#education"],
      ["Achievements", "#achievements"],
      ["Contact", "#contact"],
    ] as const;

    for (const [label, id] of sections) {
      await getToggle(page).tap();
      await page.getByRole("navigation", { name: "Mobile" }).getByRole("link", { name: label }).tap();
      await expect(page.locator(id)).toBeInViewport();
    }
  });

  test("no horizontal overflow at mobile width", async ({ page }) => {
    const { scrollWidth, clientWidth } = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
    }));
    expect(scrollWidth).toBeLessThanOrEqual(clientWidth + 1);
  });

  test("primary call-to-action buttons are tappable", async ({ page }) => {
    const viewProjects = page.getByRole("link", { name: "View Projects" });
    await expect(viewProjects).toBeVisible();
    const box = await viewProjects.boundingBox();
    expect(box).not.toBeNull();
    expect(box!.height).toBeGreaterThanOrEqual(40);

    await viewProjects.tap();
    await expect(page).toHaveURL(/#projects$/);
  });

  test("contact links point to the right destinations", async ({ page }) => {
    const contactSection = page.locator("#contact");
    await contactSection.scrollIntoViewIfNeeded();

    await expect(contactSection.getByRole("link", { name: "Email Me" })).toHaveAttribute(
      "href",
      /^mailto:/
    );
    await expect(
      contactSection.getByRole("link", { name: "GitHub", exact: true })
    ).toHaveAttribute("href", "https://github.com/richTomar");

    const whatsapp = contactSection.getByRole("link", { name: "WhatsApp Me" });
    await expect(whatsapp).toHaveAttribute("href", "https://wa.me/233536358357");
    await expect(whatsapp).toHaveAttribute("target", "_blank");
    await expect(whatsapp).toHaveAttribute("rel", "noopener noreferrer");
  });

  test("the public contact section never renders the phone number as text", async ({ page }) => {
    const contactSection = page.locator("#contact");
    await contactSection.scrollIntoViewIfNeeded();
    const text = await contactSection.innerText();
    expect(text).not.toMatch(/53\s*635\s*8357/);
    expect(text).not.toContain("+233");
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
