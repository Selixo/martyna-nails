import Link from "next/link";
import { cn } from "@/lib/utils";
import { NAIL_PATH, NAIL_SHINE_PATH } from "./nail-shape";

type LogoProps = {
  tone?: "light" | "dark";
  withWordmark?: boolean;
  className?: string;
};

const tones = {
  light: { from: "#E0548C", to: "#A81B55", glyph: "#FFFFFF", name: "text-ink", tag: "text-brand" },
  dark: {
    from: "#FBD0E0",
    to: "#F08AB0",
    glyph: "#3A1F2D",
    name: "text-white",
    tag: "text-brand-soft",
  },
} as const;

function Logo({ tone = "light", withWordmark = true, className }: LogoProps) {
  const t = tones[tone];
  const gradientId = `logo-gradient-${tone}`;
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <svg
        aria-hidden="true"
        width="46"
        height="58"
        viewBox="-2 0 68 82"
        className="flex-none overflow-visible"
      >
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={t.from} />
            <stop offset="1" stopColor={t.to} />
          </linearGradient>
        </defs>
        <path d={NAIL_PATH} fill={`url(#${gradientId})`} />
        <path
          d={NAIL_SHINE_PATH}
          fill="none"
          stroke="#FFFFFF"
          strokeOpacity=".55"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          transform="translate(15.0 58.3) scale(0.0515 -0.0515)"
          fill={t.glyph}
          stroke={t.glyph}
          strokeWidth="10"
          strokeLinejoin="round"
          d="M547 -9Q522 -9 515.5 13.0Q509 35 519 89L548 248Q558 305 550.0 332.5Q542 360 514 360Q484 360 449.5 319.5Q415 279 384.5 200.0Q354 121 333 7L322 8Q342 125 376.5 213.5Q411 302 455.0 350.5Q499 399 547 399Q587 399 600.5 368.0Q614 337 601 267L569 89Q564 59 568.5 45.0Q573 31 585 31Q597 31 613.5 43.5Q630 56 651 77Q655 81 659.0 77.0Q663 73 659 69Q627 32 600.0 11.5Q573 -9 547 -9ZM82 -8Q67 -8 63.0 -6.5Q59 -5 59 -2Q59 2 64.0 24.0Q69 46 73 69L115 297Q125 356 98 356Q87 356 69.0 344.0Q51 332 29 310Q26 306 21.5 310.5Q17 315 21 318Q55 357 83.5 376.0Q112 395 138 395Q162 395 168.5 373.5Q175 352 166 299L114 7Q110 -8 82 -8ZM302 -8Q288 -8 283.5 -6.5Q279 -5 279 -2Q279 2 284.5 26.5Q290 51 294 74L327 248Q335 305 327.5 332.5Q320 360 294 360Q264 360 229.5 319.0Q195 278 164.5 198.5Q134 119 114 7L101 8Q121 125 155.5 213.0Q190 301 234.5 350.0Q279 399 327 399Q365 399 379.5 368.5Q394 338 380 267L333 7Q331 -8 302 -8Z"
        />
        <circle cx="56" cy="10" r="6.5" fill="#F3D9F4" stroke="#FFFFFF" strokeWidth="1.5" />
        <circle cx="54" cy="8" r="1.8" fill="#FFFFFF" />
      </svg>
      {withWordmark && (
        <span className="flex flex-col gap-2.5">
          <span className={cn("font-display text-[2rem] italic leading-[0.9]", t.name)}>
            Martyna
          </span>
          <span className={cn("font-semibold text-[0.5625rem] tracking-[0.34em]", t.tag)}>
            NAILS STUDIO
          </span>
        </span>
      )}
    </span>
  );
}

type LogoLinkProps = LogoProps & { label?: string };

export function LogoLink({
  label = "Martyna Nails Studio, strona główna",
  ...logo
}: LogoLinkProps) {
  return (
    <Link href="/" aria-label={label} className="block w-fit rounded-sm leading-none">
      <Logo {...logo} />
    </Link>
  );
}
