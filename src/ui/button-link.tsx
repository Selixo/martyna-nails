import { cva, type VariantProps } from "class-variance-authority";
import Link from "next/link";
import type { ReactNode } from "react";
import { isExternal, isProtocol } from "@/lib/links";
import { cn } from "@/lib/utils";

const buttonLinkVariants = cva(
  "group inline-flex items-center justify-center gap-2 rounded-pill font-medium transition-[background-color,color,box-shadow,translate] duration-300",
  {
    variants: {
      variant: {
        primary: "bg-brand text-white shadow-brand hover:bg-brand-deep",
        white: "bg-white text-brand hover:-translate-y-0.5 hover:text-brand-deep",
        outline: "text-white ring-1 ring-white/70 ring-inset hover:bg-white/15",
        quiet: "text-ink ring-1 ring-ink/20 ring-inset hover:text-brand hover:ring-brand",
      },
      size: {
        sm: "h-11.5 px-5 text-sm",
        md: "h-11 px-6 text-sm",
        lg: "h-13.5 px-7 text-body",
      },
    },
    compoundVariants: [{ variant: "primary", size: "sm", className: "font-semibold shadow-none" }],
    defaultVariants: { variant: "primary", size: "md" },
  },
);

type ButtonLinkProps = VariantProps<typeof buttonLinkVariants> & {
  href: string;
  children: ReactNode;
  leadingIcon?: ReactNode;
  icon?: ReactNode;
  className?: string;
};

export function ButtonLink({
  href,
  children,
  leadingIcon,
  icon,
  variant,
  size,
  className,
}: ButtonLinkProps) {
  const classes = cn(buttonLinkVariants({ variant, size }), className);
  const external = isExternal(href);
  const content = (
    <>
      {leadingIcon}
      {children}
      {external && <span className="sr-only"> (otwiera się w nowej karcie)</span>}
      {icon && (
        <span className="transition-transform duration-300 ease-spring group-hover:translate-x-0.5">
          {icon}
        </span>
      )}
    </>
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {content}
      </a>
    );
  }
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
