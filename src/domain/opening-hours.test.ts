import { describe, expect, it } from "vitest";
import {
  type DayHours,
  groupIncludes,
  groupOpeningHours,
  openingStatus,
  salonClock,
  type Weekday,
} from "./opening-hours";

const week: DayHours[] = [
  { weekday: 1, opensAt: "09:00", closesAt: "18:00" },
  { weekday: 2, opensAt: "09:00", closesAt: "18:00" },
  { weekday: 3, opensAt: "09:00", closesAt: "18:00" },
  { weekday: 4, opensAt: "09:00", closesAt: "18:00" },
  { weekday: 5, opensAt: "09:00", closesAt: "18:00" },
  { weekday: 6, opensAt: "09:00", closesAt: "15:00" },
  { weekday: 0, opensAt: null, closesAt: null },
];

const at = (weekday: Weekday, time: string) => {
  const [h, m] = time.split(":").map(Number);
  return { weekday, minutes: h * 60 + m };
};

describe("salonClock", () => {
  it("reads the wall clock in the salon's time zone", () => {
    // 2026-12-28 is a Monday; 08:30 UTC is 09:30 in Warsaw in winter.
    expect(salonClock(new Date("2026-12-28T08:30:00Z"), "Europe/Warsaw")).toEqual(at(1, "09:30"));
  });

  it("follows summer time and the change of day", () => {
    // 22:30 UTC on Saturday 2026-07-04 is already 00:30 on Sunday in Warsaw.
    expect(salonClock(new Date("2026-07-04T22:30:00Z"), "Europe/Warsaw")).toEqual(at(0, "00:30"));
  });
});

describe("openingStatus", () => {
  it("is open from opening time until just before closing", () => {
    expect(openingStatus(week, at(1, "09:00"))).toEqual({ open: true, closesAt: "18:00" });
    expect(openingStatus(week, at(6, "14:59"))).toEqual({ open: true, closesAt: "15:00" });
  });

  it("opens later today before opening time", () => {
    expect(openingStatus(week, at(3, "07:15"))).toEqual({
      open: false,
      next: { daysAhead: 0, weekday: 3, opensAt: "09:00" },
    });
  });

  it("opens tomorrow after closing time", () => {
    expect(openingStatus(week, at(2, "18:00"))).toEqual({
      open: false,
      next: { daysAhead: 1, weekday: 3, opensAt: "09:00" },
    });
  });

  it("skips closed days: Saturday evening opens on Monday", () => {
    expect(openingStatus(week, at(6, "16:00"))).toEqual({
      open: false,
      next: { daysAhead: 2, weekday: 1, opensAt: "09:00" },
    });
  });

  it("treats a missing day as closed and finds the same day next week", () => {
    const onlyMonday: DayHours[] = [{ weekday: 1, opensAt: "10:00", closesAt: "12:00" }];
    expect(openingStatus(onlyMonday, at(1, "13:00"))).toEqual({
      open: false,
      next: { daysAhead: 7, weekday: 1, opensAt: "10:00" },
    });
  });

  it("has no next opening when every day is closed", () => {
    expect(openingStatus([], at(4, "12:00"))).toEqual({ open: false, next: null });
  });
});

describe("groupOpeningHours", () => {
  it("merges neighbouring days with the same hours, Monday first", () => {
    expect(groupOpeningHours(week)).toEqual([
      { from: 1, to: 5, opensAt: "09:00", closesAt: "18:00" },
      { from: 6, to: 6, opensAt: "09:00", closesAt: "15:00" },
      { from: 0, to: 0, opensAt: null, closesAt: null },
    ]);
  });

  it("shows missing days as closed", () => {
    expect(groupOpeningHours([{ weekday: 3, opensAt: "09:00", closesAt: "17:00" }])).toEqual([
      { from: 1, to: 2, opensAt: null, closesAt: null },
      { from: 3, to: 3, opensAt: "09:00", closesAt: "17:00" },
      { from: 4, to: 0, opensAt: null, closesAt: null },
    ]);
  });
});

describe("groupIncludes", () => {
  const weekdays = { from: 1, to: 5, opensAt: "09:00", closesAt: "18:00" } as const;
  const sunday = { from: 0, to: 0, opensAt: null, closesAt: null } as const;

  it("finds a day inside a run, Monday first", () => {
    expect(groupIncludes(weekdays, 1)).toBe(true);
    expect(groupIncludes(weekdays, 5)).toBe(true);
    expect(groupIncludes(weekdays, 6)).toBe(false);
    expect(groupIncludes(weekdays, 0)).toBe(false);
  });

  it("puts Sunday at the end of the week", () => {
    expect(groupIncludes(sunday, 0)).toBe(true);
    expect(groupIncludes(sunday, 1)).toBe(false);
  });
});
