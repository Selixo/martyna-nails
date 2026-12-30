# A single app instead of a monorepo

Status: accepted · 2026-12-30

## Context

The previous project was a monorepo with `ui`, `eslint-config` and `typescript-config` packages for one app.

## Decision

One Next.js app in one repository. Biome enforces the boundaries between `domain/`, `ui/`, `features/` and `app/` (`noRestrictedImports`).

## Consequences

- Less tooling (no Turborepo, workspaces or TypeScript project references).
- Move to a monorepo when a second consumer appears (a mobile app, a separate worker, the design system in another project): `domain/` and `ui/` move to `packages/`.
