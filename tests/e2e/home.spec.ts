import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("home page loads with no accessibility violations", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/Martyna/);
  const { violations } = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag22aa"])
    .analyze();
  expect(violations).toEqual([]);
});

test("home page has complete metadata and structured data", async ({ page, request }) => {
  await page.goto("/");
  const head = page.locator("head");

  await expect(page.locator("html")).toHaveAttribute("lang", "pl");
  await expect(head.locator('meta[name="description"]')).toHaveAttribute("content", /Klenic/);
  await expect(head.locator('link[rel="canonical"]')).toHaveCount(1);
  await expect(head.locator('meta[property="og:image"]')).toHaveAttribute(
    "content",
    /opengraph-image/,
  );
  await expect(head.locator('meta[property="og:locale"]')).toHaveAttribute("content", "pl_PL");
  await expect(head.locator('meta[name="twitter:card"]')).toHaveAttribute(
    "content",
    "summary_large_image",
  );
  await expect(head.locator('link[rel="manifest"]')).toHaveCount(1);
  await expect(head.locator('link[rel="apple-touch-icon"]')).toHaveCount(1);

  const jsonLd = await page.locator('script[type="application/ld+json"]').first().textContent();
  const salon = JSON.parse(jsonLd ?? "{}");
  expect(salon["@type"]).toBe("NailSalon");
  expect(salon.address.addressLocality).toBe("Klenica");

  for (const path of ["/robots.txt", "/sitemap.xml", "/manifest.webmanifest", "/og-image.png"]) {
    expect((await request.get(path)).ok(), path).toBe(true);
  }
});
