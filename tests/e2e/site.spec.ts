import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const routes = [
  "/",
  "/about",
  "/artists",
  "/artists/sessions",
  "/artists/hub",
  "/artists/festival",
  "/artists/mentoring",
  "/access-programme",
  "/partnership",
  "/apply",
  "/faq",
  "/contact",
  "/privacy",
  "/accessibility",
];

test.describe("routes", () => {
  for (const route of routes) {
    test(`${route} renders its main heading`, async ({ page }) => {
      const response = await page.goto(route);
      expect(response?.ok()).toBe(true);
      await expect(page.locator("main h1").first()).toBeVisible();
    });
  }
});

test("primary navigation reaches the artist overview", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name === "mobile");
  await page.goto("/");
  await page.getByText("Artists", { exact: true }).click();
  await page.getByRole("link", { name: "Pathway overview" }).click();
  await expect(page).toHaveURL(/\/artists$/);
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: /one pathway\. four ways forward/i,
    }),
  ).toBeVisible();
});

test("desktop dropdown closes when clicking outside", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name === "mobile");
  await page.goto("/");

  await page.getByText("Artists", { exact: true }).click();
  await expect(page.getByRole("link", { name: "Pathway overview" })).toBeVisible();

  await page.getByRole("main").click({ position: { x: 20, y: 20 } });
  await expect(page.getByRole("link", { name: "Pathway overview" })).toBeHidden();
});

test("mobile menu opens, navigates, and closes", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "mobile");
  await page.goto("/");
  const toggle = page.getByRole("button", { name: "Toggle navigation" });

  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  await page.getByRole("link", { name: "About", exact: true }).click();
  await expect(page).toHaveURL(/\/about$/);
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
});

test("contact form serializes for Netlify", async ({ page }) => {
  let submittedBody = "";
  await page.route("**/", async (route) => {
    if (route.request().method() === "POST") {
      submittedBody = route.request().postData() || "";
      await route.fulfill({ status: 200, body: "OK" });
      return;
    }
    await route.continue();
  });

  await page.goto("/contact");
  const form = page.locator('form[name="contact"]');
  await form.getByLabel("Your name *").fill("Test Artist");
  await form.getByLabel("Email address *").fill("artist@example.com");
  await form.getByLabel("Reason for contacting us *").selectOption(
    "Artist opportunity",
  );
  await form.getByLabel("Message *").fill("I would like to know more.");
  await form.getByRole("checkbox").check();
  await form.getByRole("button", { name: "Send enquiry" }).click();

  await expect(page.getByRole("status")).toContainText("Thank you");
  const params = new URLSearchParams(submittedBody);
  expect(params.get("form-name")).toBe("contact");
  expect(params.get("email")).toBe("artist@example.com");
  expect(params.get("privacy-consent")).toBe("yes");
});

test("home page has no serious accessibility violations", async ({ page }) => {
  await page.goto("/");
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
    .analyze();

  expect(
    results.violations.filter((violation) =>
      ["serious", "critical"].includes(violation.impact || ""),
    ),
  ).toEqual([]);
});
