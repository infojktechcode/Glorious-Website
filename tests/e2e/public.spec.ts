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
  await expect(page.getByText("School photograph to be added").first()).toBeVisible();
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

test("gallery shows all five labelled placeholder categories", async ({ page }) => {
  await page.goto("/gallery");
  const headings = [
    "School Buildings & Compound",
    "Learners in School Uniforms",
    "Classrooms & Computer Laboratory",
    "Teachers & Learner Interaction",
    "Sports, Events & Extracurricular Activities",
  ];
  for (const heading of headings) {
    await expect(page.getByRole("heading", { name: heading })).toBeVisible();
  }
  await expect(page.getByText("School photograph to be added").first()).toBeVisible();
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
