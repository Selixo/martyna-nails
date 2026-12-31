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

test("footer links to booking, contact, Instagram and legal pages", async ({ page }) => {
  await page.goto("/");
  const footer = page.getByRole("contentinfo");

  await expect(footer.getByRole("link", { name: "Zarezerwuj wizytę" })).toHaveAttribute(
    "href",
    "/rezerwacja",
  );
  await expect(
    footer.locator("address").getByRole("link", { name: /\+48 570 033 312/ }),
  ).toHaveAttribute("href", /^tel:\+48/);
  await expect(footer.getByRole("link", { name: /Instagram/ })).toHaveAttribute("rel", /noopener/);
  await expect(footer.getByRole("link", { name: "Regulamin" })).toBeVisible();
});

test("footer shows whether the salon is open, in the salon's time zone", async ({ page }) => {
  // Monday 2026-12-28, 10:00 in Warsaw: open until 18:00.
  await page.clock.setFixedTime(new Date("2026-12-28T09:00:00Z"));
  await page.goto("/");
  const footer = page.getByRole("contentinfo");
  await expect(footer.getByText("Otwarte teraz · do 18:00")).toBeVisible();

  // Saturday 2026-12-26, 16:00 in Warsaw: closed until Monday.
  await page.clock.setFixedTime(new Date("2026-12-26T15:00:00Z"));
  await page.reload();
  await expect(footer.getByText("Zamknięte · otwieramy w poniedziałek o 9:00")).toBeVisible();
});

test("home page ends with a way to book or open the creator", async ({ page }) => {
  await page.goto("/");
  const band = page.getByRole("region", { name: /Twoje paznokcie/ });
  await expect(band.getByRole("link", { name: "Umów wizytę" })).toHaveAttribute(
    "href",
    "/rezerwacja",
  );
  await expect(band.getByRole("link", { name: "Otwórz kreator" })).toHaveAttribute(
    "href",
    "/#kreator",
  );
});
