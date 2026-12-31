import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type EyebrowProps = {
  children: ReactNode;
  tone?: "light" | "dark";
  /** Render as a heading when it titles a section of the page. */
  as?: "p" | "h2" | "h3";
  className?: string;
};

export function Eyebrow({ children, tone = "light", as: Tag = "p", className }: EyebrowProps) {
  return (
    <Tag
      className={cn(
        "text-eyebrow uppercase",
        tone === "dark" ? "font-light text-brand-soft" : "text-brand",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
