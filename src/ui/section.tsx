import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const tones = {
  cream: "bg-cream",
  blush: "bg-blush",
  peach: "bg-peach-tint",
  lilac: "bg-lilac-tint",
} as const;

type SectionProps = {
  id: string;
  labelledBy: string;
  tone: keyof typeof tones;
  children: ReactNode;
  className?: string;
};

export function Section({ id, labelledBy, tone, children, className }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn(
        "relative -mt-8 scroll-mt-4 rounded-t-[2rem] shadow-[0_-22px_60px_rgb(122_33_71/0.1)] sm:-mt-14 sm:rounded-t-section",
        tones[tone],
      )}
    >
      <div
        className={cn(
          "relative mx-auto max-w-295 px-4.5 pt-14 pb-22 sm:px-8 sm:pt-16 sm:pb-30 xl:px-10",
          className,
        )}
      >
        {children}
      </div>
    </section>
  );
}
