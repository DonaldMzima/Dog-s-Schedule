import { getSessionUser } from "@/lib/auth";
import { addDays, getToday } from "@/lib/dates";
import { buildNotices } from "@/lib/notifications";
import { listSchedules } from "@/lib/schedules";
import { NotificationBell } from "./notifications";

/** Loads the signed-in user's notifications from real walks. Wrap in <Suspense>. */
export async function Notices({ align }: { align?: "left" | "right" }) {
  const [user, today] = [await getSessionUser(), await getToday()];
  const walks = await listSchedules(addDays(today, -7), addDays(today, 60));
  return <NotificationBell notices={buildNotices(walks, today, user.role === "client" ? "client" : "team")} align={align} />;
}
