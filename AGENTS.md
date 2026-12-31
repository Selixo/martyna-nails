# AGENTS.md

Project rules for AI coding tools (Claude Code, Cursor, Copilot, Codex and others). Humans read this file too.

## Ground rules

- **Only Kamil commits.** AI tools never run `git commit`, `git push`, `git tag` or open pull requests, and never add themselves as authors: no `Co-Authored-By`, `Generated with…` or similar lines in commits, PRs or files. A tool may suggest a Conventional Commits message, but does not run it. commitlint rejects AI co-author trailers.
- Never read or print `.env*` files other than `.env.example`. Secrets never go into code, logs or tests.
- Performance beats effects: mobile Lighthouse ≥ 98 for performance and 100 for the other categories, within the budgets below. A change that breaks them does not merge.
- **Code, comments, docs, commits and GitHub are in English. The UI is in Polish** (`pl-PL`, `Europe/Warsaw`), and all UI copy lives in `src/i18n/pl.ts`. Routes are Polish (`/rezerwacja`, `/konto`, `/admin`) because they are user-facing.

## Stack

Next.js 16 (App Router, Turbopack, React Compiler; Cache Components off, see ADR 0007), React 19, TypeScript `strict`, Tailwind CSS 4, Radix UI, Zod 4 + React Hook Form, TanStack Query (live data only, e.g. free slots), Supabase (`@supabase/ssr`), date-fns + `@date-fns/tz`, Cloudflare Workers via OpenNext. Tests: Vitest (unit + Browser Mode), Playwright + axe, pgTAP. Quality: Biome, Lefthook, commitlint, Knip. Tooling: pnpm, Node.js 22.

## Commands

| Task | Command |
| --- | --- |
| Dev server | `pnpm dev` |
| Format + lint with fixes | `pnpm format` |
| Lint as in CI | `pnpm lint` |
| Types | `pnpm typecheck` |
| Unit and component tests | `pnpm test` |
| E2E tests | `pnpm e2e` |
| Unused code | `pnpm knip` |
| Local database | `pnpm db:start` / `pnpm db:reset` / `pnpm db:test` |
| Database types | `pnpm db:types` |
| Cloudflare-like preview | `pnpm preview` |

## Structure and boundaries

```text
src/
  app/          composes pages from features/ only
  features/     feature modules (creator, booking, gallery, account, admin…); never import each other
  domain/       pure TypeScript: pricing, slots, opening hours; no React, Next.js or Supabase
  lib/          supabase/ (server, browser, admin), env.ts, format.ts
  ui/           design system components (Button, Status, Switch, Field, Modal…); no data access
    shadcn/     shadcn/ui components added with `pnpm dlx shadcn@latest add`, restyled to the design system
  i18n/pl.ts    all UI copy (Polish)
  styles/       tokens.css, animations.css
supabase/       migrations/, tests/ (pgTAP), seed.sql
tests/e2e/      Playwright
docs/decisions/ architecture decision records (ADR)
```

- Styling uses design tokens only (`src/styles/tokens.css`); Tailwind's default palette is switched off. Join classes with `cn()` from `@/lib/utils`; when a new custom size, radius, shadow or easing is added to the tokens, add its name to `utils.ts` too.
- shadcn/ui: add components with `pnpm dlx shadcn@latest add <name>`, never `shadcn init` (it would overwrite the tokens in `globals.css`). Check `git diff src/app/globals.css` after each add and remove any colour values it writes. shadcn components are for the panels and booking, not the home page (JS budget). Restyle each added component to the design system (pill buttons, spring easing, design system shadows).
- Shared logic moves down to `domain/`. Biome enforces the boundaries (`noRestrictedImports`).
- Server-only modules start with `import "server-only"`. The Supabase secret key is used only in `lib/supabase/admin.ts`.
- Salon pages are static (prerendered); revalidate with `revalidatePath`/`revalidateTag` after admin saves. No `"use cache"` until ADR 0007 is lifted.
- Server Components by default; `"use client"` only where there is interaction.
- Mutations go through Server Actions validated with Zod. API routes only for webhooks and the PDF export.
- Zod schemas live in `schemas.ts` next to their action; feature types in that feature's `types.ts`.
- The database changes only through migrations (`supabase migration new <name>`), never in the dashboard. Run `pnpm db:types` after each migration.
- RLS on every table from the first migration, with a pgTAP test for every policy.

## Performance budgets (home page and booking)

LCP < 1.8 s · TBT < 50 ms · CLS < 0.02 · startup JS ≤ 80 kB gzip (creator ≤ 25 kB) · CSS ≤ 25 kB · fonts: 2 WOFF2 files, ≤ 60 kB · HTML ≤ 60 kB, ≤ 1,500 DOM nodes · no images above the fold · no third-party scripts at startup.

- CI Lighthouse runs on the local wrangler preview, which serves files uncompressed on a shared runner, so JS size, TBT and font count are warnings there. The budgets are checked for real on the deployed Cloudflare preview.
- Animations in CSS (transform, opacity), no animation libraries. `prefers-reduced-motion` turns decorative motion off.
- Sections below the hero: `content-visibility: auto`, JS loaded via `IntersectionObserver` + dynamic import.
- Images: AVIF/WebP with `srcset`, fixed dimensions, `loading="lazy"`.

## SEO and metadata

- Salon details (name, address, phone, hours, Instagram) live in `src/config/site.ts` and `src/content/`; never hard-code them in components.
- Every page exports `metadata` (or `generateMetadata`) with a unique `title` and `description` and `alternates.canonical`; the layout provides the title template, Open Graph, Twitter and icons.
- Structured data: the layout renders a schema.org `NailSalon` (`src/features/seo/local-business.ts`). Never add ratings or reviews to it unless they are real and shown on the page.
- New public pages go into `src/app/sitemap.ts`. Search engines are blocked unless `SITE_INDEXABLE=true` (production only, after launch).
- Reviews on the site are real, sourced and published with the client's consent. No invented or sample reviews anywhere.
- Content that waits for Martyna is listed in `docs/content-to-confirm.md`. FAQ answers marked `draft: true` make a production build (`SITE_INDEXABLE=true`) fail on purpose; only the CI Lighthouse run sets `ALLOW_DRAFT_CONTENT=true` to get past it.

## Accessibility

WCAG 2.2 AA: keyboard support, visible focus, labels, contrast ≥ 4.5:1, `aria-*` rather than colour alone. Every page passes axe in Playwright.

## Testing

- Test first for `domain/` and the creator model; `domain/` coverage ≥ 90%.
- Tests sit next to the code: `*.test.ts` (unit), `*.browser.test.tsx` (components in a real browser).
- SMS in tests always goes through a mock, never the real gateway. Data in `seed.sql` and tests is always made up.

## Workflow

- Branches `feat/…`, `fix/…`, `chore/…`; small PRs, squash-merged into `main`; PR titles in Conventional Commits format (`feat(booking): slot picker`).
- `main` is always deployable; unfinished work hides behind a flag.
- A decision that changes the architecture gets a record in `docs/decisions/`.
- Knip reports unused dependencies only as warnings while the stack is being wired up. Once Supabase, forms and the first shadcn components are in use (end of the database stage), remove the `rules` block from `knip.json` so unused dependencies fail CI again.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
