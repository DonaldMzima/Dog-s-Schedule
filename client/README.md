# PawRoute web app

Next.js 16 (App Router) · Tailwind v4 · Motion · Clerk · Nhost · dark and light mode.

## Run it

```bash
cp .env.example .env.local   # fill in your keys, never commit this file
npm install
npm run dev
```

## Areas and roles

| Path | Who | Notes |
| --- | --- | --- |
| `/` | Everyone | Landing page |
| `/dashboard` | `owner` | Today, Schedule, Clients and dogs, Insights |
| `/walker` | `walker` (and owner) | Today, Live walk |
| `/portal` | `client` (and owner) | Live walk map, Report card, Book a walk |

Set a user's role in Clerk: **Users > user > Metadata > Public** `{ "role": "owner" }`.
Users with no role are treated as `client` (least access).

## Security

- `src/proxy.ts` blocks signed-out users from every app area and sets a Content Security Policy.
- Each area checks the user's role on the server (`src/lib/auth.ts`).
- All database calls run on the server (`src/lib/nhost.ts`). The Nhost admin secret never reaches the browser.
- Server actions validate input with Zod and take the email from the session, never from the form.
- Writes are scoped so clients can only change their own walks.
- Security headers are set in `next.config.ts`.

## Data

Schedule and booking use the existing Nhost `schedules` table. The other screens use sample data from
`src/lib/demo.ts` until the R1 tables (dogs, clients, walks, report cards) are created.
