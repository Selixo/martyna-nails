# Keep OpenNext instead of vinext for now

Status: accepted · 2026-12-30 · the Cache Components reasoning is revised in 0007

## Context

Cloudflare now recommends vinext as the default way to run Next.js on Workers. vinext 1.0 shipped on 2026-09-28 and reimplements the Next.js API on Vite instead of using `next build`. This project relies on Cache Components (`cacheComponents: true`, `"use cache"`, `revalidateTag`) for static salon pages, and that is the area vinext lists as only partially implemented.

## Decision

Deploy with OpenNext (`@opennextjs/cloudflare`), which builds with the real `next build` and converts the output for Workers.

- Phase 1 (static content, no admin edits yet): `staticAssetsIncrementalCache`, no extra bindings.
- From the admin panel onwards (on-demand revalidation): R2 incremental cache (`r2IncrementalCache`) + D1 tag cache (`d1NextTagCache`). No queue, because we only revalidate on demand.

## Consequences

- Behaviour matches Next.js, including Cache Components, so the docs and the dev server tell the truth about production.
- We follow Cloudflare's non-default path; OpenNext stays maintained but gets less attention than vinext.
- Revisit when vinext's compatibility matrix marks Cache Components as complete: `npx vinext check` on this repo shows the remaining gaps, and `npx vinext init` keeps the Next.js setup working alongside, so trying it is cheap.
- Check before the admin panel stage that R2 and D1 stay within the free tiers for this site.
