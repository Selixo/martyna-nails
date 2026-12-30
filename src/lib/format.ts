const TZ = "Europe/Warsaw";

const price = new Intl.NumberFormat("pl-PL", {
  style: "currency",
  currency: "PLN",
  maximumFractionDigits: 0,
});

/** 120 → "120 zł". Salon prices are whole złoty. */
export function formatPrice(zl: number): string {
  return price.format(zl);
}

/** "512345678" or "+48 512-345-678" → "+48 512 345 678". Returns null for anything that is not a Polish mobile number. */
export function formatPhone(input: string): string | null {
  const digits = input.replace(/\D/g, "").replace(/^48(?=\d{9}$)/, "");
  if (!/^[4-8]\d{8}$/.test(digits)) return null;
  return `+48 ${digits.slice(0, 3)} ${digits.slice(3, 6)} ${digits.slice(6)}`;
}

/** Time in the salon's time zone, e.g. "10:30". */
export function formatTime(date: Date): string {
  return new Intl.DateTimeFormat("pl-PL", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: TZ,
  }).format(date);
}
