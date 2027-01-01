import { useSyncExternalStore } from "react";
import { site } from "@/config/site";
import { type SalonClock, salonClock } from "@/domain/opening-hours";

const MINUTE = 60_000;

function subscribe(onTick: () => void) {
  const id = setInterval(onTick, MINUTE / 2);
  return () => clearInterval(id);
}
const currentMinute = () => Math.floor(Date.now() / MINUTE);
const noMinuteOnServer = () => null;

export function useSalonClock(): SalonClock | null {
  const minute = useSyncExternalStore(subscribe, currentMinute, noMinuteOnServer);
  return minute === null ? null : salonClock(new Date(minute * MINUTE), site.timeZone);
}
