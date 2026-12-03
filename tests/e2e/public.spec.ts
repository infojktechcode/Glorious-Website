import { expect, test } from "@playwright/test";

const publicRoutes = [
  "/",
  "/about",
  "/academics",
  "/academics/playgroup",
  "/academics/pre-primary",
  "/academics/lower-primary",
  "/academics/upper-primary",
  "/academics/junior-school",
  "/academics/computer-studies",
  "/academics/german-language",
  "/admissions",
  "/facilities",
  "/school-life",
  "/school-meals",
  "/news",
  "/gallery",
  "/contact",
  "/privacy",
];

for (const route of publicRoutes) {
  test(`renders ${route} with a single main landmark`, async ({ page }) => {
    const response = await page.goto(route);
    expect(response?.status()).toBe(200);
    await expect(page.locator("main")).toHaveCount(1);
    await expect(page.getByRole("contentinfo")).toBeVisible();
  });
}

test("homepage shows the admissions strip and key sections", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText(/Admissions Ongoing/).first()).toBeVisible();
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Nurturing Bright Minds, Building Confident Futures.",
  );
  await expect(page.getByText("Computer & German Lessons").first()).toBeVisible();
  await expect(page.getByText("Balanced Diet").first()).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Welcome to Glorious Group of Schools" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Ready to enquire about admission?" }),
  ).toBeVisible();
  await expect(page.getByText("School photograph to be added")).toHaveCount(0);
});

test("academics presents the CBC statement, progression and KICD references", async ({ page }) => {
  await page.goto("/academics");
  await expect(
    page.getByText(
      "Computer and German lessons are offered to all learners from Grade 1 to Grade 9.",
      { exact: false },
    ).first(),
  ).toBeVisible();
  await expect(page.getByRole("heading", { name: "KICD curriculum resources" })).toBeVisible();
  await expect(page.getByText("Learning areas by level")).toBeVisible();

  const progression = page.getByRole("button", { name: /Stage 6/ });
  await progression.click();
  await expect(progression).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("link", { name: /Explore this stage/ })).toHaveAttribute(
    "href",
    "/academics/junior-school",
  );
});

test("programme pages explain enrichment status", async ({ page }) => {
  await page.goto("/academics/computer-studies");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Computer Studies");
  await expect(page.getByText("Official curriculum status")).toBeVisible();
  await expect(page.getByText(/not presented as a standalone official CBC learning area/i)).toBeVisible();

  await page.goto("/academics/german-language");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("German Language");
  await expect(page.getByText(/KICD publishes German designs for Grades 4–9 only/i)).toBeVisible();
});

test("gallery shows a coming-soon message without placeholders", async ({ page }) => {
  await page.goto("/gallery");
  await expect(
    page.getByText("Photos from school life are coming soon.").first(),
  ).toBeVisible();
  await expect(page.getByText("School photograph to be added")).toHaveCount(0);
});

test("admissions form blocks invalid submissions with inline errors", async ({ page }) => {
  await page.goto("/admissions");
  await page.getByRole("button", { name: "Send enquiry" }).click();
  await expect(page.getByText("Enter the parent or guardian's name")).toBeVisible();
  await expect(page.getByText("Please agree to be contacted about your enquiry")).toBeVisible();
});

test("desktop navigation reaches the contact page", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name === "mobile", "Desktop navigation is hidden on mobile");
  await page.goto("/");
  await page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "Contact" }).click();
  await expect(page).toHaveURL(/\/contact$/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Get in touch");
});

test("mobile menu opens, navigates and closes", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");
  const toggle = page.getByRole("button", { name: "Open navigation menu" });
  await expect(toggle).toBeVisible();
  await toggle.click();
  await expect(page.getByRole("navigation", { name: "Mobile navigation" })).toBeVisible();
  await page.getByRole("navigation", { name: "Mobile navigation" }).getByRole("link", { name: "Facilities" }).click();
  await expect(page).toHaveURL(/\/facilities$/);
  await expect(page.getByRole("navigation", { name: "Mobile navigation" })).toHaveCount(0);
});

test("academics dropdown links to the overview and supports the keyboard", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name === "mobile", "Desktop navigation is hidden on mobile");
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Main navigation" });
  await expect(nav.getByRole("link", { name: "Academics", exact: true })).toHaveAttribute(
    "href",
    "/academics",
  );
  await expect(nav.getByRole("link", { name: "Admissions", exact: true })).toHaveCount(0);
  await expect(
    page.getByRole("banner").getByRole("link", { name: "Enquire Today" }),
  ).toHaveAttribute("href", "/admissions");
  await expect(
    page.getByRole("banner").getByRole("link", { name: /Enquire now/i }),
  ).toHaveAttribute("href", "/admissions");
  await expect(
    page.getByRole("contentinfo").getByRole("link", { name: "Admissions", exact: true }),
  ).toHaveAttribute("href", "/admissions");

  const toggle = nav.getByRole("button", { name: /academics menu/i });
  await expect(toggle).toHaveAttribute("aria-haspopup", "menu");
  await toggle.focus();
  await expect(toggle).toHaveAttribute("aria-expanded", "true");

  const menu = nav.getByRole("menu", { name: "Academics" });
  await expect(menu.getByRole("separator")).toBeVisible();
  await page.keyboard.press("ArrowDown");
  await expect(menu.getByRole("menuitem", { name: "Playgroup" })).toBeFocused();
  await page.keyboard.press("ArrowDown");
  await expect(menu.getByRole("menuitem", { name: "Pre-Primary (PP1 & PP2)" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(toggle).toBeFocused();
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
});

test("mobile academics submenu opens on tap", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");
  await page.getByRole("button", { name: "Open navigation menu" }).click();
  const mobileNav = page.getByRole("navigation", { name: "Mobile navigation" });
  await expect(mobileNav.getByRole("link", { name: "Admissions", exact: true })).toHaveCount(0);
  const toggle = mobileNav.getByRole("button", { name: /academics menu/i });
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  await expect(
    mobileNav.getByRole("menuitem", { name: "Computer lessons" }),
  ).toBeVisible();
});

test("unknown routes show a helpful 404", async ({ page }) => {
  const response = await page.goto("/this-page-does-not-exist");
  expect(response?.status()).toBe(404);
  await expect(page.getByText("This page could not be found")).toBeVisible();
});

test("skip link is available to keyboard users", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to main content" })).toBeFocused();
});
