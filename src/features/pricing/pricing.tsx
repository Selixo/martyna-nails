import { Info, Sparkles } from "lucide-react";
import type { CSSProperties } from "react";
import { creatorLink } from "@/config/navigation";
import {
  type Service,
  type ServiceCategory,
  serviceCategories,
  services,
} from "@/content/services";
import { cn } from "@/lib/utils";
import { ButtonLink } from "@/ui/button-link";
import { GlossyNail, type NailPattern } from "@/ui/decor";
import { Eyebrow } from "@/ui/eyebrow";
import { Price } from "./price";

export const PRICING_HEADING_ID = "pricing-heading";

type CardLook = {
  ring: string;
  variant: "white" | "primary";
  card: string;
  accent: string;
  lead: string;
  button: string;
  nail: { color: string; pattern: NailPattern };
};

const looks: Record<ServiceCategory["id"], CardLook> = {
  manicure: {
    ring: "#ffffff",
    variant: "white",
    card: "bg-linear-150 from-brand via-[#b0285f] to-[#9e1f52] text-white",
    accent: "text-white",
    lead: "rgb(255 255 255 / 0.45)",
    button: "",
    nail: { color: "#fff8f4", pattern: "french" },
  },
  przedluzanie: {
    ring: "#5f3db0",
    variant: "primary",
    card: "bg-linear-160 from-[#f3ecff] to-[#dccbfb] text-ink",
    accent: "text-lilac-deep",
    lead: "rgb(95 61 176 / 0.35)",
    button: "bg-lilac-deep text-white hover:bg-[#4c2f93]",
    nail: { color: "#a79bd9", pattern: "dots" },
  },
  "zele-hybrydy": {
    ring: "#8c3b2c",
    variant: "primary",
    card: "bg-linear-160 from-[#fff3ec] to-[#fad4c2] text-ink",
    accent: "text-[#8c3b2c]",
    lead: "rgb(140 59 44 / 0.3)",
    button: "bg-[#8c3b2c] text-white hover:bg-[#722f23]",
    nail: { color: "#f6b29a", pattern: "plain" },
  },
  zdobienia: {
    ring: "#6b4c06",
    variant: "primary",
    card: "bg-linear-160 from-[#fffbea] to-[#f7e3a6] text-ink",
    accent: "text-[#6b4c06]",
    lead: "rgb(107 76 6 / 0.3)",
    button: "",
    nail: { color: "#f4eeea", pattern: "flowers" },
  },
};

const itemsOf = (category: ServiceCategory) =>
  services.filter((service) => service.categoryId === category.id);

export function Pricing() {
  const designable = serviceCategories.filter((category) => category.canDesign);
  const extras = serviceCategories.filter((category) => !category.canDesign);

  return (
    <>
      <div className="mb-10 flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
        <div>
          <Eyebrow className="mb-3">Cennik</Eyebrow>
          <h2 id={PRICING_HEADING_ID} className="font-display text-heading-1 text-ink">
            Przejrzyste ceny, <em className="text-brand">najwyższa jakość</em>
          </h2>
        </div>
        <p className="max-w-85 text-[0.9375rem] text-ink-muted leading-[1.65]">
          Każda wycena to punkt wyjścia. Ostateczna cena zależy od stanu płytki, długości oraz
          wybranego zdobienia.
        </p>
      </div>

      <div className="grid gap-x-4.5 gap-y-4 md:grid-cols-2 xl:grid-cols-3">
        {designable.map((category, index) => (
          <PriceCard
            key={category.id}
            category={category}
            wide={index === designable.length - 1 && designable.length % 2 === 1}
          />
        ))}
        {extras.map((category) => (
          <ExtrasCard key={category.id} category={category} />
        ))}
      </div>

      <div className="mt-5.5 flex flex-wrap items-center gap-x-5 gap-y-4 rounded-[1.625rem] bg-white/65 py-4.5 pr-5 pl-5.5">
        <span
          aria-hidden="true"
          className="flex size-10.5 flex-none items-center justify-center rounded-full bg-white text-brand"
        >
          <Info className="size-5" strokeWidth={1.8} />
        </span>
        <p className="min-w-55 flex-1 text-ink-muted text-sm leading-relaxed">
          Podane ceny są cenami wyjściowymi. Ostateczna wycena ustalana jest indywidualnie i zależy
          od stanu płytki, długości paznokci oraz złożoności wybranego zdobienia.
        </p>
        <ButtonLink href={creatorLink.href} size="sm">
          Policz swoją cenę w kreatorze
        </ButtonLink>
      </div>
    </>
  );
}

function CardDecor({ look, id }: { look: CardLook; id: string }) {
  return (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-15 -right-15 size-60 rounded-[44%_56%_62%_38%/48%_40%_60%_52%] bg-white/20"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-5 right-5 w-14 rotate-14 drop-shadow-[0_10px_14px_rgb(122_33_71/0.2)] transition-transform duration-500 ease-spring group-hover:-translate-y-1.5 group-hover:-rotate-6 sm:w-18"
      >
        <GlossyNail id={`price-nail-${id}`} color={look.nail.color} pattern={look.nail.pattern} />
      </span>
    </>
  );
}

function PriceList({
  items,
  look,
  className,
}: {
  items: Service[];
  look: CardLook;
  className?: string;
}) {
  return (
    <ul className={cn("relative", className)} style={{ "--lead": look.lead } as CSSProperties}>
      {items.map((service) => (
        <li key={service.id} className="flex items-baseline gap-2.5 py-2.25">
          <span className="text-[0.9375rem]">{service.name}</span>
          <span
            aria-hidden="true"
            className="h-px min-w-3 flex-1 -translate-y-1 bg-[repeating-linear-gradient(90deg,var(--lead)_0_3px,transparent_3px_7px)]"
          />
          <Price service={service} className={look.accent} />
        </li>
      ))}
    </ul>
  );
}

function PriceCard({ category, wide = false }: { category: ServiceCategory; wide?: boolean }) {
  const look = looks[category.id];
  const titleId = `price-${category.id}`;
  return (
    <article
      aria-labelledby={titleId}
      style={{ "--focus-ring": look.ring } as CSSProperties}
      className={cn(
        "group relative row-span-3 grid grid-cols-[minmax(0,1fr)] grid-rows-subgrid gap-y-4 overflow-hidden rounded-[1.75rem] p-5.5 pb-5.5 shadow-card transition-[translate,box-shadow] duration-500 ease-spring hover:shadow-[0_32px_60px_rgb(122_33_71/0.18)] motion-safe:hover:-translate-y-2 sm:rounded-[2.125rem] sm:p-7.5 sm:pb-6.5",
        look.card,
        wide && "md:col-span-2 xl:col-span-1",
      )}
    >
      <CardDecor look={look} id={category.id} />
      <div className="relative pr-16 sm:pr-18">
        <p
          className={cn(
            "mb-2 font-semibold text-[0.6875rem] uppercase tracking-[0.22em]",
            look.accent,
          )}
        >
          {category.kicker}
        </p>
        <h3
          id={titleId}
          className="font-display text-[2.25rem] leading-none tracking-[-0.03em] sm:text-[2.5rem]"
        >
          {category.label}
        </h3>
      </div>
      <PriceList
        items={itemsOf(category)}
        look={look}
        className={
          wide ? "md:grid md:grid-cols-2 md:content-start md:gap-x-12 xl:block" : undefined
        }
      />
      <div className="relative self-end">
        <ButtonLink
          href={`/?kategoria=${category.id}#kreator`}
          size="sm"
          leadingIcon={<Sparkles aria-hidden="true" className="size-4" strokeWidth={1.8} />}
          variant={look.variant}
          className={cn("shadow-[0_10px_24px_rgb(122_33_71/0.14)]", look.button)}
        >
          Zaprojektuj w kreatorze
        </ButtonLink>
      </div>
    </article>
  );
}

function ExtrasCard({ category }: { category: ServiceCategory }) {
  const look = looks[category.id];
  const titleId = `price-${category.id}`;
  return (
    <article
      aria-labelledby={titleId}
      style={{ "--focus-ring": look.ring } as CSSProperties}
      className={cn(
        "group relative col-span-full grid grid-cols-[minmax(0,1fr)] gap-y-3 overflow-hidden rounded-[1.75rem] p-5.5 shadow-card sm:rounded-[2.125rem] sm:p-7.5",
        look.card,
      )}
    >
      <CardDecor look={look} id={category.id} />
      <div className="relative pr-16 sm:pr-18">
        <p
          className={cn(
            "mb-2 font-semibold text-[0.6875rem] uppercase tracking-[0.22em]",
            look.accent,
          )}
        >
          {category.kicker}
        </p>
        <h3
          id={titleId}
          className="font-display text-[2.25rem] leading-none tracking-[-0.03em] sm:text-[2.5rem]"
        >
          {category.label}
        </h3>
      </div>
      <PriceList
        items={itemsOf(category)}
        look={look}
        className="gap-x-12 sm:grid sm:grid-cols-2"
      />
    </article>
  );
}
