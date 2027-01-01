import { Phone } from "lucide-react";
import { contact } from "@/config/navigation";
import { site } from "@/config/site";
import { faq } from "@/content/faq";
import { ButtonLink } from "@/ui/button-link";
import { GlossyNail, SoapBubble, Twinkle } from "@/ui/decor";
import { Eyebrow } from "@/ui/eyebrow";
import { InstagramIcon } from "@/ui/icons";
import { FaqAccordion } from "./faq-accordion";

export const FAQ_HEADING_ID = "faq-heading";

export function Faq() {
  return (
    <div className="grid items-start gap-10 lg:grid-cols-[5fr_7fr] lg:gap-14">
      <div className="relative">
        <Eyebrow className="mb-3">FAQ</Eyebrow>
        <h2 id={FAQ_HEADING_ID} className="font-display text-heading-1 text-ink">
          Masz pytania? <em className="text-brand">Mamy odpowiedzi</em>
        </h2>
        <p className="mt-4.5 max-w-95 text-[0.9375rem] text-ink-muted leading-[1.7]">
          Najczęstsze pytania przed pierwszą wizytą. Nie znalazłaś odpowiedzi? Napisz albo zadzwoń.
        </p>
        <div className="mt-6 flex flex-wrap gap-2.5">
          <ButtonLink
            href={contact.phoneHref}
            size="sm"
            leadingIcon={<Phone aria-hidden="true" className="size-3.5" />}
          >
            Zadzwoń
          </ButtonLink>
          <ButtonLink
            href={site.instagram.url}
            variant="quiet"
            size="sm"
            leadingIcon={<InstagramIcon size={14} />}
          >
            Napisz na Instagramie
          </ButtonLink>
        </div>
        <FaqArt />
      </div>

      <FaqAccordion items={faq} />
    </div>
  );
}

function FaqArt() {
  return (
    <div aria-hidden="true" className="relative mt-7.5 hidden h-42.5 lg:block">
      <SoapBubble size={120} style={{ left: 150, top: 0 }} />
      <div className="absolute top-2.5 left-10 w-23 -rotate-16">
        <div className="motion-safe:animate-nail-bob">
          <GlossyNail id="faq-nail" color="#a79bd9" pattern="dots" />
        </div>
      </div>
      <Twinkle style={{ left: 250, top: 140 }} />
    </div>
  );
}
