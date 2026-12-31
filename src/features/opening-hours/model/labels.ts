import type { HoursGroup, OpeningStatus, Weekday } from "@/domain/opening-hours";

const SHORT: Record<Weekday, string> = {
  1: "Pn",
  2: "Wt",
  3: "Śr",
  4: "Cz",
  5: "Pt",
  6: "Sb",
  0: "Nd",
};
const FULL: Record<Weekday, string> = {
  1: "poniedziałek",
  2: "wtorek",
  3: "środa",
  4: "czwartek",
  5: "piątek",
  6: "sobota",
  0: "niedziela",
};
const ON_DAY: Record<Weekday, string> = {
  1: "w poniedziałek",
  2: "we wtorek",
  3: "w środę",
  4: "w czwartek",
  5: "w piątek",
  6: "w sobotę",
  0: "w niedzielę",
};

/** "09:00" → "9:00". */
const time = (value: string) => value.replace(/^0(?=\d:)/, "");

/** Days of a group, short for the eye and spelled out for screen readers. */
export function daysLabel(group: HoursGroup): { short: string; full: string } {
  if (group.from === group.to) return { short: SHORT[group.from], full: FULL[group.from] };
  return {
    short: `${SHORT[group.from]}–${SHORT[group.to]}`,
    full: `${FULL[group.from]} – ${FULL[group.to]}`,
  };
}

export function hoursLabel(group: HoursGroup): string {
  return group.opensAt && group.closesAt
    ? `${time(group.opensAt)}–${time(group.closesAt)}`
    : "zamknięte";
}

export function statusLabel(status: OpeningStatus): { title: string; detail: string | null } {
  if (status.open) return { title: "Otwarte teraz", detail: `do ${time(status.closesAt)}` };
  if (!status.next) return { title: "Zamknięte", detail: null };
  const { daysAhead, weekday, opensAt } = status.next;
  const when = daysAhead === 0 ? "dziś" : daysAhead === 1 ? "jutro" : ON_DAY[weekday];
  return { title: "Zamknięte", detail: `otwieramy ${when} o ${time(opensAt)}` };
}
