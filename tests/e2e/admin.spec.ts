import { expect, test } from "@playwright/test";

test("unauthenticated visitors are redirected away from the admin dashboard", async ({ page }) => {
  await page.goto("/admin");
  await expect(page).toHaveURL(/\/admin\/login/);
});

test("admin login route renders the staff sign-in area", async ({ page }) => {
  await page.goto("/admin/login");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Staff sign in");
});

test("robots disallows admin paths", async ({ request }) => {
  const response = await request.get("/robots.txt");
  expect(response.status()).toBe(200);
  const body = await response.text();
  expect(body).toContain("Disallow: /admin");
});

test("sitemap contains every public route and no admin route", async ({ request }) => {
  const response = await request.get("/sitemap.xml");
  expect(response.status()).toBe(200);
  const body = await response.text();
  expect(body).toContain("/admissions");
  expect(body).toContain("/school-meals");
  expect(body).not.toContain("/admin");
});
