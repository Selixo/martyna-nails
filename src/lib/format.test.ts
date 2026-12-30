import { describe, expect, it } from "vitest";
import { formatPhone, formatPrice, formatTime } from "./format";

describe("formatPrice", () => {
  it("shows whole złoty", () => {
    expect(formatPrice(120).replace(/\s/g, " ")).toBe("120 zł");
  });
});

describe("formatPhone", () => {
  it.each([
    ["512345678", "+48 512 345 678"],
    ["+48 512-345-678", "+48 512 345 678"],
    ["48512345678", "+48 512 345 678"],
  ])("%s → %s", (input, expected) => {
    expect(formatPhone(input)).toBe(expected);
  });

  it.each(["12345", "+44 7700 900123", "112345678"])("rejects %s", (input) => {
    expect(formatPhone(input)).toBeNull();
  });
});

describe("formatTime", () => {
  it("uses Europe/Warsaw in winter and summer", () => {
    expect(formatTime(new Date("2027-01-04T09:30:00Z"))).toBe("10:30");
    expect(formatTime(new Date("2027-07-05T09:30:00Z"))).toBe("11:30");
  });
});
