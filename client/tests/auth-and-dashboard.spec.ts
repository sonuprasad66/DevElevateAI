import { test, expect } from "@playwright/test";

test("signup page should render", async ({ page }) => {
  await page.goto("/signup");
  await expect(page.getByRole("heading", { name: /create your account/i })).toBeVisible();
});

test("login page should render", async ({ page }) => {
  await page.goto("/login");
  await expect(page.getByRole("heading", { name: /sign in to develevate ai/i })).toBeVisible();
});

test("protected dashboard redirects unauthenticated users", async ({ page }) => {
  await page.goto("/dashboard");
  await expect(page).toHaveURL(/\/login/);
});

test("resume and applications routes are available", async ({ page }) => {
  await page.goto("/dashboard/resume");
  await expect(page).toHaveURL(/\/login/);

  await page.goto("/dashboard/applications");
  await expect(page).toHaveURL(/\/login/);
});
