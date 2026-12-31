import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { TextLink, type TextLinkProps } from "./text-link";

export type LinkListItem = {
  href: string;
  label: ReactNode;
  icon?: ReactNode;
  emphasis?: TextLinkProps["emphasis"];
};

type LinkListProps = {
  items: readonly LinkListItem[];
  navLabel?: string;
  direction?: "vertical" | "horizontal";
  separated?: boolean;
  tone?: TextLinkProps["tone"];
  emphasis?: TextLinkProps["emphasis"];
  className?: string;
};

export function LinkList({
  items,
  navLabel,
  direction = "vertical",
  separated = false,
  tone,
  emphasis,
  className,
}: LinkListProps) {
  const list = (
    <ul
      className={cn(
        "flex",
        direction === "vertical" ? "flex-col gap-3" : "flex-wrap items-center gap-4",
        className,
      )}
    >
      {items.map((item, index) => (
        <li key={item.href} className="flex items-center gap-4">
          {separated && index > 0 && (
            <span
              aria-hidden="true"
              className={cn("h-3 w-px", tone === "dark" ? "bg-white/10" : "bg-ink-line")}
            />
          )}
          <TextLink
            href={item.href}
            icon={item.icon}
            tone={tone}
            emphasis={item.emphasis ?? emphasis}
          >
            {item.label}
          </TextLink>
        </li>
      ))}
    </ul>
  );

  return navLabel ? <nav aria-label={navLabel}>{list}</nav> : list;
}
