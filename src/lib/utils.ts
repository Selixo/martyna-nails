import { type ClassValue, clsx } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/*
 * tailwind-merge only knows Tailwind's default scale. Without this list it reads
 * `text-heading-1` as a colour and silently drops it next to `text-brand`.
 * Keep it in sync with src/styles/tokens.css.
 */
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: [
        "display-hero",
        "display-band",
        "heading-1",
        "heading-2",
        "heading-3",
        "price",
        "eyebrow",
        "body-lg",
        "body",
        "label",
        "caption",
      ],
      radius: ["card", "panel", "section", "pill"],
      shadow: ["soft", "card", "raised", "brand"],
      font: ["display", "sans"],
      ease: ["spring", "soft"],
    },
  },
});

/** Joins class names and resolves Tailwind conflicts (the later class wins). */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
