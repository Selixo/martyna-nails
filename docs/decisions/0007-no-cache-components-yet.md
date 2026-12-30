# Turn Cache Components off until Cloudflare supports them

Status: accepted · 2026-12-30 · supersedes the Cache Components parts of 0002 and 0006

## Context

The first OpenNext build warned that Cache Components are not fully supported on Cloudflare yet. The fix ([opennextjs-cloudflare#1318](https://github.com/opennextjs/opennextjs-cloudflare/pull/1318)) is still open: testers report hanging renders, stale pages after revalidation, and errors for `"use cache"` entries with the static-assets incremental cache. vinext lists Cache Components as only partly implemented too, so no Cloudflare adapter handles them reliably today.

## Decision

- `cacheComponents` and `partialPrefetching` are off in `next.config.ts`.
- Salon pages use classic static generation: they are prerendered at build time and served as HTML from the CDN.
- From the admin panel stage, a save calls `revalidatePath` / `revalidateTag`, backed by the R2 incremental cache and the D1 tag cache, the long-standing ISR path that both adapters support.
- OpenNext stays the adapter (0006): it builds with the real `next build`. vinext remains the alternative to re-check.

## Consequences

- Same performance for clients: static HTML from the CDN, no server work per visit.
- No mixing of static and dynamic parts within one page (Partial Prerendering). The salon pages do not need it; the panels are fully dynamic anyway.
- Do not use `"use cache"`, `cacheLife` or `cacheTag`; use route segment config (`export const revalidate`, `dynamic`) and `unstable_cache` where needed.
- Re-enable when #1318 (or its successor) ships and the OpenNext docs list Cache Components as supported: one line in `next.config.ts`, then replace route segment config with `"use cache"`.
