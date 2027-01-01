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
  await expect(footer.getByText("Otwarte teraz")).toBeVisible();
  await expect(footer.getByText("do 18:00")).toBeVisible();

  // Saturday 2026-12-26, 16:00 in Warsaw: closed until Monday.
  await page.clock.setFixedTime(new Date("2026-12-26T15:00:00Z"));
  await page.reload();
  await expect(footer.getByText("Zamknięte")).toBeVisible();
  await expect(footer.getByText("otwieramy w poniedziałek o 9:00")).toBeVisible();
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

test("FAQ keeps one answer open at a time", async ({ page }) => {
  await page.goto("/");
  const faq = page.getByRole("region", { name: /Masz pytania/ });
  const first = faq.getByRole("button", { name: /Jak umówić wizytę/ });
  const second = faq.getByRole("button", { name: /Ile trwa wizyta/ });

  await expect(first).toHaveAttribute("aria-expanded", "true");
  await expect(faq.getByText(/Najszybciej online/)).toBeVisible();

  await second.click();
  await expect(second).toHaveAttribute("aria-expanded", "true");
  await expect(first).toHaveAttribute("aria-expanded", "false");

  await second.click();
  await expect(second).toHaveAttribute("aria-expanded", "false");

  await expect(faq.getByText(/Najszybciej online/)).toBeAttached();
  await expect(faq.getByRole("link", { name: "Zadzwoń" })).toHaveAttribute(
    "href",
    "tel:+48570033312",
  );
  await expect(faq.getByRole("link", { name: /Napisz na Instagramie/ })).toHaveAttribute(
    "rel",
    "noopener noreferrer",
  );
});

for (const { path, heading } of [
  { path: "/rezerwacja", heading: /Już niedługo/ },
  { path: "/polityka-prywatnosci", heading: /Dokument w przygotowaniu/ },
  { path: "/regulamin", heading: /Dokument w przygotowaniu/ },
]) {
  test(`${path} shows a coming soon page that search engines skip`, async ({ page }) => {
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1, name: heading })).toBeVisible();
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
    await expect(page.getByRole("link", { name: "Wróć na stronę główną" })).toHaveAttribute(
      "href",
      "/",
    );
  });
}

test("location shows today's hours and a route to the salon", async ({ page }) => {
  // Saturday 2027-01-02, 10:00 in Warsaw.
  await page.clock.setFixedTime(new Date("2027-01-02T09:00:00Z"));
  await page.goto("/");
  const location = page.getByRole("region", { name: /Odwiedź nas/ });

  await expect(location.getByRole("img", { name: /Mapa: Martyna Nails Studio/ })).toBeVisible();
  await expect(location.getByText("Otwarte teraz")).toBeVisible();
  await expect(location.locator("li[data-today]")).toHaveText(/Sobota.*9:00–15:00/);
  await expect(location.getByRole("link", { name: "Nawiguj" })).toHaveAttribute(
    "href",
    /google\.com\/maps\/dir\/\?api=1&destination=/,
  );
});

test("pricing lists every service and lines up the creator buttons", async ({ page }) => {
  await page.goto("/");
  const pricing = page.getByRole("region", { name: /Przejrzyste ceny/ });

  await expect(pricing.getByRole("article")).toHaveCount(4);
  await expect(pricing.getByText("Manicure z hybrydą")).toBeVisible();
  await expect(pricing.getByText("wycena indywidualna")).toBeVisible();

  const buttons = pricing.getByRole("link", { name: "Zaprojektuj w kreatorze" });
  await expect(buttons).toHaveCount(3);
  await expect(buttons.first()).toHaveAttribute("href", "/?kategoria=manicure#kreator");

  if ((page.viewportSize()?.width ?? 0) >= 1280) {
    const tops = await buttons.evaluateAll((links) =>
      links.map((link) => Math.round(link.getBoundingClientRect().top)),
    );
    expect(new Set(tops).size).toBe(1);
  }
});
