import type { DayHours } from "@/domain/opening-hours";

export const openingHours: readonly DayHours[] = [
  { weekday: 1, opensAt: "09:00", closesAt: "18:00" },
  { weekday: 2, opensAt: "09:00", closesAt: "18:00" },
  { weekday: 3, opensAt: "09:00", closesAt: "18:00" },
  { weekday: 4, opensAt: "09:00", closesAt: "18:00" },
  { weekday: 5, opensAt: "09:00", closesAt: "18:00" },
  { weekday: 6, opensAt: "09:00", closesAt: "15:00" },
  { weekday: 0, opensAt: null, closesAt: null },
];
