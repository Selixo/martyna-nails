import { cva, type VariantProps } from "class-variance-authority";
import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const buttonLinkVariants = cva(
  "group inline-flex items-center justify-center gap-2.5 rounded-pill font-medium transition-[background-color,color,box-shadow,translate] duration-300",
  {
    variants: {
      variant: {
        primary: "bg-brand text-white shadow-brand hover:bg-brand-deep",
        white: "bg-white text-brand hover:-translate-y-0.5 hover:text-brand-deep",
        outline: "text-white ring-1 ring-white/70 ring-inset hover:bg-white/15",
      },
      size: {
        md: "h-11 px-6 text-sm",
        lg: "h-13.5 px-7 text-body",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

type ButtonLinkProps = VariantProps<typeof buttonLinkVariants> & {
  /** An internal path; for tel:, mailto: and other sites use TextLink. */
  href: string;
  children: ReactNode;
  /** Decorative icon after the text (give it aria-hidden). */
  icon?: ReactNode;
  className?: string;
};

export function ButtonLink({ href, children, icon, variant, size, className }: ButtonLinkProps) {
  return (
    <Link href={href} className={cn(buttonLinkVariants({ variant, size }), className)}>
      {children}
      {icon && (
        <span className="transition-transform duration-300 ease-spring group-hover:translate-x-0.5">
          {icon}
        </span>
      )}
    </Link>
  );
}
