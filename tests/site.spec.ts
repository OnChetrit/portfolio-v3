import { test, expect } from "@playwright/test";

test("portfolio content and section navigation", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("h1")).toHaveText("On Chetrit");
  await expect(
    page.getByText("Frontend Developer", { exact: true }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Scroll to explore" }).click();
  await expect(page.locator("#work h2")).toBeInViewport();
  await expect(page.getByRole("article")).toHaveCount(3);
  for (const project of await page.getByRole("article").all()) {
    await project.scrollIntoViewIfNeeded();
    await expect
      .poll(() => project.locator("img").evaluate((img) => img.naturalWidth))
      .toBeGreaterThan(0);
    await expect(project.getByText("Source")).toHaveAttribute(
      "href",
      /^https:\/\/github.com\/OnChetrit\//,
    );
  }
  await expect(page.locator("footer a").first()).toHaveAttribute(
    "href",
    "mailto:onchetrit@gmail.com",
  );
  await page.getByLabel("Back to top").click();
  await expect(page.locator("header")).toBeInViewport();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
});

test("keyboard menu supports escape and navigation", async ({ page }) => {
  await page.goto("/");
  const open = page.getByRole("button", { name: "Open menu" });
  await open.press("Enter");
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(open).toBeFocused();
  await open.click();
  await page.getByRole("dialog").getByText("Contact").click();
  await expect(page.locator("footer")).toBeInViewport();
  await expect(page.getByRole("dialog")).toBeHidden();
});
