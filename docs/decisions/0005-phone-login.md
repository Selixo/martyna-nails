# Phone sign-in, no email

Status: accepted · 2026-12-30

## Context

The salon talks to clients by phone. Every SMS costs money, and email serves no purpose.

## Decision

First booking: a +48 number verified with an SMS code (Supabase Phone Auth + Send SMS Hook to a prepaid Polish gateway) and a password. Later visits: number + password. Password reset by SMS code. Sessions remembered for 90 days.

## Consequences

- SMS only on the first visit and on reset, so the cost is pennies a month.
- SMS pumping protection: +48 only, Turnstile before sending a code, limits per number, IP and day, prepaid balance with no card attached.
- No stored emails: less personal data under GDPR.
