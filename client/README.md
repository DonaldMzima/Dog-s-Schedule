# Ambletail

To *amble* is to take a relaxed walk: Ambletail is the easy stroll, tail wagging.

Scheduling software for dog walkers and pet sitters in South Africa. Owners plan walks on a calendar, walkers track
walks with GPS, and pet parents book walks and get report cards they can share on WhatsApp.

**Live:** https://ambletail.vercel.app

Built with Next.js 16 (App Router, Cache Components), TypeScript, Tailwind CSS v4, Motion, Clerk and Nhost (GraphQL).

## Features

| Area | Path | What you can do |
| --- | --- | --- |
| Landing page | `/` | Features, how it works, pricing (monthly or yearly), 14-day free trial sign-up |
| Today | `/dashboard` | Today's walks by walker, mark walks done, overdue walks, the next 7 days |
| Schedule | `/dashboard/schedule` | Week and month calendar. Click **+** on a day to add a walk, or click a walk to edit, complete or delete it in a pop-up |
| Clients and pets | `/dashboard/clients` | Every pet with its walkers, walk count, last and next walk, history and quick booking |
| Insights | `/dashboard/insights` | Walks per week, completion rate, active pets, most walked pets, walker stats |
| Settings | `/dashboard/settings` | Dark or light mode, feedback form, Clerk profile |
| Walker app | `/walker` | Today's walks and a live walk timer that measures distance from the phone's GPS |
| Client portal | `/portal` | Next and recent walks, report cards, booking |

Dark and light mode work everywhere. The colour palette is "Jacaranda and fynbos": jacaranda lilac and fynbos lime on
plum-ink (dark) or warm paper (light).

## Pricing

Shown on the landing page. Payments are not connected yet, so every plan starts as a 14-day free trial with no card.

| Plan | Monthly | Yearly (2 months free) | For |
| --- | --- | --- | --- |
| Solo | R149 | R1,490 | One walker, up to 30 clients |
| Pack | R499 | R4,990 | Up to 8 walkers |
| Business | R1,299 | R12,990 | Unlimited walkers and locations |

## Run it locally

```bash
cd client
cp .env.example .env.local   # fill in the values, never commit this file
npm install
npm run dev
```

Environment variables (set the same ones in Vercel for Production and Preview):

| Name | Where it's used |
| --- | --- |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | Clerk, in the browser |
| `CLERK_SECRET_KEY` | Clerk, on the server only |
| `NEXT_PUBLIC_NHOST_SUBDOMAIN`, `NEXT_PUBLIC_NHOST_REGION` | Builds the Nhost GraphQL address |
| `NHOST_ADMIN_SECRET` (optional) | Server-only database access, so Hasura's public role can be locked down |

## Data

Walks live in the Nhost `schedules` table (`id`, `person` = walker, `dog` = pets, `date`, `isCompleted`, `email`).
Feedback goes to the `feedback` table. Signed-in users see and change only their own walks; users with
`{ "role": "owner" }` in Clerk public metadata see everyone's.

## Security

- `src/proxy.ts` signs users in before any app page and sets a Content Security Policy.
- Every database call runs on the server (`src/lib/nhost.ts`); nothing talks to Nhost from the browser.
- Server actions validate input with Zod, take the email from the session, and only touch the user's own rows.
- Security headers (HSTS, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy) are set in `next.config.ts`.
