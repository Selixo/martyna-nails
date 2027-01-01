import { ArrowRight } from "lucide-react";
import { bookingLink, creatorLink } from "@/config/navigation";
import { site } from "@/config/site";
import { cn } from "@/lib/utils";
import { ButtonLink } from "@/ui/button-link";
import { GlossyNail, type NailPattern, SoapBubble, Twinkle } from "@/ui/decor";

const tickerItems = [
  "Manicure hybrydowy",
  "Manicure żelowy",
  "Nail art",
  "Przedłużanie",
  `${site.address.city}, ${site.address.street}`,
];

/** The raspberry band that closes the home page: book now, or design the set first. */
export function CtaBand({ className }: { className?: string }) {
  return (
    <section
      data-tone="brand"
      aria-labelledby="cta-band-title"
      className={cn(
        "relative isolate overflow-hidden rounded-[2rem] bg-brand text-white shadow-[0_30px_70px_rgb(194_48_107/0.3)] md:rounded-[2.75rem]",
        className,
      )}
    >
      <SoapBubble
        size={64}
        style={{ left: "6%", bottom: -128 }}
        rising={{ duration: 9 }}
        className="max-md:hidden"
      />
      <SoapBubble
        size={40}
        style={{ left: "40%", bottom: -128 }}
        rising={{ duration: 7, delay: -3 }}
        className="max-md:hidden"
      />
      <Twinkle style={{ left: "52%", top: "18%" }} className="text-brand-mist max-md:hidden" />
      <Twinkle style={{ left: "90%", top: "70%" }} delay={-1.5} className="text-brand-mist" />
      <Twinkle
        style={{ left: "36%", top: "78%" }}
        delay={-0.7}
        small
        className="text-brand-mist max-md:hidden"
      />

      <div className="relative grid items-center gap-6 px-5.5 pt-9 pb-5 md:grid-cols-[1.15fr_0.85fr] md:px-16 md:pt-15 md:pb-10">
        <div>
          <p className="inline-flex items-center gap-2 rounded-pill bg-brand-deep/55 px-3.5 py-1.75 font-semibold text-xs uppercase tracking-[0.14em]">
            <span aria-hidden="true" className="size-1.75 rounded-full bg-open-glow" />
            Rezerwacja online 24/7
          </p>
          <h2 id="cta-band-title" className="mt-4.5 font-display text-display-band">
            Twoje paznokcie,
            <br />
            <em className="text-brand-mist">Twoje zasady</em>
          </h2>
          <p className="mt-4.5 max-w-110 text-base text-white/90 leading-relaxed">
            Zarezerwuj termin w minutę albo najpierw zaprojektuj stylizację w kreatorze — cenę
            zobaczysz od razu.
          </p>
          <div className="mt-6.5 flex flex-wrap gap-3">
            <ButtonLink
              href={bookingLink.href}
              variant="white"
              size="lg"
              icon={<ArrowRight aria-hidden="true" className="size-4" />}
            >
              Umów wizytę
            </ButtonLink>
            <ButtonLink href={creatorLink.href} variant="outline" size="lg">
              Otwórz kreator
            </ButtonLink>
          </div>
        </div>
        <NailArt />
      </div>

      <div aria-hidden="true" className="relative overflow-hidden border-white/20 border-t py-4">
        <div className="flex w-max motion-safe:animate-marquee">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex items-center gap-6.5 pr-6.5">
              {tickerItems.map((item) => (
                <span key={item} className="flex items-center gap-6.5 whitespace-nowrap">
                  <span className="font-display text-[1.625rem] text-white/85 italic">{item}</span>
                  <span className="text-brand-mist text-xs">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

type BandNail = {
  x: number;
  y: number;
  width: number;
  rotate: number;
  duration: number;
  delay: number;
  color: string;
  pattern: NailPattern;
};

const nails: readonly BandNail[] = [
  {
    x: 70,
    y: 40,
    width: 96,
    rotate: -18,
    duration: 5.6,
    delay: -1,
    color: "#fff8f4",
    pattern: "plain",
  },
  {
    x: 180,
    y: 20,
    width: 120,
    rotate: 6,
    duration: 6.4,
    delay: -3,
    color: "#f6b29a",
    pattern: "french",
  },
  {
    x: 300,
    y: 90,
    width: 86,
    rotate: 22,
    duration: 5,
    delay: -2,
    color: "#f4eeea",
    pattern: "flowers",
  },
];

function NailArt() {
  return (
    <div aria-hidden="true" className="relative h-28 md:h-90">
      <div className="absolute top-0 left-1/2 h-90 w-100 origin-top -translate-x-1/2 max-md:scale-45">
        <div className="absolute top-[52%] left-1/2 size-75 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/12 max-md:hidden" />
        {nails.map((nail, index) => (
          <div
            key={nail.color}
            className="absolute"
            style={{ left: nail.x, top: nail.y, width: nail.width, rotate: `${nail.rotate}deg` }}
          >
            <div
              className="motion-safe:animate-nail-bob"
              style={{ animationDuration: `${nail.duration}s`, animationDelay: `${nail.delay}s` }}
            >
              <GlossyNail id={`band-nail-${index}`} color={nail.color} pattern={nail.pattern} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
