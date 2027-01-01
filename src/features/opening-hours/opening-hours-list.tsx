"use client";

import { openingHours } from "@/content/opening-hours";
import { groupIncludes, groupOpeningHours } from "@/domain/opening-hours";
import { cn } from "@/lib/utils";
import { daysLabel, hoursLabel } from "./model/labels";
import { useSalonClock } from "./use-salon-clock";

const groups = groupOpeningHours(openingHours);
const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

export function OpeningHoursList({ className }: { className?: string }) {
  const clock = useSalonClock();
  return (
    <ul aria-label="Godziny otwarcia" className={cn("flex flex-col gap-1", className)}>
      {groups.map((group) => {
        const today = clock !== null && groupIncludes(group, clock.weekday);
        return (
          <li
            key={group.from}
            data-today={today || undefined}
            className={cn(
              "flex justify-between gap-3 rounded-xl px-3 py-1.75 text-ink text-sm transition-colors",
              today && "bg-blush font-semibold",
            )}
          >
            <span>
              {capitalize(daysLabel(group).full)}
              {today && <span className="sr-only"> (dziś)</span>}
            </span>
            <span>{capitalize(hoursLabel(group))}</span>
          </li>
        );
      })}
    </ul>
  );
}
