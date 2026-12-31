"use client";

import { useSyncExternalStore } from "react";
import { site } from "@/config/site";
import { openingHours } from "@/content/opening-hours";
import { openingStatus, salonClock } from "@/domain/opening-hours";
import { cn } from "@/lib/utils";
import { statusLabel } from "./model/labels";

const MINUTE = 60_000;

function subscribe(onTick: () => void) {
  const id = setInterval(onTick, MINUTE / 2);
  return () => clearInterval(id);
}
const currentMinute = () => Math.floor(Date.now() / MINUTE);
/** The page is prerendered, so the server cannot know the time of the visit. */
const noMinuteOnServer = () => null;

type OpeningStatusProps = {
  tone?: "light" | "dark";
  className?: string;
};

/** "Otwarte teraz · do 18:00" or "Zamknięte · otwieramy jutro o 9:00", kept up to date. */
export function OpeningStatus({ tone = "light", className }: OpeningStatusProps) {
  const minute = useSyncExternalStore(subscribe, currentMinute, noMinuteOnServer);
  if (minute === null) return <span aria-hidden="true" className={cn("block h-6", className)} />;

  const status = openingStatus(openingHours, salonClock(new Date(minute * MINUTE), site.timeZone));
  const { title, detail } = statusLabel(status);
  const dark = tone === "dark";

  const dotClass = status.open
    ? cn(dark ? "bg-open-glow" : "bg-open-fg", "motion-safe:animate-pulse")
    : dark
      ? "bg-white/35"
      : "bg-closed-fg";

  return (
    <p
      className={cn(
        "inline-flex h-6 items-center gap-2 text-sm",
        dark ? "font-light text-white/70" : "text-ink-muted",
        className,
      )}
    >
      <span aria-hidden="true" className={cn("size-2 flex-none rounded-full", dotClass)} />
      <span>
        <span className={dark ? "text-white" : "text-ink"}>{title}</span>
        {detail && ` · ${detail}`}
      </span>
    </p>
  );
}
