import { site } from "@/config/site";
import { FAQ_HEADING_ID, Faq } from "@/features/faq/faq";
import { CtaBand } from "@/features/home/cta-band";
import { LOCATION_HEADING_ID, Location } from "@/features/location/location";
import { PRICING_HEADING_ID, Pricing } from "@/features/pricing/pricing";
import { Section } from "@/ui/section";

export default function Home() {
  return (
    <main className="bg-blush">
      <div className="grid min-h-dvh place-items-center px-6 pb-14 text-center">
        <div>
          <p className="mb-3 text-brand text-eyebrow uppercase">Strona w budowie</p>
          <h1 className="font-display text-display-hero">
            {site.name.split(" ")[0]} <em className="text-brand">Nails</em>
          </h1>
        </div>
      </div>
      <Section id="cennik" labelledBy={PRICING_HEADING_ID} tone="blush">
        <Pricing />
      </Section>
      <Section id="lokalizacja" labelledBy={LOCATION_HEADING_ID} tone="lilac">
        <Location />
      </Section>
      <Section
        id="faq"
        labelledBy={FAQ_HEADING_ID}
        tone="cream"
        className="pb-38 sm:pb-38 lg:pb-46"
      >
        <Faq />
        <CtaBand className="mt-24 lg:mt-32" />
      </Section>
    </main>
  );
}
