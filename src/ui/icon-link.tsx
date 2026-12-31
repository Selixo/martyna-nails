import { cva, type VariantProps } from "class-variance-authority";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const iconLinkVariants = cva(
  "flex size-9 flex-none items-center justify-center rounded-pill border transition-[color,border-color] duration-300",
  {
    variants: {
      tone: {
        light: "border-ink-line text-ink-muted hover:border-brand hover:text-brand",
        dark: "border-white/15 text-white/70 hover:border-brand-soft/50 hover:text-brand-soft",
      },
    },
    defaultVariants: { tone: "light" },
  },
);

type IconLinkProps = VariantProps<typeof iconLinkVariants> & {
  href: string;
  /** Accessible name, e.g. "Instagram @salon". The icon itself is decorative. */
  label: string;
  children: ReactNode;
  className?: string;
};

export function IconLink({ href, label, children, tone, className }: IconLinkProps) {
  const external = /^https?:\/\//.test(href);
  return (
    <a
      href={href}
      aria-label={external ? `${label} (otwiera się w nowej karcie)` : label}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn(iconLinkVariants({ tone }), className)}
    >
      {children}
    </a>
  );
}
