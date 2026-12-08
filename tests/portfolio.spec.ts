import { expect, test } from "@playwright/test";

test("all primary portfolio pages render", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /Building useful things with technology/i })).toBeVisible();

  const routes = [
    ["/about", /Curiosity first/i],
    ["/projects", /Ideas turned into/i],
    ["/skills", /A practical technical toolkit/i],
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


test("contact form prepares a mail draft without pretending to send it", async ({ page }) => {
  await page.goto("/contact");
  await page.getByLabel("Your name").fill("Test Visitor");
  await page.getByLabel("Your email").fill("visitor@example.com");
  await page.getByLabel(/Organisation/).fill("Example Studio");
  await page.getByLabel("Subject").fill("Internship discussion");
  await page.getByLabel("Message").fill("I would like to discuss an internship opportunity.");
  await page.getByRole("button", { name: /Prepare email/i }).click();
  await expect(page.getByRole("status")).toContainText("Email draft prepared. It has not been sent.");
  const link = page.getByRole("link", { name: /Open your email app/i });
  await expect(link).toHaveAttribute("href", /mailto:k\.bharath6474@gmail\.com/);
  await expect(link).toHaveAttribute("href", /Internship%20discussion/);
});

test("assistant exposes verified project links and a Tamil voice option", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Open portfolio assistant" }).click();
  await page.getByRole("textbox", { name: "Ask the portfolio assistant" }).fill("open Animekin live demo");
  await page.getByRole("button", { name: "Send" }).click();
  const action = page.getByRole("link", { name: /Open Animekin live demo/i });
  await expect(action).toHaveAttribute("href", "https://bharath496.github.io/Animekin/");
  const language = page.getByRole("combobox", { name: "Voice input language" });
  await language.selectOption("ta-IN");
  await expect(language).toHaveValue("ta-IN");
});
