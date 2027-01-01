import type { Metadata } from "next";
import { ComingSoon } from "@/features/coming-soon/coming-soon";

export const metadata: Metadata = {
  title: "Polityka prywatności",
  robots: { index: false, follow: true },
};

export default function PrivacyPolicyPage() {
  return (
    <ComingSoon
      eyebrow="Polityka prywatności"
      title={
        <>
          Dokument <em className="text-brand">w przygotowaniu</em>
        </>
      }
      lead="Pełną politykę prywatności opublikujemy przed uruchomieniem rezerwacji online. Masz pytania o swoje dane? Zadzwoń albo napisz."
    />
  );
}
