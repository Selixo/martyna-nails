"use client";

import { openingHours } from "@/content/opening-hours";
import { openingStatus } from "@/domain/opening-hours";
import { cn } from "@/lib/utils";
import { statusLabel } from "./model/labels";
import { useSalonClock } from "./use-salon-clock";

type OpeningStatusProps = {
  tone?: "light" | "dark";
  stacked?: boolean;
  pill?: boolean;
  className?: string;
};

export function OpeningStatus({
  tone = "light",
  stacked = false,
  pill = false,
  className,
}: OpeningStatusProps) {
  const clock = useSalonClock();
  if (clock === null)
    return (
      <span aria-hidden="true" className={cn("block", pill ? "min-h-8" : "min-h-5", className)} />
    );

  const status = openingStatus(openingHours, clock);
  const { title, detail } = statusLabel(status);

  if (pill) {
    return (
      <p
        className={cn(
          "inline-flex min-h-8 items-center gap-2 self-start rounded-pill px-3.5 py-1.5 font-semibold text-[0.8125rem]",
          status.open ? "bg-open-bg text-open-fg" : "bg-closed-bg text-closed-fg",
          className,
        )}
      >
        <span
          aria-hidden="true"
          className={cn(
            "size-1.75 flex-none rounded-full",
            status.open ? "bg-open-fg motion-safe:animate-pulse" : "bg-closed-fg",
          )}
        />
        <span>
          {title}
          {detail && <span className="font-normal"> · {detail}</span>}
        </span>
      </p>
    );
  }

  const dark = tone === "dark";
  const dotClass = status.open
    ? cn(dark ? "bg-open-glow" : "bg-open-fg", "motion-safe:animate-pulse")
    : dark
      ? "bg-white/35"
      : "bg-closed-fg";

  return (
    <p
      className={cn(
        "flex items-start gap-2 text-sm leading-5",
        dark ? "font-light text-white/70" : "text-ink-muted",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn("mx-1 mt-1.5 size-2 flex-none rounded-full", dotClass)}
      />
      <span>
        <span className={cn("whitespace-nowrap", dark ? "text-white" : "text-ink")}>{title}</span>
        {detail &&
          (stacked ? (
            <span className="block">{detail}</span>
          ) : (
            <span className="whitespace-nowrap"> · {detail}</span>
          ))}
      </span>
    </p>
  );
}
