import { describe, expect, it } from "vitest";
import { daysLabel, hoursLabel, statusLabel } from "./labels";

describe("opening hours labels", () => {
  it("names a single day and a range of days", () => {
    expect(daysLabel({ from: 6, to: 6, opensAt: null, closesAt: null })).toEqual({
      short: "Sb",
      full: "sobota",
    });
    expect(daysLabel({ from: 1, to: 5, opensAt: null, closesAt: null })).toEqual({
      short: "Pn–Pt",
      full: "poniedziałek – piątek",
    });
  });

  it("drops the leading zero of the hour and marks closed days", () => {
    expect(hoursLabel({ from: 1, to: 5, opensAt: "09:00", closesAt: "18:00" })).toBe("9:00–18:00");
    expect(hoursLabel({ from: 0, to: 0, opensAt: null, closesAt: null })).toBe("zamknięte");
  });

  it("says until when it is open", () => {
    expect(statusLabel({ open: true, closesAt: "18:00" })).toEqual({
      title: "Otwarte teraz",
      detail: "do 18:00",
    });
  });

  it("says when it opens: today, tomorrow or on a named day", () => {
    const opens = (daysAhead: number, weekday: 0 | 1 | 2) =>
      statusLabel({ open: false, next: { daysAhead, weekday, opensAt: "09:00" } }).detail;
    expect(opens(0, 1)).toBe("otwieramy dziś o 9:00");
    expect(opens(1, 2)).toBe("otwieramy jutro o 9:00");
    expect(opens(2, 1)).toBe("otwieramy w poniedziałek o 9:00");
    expect(opens(3, 2)).toBe("otwieramy we wtorek o 9:00");
  });

  it("gives no time when the salon never opens", () => {
    expect(statusLabel({ open: false, next: null })).toEqual({ title: "Zamknięte", detail: null });
  });
});
