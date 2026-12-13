import type { Schedule } from "./schedules";
import { addDays, formatDate } from "./dates";

export type Notice = { id: string; tone: "brand" | "fresh" | "danger"; title: string; body: string; href: string };

/** Turns real walks into the notifications a user should see right now. */
export function buildNotices(walks: Schedule[], today: string, audience: "team" | "client"): Notice[] {
  const tomorrow = addDays(today, 1);
  const todays = walks.filter((w) => w.date === today && !w.isCompleted);
  const tomorrows = walks.filter((w) => w.date === tomorrow);
  const notices: Notice[] = [];

  if (audience === "client") {
    for (const w of todays) notices.push({ id: `today:${w.id}`, tone: "brand", title: `${w.dog} has a walk today`, body: `With ${w.person}.`, href: "/portal" });
    for (const w of tomorrows) notices.push({ id: `tomorrow:${w.id}`, tone: "brand", title: `Walk tomorrow for ${w.dog}`, body: `${formatDate(w.date)} with ${w.person}.`, href: "/portal" });
    for (const w of walks.filter((w) => w.isCompleted && w.date >= addDays(today, -3)))
      notices.push({ id: `report:${w.id}`, tone: "fresh", title: `${w.dog}'s report card is ready`, body: `Walk on ${formatDate(w.date)} with ${w.person}.`, href: `/portal/report/${w.id}` });
    return notices;
  }

  for (const w of walks.filter((w) => w.person === "Unassigned" && w.date >= today))
    notices.push({ id: `booking:${w.id}`, tone: "brand", title: "New booking needs a walker", body: `${w.dog} on ${formatDate(w.date)}.`, href: `/dashboard/schedule?at=${w.date}` });
  if (todays.length)
    notices.push({ id: `today:${today}:${todays.length}`, tone: "brand", title: `${todays.length} walk${todays.length > 1 ? "s" : ""} still to do today`, body: todays.slice(0, 3).map((w) => w.dog).join(", "), href: "/dashboard" });
  if (tomorrows.length)
    notices.push({ id: `tomorrow:${tomorrow}:${tomorrows.length}`, tone: "fresh", title: `${tomorrows.length} walk${tomorrows.length > 1 ? "s" : ""} booked for tomorrow`, body: [...new Set(tomorrows.map((w) => w.person))].join(", "), href: `/dashboard/schedule?at=${tomorrow}` });
  for (const w of walks.filter((w) => w.date < today && w.date >= addDays(today, -7) && !w.isCompleted))
    notices.push({ id: `overdue:${w.id}`, tone: "danger", title: "Walk not marked done", body: `${w.dog} with ${w.person} on ${formatDate(w.date)}.`, href: `/dashboard/schedule?at=${w.date}` });
  return notices;
}
