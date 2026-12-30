# Biome instead of ESLint and Prettier

Status: accepted · 2026-12-30

## Context

Next.js 16 removed `next lint`. One person maintains the project, so little configuration and fast hooks matter.

## Decision

Biome 2.5 formats and lints JS, TS, JSON and CSS, and sorts imports and Tailwind classes. `tsc --noEmit` checks types; axe in Playwright checks accessibility.

## Consequences

- One `biome.json` instead of a dozen packages.
- Fewer rules than the ESLint ecosystem (e.g. no official React Compiler rules). Accepted, because types and axe cover the gaps that matter.
- Future candidate: Oxlint + Oxfmt, once Oxfmt leaves 0.x.
