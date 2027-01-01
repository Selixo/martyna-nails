import { Navigation, Phone } from "lucide-react";
import { contact } from "@/config/navigation";
import { site } from "@/config/site";
import { OpeningHoursList } from "@/features/opening-hours/opening-hours-list";
import { OpeningStatus } from "@/features/opening-hours/opening-status";
import { ButtonLink } from "@/ui/button-link";
import { Eyebrow } from "@/ui/eyebrow";
import { LocationMap } from "./location-map";

export const LOCATION_HEADING_ID = "location-heading";

export function Location() {
  return (
    <>
      <div className="mb-9">
        <Eyebrow className="mb-3">Lokalizacja</Eyebrow>
        <h2 id={LOCATION_HEADING_ID} className="font-display text-heading-1 text-ink">
          Odwiedź nas <em className="text-brand">w Klenicy</em>
        </h2>
      </div>
      <div className="grid gap-5 lg:grid-cols-[7fr_5fr]">
        <LocationMap />
        <div className="flex flex-col gap-5.5 rounded-[2rem] bg-white p-6 shadow-card sm:p-8.5">
          <OpeningStatus pill />
          <address className="text-[0.9375rem] text-ink not-italic leading-relaxed">
            {site.address.street}
            <br />
            {site.address.postalCode} {site.address.city}
          </address>
          <OpeningHoursList />
          <p className="text-ink-muted text-xs leading-normal">
            Godziny mogą się różnić. Aktualną dostępność sprawdzisz przy rezerwacji.
          </p>
          <div className="flex flex-wrap gap-2.5">
            <ButtonLink
              href={contact.directionsHref}
              size="sm"
              leadingIcon={<Navigation aria-hidden="true" className="size-3.5" />}
            >
              Nawiguj
            </ButtonLink>
            <ButtonLink
              href={contact.phoneHref}
              variant="quiet"
              size="sm"
              leadingIcon={<Phone aria-hidden="true" className="size-3.5" />}
            >
              {site.phone.display}
            </ButtonLink>
          </div>
        </div>
      </div>
    </>
  );
}
