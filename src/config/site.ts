/**
 * Salon details used across the site, metadata and structured data.
 * Items marked TO CONFIRM are listed in docs/content-to-confirm.md for Martyna.
 */
export const site = {
  name: "Martyna Nails Studio",
  shortName: "Martyna Nails",
  tagline: "Sztuka, którą nosisz",
  description:
    "Stylizacja paznokci w Klenicy: manicure, hybryda, żel, przedłużanie i zdobienia. Zaprojektuj swój zestaw w kreatorze i umów wizytę online.",
  /** Absolute URL without a trailing slash. Set NEXT_PUBLIC_SITE_URL per environment. */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  /** Search engines may index the site only when this is true (production, after launch). */
  indexable: process.env.SITE_INDEXABLE === "true",
  locale: "pl_PL",
  phone: { display: "+48 570 033 312", e164: "+48570033312" },
  address: {
    street: "ul. Kręta 13",
    postalCode: "66-133",
    city: "Klenica",
    region: "lubuskie",
    country: "PL",
  },
  geo: { latitude: 51.9942614, longitude: 15.7908705 },
  instagram: {
    handle: "luxurynails.klenica",
    url: "https://www.instagram.com/luxurynails.klenica/",
  },
  colors: { background: "#fce8ee", brand: "#c2306b" },
} as const;

export const telHref = `tel:${site.phone.e164}`;

/** Absolute URL for a path on this site, e.g. absoluteUrl("/cennik"). */
export function absoluteUrl(path = "/"): string {
  return `${site.url}${path.startsWith("/") ? path : `/${path}`}`;
}
