import type { Metadata } from "next";
import { ComingSoon } from "@/features/coming-soon/coming-soon";

export const metadata: Metadata = {
  title: "Regulamin",
  robots: { index: false, follow: true },
};

export default function TermsPage() {
  return (
    <ComingSoon
      eyebrow="Regulamin"
      title={
        <>
          Dokument <em className="text-brand">w przygotowaniu</em>
        </>
      }
      lead="Regulamin rezerwacji opublikujemy razem z rezerwacją online. Do tego czasu chętnie odpowiemy na pytania telefonicznie."
    />
  );
}
