"use client";

import { useId, useState } from "react";
import type { FaqItem } from "@/content/faq";
import { cn } from "@/lib/utils";

export function FaqAccordion({ items }: { items: readonly FaqItem[] }) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);
  const baseId = useId();

  return (
    <div className="flex flex-col gap-3">
      {items.map((item, index) => {
        const open = item.id === openId;
        const buttonId = `${baseId}-${item.id}-button`;
        const panelId = `${baseId}-${item.id}-panel`;
        return (
          <div
            key={item.id}
            className={cn(
              "rounded-3xl transition-[background-color,box-shadow] duration-300",
              open
                ? "bg-white shadow-[0_16px_40px_rgb(122_33_71/0.1)]"
                : "bg-white/55 hover:bg-white/80",
            )}
          >
            <h3>
              <button
                type="button"
                id={buttonId}
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpenId(open ? null : item.id)}
                className="flex min-h-16 w-full cursor-pointer items-center gap-3 rounded-3xl py-3 pr-3 pl-4 text-left sm:gap-4 sm:py-3.5 sm:pr-4.5 sm:pl-5.5"
              >
                <span
                  aria-hidden="true"
                  className="flex-none font-display text-[1.375rem] text-brand"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="flex-1 font-medium text-base text-ink leading-snug">
                  {item.question}
                </span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "flex size-9.5 flex-none items-center justify-center rounded-full transition-[rotate,background-color,color] duration-500 ease-spring",
                    open ? "rotate-135 bg-brand text-white" : "bg-blush text-brand",
                  )}
                >
                  <svg
                    aria-hidden="true"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  >
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              inert={!open}
              className={cn(
                "grid transition-[grid-template-rows,opacity] duration-500 ease-spring",
                open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
              )}
            >
              <div className="overflow-hidden">
                <p className="pr-4.5 pb-5 pl-12.5 text-[0.9375rem] text-ink/80 leading-[1.7] sm:pr-17.5 sm:pb-5.5 sm:pl-15.5">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
