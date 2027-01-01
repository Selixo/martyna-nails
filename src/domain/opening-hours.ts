export type Weekday = 0 | 1 | 2 | 3 | 4 | 5 | 6;

export type DayHours = {
  readonly weekday: Weekday;
  readonly opensAt: string | null;
  readonly closesAt: string | null;
};

/** Day of the week and minutes since midnight on the salon's wall clock. */
export type SalonClock = { weekday: Weekday; minutes: number };

type NextOpening = { daysAhead: number; weekday: Weekday; opensAt: string };

export type OpeningStatus =
  | { open: true; closesAt: string }
  | { open: false; next: NextOpening | null };

/** A run of consecutive days, Monday first, that share the same hours. */
export type HoursGroup = {
  from: Weekday;
  to: Weekday;
  opensAt: string | null;
  closesAt: string | null;
};

const WEEK_ORDER: readonly Weekday[] = [1, 2, 3, 4, 5, 6, 0];
const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

type OpenDay = DayHours & { opensAt: string; closesAt: string };

const isOpenDay = (day: DayHours | undefined): day is OpenDay =>
  Boolean(day?.opensAt && day.closesAt);

const toMinutes = (time: string): number => {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
};

/** The salon's wall clock at `now`, whatever the time zone of the machine running this. */
export function salonClock(now: Date, timeZone: string): SalonClock {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", {
      timeZone,
      weekday: "short",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    })
      .formatToParts(now)
      .map((part) => [part.type, part.value]),
  );
  return {
    weekday: DAY_NAMES.indexOf(parts.weekday) as Weekday,
    minutes: Number(parts.hour) * 60 + Number(parts.minute),
  };
}

/** Open right now, or when it opens next. A day missing from `hours` counts as closed. */
export function openingStatus(hours: readonly DayHours[], clock: SalonClock): OpeningStatus {
  const byDay = new Map(hours.map((day) => [day.weekday, day]));
  const today = byDay.get(clock.weekday);

  if (isOpenDay(today)) {
    if (clock.minutes < toMinutes(today.opensAt)) {
      return {
        open: false,
        next: { daysAhead: 0, weekday: clock.weekday, opensAt: today.opensAt },
      };
    }
    if (clock.minutes < toMinutes(today.closesAt)) {
      return { open: true, closesAt: today.closesAt };
    }
  }

  for (let daysAhead = 1; daysAhead <= 7; daysAhead++) {
    const weekday = ((clock.weekday + daysAhead) % 7) as Weekday;
    const day = byDay.get(weekday);
    if (isOpenDay(day)) return { open: false, next: { daysAhead, weekday, opensAt: day.opensAt } };
  }
  return { open: false, next: null };
}

/** Monday to Sunday, with neighbouring days of equal hours merged: Mon–Fri 9–18, Sat 9–15, Sun closed. */
export function groupOpeningHours(hours: readonly DayHours[]): HoursGroup[] {
  const byDay = new Map(hours.map((day) => [day.weekday, day]));
  const groups: HoursGroup[] = [];
  for (const weekday of WEEK_ORDER) {
    const day = byDay.get(weekday);
    const opensAt = isOpenDay(day) ? day.opensAt : null;
    const closesAt = isOpenDay(day) ? day.closesAt : null;
    const last = groups.at(-1);
    if (last && last.opensAt === opensAt && last.closesAt === closesAt) last.to = weekday;
    else groups.push({ from: weekday, to: weekday, opensAt, closesAt });
  }
  return groups;
}

export function groupIncludes(group: HoursGroup, weekday: Weekday): boolean {
  const at = WEEK_ORDER.indexOf(weekday);
  return at >= WEEK_ORDER.indexOf(group.from) && at <= WEEK_ORDER.indexOf(group.to);
}
