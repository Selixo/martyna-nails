# Host on Cloudflare Workers instead of Vercel

Status: accepted · 2026-12-30

## Context

The site must cost nothing to run, and it is a business website, which counts as commercial use.

## Decision

Cloudflare Workers (Free plan) with the OpenNext adapter (`@opennextjs/cloudflare`). Branch previews via Workers Builds.

## Consequences

- Vercel Hobby forbids commercial use, and Pro is a monthly cost.
- Workers Free limits: 100k requests per day, 10 ms CPU per request, 3 MiB worker bundle. Static pages from the CDN and light Server Actions fit with room to spare.
- Watch: worker bundle size in CI and no heavy server-side libraries (PDF generation may need a separate approach).
- Cloudflare now recommends vinext for new Next.js apps; to be compared before the deployment task.
