import { test, expect } from "@playwright/test";

test("portfolio content and section navigation", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("h1")).toHaveText("On Chetrit.");
  await expect(
    page.getByText("Frontend Developer", { exact: true }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Scroll to explore" }).click();
  await expect(page.locator("#work h2")).toBeInViewport();
  const work = page.locator("#work");
  await expect(work.locator(".cover")).toHaveCount(3);
  for (const title of ["Wayfare", "Snippet Studio", "Looper"]) {
    await expect(work.locator("article h3")).toHaveText(title);
    await work.getByRole("button", { name: "Preview " + title }).click();
    const modal = page.getByRole("dialog");
    await expect(modal).toBeVisible();
    await expect
      .poll(() => modal.locator("img").evaluate((img) => img.naturalWidth))
      .toBeGreaterThan(0);
    await page.keyboard.press("Escape");
    await expect(modal).toBeHidden();
    await expect(work.getByText("Source")).toHaveAttribute(
      "href",
      /^https:\/\/github.com\/OnChetrit\//,
    );
    await work.getByLabel("Next project").click();
  }
  await expect(work.locator("article h3")).toHaveText("Wayfare");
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

test("scrolling rotates the record artwork and reversing restores it", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  const frame = page.locator(".bloom");
  await page.evaluate(() => window.scrollTo({ top: 300, behavior: "instant" }));
  await expect(frame).not.toHaveAttribute("transform", "rotate(0 300 300)");
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await expect(frame).toHaveAttribute("transform", "rotate(0 300 300)");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.evaluate(() => window.scrollTo({ top: 300, behavior: "instant" }));
  await expect(frame).toHaveAttribute("transform", "rotate(0 300 300)");
});
test("animated menu opens, closes and navigates after reopening", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const open = page.getByLabel("Open menu");
  await open.click();
  const link = page.locator("dialog nav a").last();
  await expect(link).toHaveCSS("opacity", "1");
  await page.keyboard.press("Escape");
  await expect(open).toBeFocused();
  await open.click();
  await link.click();
  await expect(page.locator("header dialog")).toBeHidden();
  await expect(page.locator("footer")).toBeInViewport();
});

test("copy email provides feedback", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-write"]);
  await page.goto("/#contact");
  await page.getByRole("button", { name: "Copy email address" }).click();
  await expect(page.getByRole("status")).toHaveText("Copied!");
});

test("Side A loads from a direct link and supports keyboard navigation", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/#work");
  const work = page.locator("#work");
  await expect(work.locator("h2")).toBeInViewport();
  await expect(work.locator(".crate")).toHaveCSS("transform", "none");
  await work.locator(".current").focus();
  await page.keyboard.press("ArrowLeft");
  await expect(work.locator("article h3")).toHaveText("Looper");
  await page.keyboard.press("ArrowRight");
  await expect(work.locator("article h3")).toHaveText("Wayfare");
  await expect(page.locator(".bio")).toHaveCSS("color", "rgb(245, 237, 219)");
});
test("Side B offers six strings, a clear shot, fishing and a reversible riddle", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  await page.getByRole("link", { name: "Side B" }).first().click();
  const side = page.locator("#side-b");
  await expect(side).toBeInViewport();
  const strings = side.getByRole("button", { name: /Play .* string/ });
  await expect(strings).toHaveCount(6);
  for (const button of await strings.all()) await button.click();
  const select = (name: string) =>
    side.getByRole("button", { name, exact: true }).click();
  await select("Snooker");
  await select("Play a snooker shot");
  await expect(side.locator(".redBall")).toHaveCSS("opacity", "0");
  await select("Fishing");
  await select("Cast a fishing line");
  await expect(side.locator(".cast")).toBeVisible();
  await select("Riddles");
  await select("Reveal answer");
  await expect(side.getByText(/A vinyl record/)).toBeVisible();
  await select("Read again");
  await expect(side.getByText(/What am I/)).toBeVisible();
  expect(errors).toEqual([]);
});
