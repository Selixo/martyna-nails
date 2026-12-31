import { cva, type VariantProps } from "class-variance-authority";
import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const textLinkVariants = cva(
  "inline-flex items-start gap-2 rounded-sm transition-[color] duration-300",
  {
    variants: {
      tone: {
        light: "",
        dark: "",
      },
      emphasis: {
        default: "",
        subtle: "",
        accent: "",
      },
    },
    compoundVariants: [
      { tone: "light", emphasis: "default", className: "text-ink hover:text-brand" },
      { tone: "light", emphasis: "subtle", className: "text-ink-muted hover:text-ink" },
      { tone: "light", emphasis: "accent", className: "text-brand hover:text-brand-deep" },
      { tone: "dark", emphasis: "default", className: "text-white/70 hover:text-white" },
      { tone: "dark", emphasis: "subtle", className: "text-white/65 hover:text-white" },
      { tone: "dark", emphasis: "accent", className: "text-brand-soft hover:text-white" },
    ],
    defaultVariants: { tone: "light", emphasis: "default" },
  },
);

export type TextLinkProps = VariantProps<typeof textLinkVariants> & {
  href: string;
  children: ReactNode;
  /** Decorative icon before the text (give it aria-hidden). */
  icon?: ReactNode;
  className?: string;
};

const isExternal = (href: string) => /^https?:\/\//.test(href);
const isProtocol = (href: string) => /^(tel|mailto|sms):/.test(href);

/**
 * One link for the whole app. Internal paths use next/link; external URLs open in a
 * new tab with safe `rel` and a note for screen readers; tel:/mailto: stay plain.
 */
export function TextLink({ href, children, icon, tone, emphasis, className }: TextLinkProps) {
  const classes = cn(textLinkVariants({ tone, emphasis }), className);

  if (isExternal(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {icon}
        <span>
          {children}
          <span className="sr-only"> (otwiera się w nowej karcie)</span>
        </span>
      </a>
    );
  }

  const content = (
    <>
      {icon}
      <span>{children}</span>
    </>
  );

  if (isProtocol(href)) {
    return (
      <a href={href} className={classes}>
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}
