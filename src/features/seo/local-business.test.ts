import { describe, expect, it } from "vitest";
import { faq } from "@/content/faq";
import { openingHours } from "@/content/opening-hours";
import { reviews } from "@/content/reviews";
import { services } from "@/content/services";
import { localBusinessJsonLd, openingHoursSpecification, priceRange } from "./local-business";

describe("openingHoursSpecification", () => {
  it("groups days with the same hours and skips closed days", () => {
    const spec = openingHoursSpecification(openingHours);
    expect(spec).toContainEqual({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "18:00",
    });
    expect(spec.flatMap((s) => s.dayOfWeek)).not.toContain("Sunday");
  });
});

describe("priceRange", () => {
  it("starts from the cheapest main service, ignoring add-ons and decorations", () => {
    expect(priceRange(services)).toBe("od 60 zł");
  });
});

describe("localBusinessJsonLd", () => {
  const data = localBusinessJsonLd();

  it("describes a nail salon with address, phone and hours", () => {
    expect(data["@type"]).toBe("NailSalon");
    expect(data.address.addressLocality).toBe("Klenica");
    expect(data.telephone).toMatch(/^\+48\d{9}$/);
    expect(data.openingHoursSpecification.length).toBeGreaterThan(0);
  });

  it("lists every service in the offer catalog", () => {
    const count = data.hasOfferCatalog.itemListElement.reduce(
      (n, c) => n + c.itemListElement.length,
      0,
    );
    expect(count).toBe(services.length);
  });

  it("has no ratings or reviews (none are real yet)", () => {
    expect(JSON.stringify(data)).not.toMatch(/aggregateRating|"review"/);
  });
});

describe("content", () => {
  it("has unique service ids and positive or individually quoted prices", () => {
    expect(new Set(services.map((s) => s.id)).size).toBe(services.length);
    expect(services.every((s) => s.price === null || s.price > 0)).toBe(true);
  });

  it("has no placeholder answers in the FAQ", () => {
    expect(faq.every((item) => item.answer.length > 0 && !item.answer.includes("["))).toBe(true);
  });

  it("does not ship draft content to an indexable production site", () => {
    const drafts = faq.filter((item) => item.draft).map((item) => item.id);
    if (process.env.SITE_INDEXABLE === "true") expect(drafts).toEqual([]);
  });

  it("ships no reviews until real ones are collected", () => {
    expect(reviews).toHaveLength(0);
  });
});
