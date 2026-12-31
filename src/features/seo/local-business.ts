import { absoluteUrl, site } from "@/config/site";
import { openingHours } from "@/content/opening-hours";
import { type Service, serviceCategories, services } from "@/content/services";
import type { DayHours, Weekday } from "@/domain/opening-hours";

const SCHEMA_DAYS: Record<Weekday, string> = {
  0: "Sunday",
  1: "Monday",
  2: "Tuesday",
  3: "Wednesday",
  4: "Thursday",
  5: "Friday",
  6: "Saturday",
};

/** Groups days with the same hours into schema.org OpeningHoursSpecification entries. */
export function openingHoursSpecification(hours: readonly DayHours[]) {
  const groups = new Map<string, { opens: string; closes: string; days: Weekday[] }>();
  for (const h of hours) {
    if (!h.opensAt || !h.closesAt) continue;
    const key = `${h.opensAt}-${h.closesAt}`;
    const group = groups.get(key) ?? { opens: h.opensAt, closes: h.closesAt, days: [] };
    group.days.push(h.weekday);
    groups.set(key, group);
  }
  return [...groups.values()].map((g) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: g.days.map((d) => SCHEMA_DAYS[d]),
    opens: g.opens,
    closes: g.closes,
  }));
}

function offer(service: Service) {
  const base = { "@type": "Offer", itemOffered: { "@type": "Service", name: service.name } };
  if (service.price === null) return base;
  if (service.priceFrom) {
    return {
      ...base,
      priceSpecification: {
        "@type": "PriceSpecification",
        minPrice: service.price,
        priceCurrency: "PLN",
      },
    };
  }
  return { ...base, price: service.price, priceCurrency: "PLN" };
}

/** Lowest price of a full service (add-ons and decorations excluded), e.g. "od 60 zł". */
export function priceRange(list: readonly Service[]): string {
  const prices = list
    .filter((s) => !s.addOn && s.categoryId !== "zdobienia")
    .map((s) => s.price)
    .filter((price): price is number => price !== null);
  return `od ${Math.min(...prices)} zł`;
}

/** schema.org NailSalon for the whole site. No ratings until there are real reviews. */
export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "NailSalon",
    "@id": absoluteUrl("/#salon"),
    name: site.name,
    slogan: site.tagline,
    description: site.description,
    url: absoluteUrl("/"),
    image: absoluteUrl("/og-image.png"),
    logo: absoluteUrl("/icons/icon-512.png"),
    telephone: site.phone.e164,
    priceRange: priceRange(services),
    currenciesAccepted: "PLN",
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      postalCode: site.address.postalCode,
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      addressCountry: site.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: site.geo.latitude,
      longitude: site.geo.longitude,
    },
    hasMap: `https://www.google.com/maps/search/?api=1&query=${site.geo.latitude},${site.geo.longitude}`,
    openingHoursSpecification: openingHoursSpecification(openingHours),
    sameAs: [site.instagram.url],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Cennik",
      itemListElement: serviceCategories.map((category) => ({
        "@type": "OfferCatalog",
        name: category.label,
        itemListElement: services.filter((s) => s.categoryId === category.id).map(offer),
      })),
    },
  };
}
