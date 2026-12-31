import { ArrowRight } from "lucide-react";
import type { CSSProperties } from "react";
import { bookingLink, creatorLink } from "@/config/navigation";
import { site } from "@/config/site";
import { ButtonLink } from "@/ui/button-link";
import { NAIL_PATH, NAIL_SHINE_PATH, NAIL_VIEWBOX } from "@/ui/nail-shape";

const tickerItems = [
  "Manicure hybrydowy",
  "Manicure żelowy",
  "Nail art",
  "Przedłużanie",
  `${site.address.city}, ${site.address.street}`,
];

/** The raspberry band that closes the home page: book now, or design the set first. */
export function CtaBand() {
  return (
    <section aria-labelledby="cta-band-title" className="mx-auto w-full max-w-295 px-5.5 md:px-10">
      <div className="relative isolate overflow-hidden rounded-[2rem] bg-brand text-white shadow-[0_30px_70px_rgb(194_48_107/0.3)] md:rounded-[2.75rem]">
        <Bubble left="6%" size={64} duration={9} />
        <Bubble left="40%" size={40} duration={7} delay={-3} />
        <Twinkle left="52%" top="18%" />
        <Twinkle left="90%" top="70%" delay={-1.5} />
        <Twinkle left="36%" top="78%" delay={-0.7} small />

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
                    <span className="font-display text-[1.625rem] text-white/85 italic">
                      {item}
                    </span>
                    <span className="text-brand-mist text-xs">✦</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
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
  pattern: "plain" | "french" | "flowers";
};

/* Until the creator draws nails, three simple ones stand in, with the design's colours and places. */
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
    <div aria-hidden="true" className="relative h-64 md:h-90">
      <div className="absolute top-0 left-1/2 h-90 w-100 origin-top -translate-x-1/2 max-md:scale-72">
        <div className="absolute top-[52%] left-1/2 size-75 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/12" />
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
              <Nail nail={nail} id={`band-nail-${index}`} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Nail({ nail, id }: { nail: BandNail; id: string }) {
  return (
    <svg aria-hidden="true" viewBox={NAIL_VIEWBOX} className="block h-auto w-full overflow-visible">
      <defs>
        <clipPath id={`${id}-clip`}>
          <path d={NAIL_PATH} />
        </clipPath>
        <linearGradient id={`${id}-light`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.45" />
          <stop offset="0.5" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="1" stopColor="#2a1a22" stopOpacity="0.16" />
        </linearGradient>
      </defs>
      <path d={NAIL_PATH} fill="#2a1a22" opacity="0.12" transform="translate(1.5 4)" />
      <g clipPath={`url(#${id}-clip)`}>
        <rect width="64" height="82" fill={nail.color} />
        {nail.pattern === "french" && <path d="M0 0H64V24C48 15 16 15 0 24Z" fill="#fff8f4" />}
        {nail.pattern === "flowers" && (
          <>
            <Flower x={25} y={42} />
            <Flower x={41} y={60} />
          </>
        )}
        <rect width="64" height="82" fill={`url(#${id}-light)`} />
      </g>
      <path
        d={NAIL_SHINE_PATH}
        fill="none"
        stroke="#ffffff"
        strokeOpacity="0.7"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path d={NAIL_PATH} fill="none" stroke="#2a1a22" strokeOpacity="0.12" strokeWidth="0.8" />
    </svg>
  );
}

const PETALS = [0, 72, 144, 216, 288];

function Flower({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`} fill="#e7a3bd">
      {PETALS.map((angle) => (
        <circle
          key={angle}
          cx={Math.sin((angle * Math.PI) / 180) * 4.2}
          cy={-Math.cos((angle * Math.PI) / 180) * 4.2}
          r="3.6"
        />
      ))}
      <circle r="1.8" fill="#e8c36a" />
    </g>
  );
}

const bubbleSkin =
  "radial-gradient(circle at 32% 26%, rgb(255 255 255 / 0.95) 0 5%, transparent 13%), radial-gradient(circle, transparent 58%, rgb(255 255 255 / 0.55) 72%, transparent), conic-gradient(rgb(255 170 205 / 0.55), rgb(190 160 255 / 0.45), rgb(255 210 180 / 0.5), rgb(160 225 255 / 0.4), rgb(255 170 205 / 0.55))";

function Bubble({
  left,
  size,
  duration,
  delay = 0,
}: {
  left: string;
  size: number;
  duration: number;
  delay?: number;
}) {
  const style: CSSProperties = {
    left,
    width: size,
    height: size,
    backgroundImage: bubbleSkin,
    animationDuration: `${duration}s`,
    animationDelay: `${delay}s`,
  };
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute -bottom-32 rounded-full opacity-55 motion-safe:animate-rise"
      style={style}
    />
  );
}

function Twinkle({
  left,
  top,
  delay = 0,
  small = false,
}: {
  left: string;
  top: string;
  delay?: number;
  small?: boolean;
}) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute z-10 text-brand-mist motion-safe:animate-twinkle ${small ? "text-xs" : "text-xl"}`}
      style={{ left, top, animationDelay: `${delay}s` }}
    >
      ✦
    </span>
  );
}
