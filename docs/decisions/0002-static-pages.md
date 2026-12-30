# Static salon pages, revalidated on admin changes

Status: accepted · 2026-12-30 · Cache Components replaced by classic static generation in 0007

## Context

The target is Lighthouse 98–100 on mobile, within the 10 ms CPU per request of Workers Free.

## Decision

The home page, price list, gallery and FAQ are prerendered (Cache Components) and revalidated with `revalidateTag` when the admin panel saves a change. Only free slots are computed live.

## Consequences

- Clients get ready HTML from the CDN: the fastest possible LCP and no server work.
- A price change in the admin panel shows up after the tag is revalidated, with no redeploy.
