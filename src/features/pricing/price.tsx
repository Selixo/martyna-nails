import type { Service } from "@/content/services";

export function Price({ service, className }: { service: Service; className?: string }) {
  if (service.price === null) {
    return <span className={`shrink-0 text-sm ${className ?? ""}`}>wycena indywidualna</span>;
  }
  return (
    <span className={`shrink-0 whitespace-nowrap font-display text-price ${className ?? ""}`}>
      {service.priceFrom && (
        <small className="font-medium font-sans text-[0.5em] tracking-normal">od </small>
      )}
      {service.price}
      <small className="font-medium font-sans text-[0.5em] tracking-normal"> zł</small>
    </span>
  );
}
