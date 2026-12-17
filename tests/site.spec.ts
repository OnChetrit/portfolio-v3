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

test("scroll motion follows progress and reverses", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  const scrollTo = async (position: "start" | "signature" | "end") =>
    page.evaluate((position) => {
      const top =
        position === "signature"
          ? document.querySelector("#home")!.clientHeight - innerHeight
          : position === "end"
            ? document.body.scrollHeight
            : 0;
      window.scrollTo({ top, behavior: "instant" });
    }, position);
  const mark = page.locator(".signature");
  await expect(mark).toHaveCSS("opacity", "0");
  await scrollTo("signature");
  await expect(mark).toHaveCSS("opacity", "1");
  await expect(mark.locator("path")).toHaveCSS("stroke-dashoffset", "0px");
  await expect(page.locator(".track")).toHaveCSS("opacity", "1");
  await scrollTo("end");
  await expect(page.locator(".links a").first()).toHaveCSS("opacity", "1");
  await scrollTo("start");
  await expect(mark).toHaveCSS("opacity", "0");
  await expect(page.locator("header")).toBeVisible();
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(mark).toHaveCSS("display", "none");
  await expect(page.locator(".hero")).toHaveCSS("position", "relative");
  await expect(page.locator("footer h2")).toHaveCSS("opacity", "1");
});
