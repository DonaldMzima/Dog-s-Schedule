import Link from "next/link";
import { Check, Plus } from "lucide-react";
import { WalkDialog } from "@/components/walk-dialog";
import { setWalkDone } from "@/app/actions";
import { Empty } from "@/components/empty";
import { MotionDiv } from "@/components/motion";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Avatar, Badge, Card, Stat } from "@/components/ui/card";
import { getSessionUser } from "@/lib/auth";
import { addDays, formatDate, mondayOf, getToday } from "@/lib/dates";
import { listSchedules } from "@/lib/schedules";
import { dogsOf, groupBy } from "@/lib/stats";
import { cn } from "@/lib/utils";

export const metadata = { title: "Today" };

export default async function TodayPage() {
  const user = await getSessionUser();
  const today = await getToday();
  const walks = await listSchedules(addDays(today, -30), addDays(today, 7));

  const todays = walks.filter((w) => w.date === today);
  const done = todays.filter((w) => w.isCompleted).length;
  const monday = mondayOf(today);
  const thisWeek = walks.filter((w) => w.date >= monday && w.date <= addDays(monday, 6)).length;
  const overdue = walks.filter((w) => w.date < today && !w.isCompleted).toReversed();
  const upcoming = walks.filter((w) => w.date > today);
  const lanes = [...groupBy(todays, (w) => w.person)];
  const suggestions = { walkers: [...new Set(walks.map((w) => w.person))].filter((w) => w !== "Unassigned"), pets: [...new Set(walks.flatMap(dogsOf))] };

  return (
    <div className="space-y-6">
      <PageHeader eyebrow={formatDate(today, { weekday: "long", day: "numeric", month: "long" })} title={`Hello, ${user.name}`}>
        <WalkDialog walk={{ person: "", dog: "", date: today }} suggestions={suggestions}
          className="inline-flex h-11 items-center gap-2 rounded-xl bg-brand px-4 font-semibold text-on-brand transition hover:bg-brand-hover active:scale-[.98]">
          <Plus className="size-4" aria-hidden /> New walk
        </WalkDialog>
      </PageHeader>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Stat label="Walks today" value={todays.length} />
        <Stat label="Done" value={done} tone="fresh" />
        <Stat label="Still to do" value={todays.length - done} tone="brand" />
        <Stat label="This week" value={thisWeek} />
      </div>

      <div className="flex flex-wrap gap-5">
        <section className="min-w-0 flex-[3_1_600px]">
          <h2 className="mb-3.5 text-xl font-semibold">Walker lanes</h2>
          {lanes.length === 0 ? (
            <Empty title="No walks today" text="Walks booked for today will show here, grouped by walker." />
          ) : (
            <div className="grid gap-3.5 sm:grid-cols-2 xl:grid-cols-3">
              {lanes.map(([walker, list], li) => (
                <Card key={walker} className="flex flex-col gap-2.5 p-3.5">
                  <div className="flex items-center gap-2.5">
                    <Avatar name={walker} />
                    <div><p className="font-semibold">{walker}</p><p className="text-sm text-muted">{list.length} walk{list.length > 1 && "s"}</p></div>
                  </div>
                  {list.map((w, i) => (
                    <MotionDiv key={w.id} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: li * 0.1 + i * 0.06 }}
                      className={cn("flex items-center justify-between gap-2 rounded-xl border bg-surface-2 p-3.5", w.isCompleted ? "border-line" : "border-brand")}>
                      <div className="min-w-0">
                        <WalkDialog walk={w} suggestions={suggestions} label={`Edit ${w.dog}`} className={cn("block text-left font-semibold hover:text-brand-ink", w.isCompleted && "text-muted line-through")}>{w.dog}</WalkDialog>
                        <Badge tone={w.isCompleted ? "fresh" : "brand"} className="mt-1">{w.isCompleted ? "Done" : "To do"}</Badge>
                      </div>
                      <form action={setWalkDone.bind(null, w.id, !w.isCompleted)}>
                        <Button variant={w.isCompleted ? "ghost" : "outline"} size="sm" aria-label={w.isCompleted ? "Mark not done" : "Mark done"}>
                          <Check className="size-4" />
                        </Button>
                      </form>
                    </MotionDiv>
                  ))}
                </Card>
              ))}
            </div>
          )}
        </section>

        <aside className="flex min-w-0 flex-[1_1_280px] flex-col gap-4">
          <Card className="p-4">
            <h3 className="font-semibold">Needs your attention</h3>
            {overdue.length === 0 ? (
              <p className="mt-2 text-sm text-muted">Nothing overdue. Nice work.</p>
            ) : (
              <ul className="mt-3 space-y-2.5 text-sm">
                {overdue.slice(0, 5).map((w) => (
                  <li key={w.id} className="flex items-center gap-2.5">
                    <span className="size-2 shrink-0 rounded-full bg-brand" />
                    <span className="flex-1">{w.dog} with {w.person} on {formatDate(w.date)} wasn&apos;t marked done.</span>
                    <form action={setWalkDone.bind(null, w.id, true)}><Button variant="ghost" size="sm" aria-label="Mark done"><Check className="size-4" /></Button></form>
                  </li>
                ))}
                {overdue.length > 5 && <li className="text-muted">+{overdue.length - 5} more on the <Link href="/dashboard/schedule" className="underline">schedule</Link></li>}
              </ul>
            )}
          </Card>
          <Card className="p-4">
            <h3 className="font-semibold">Coming up</h3>
            {upcoming.length === 0 ? (
              <p className="mt-2 text-sm text-muted">No walks booked for the next 7 days.</p>
            ) : (
              <ul className="mt-2">
                {upcoming.slice(0, 6).map((w) => (
                  <li key={w.id} className="flex justify-between gap-3 border-b border-line py-2 text-sm last:border-0">
                    <span className="font-medium">{w.dog}</span><span className="text-muted">{formatDate(w.date)} · {w.person}</span>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </aside>
      </div>
    </div>
  );
}
