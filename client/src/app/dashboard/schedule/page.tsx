import Link from "next/link";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { z } from "zod";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { WalkDialog } from "@/components/walk-dialog";
import { addDays, formatDate, getToday, mondayOf } from "@/lib/dates";
import { listSchedules, type Schedule } from "@/lib/schedules";
import { dogsOf } from "@/lib/stats";
import { cn } from "@/lib/utils";

export const metadata = { title: "Schedule" };

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const firstOfMonth = (iso: string) => `${iso.slice(0, 7)}-01`;
const shiftMonth = (iso: string, n: number) => {
  const d = new Date(`${firstOfMonth(iso)}T00:00:00Z`);
  d.setUTCMonth(d.getUTCMonth() + n);
  return d.toISOString().slice(0, 10);
};

type Suggest = { walkers: string[]; pets: string[] };

function WalkChip({ w, suggestions, compact }: { w: Schedule; suggestions: Suggest; compact?: boolean }) {
  return (
    <WalkDialog walk={w} suggestions={suggestions} label={`Edit walk: ${w.dog} with ${w.person}`}
      className={cn(
        "w-full rounded-lg border-l-[3px] bg-surface-2 text-left transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-brand/10",
        w.isCompleted ? "border-fresh opacity-70" : "border-brand",
        compact ? "px-2 py-1 text-xs" : "p-2.5",
      )}>
      {!compact && <span className="block text-xs font-semibold text-muted">{w.person}</span>}
      <span className={cn("block truncate font-semibold", !compact && "text-sm", w.isCompleted && "line-through")}>{w.dog}</span>
    </WalkDialog>
  );
}

function AddButton({ date, suggestions }: { date: string; suggestions: Suggest }) {
  return (
    <WalkDialog walk={{ person: "", dog: "", date }} suggestions={suggestions} label={`Add a walk on ${formatDate(date)}`}
      className="grid size-7 place-items-center rounded-lg text-muted opacity-0 transition group-hover:opacity-100 hover:bg-brand hover:text-on-brand focus-visible:opacity-100 max-md:opacity-100">
      <Plus className="size-4" />
    </WalkDialog>
  );
}

export default async function SchedulePage({ searchParams }: PageProps<"/dashboard/schedule">) {
  const sp = await searchParams;
  const today = await getToday();
  const month = sp.view === "month";
  const at = z.iso.date().safeParse(sp.at);
  const anchor = at.success ? at.data : today;

  const start = month ? mondayOf(firstOfMonth(anchor)) : mondayOf(anchor);
  const days = Array.from({ length: month ? 42 : 7 }, (_, i) => addDays(start, i));
  const [walks, history] = await Promise.all([
    listSchedules(days[0], days.at(-1)!),
    listSchedules(addDays(today, -365), addDays(today, 180)),
  ]);
  const suggestions = {
    walkers: [...new Set(history.map((w) => w.person))].filter((w) => w !== "Unassigned"),
    pets: [...new Set(history.flatMap(dogsOf))],
  };

  const prev = month ? shiftMonth(anchor, -1) : addDays(start, -7);
  const next = month ? shiftMonth(anchor, 1) : addDays(start, 7);
  const view = month ? "month" : "week";
  const title = month ? formatDate(firstOfMonth(anchor), { month: "long", year: "numeric" }) : `${formatDate(days[0])} to ${formatDate(days[6])}`;
  const tab = (v: string) => cn("rounded-lg px-3.5 py-1.5 text-sm font-medium transition", view === v ? "bg-surface text-ink shadow" : "text-muted hover:text-ink");

  return (
    <div className="space-y-5">
      <PageHeader eyebrow={title} title="Schedule">
        <div className="flex rounded-xl bg-surface-2 p-1">
          <Link href={`?view=week&at=${anchor}`} className={tab("week")}>Week</Link>
          <Link href={`?view=month&at=${anchor}`} className={tab("month")}>Month</Link>
        </div>
        <Button variant="outline" size="icon" asChild aria-label="Previous"><Link href={`?view=${view}&at=${prev}`}><ChevronLeft className="size-5" /></Link></Button>
        <Button variant="outline" asChild><Link href={`?view=${view}`}>Today</Link></Button>
        <Button variant="outline" size="icon" asChild aria-label="Next"><Link href={`?view=${view}&at=${next}`}><ChevronRight className="size-5" /></Link></Button>
        <WalkDialog walk={{ person: "", dog: "", date: today }} suggestions={suggestions}
          className="inline-flex h-11 items-center gap-2 rounded-xl bg-brand px-4 font-semibold text-on-brand transition hover:bg-brand-hover active:scale-[.98]">
          <Plus className="size-4" aria-hidden /> New walk
        </WalkDialog>
      </PageHeader>

      <Card className="overflow-x-auto">
        <div className="grid min-w-[840px] grid-cols-7">
          {WEEKDAYS.map((d) => <p key={d} className="border-b border-line py-3 text-center text-xs font-semibold uppercase tracking-wide text-muted">{d}</p>)}
          {days.map((key, i) => {
            const items = walks.filter((w) => w.date === key);
            const outside = month && key.slice(0, 7) !== anchor.slice(0, 7);
            const limit = month ? 3 : 99;
            return (
              <div key={key} className={cn("group border-line p-2 transition-colors hover:bg-surface-2/50", i % 7 && "border-l", month ? "min-h-32 border-t" : "min-h-[520px]", outside && "opacity-45")}>
                <div className="mb-1.5 flex items-center justify-between">
                  <span className={cn("grid size-7 place-items-center rounded-full text-sm font-semibold", key === today ? "bg-brand text-on-brand" : "text-muted")}>
                    {Number(key.slice(8))}
                  </span>
                  <AddButton date={key} suggestions={suggestions} />
                </div>
                <div className="space-y-1.5">
                  {items.slice(0, limit).map((w) => <WalkChip key={w.id} w={w} suggestions={suggestions} compact={month} />)}
                  {items.length > limit && (
                    <Link href={`?view=week&at=${key}`} className="block px-1 text-xs font-medium text-brand-ink hover:underline">+{items.length - limit} more</Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </Card>
      <p className="text-sm text-muted">Click <span className="font-semibold">+</span> on a day to add a walk, or click a walk to edit it, mark it done or delete it.</p>
    </div>
  );
}
