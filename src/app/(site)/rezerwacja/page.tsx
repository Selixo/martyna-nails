import type { Metadata } from "next";
import { ComingSoon } from "@/features/coming-soon/coming-soon";

export const metadata: Metadata = {
  title: "Rezerwacja online",
  robots: { index: false, follow: true },
};

export default function BookingPage() {
  return (
    <ComingSoon
      eyebrow="Rezerwacja online"
      title={
        <>
          Już <em className="text-brand">niedługo</em>
        </>
      }
      lead="Rezerwację online właśnie przygotowujemy. Do tego czasu umów się telefonicznie albo napisz na Instagramie."
    />
  );
}
