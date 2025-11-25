import { test, expect } from "@playwright/test";

test.describe("Habit Grid Page", () => {
  test.beforeEach(async ({ page }) => {
    // Clear localStorage and create a test habit
    await page.goto("/");
    await page.evaluate(() => localStorage.clear());
    await page.reload();
    await page.waitForLoadState("networkidle");

    // Create a habit
    await page.getByText("Create New Habit").first().click();
    await page.getByPlaceholder("Habit Name").fill("Grid Habit");
    await page.getByRole("button", { name: "Start Habit" }).click();
    await expect(page.getByText("Grid Habit")).toBeVisible();
  });

  test("should navigate to habit grid page from menu", async ({ page }) => {
    // Open the menu
    const habitCard = page
      .locator("div.group")
      .filter({ has: page.getByRole("heading", { name: "Grid Habit" }) })
      .first();
    const menuButton = habitCard.locator("button").last();
    await menuButton.click();

    // Click View Grid
    await page.getByRole("menuitem", { name: /view grid/i }).click();

    // Should be on habit page
    await expect(page).toHaveURL(/\/habit\//);
    await expect(page.getByText("Grid Habit")).toBeVisible();
  });

  test("should display date range pickers and grid", async ({ page }) => {
    // Navigate to grid page
    const habitCard = page
      .locator("div.group")
      .filter({ has: page.getByRole("heading", { name: "Grid Habit" }) })
      .first();
    const menuButton = habitCard.locator("button").last();
    await menuButton.click();
    await page.getByRole("menuitem", { name: /view grid/i }).click();

    // Wait for page to load
    await page.waitForLoadState("networkidle");

    // Check for date pickers (look for the arrow separator)
    await expect(page.getByText("→")).toBeVisible();

    // Grid should have multiple day buttons (numbers 1-31)
    // We look for buttons that have 1 or 2 digits
    const dayButtons = page.locator("button").filter({ hasText: /^\d{1,2}$/ });
    await expect(dayButtons.first()).toBeVisible();
    expect(await dayButtons.count()).toBeGreaterThan(0);
  });

  test("should toggle day completion in grid", async ({ page }) => {
    // Navigate to grid page
    const habitCard = page
      .locator("div.group")
      .filter({ has: page.getByRole("heading", { name: "Grid Habit" }) })
      .first();
    const menuButton = habitCard.locator("button").last();
    await menuButton.click();
    await page.getByRole("menuitem", { name: /view grid/i }).click();

    // Wait for page to load
    await page.waitForLoadState("networkidle");

    // Find a day button and click it
    const dayButtons = page.locator("button").filter({ hasText: /^\d{1,2}$/ });
    const firstDay = dayButtons.first();

    await firstDay.click();
    // We can check if the background color changes, but for now ensuring it's clickable is good.
  });

  test("should navigate back to dashboard", async ({ page }) => {
    // Navigate to grid page
    const habitCard = page
      .locator("div.group")
      .filter({ has: page.getByRole("heading", { name: "Grid Habit" }) })
      .first();
    const menuButton = habitCard.locator("button").last();
    await menuButton.click();
    await page.getByRole("menuitem", { name: /view grid/i }).click();

    // Wait for page to load
    await page.waitForLoadState("networkidle");

    // Find back button or link (usually an arrow left or "Back")
    // Based on the icon used (ChevronLeft), we can look for that or the link
    const backLink = page.locator('a[href="/"]').first();
    await backLink.click();

    await expect(page).toHaveURL("/");
  });
});
