import { Empty } from "@/components/empty";
import { getToday } from "@/lib/dates";
import { listSchedules } from "@/lib/schedules";
import { LiveWalk } from "./live-walk";

export const metadata = { title: "Live walk" };

export default async function WalkPage({ searchParams }: PageProps<"/walker/walk">) {
  const { id } = await searchParams;
  const today = await getToday();
  const walks = await listSchedules(today, today);
  const walk = walks.find((w) => w.id === id) ?? walks.find((w) => !w.isCompleted);

  if (!walk) return <div className="p-5"><Empty title="No walk to start" text="All of today's walks are done." cta={false} /></div>;
  return <LiveWalk id={walk.id} dog={walk.dog} done={walk.isCompleted} />;
}
