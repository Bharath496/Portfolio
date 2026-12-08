import { expect, test } from "@playwright/test";

test("all primary portfolio pages render", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /Turning curiosity into useful technology/i })).toBeVisible();

  const routes = [
    ["/about", /Curiosity first/i],
    ["/projects", /Ideas turned into/i],
    ["/skills", /Skills with/i],
    ["/experience", /Professional experience/i],
    ["/contact", /Good work starts/i],
    ["/lab", /Explore the work/i]
  ] as const;

  for (const [path, heading] of routes) {
    await page.goto(path);
    await expect(page.getByRole("heading", { name: heading })).toBeVisible();
  }
});

test("project cards open detailed case studies", async ({ page }) => {
  await page.goto("/projects");
  await page.getByRole("link", { name: /Explore case study/i }).first().click();
  await expect(page).toHaveURL(/\/projects\/ai-chatbot$/);
  await expect(page.getByRole("heading", { name: /AI Chatbot Web App/i })).toBeVisible();
  await expect(page.getByRole("heading", { name: /Architecture at a glance/i })).toBeVisible();
  await expect(page.getByText(/No model training or fine-tuning is claimed/i)).toBeVisible();
});

test("project status filters only show matching projects", async ({ page }) => {
  await page.goto("/projects");
  await page.getByRole("button", { name: "Planned", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Personal AI Assistant" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Animekin" })).toHaveCount(0);
});

test("AI Lab includes an API flow explainer and regression playground", async ({ page }) => {
  await page.goto("/lab");
  await expect(page.getByRole("heading", { name: /Linear regression, in motion/i })).toBeVisible();
  await expect(page.getByRole("heading", { name: /Follow a real integration pattern/i })).toBeVisible();
  await page.getByRole("button", { name: /Animekin · GET/i }).click();
  await expect(page.getByText("https://api.jikan.moe/v4/anime?q=one%20piece")).toBeVisible();
  await page.getByRole("button", { name: /Next step/i }).click();
  await expect(page.getByText("STEP 2 OF 5")).toBeVisible();
});

test("portfolio assistant answers a bounded project question without storing it", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Open portfolio assistant" }).click();
  await page.getByRole("textbox", { name: "Ask the portfolio assistant" }).fill("Which projects has Bharath built?");
  await page.getByRole("button", { name: "Send" }).click();
  await expect(page.getByText(/AI Chatbot Web App and Animekin are completed/i)).toBeVisible();
  await expect(page.getByText(/No transcripts are saved/i)).toBeVisible();
});

test("mobile navigation opens and routes without horizontal overflow", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Open menu" }).click();
  await page.getByRole("link", { name: "Projects", exact: true }).click();
  await expect(page).toHaveURL(/\/projects$/);
  await expect(page.getByRole("heading", { name: /Ideas turned into/i })).toBeVisible();
  const dimensions = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    page: document.documentElement.scrollWidth
  }));
  expect(dimensions.page).toBeLessThanOrEqual(dimensions.viewport + 1);
});
