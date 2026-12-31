import { reviews } from "@/content/reviews";
import { site } from "./site";

export type NavLink = { href: string; label: string };

const sections = [
  { id: "galeria", label: "Galeria" },
  { id: "o-mnie", label: "O mnie" },
  { id: "doswiadczenie", label: "Doświadczenie" },
  { id: "opinie", label: "Opinie", hidden: reviews.length === 0 },
  { id: "cennik", label: "Cennik" },
  { id: "lokalizacja", label: "Lokalizacja" },
  { id: "faq", label: "FAQ" },
] as const;

/** Sections of the home page, in page order. Sections without content stay out of the menu. */
export const sectionNav: readonly NavLink[] = sections
  .filter((section) => !("hidden" in section && section.hidden))
  .map((section) => ({ href: `/#${section.id}`, label: section.label }));

export const bookingLink: NavLink = { href: "/rezerwacja", label: "Zarezerwuj wizytę" };

export const creatorLink: NavLink = { href: "/#kreator", label: "Otwórz kreator" };

export const legalNav: readonly NavLink[] = [
  { href: "/polityka-prywatnosci", label: "Polityka prywatności" },
  { href: "/regulamin", label: "Regulamin" },
];

export const contact = {
  phoneHref: `tel:${site.phone.e164}`,
  mapHref: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${site.address.street}, ${site.address.postalCode} ${site.address.city}`,
  )}`,
  directionsHref: `https://www.google.com/maps/dir/?api=1&destination=${site.geo.latitude},${site.geo.longitude}`,
} as const;
