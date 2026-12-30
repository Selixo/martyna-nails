#!/usr/bin/env bash
# Creates labels, 8 milestones and the issues from the project plan.
# Run once from the repository root (Git Bash on Windows): bash scripts/github-setup.sh
# Requires the GitHub CLI (gh), signed in to your account (gh auth login).
# Safe to re-run: existing labels are updated, existing milestones and issues are skipped.
set -euo pipefail

REPO="$(gh repo view --json nameWithOwner -q .nameWithOwner)"
echo "Repository: $REPO"

label() { gh label create "$1" --color "$2" --description "$3" --force >/dev/null; }
label "feature" "C2306B" "New feature or screen"
label "bug" "B3261E" "Something is broken"
label "deps" "5F3DB0" "Dependency updates"
label "database" "127A50" "Migrations, RLS, Supabase"
label "performance" "E0A100" "Budgets and Lighthouse"
label "accessibility" "0E7490" "WCAG, keyboard, screen readers"
label "decision" "6B4C06" "Waiting for a decision or input from Martyna"

milestone() {
  gh api "repos/$REPO/milestones" -f title="$1" -f description="$2" -q .number 2>/dev/null \
    || gh api "repos/$REPO/milestones?state=all" -q ".[] | select(.title==\"$1\") | .number"
}

issue() { # title, milestone, labels, body
  if gh issue list --state all --search "in:title \"$1\"" --json title -q '.[].title' | grep -qxF "$1"; then
    echo "  = $1 (exists)"
  else
    gh issue create --title "$1" --milestone "$2" --label "$3" --body "$4" >/dev/null
    echo "  + $1"
  fi
}

M1="1 · Repository foundation"
milestone "$M1" "Done when an empty page has a preview and CI passes with one test at every level." >/dev/null
echo "$M1"
issue "Next.js 16 project + starter pack" "$M1" "feature" "create-next-app (TypeScript, Tailwind, src/, App Router, React Compiler, Biome) merged with the starter pack, pnpm, Node 22."
issue "Biome, Lefthook, commitlint, Knip" "$M1" "feature" "The repository config runs locally and in CI. Hooks install on pnpm install."
issue "Vitest (unit + browser) and Playwright (desktop, iPhone, Pixel)" "$M1" "feature" "One test per level: format.test.ts, a component test, home.spec.ts with axe."
issue "CI: ci, db, e2e, lighthouse" "$M1" "feature" "ci.yml is green; the main ruleset requires the ci check."
issue "Cloudflare Workers deployment with branch previews" "$M1" "feature" "Compare OpenNext and vinext first. Workers Builds connected to the repo, a preview per branch, production from main."
issue "pl.ts copy dictionary, pl-PL formatting, feature flags" "$M1" "feature" "src/i18n/pl.ts, src/lib/format.ts, a simple flag mechanism."
issue "Coming soon page on the production domain" "$M1" "feature" "Per the Wkrotce board on the canvas (desktop + mobile)."
issue "Renovate and database backups" "$M1" "feature,database" "Renovate app installed; backup.yml with the age key works (docs/backups.md)."

M2="2 · Database and sign-in"
milestone "$M2" "Done when the seeded client and admin can sign in and the RLS tests pass." >/dev/null
echo "$M2"
issue "Back up and reset the database (EU region), staging project" "$M2" "database" "supabase db dump of the old database, then a clean database or a new EU project; a second project for staging."
issue "First migration: tables, constraints, RLS" "$M2" "database" "profiles, services, price_list, appointments (EXCLUDE on the time range), creator_sets, opening_hours, time_off, gallery_items, consents; seed.sql with made-up data."
issue "lib/supabase, lib/env.ts, database types" "$M2" "feature" "server.ts, browser.ts, admin.ts (server-only), env validation with Zod, pnpm db:types."
issue "Phone sign-in: SMS code on the first visit + password" "$M2" "feature" "Supabase Phone Auth + Send SMS Hook to a prepaid gateway; +48 only; SMS mock locally and in tests."
issue "Number + password sign-in, SMS password reset, 90-day session" "$M2" "feature" "Remember device; client/admin roles; proxy.ts guards /admin and /konto."
issue "SMS limits and Turnstile" "$M2" "feature" "3 SMS per number and 5 per IP per day, a daily account cap, Turnstile before sending a code, low-balance alert."
issue "RLS tests in pgTAP" "$M2" "database" "Guest, client and admin: who can read and change what; no double bookings."

M3="3 · Business logic"
milestone "$M3" "Done when domain/ coverage is at least 90% and edge cases have tests." >/dev/null
echo "$M3"
issue "domain/pricing.ts: set price and duration" "$M3" "feature" "From the price list in the database; lengths, shapes, finishes, per-nail art. Tests first."
issue "domain/slots.ts: free slots" "$M3" "feature" "Opening hours, breaks, time off, existing visits, gap between visits, DST changes in March and October."
issue "domain/opening-hours.ts: open-now status" "$M3" "feature" "Salon status in Europe/Warsaw, e.g. \"Otwarte teraz · do 17:00\"."
issue "Creator model (reducer) and set serialization" "$M3" "feature" "Pick a nail, edit all, surprise me, serialize the set to creator_sets."
issue "Booking rules from Martyna" "$M3" "decision" "Slot interval, gap between visits, booking window, several services per visit, confirmation, cancellations and no-shows."

M4="4 · Design system"
milestone "$M4" "Done when the base components have accessibility tests and match the canvas." >/dev/null
echo "$M4"
issue "Tokens and fonts in styles/tokens.css" "$M4" "feature" "Colours, typography (next/font with Polish characters), spacing, radii, shadows, motion; from the design system artifact."
issue "ui/ components, part 1: Button, Pill, Status, Card, Accordion, Nail, Bubble, logo, icons" "$M4" "feature,accessibility" "Per the design system; Browser Mode tests."
issue "ui/ components, part 2: Switch, Segment, Field, Modal, Toast, Table, Slot, WeekCalendar" "$M4" "feature,accessibility" "Per the design system; Browser Mode tests."
issue "Shared animations and prefers-reduced-motion" "$M4" "feature,performance" "Transform and opacity only."
issue "/_ui page with every component" "$M4" "feature" "Local and preview only."

M5="5 · Salon website"
milestone "$M5" "Done when the site matches the canvas at 1440, 1024, 820 and 390 px and scores 98–100 in Lighthouse." >/dev/null
echo "$M5"
issue "Shell: menu, sticky button, mobile menu, NAILS footer, bubbles" "$M5" "feature" "Main board."
issue "Hero with the nail creator" "$M5" "feature,performance" "Nails and the set card in HTML from the start; interactivity within 25 kB of JS."
issue "Gallery, About, Experience (morphing digits), Reviews" "$M5" "feature,performance" "JS loaded as each section approaches the viewport."
issue "Price list, Location, FAQ, CTA" "$M5" "feature" "Prices and opening hours from the database."
issue "Static pages revalidated on admin changes" "$M5" "feature,performance" "Static generation + revalidatePath/revalidateTag (ADR 0007)."
issue "Terms, privacy policy, cookies, 404" "$M5" "feature" "Regulamin, Cookies and Blad-404 boards; legal text from a lawyer."

M6="6 · Booking"
milestone "$M6" "Done when E2E paths 1–3 pass on desktop and mobile." >/dev/null
echo "$M6"
issue "Booking: service or creator set" "$M6" "feature" "Rezerwacja board, step 1."
issue "Booking: free slot calendar" "$M6" "feature" "Step 2; TanStack Query for free slots only."
issue "Booking: phone, SMS code or password, consents" "$M6" "feature" "Step 3; consents saved in consents."
issue "Save visit and set in one transaction" "$M6" "feature,database" "Server Action; a slot conflict shows a message and other times."
issue "Summary, thank-you screen and .ics file" "$M6" "feature" "Steps 4–5; .ics reminder the day before; SMS as an option behind a flag."
issue "E2E: booking paths 1–3" "$M6" "feature" "Creator → slot → saved; service from the price list; two people on the same slot."

M7="7 · Client account"
milestone "$M7" "Done when E2E path 4 passes." >/dev/null
echo "$M7"
issue "My visits: next visit, status, cancellation" "$M7" "feature" "Klientka-Wizyty board."
issue "History with rating and book-again" "$M7" "feature" "Klientka-Wizyty board, Historia tab."
issue "Profile: details, password, consents, account deletion" "$M7" "feature" "Changing the number requires an SMS code; deletion anonymizes visits."

M8="8 · Admin panel"
milestone "$M8" "Done when E2E path 5 passes and Martyna runs a full week of visits in the panel." >/dev/null
echo "$M8"
issue "Admin: Today and booking requests" "$M8" "feature" "Admin-Dzis board."
issue "Admin: week calendar" "$M8" "feature" "Admin-Kalendarz board; blocking time."
issue "Admin: clients" "$M8" "feature" "Admin-Klientki board; notes, ban."
issue "Admin: summary and PDF" "$M8" "feature" "Admin-Podsumowanie board; check that PDF generation fits Workers limits."
issue "Admin: settings (hours, services, gallery)" "$M8" "feature" "Admin-Ustawienia board."

echo "Done."
