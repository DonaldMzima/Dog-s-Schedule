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
| `/sign-in`, `/sign-up` | Everyone | Clerk sign-in, then on to `/dashboard` |
| `/dashboard` | Any signed-in user | Today, Schedule, Clients and dogs, Insights |
| `/walker` | `walker` or `owner` | Today, Live walk |
| `/portal` | Any signed-in user | Live walk map, Report card, Book a walk |

Every signed-in user sees and changes only their own walks, as before.
To see everyone's walks, set **Clerk > Users > user > Metadata > Public** to `{ "role": "owner" }`.

## Security

- `src/proxy.ts` blocks signed-out users from every app area and sets a Content Security Policy.
- Each area checks the user's role on the server (`src/lib/auth.ts`).
- All database calls run on the server (`src/lib/nhost.ts`). Add `NHOST_ADMIN_SECRET` (server only) and then remove the public role's permissions in Hasura, so the database can only be reached through the app.
- Server actions validate input with Zod and take the email from the session, never from the form.
- Writes are scoped so clients can only change their own walks.
- Security headers are set in `next.config.ts`.

## Data

Schedule and booking use the existing Nhost `schedules` table. The other screens use sample data from
`src/lib/demo.ts` until the R1 tables (dogs, clients, walks, report cards) are created.
