// Date helpers on plain YYYY-MM-DD strings, in South African time.
import { io } from "next/cache";

const TZ = "Africa/Johannesburg";

/** Today's date. Marks the page as rendered per request, since "today" changes. */
export async function getToday() {
  await io();
  return new Intl.DateTimeFormat("en-CA", { timeZone: TZ }).format(new Date());
}

export function addDays(iso: string, n: number) {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

/** Monday of the week that contains `iso`. */
export function mondayOf(iso: string) {
  const day = new Date(`${iso}T00:00:00Z`).getUTCDay();
  return addDays(iso, -((day + 6) % 7));
}

export const formatDate = (iso: string, opts: Intl.DateTimeFormatOptions = { weekday: "short", day: "numeric", month: "short" }) =>
  new Intl.DateTimeFormat("en-ZA", { ...opts, timeZone: "UTC" }).format(new Date(`${iso}T00:00:00Z`));
