import { describe, expect, it } from "vitest";
import { cn } from "./utils";

describe("cn", () => {
  it("keeps a custom text size next to a text colour", () => {
    expect(cn("text-heading-1", "text-brand")).toBe("text-heading-1 text-brand");
  });

  it("lets the later class win within one group", () => {
    expect(cn("text-heading-1", "text-body")).toBe("text-body");
    expect(cn("rounded-card", "rounded-pill")).toBe("rounded-pill");
    expect(cn("shadow-card", "shadow-raised")).toBe("shadow-raised");
    expect(cn("ease-spring", "ease-soft")).toBe("ease-soft");
  });

  it("drops falsy values", () => {
    expect(cn("bg-brand", false, undefined, "text-white")).toBe("bg-brand text-white");
  });
});
