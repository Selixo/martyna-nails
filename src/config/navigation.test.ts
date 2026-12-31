import { describe, expect, it } from "vitest";
import { reviews } from "@/content/reviews";
import { contact, sectionNav } from "./navigation";

describe("sectionNav", () => {
  it("links to home page sections by anchor", () => {
    expect(sectionNav.every((link) => link.href.startsWith("/#"))).toBe(true);
  });

  it("hides the reviews section while there are no real reviews", () => {
    const hasReviews = sectionNav.some((link) => link.href === "/#opinie");
    expect(hasReviews).toBe(reviews.length > 0);
  });
});

describe("contact", () => {
  it("dials the salon number, opens the address on a map and plans a route there", () => {
    expect(contact.phoneHref).toMatch(/^tel:\+48\d{9}$/);
    expect(decodeURIComponent(contact.mapHref)).toContain("Kręta 13");
    expect(contact.directionsHref).toMatch(
      /^https:\/\/www\.google\.com\/maps\/dir\/\?api=1&destination=[\d.]+,[\d.]+$/,
    );
  });
});
