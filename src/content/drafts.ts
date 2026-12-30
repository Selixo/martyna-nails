import { faq } from "./faq";

export function draftContentIds(): string[] {
  return faq.filter((item) => item.draft).map((item) => `faq:${item.id}`);
}
