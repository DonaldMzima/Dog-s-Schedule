import Link from "next/link";
import { Check, ChevronLeft, ChevronRight, Trash2, Undo2 } from "lucide-react";
import { z } from "zod";
import { deleteWalk, setWalkDone } from "@/app/actions";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { listSchedules } from "@/lib/schedules";
import { cn } from "@/lib/utils";

export const metadata = { title: "Schedule" };

const iso = (d: Date) => d.toISOString().slice(0, 10);
const addDays = (d: Date, n: number) => new Date(d.getTime() + n * 864e5);
const dayFmt = new Intl.DateTimeFormat("en-ZA", { weekday: "short", day: "numeric" });

function weekStart(param: unknown) {
  const parsed = z.iso.date().safeParse(param);
  const d = parsed.success ? new Date(`${parsed.data}T00:00:00Z`) : new Date();
  return addDays(d, -((d.getUTCDay() + 6) % 7)); // back to Monday
}

export default async function SchedulePage({ searchParams }: PageProps<"/dashboard/schedule">) {
  const monday = weekStart((await searchParams).week);
  const days = Array.from({ length: 7 }, (_, i) => addDays(monday, i));
  const walks = await listSchedules(iso(days[0]), iso(days[6]));
  const today = iso(new Date());

  return (
    <div className="space-y-5">
      <PageHeader eyebrow={`${dayFmt.format(days[0])} to ${dayFmt.format(days[6])}`} title="Schedule">
        <Button variant="outline" size="icon" asChild aria-label="Previous week">
          <Link href={`?week=${iso(addDays(monday, -7))}`}><ChevronLeft className="size-5" /></Link>
        </Button>
        <Button variant="outline" asChild><Link href="?">This week</Link></Button>
        <Button variant="outline" size="icon" asChild aria-label="Next week">
          <Link href={`?week=${iso(addDays(monday, 7))}`}><ChevronRight className="size-5" /></Link>
        </Button>
        <Button asChild><Link href="/portal/book">+ New walk</Link></Button>
      </PageHeader>

      <Card className="overflow-x-auto">
        <div className="grid min-w-[960px] grid-cols-7">
          {days.map((d) => {
            const key = iso(d);
            const items = walks.filter((w) => w.date === key);
            return (
              <div key={key} className="min-h-[560px] border-l border-line first:border-l-0">
                <p className={cn("border-b border-line py-3 text-center text-sm font-semibold", key === today ? "text-amber-ink" : "text-muted")}>
                  {dayFmt.format(d)}
                </p>
                <ul className="space-y-2 p-2">
                  {items.map((w) => (
                    <li key={w.id} className={cn("rounded-xl border-l-[3px] bg-surface-2 p-2.5", w.isCompleted ? "border-mint opacity-70" : "border-amber")}>
                      <p className="text-xs font-semibold text-muted">{w.person}</p>
                      <p className={cn("text-sm font-semibold", w.isCompleted && "line-through")}>{w.dog}</p>
                      <div className="mt-1.5 flex gap-1">
                        <form action={setWalkDone.bind(null, w.id, !w.isCompleted)}>
                          <Button variant="ghost" size="sm" className="h-7 px-2" aria-label={w.isCompleted ? "Mark not done" : "Mark done"}>
                            {w.isCompleted ? <Undo2 className="size-4" /> : <Check className="size-4" />}
                          </Button>
                        </form>
                        <form action={deleteWalk.bind(null, w.id)}>
                          <Button variant="ghost" size="sm" className="h-7 px-2 hover:text-danger" aria-label="Delete walk">
                            <Trash2 className="size-4" />
                          </Button>
                        </form>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </Card>
      <p className="text-sm text-muted">Walks come from your Nhost <code>schedules</code> table. Tick a walk to mark it done.</p>
    </div>
  );
}
