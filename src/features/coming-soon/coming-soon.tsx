import { ArrowLeft, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { contact } from "@/config/navigation";
import { site } from "@/config/site";
import { openingHours } from "@/content/opening-hours";
import { groupOpeningHours } from "@/domain/opening-hours";
import { daysLabel, hoursLabel } from "@/features/opening-hours/model/labels";
import { ButtonLink } from "@/ui/button-link";
import { GlossyNail, type NailPattern, SoapBubble } from "@/ui/decor";
import { Eyebrow } from "@/ui/eyebrow";
import { InstagramIcon } from "@/ui/icons";
import { TextLink } from "@/ui/text-link";

type ComingSoonProps = {
  eyebrow: string;
  title: ReactNode;
  lead: string;
};

const fan: readonly { color: string; pattern: NailPattern; rotate: number; lift: number }[] = [
  { color: "#f7b1ca", pattern: "plain", rotate: -28, lift: 18 },
  { color: "#fff8f4", pattern: "french", rotate: -14, lift: 6 },
  { color: "#c2306b", pattern: "plain", rotate: 0, lift: 0 },
  { color: "#a79bd9", pattern: "dots", rotate: 14, lift: 6 },
  { color: "#f4eeea", pattern: "flowers", rotate: 28, lift: 18 },
];

const openDays = groupOpeningHours(openingHours)
  .filter((group) => group.opensAt)
  .map((group) => `${daysLabel(group).short} ${hoursLabel(group)}`);

export function ComingSoon({ eyebrow, title, lead }: ComingSoonProps) {
  return (
    <main className="relative isolate grid min-h-dvh place-items-center overflow-hidden bg-blush px-5.5 pt-16 pb-30 text-center">
      <SoapBubble size={120} style={{ left: "10%", top: "18%" }} className="max-sm:hidden" />
      <SoapBubble size={70} style={{ right: "12%", top: "30%" }} className="max-sm:hidden" />
      <SoapBubble size={50} style={{ left: "24%", bottom: "14%" }} />

      <div className="flex max-w-140 flex-col items-center">
        <div aria-hidden="true" className="mb-8 flex items-end justify-center">
          {fan.map((nail, index) => (
            <div
              key={nail.color}
              className="-mx-1.5 w-12 sm:w-14"
              style={{ rotate: `${nail.rotate}deg`, translate: `0 ${nail.lift}px` }}
            >
              <GlossyNail id={`soon-nail-${index}`} color={nail.color} pattern={nail.pattern} />
            </div>
          ))}
        </div>

        <Eyebrow className="mb-3">{eyebrow}</Eyebrow>
        <h1 className="font-display text-display-band text-ink">{title}</h1>
        <p className="mt-5 max-w-115 text-base text-ink-muted leading-relaxed">{lead}</p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink
            href={contact.phoneHref}
            leadingIcon={<Phone aria-hidden="true" className="size-4" />}
          >
            {site.phone.display}
          </ButtonLink>
          <ButtonLink
            href={site.instagram.url}
            variant="quiet"
            leadingIcon={<InstagramIcon size={16} />}
          >
            Instagram
          </ButtonLink>
        </div>

        <p className="mt-7 text-ink-muted text-sm leading-relaxed">
          <span className="block sm:inline">
            {site.address.street}, {site.address.city}
          </span>
          {openDays.map((days, index) => (
            <span key={days} className="whitespace-nowrap">
              <span aria-hidden="true" className={index === 0 ? "max-sm:hidden" : undefined}>
                {" · "}
              </span>
              {days}
            </span>
          ))}
        </p>

        <TextLink
          href="/"
          emphasis="accent"
          icon={<ArrowLeft aria-hidden="true" className="mt-0.5 size-4 flex-none" />}
          className="mt-8 text-sm"
        >
          Wróć na stronę główną
        </TextLink>
      </div>
    </main>
  );
}
