# Martyna Nails Studio

Website and online booking for Martyna Nails Studio, a nail salon in Klenica, Poland: a 3D-style nail set creator, booking with phone sign-in, a client account and an admin panel.

Next.js 16 · Supabase · Cloudflare Workers · Tailwind CSS 4

The site is in Polish; code and documentation are in English.

## Run locally

You need Node.js 22 (`.nvmrc`), pnpm 12 and Docker Desktop (with WSL 2 on Windows) for the local database.

```bash
pnpm install          # also installs the Lefthook git hooks
cp .env.example .env.local
pnpm db:start         # local Supabase in Docker; prints the URL and keys for .env.local
pnpm db:reset         # migrations + seed.sql
pnpm dev              # http://localhost:3000
```

## Environments

| Environment | Where | Database |
| --- | --- | --- |
| Local | `pnpm dev` | Supabase in Docker |
| Preview | Cloudflare URL for every branch | Supabase project "staging" |
| Production | `main` → Cloudflare Workers | Supabase project "production" (EU) |

## Deployment

Cloudflare Workers Builds is connected to the repository: every push builds a preview, `main` deploys production. Secrets are set in Cloudflare (Workers → Settings → Variables and Secrets) and in GitHub (Settings → Environments → `production`).

## Documentation

- [docs/getting-started.md](docs/getting-started.md): first-time setup, step by step.
- [AGENTS.md](AGENTS.md): project rules, structure and commands.
- [docs/decisions/](docs/decisions/): why we chose what we chose.
- [docs/backups.md](docs/backups.md): nightly database backups and how to restore them.
