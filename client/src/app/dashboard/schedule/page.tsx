import Link from "next/link";
import { Check, ChevronLeft, ChevronRight, Pencil, Trash2, Undo2 } from "lucide-react";
import { z } from "zod";
import { createWalk, deleteWalk, editWalk, setWalkDone } from "@/app/actions";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { WalkForm } from "@/components/walk-form";
import { addDays, formatDate, mondayOf, getToday } from "@/lib/dates";
import { listSchedules } from "@/lib/schedules";
import { cn } from "@/lib/utils";

export const metadata = { title: "Schedule" };

const day = (iso: string) => formatDate(iso, { weekday: "short", day: "numeric" });

export default async function SchedulePage({ searchParams }: PageProps<"/dashboard/schedule">) {
  const today = await getToday();
  const week = z.iso.date().safeParse((await searchParams).week);
  const monday = mondayOf(week.success ? week.data : today);
  const days = Array.from({ length: 7 }, (_, i) => addDays(monday, i));
  const walks = await listSchedules(days[0], days[6]);

  return (
    <div className="space-y-5">
      <PageHeader eyebrow={`${day(days[0])} to ${day(days[6])}`} title="Schedule">
        <Button variant="outline" size="icon" asChild aria-label="Previous week">
          <Link href={`?week=${addDays(monday, -7)}`}><ChevronLeft className="size-5" /></Link>
        </Button>
        <Button variant="outline" asChild><Link href="?">This week</Link></Button>
        <Button variant="outline" size="icon" asChild aria-label="Next week">
          <Link href={`?week=${addDays(monday, 7)}`}><ChevronRight className="size-5" /></Link>
        </Button>
        <details className="relative">
          <summary className="flex h-11 cursor-pointer list-none items-center rounded-xl bg-brand px-4 font-semibold text-on-brand">+ New walk</summary>
          <Card className="absolute right-0 z-10 mt-2 w-72 p-4 shadow-2xl shadow-black/30">
            <WalkForm action={createWalk} walk={{ person: "", dog: "", date: today >= days[0] && today <= days[6] ? today : days[0] }} submit="Add walk" />
          </Card>
        </details>
      </PageHeader>

      <Card className="overflow-x-auto">
        <div className="grid min-w-[960px] grid-cols-7">
          {days.map((key) => {
            const items = walks.filter((w) => w.date === key);
            return (
              <div key={key} className="min-h-[560px] border-l border-line first:border-l-0">
                <p className={cn("border-b border-line py-3 text-center text-sm font-semibold", key === today ? "text-brand-ink" : "text-muted")}>
                  {day(key)}
                </p>
                <ul className="space-y-2 p-2">
                  {items.map((w) => (
                    <li key={w.id} className={cn("rounded-xl border-l-[3px] bg-surface-2 p-2.5", w.isCompleted ? "border-fresh opacity-70" : "border-brand")}>
                      <p className="text-xs font-semibold text-muted">{w.person}</p>
                      <p className={cn("text-sm font-semibold", w.isCompleted && "line-through")}>{w.dog}</p>
                      <div className="mt-1.5 flex flex-wrap gap-1">
                        <form action={setWalkDone.bind(null, w.id, !w.isCompleted)}>
                          <Button variant="ghost" size="sm" className="h-7 px-2" aria-label={w.isCompleted ? "Mark not done" : "Mark done"}>
                            {w.isCompleted ? <Undo2 className="size-4" /> : <Check className="size-4" />}
                          </Button>
                        </form>
                        <details className="order-last open:basis-full">
                          <summary className="flex h-7 cursor-pointer list-none items-center rounded-lg px-2 text-muted hover:bg-surface hover:text-ink" aria-label="Edit walk">
                            <Pencil className="size-4" />
                          </summary>
                          <div className="mt-2 rounded-xl border border-line bg-surface p-3">
                            <WalkForm action={editWalk.bind(null, w.id)} walk={w} submit="Save" />
                          </div>
                        </details>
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
      <p className="text-sm text-muted">Add, edit, tick off or delete walks. Changes save to your Nhost <code>schedules</code> table.</p>
    </div>
  );
}
