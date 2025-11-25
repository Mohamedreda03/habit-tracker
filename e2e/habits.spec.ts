import { test, expect } from "@playwright/test";

test.describe("Habit Tracker App", () => {
  test.beforeEach(async ({ page }) => {
    // Clear localStorage before each test to start fresh
    await page.goto("/");
    await page.evaluate(() => localStorage.clear());
    await page.reload();
    // Wait for the app to be ready
    await page.waitForLoadState("networkidle");
  });

  test("should display the dashboard", async ({ page }) => {
    // Check main elements are visible with increased timeout for initial load
    await expect(page.getByText("Good Morning")).toBeVisible({
      timeout: 10000,
    });
    await expect(page.getByText("Today's Progress")).toBeVisible();
  });

  test("should create a new habit", async ({ page }) => {
    // Click create habit button (there might be multiple if empty state is shown)
    await page.getByText("Create New Habit").first().click();

    // Wait for dialog to open
    await expect(page.getByRole("dialog")).toBeVisible();

    // Fill in habit details
    await page.getByPlaceholder("Habit Name").fill("Exercise Daily");

    // Click Start Habit button
    await page.getByRole("button", { name: "Start Habit" }).click();

    // Verify habit was created
    await expect(page.getByText("Exercise Daily")).toBeVisible();
  });

  test("should toggle habit completion", async ({ page }) => {
    // Create a habit first
    await page.getByText("Create New Habit").first().click();
    await page.getByPlaceholder("Habit Name").fill("Test Habit");
    await page.getByRole("button", { name: "Start Habit" }).click();

    // Wait for habit to appear
    await expect(page.getByText("Test Habit")).toBeVisible();

    // Find the habit card by looking for the h3 with the text, then finding the parent card
    // The card has the class 'group' and contains the h3
    const habitCard = page
      .locator("div.group")
      .filter({ has: page.getByRole("heading", { name: "Test Habit" }) })
      .first();

    // The check button is the first button in the card
    const checkButton = habitCard.locator("button").first();

    await checkButton.click();

    // Verify visual change - the button should have a green background class
    await expect(checkButton).toHaveClass(/bg-emerald-500/);
  });

  test("should delete a habit", async ({ page }) => {
    // Create a habit first
    await page.getByText("Create New Habit").first().click();
    await page.getByPlaceholder("Habit Name").fill("Habit to Delete");
    await page.getByRole("button", { name: "Start Habit" }).click();

    // Wait for habit to appear
    await expect(page.getByText("Habit to Delete")).toBeVisible();

    // Open the menu
    const habitCard = page
      .locator("div.group")
      .filter({ has: page.getByRole("heading", { name: "Habit to Delete" }) })
      .first();
    // The menu button is the last button in the card (after the check button)
    const menuButton = habitCard.locator("button").last();
    await menuButton.click();

    // Click delete option
    await page.getByRole("menuitem", { name: /delete/i }).click();

    // Verify habit was deleted
    await expect(page.getByText("Habit to Delete")).not.toBeVisible();
  });

  test("should add a note to a habit", async ({ page }) => {
    // Create a habit first
    await page.getByText("Create New Habit").first().click();
    await page.getByPlaceholder("Habit Name").fill("Note Test Habit");
    await page.getByRole("button", { name: "Start Habit" }).click();

    // Wait for habit to appear
    await expect(page.getByText("Note Test Habit")).toBeVisible();

    // Open the menu
    const habitCard = page
      .locator("div.group")
      .filter({ has: page.getByRole("heading", { name: "Note Test Habit" }) })
      .first();
    const menuButton = habitCard.locator("button").last();
    await menuButton.click();

    // Click Add Note option
    await page.getByRole("menuitem", { name: /add note/i }).click();

    // Note dialog should open
    await expect(page.getByRole("dialog")).toBeVisible();

    // Fill note (using textarea)
    await page.locator("textarea").fill("This is a test note");

    // Save note
    await page.getByRole("button", { name: /save/i }).click();

    // Dialog should close
    await expect(page.getByRole("dialog")).not.toBeVisible();
  });
});
