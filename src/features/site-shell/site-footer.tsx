import { MapPin, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { bookingLink, contact, legalNav, sectionNav } from "@/config/navigation";
import { site } from "@/config/site";
import { OpeningStatus } from "@/features/opening-hours/opening-status";
import { cn } from "@/lib/utils";
import { Eyebrow } from "@/ui/eyebrow";
import { IconLink } from "@/ui/icon-link";
import { InstagramIcon } from "@/ui/icons";
import { LinkList, type LinkListItem } from "@/ui/link-list";
import { LogoLink } from "@/ui/logo";

function Inner({ children, className }: { children: ReactNode; className: string }) {
  return <div className={cn("mx-auto max-w-6xl px-5.5 md:px-20", className)}>{children}</div>;
}

const navItems: LinkListItem[] = [...sectionNav, { ...bookingLink, emphasis: "accent" }];

const contactItems: LinkListItem[] = [
  {
    href: contact.phoneHref,
    label: <span className="whitespace-nowrap">{site.phone.display}</span>,
    icon: <Phone aria-hidden="true" className="mt-0.5 size-4 flex-none text-brand-soft" />,
  },
  {
    href: contact.mapHref,
    label: (
      <>
        {site.address.street}
        <br />
        {site.address.postalCode} {site.address.city}
      </>
    ),
    icon: <MapPin aria-hidden="true" className="mt-0.5 size-4 flex-none text-brand-soft" />,
  },
];

export function SiteFooter() {
  return (
    <footer
      data-tone="dark"
      className="footer-glow relative -mt-14 overflow-hidden rounded-t-[2rem] bg-plum pt-6 text-white sm:rounded-t-section"
    >
      <Inner className="grid gap-12 py-14 md:grid-cols-2 lg:grid-cols-[1.7fr_1fr_1.3fr]">
        <div className="flex flex-col gap-6 md:col-span-2 lg:col-span-1">
          <LogoLink tone="dark" />
          <p className="font-display text-heading-2 text-white italic">
            Do zobaczenia
            <br />
            <span className="text-brand-soft">w Klenicy</span>
          </p>
          <p className="max-w-80 font-light text-sm text-white/60 leading-relaxed">
            {site.description}
          </p>
          <IconLink
            tone="dark"
            href={site.instagram.url}
            label={`Instagram @${site.instagram.handle}`}
          >
            <InstagramIcon />
          </IconLink>
        </div>

        <div>
          <Eyebrow tone="dark" className="mb-5">
            Nawigacja
          </Eyebrow>
          <LinkList
            items={navItems}
            navLabel="Nawigacja w stopce"
            tone="dark"
            className="font-light text-sm"
          />
        </div>

        <div>
          <Eyebrow tone="dark" className="mb-5">
            Kontakt
          </Eyebrow>
          <address className="not-italic">
            <LinkList items={contactItems} tone="dark" className="font-light text-sm" />
          </address>
          <OpeningStatus tone="dark" stacked className="mt-5" />
        </div>
      </Inner>

      <div aria-hidden="true" className="mx-auto h-px max-w-6xl bg-white/5" />

      <Inner className="flex flex-wrap items-center justify-between gap-3 pt-6 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
        <p className="font-light text-white/55 text-xs">
          © {new Date().getFullYear()} {site.name}. Wszelkie prawa zastrzeżone.
        </p>
        <LinkList
          items={legalNav}
          navLabel="Dokumenty prawne"
          direction="horizontal"
          separated
          tone="dark"
          emphasis="subtle"
          className="font-light text-xs"
        />
      </Inner>
    </footer>
  );
}
