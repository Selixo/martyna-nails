# Getting started

A one-time checklist for day one. Delete this file once everything is done.

## 1. Next.js project (done)

Created with `pnpm create next-app@latest`: TypeScript, Biome, React Compiler, Tailwind CSS, `src/`, App Router, Turbopack, Cache Components, alias `@/*`.

## 2. Dependencies

```bash
pnpm add zod react-hook-form @hookform/resolvers @tanstack/react-query @supabase/supabase-js @supabase/ssr date-fns @date-fns/tz radix-ui server-only
pnpm add -D lefthook @commitlint/cli @commitlint/config-conventional @commitlint/types knip vitest @vitest/browser-playwright @vitest/coverage-v8 @testing-library/react @testing-library/user-event @playwright/test @axe-core/playwright @lhci/cli supabase @opennextjs/cloudflare wrangler
```

Install scripts for `lefthook`, `supabase`, `workerd` and `esbuild` are already allowed in `pnpm-workspace.yaml` (`allowBuilds`).

## 3. Cloudflare

```bash
pnpm dlx @opennextjs/cloudflare@latest migrate
```

This creates `wrangler.jsonc` and `open-next.config.ts`. Name the worker `martyna-nails`. Then in the Cloudflare dashboard: Workers & Pages → Create → Import a repository → `martyna-nails`. Build command `pnpm opennextjs-cloudflare build`, deploy command `pnpm opennextjs-cloudflare deploy`. Branch previews are enabled in the build settings.

We use OpenNext rather than vinext ([ADR 0006](decisions/0006-opennext-over-vinext.md)). Until the admin panel edits content, `open-next.config.ts` needs no bindings:

```ts
import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
});
```

Previews for Martyna: the `*.workers.dev` preview URLs must not be indexed, so the preview environment sends `X-Robots-Tag: noindex`.

## 4. First check

```bash
pnpm format && pnpm lint && pnpm typecheck && pnpm test
pnpm exec playwright install
pnpm e2e
```

## 5. GitHub

1. First commit and push to `main`: set the `main` ruleset to Disabled for this one push, then back to Active.
2. Install the [Renovate](https://github.com/apps/renovate) app for `martyna-nails`.
3. Milestones and issues from the plan: `bash scripts/github-setup.sh` (needs `gh auth login`).
4. After the first green CI run: Settings → Rules → Rulesets → `main` → Require status checks → add `ci`.
5. Backups: [docs/backups.md](backups.md), once there is a production database.
