import Link from "next/link";
import { Empty } from "@/components/empty";
import { MotionDiv, ProgressRing } from "@/components/motion";
import { ThemeToggle } from "@/components/theme";
import { Button } from "@/components/ui/button";
import { Avatar, Card } from "@/components/ui/card";
import { getSessionUser } from "@/lib/auth";
import { getToday } from "@/lib/dates";
import { listSchedules } from "@/lib/schedules";
import { cn } from "@/lib/utils";

export const metadata = { title: "Today" };

export default async function WalkerToday() {
  const user = await getSessionUser();
  const today = await getToday();
  const walks = await listSchedules(today, today);
  const next = walks.find((w) => !w.isCompleted);
  const done = walks.filter((w) => w.isCompleted).length;

  return (
    <div className="space-y-5 p-5">
      <header className="flex items-center justify-between">
        <div><p className="text-sm text-muted">Today</p><h1 className="text-3xl font-bold">Hi {user.name}</h1></div>
        <div className="flex items-center gap-1"><ThemeToggle />{walks.length > 0 && <ProgressRing done={done} total={walks.length} />}</div>
      </header>

      {walks.length === 0 && <Empty title="No walks today" text="Enjoy the day off. New walks will appear here." cta={false} />}

      {next && (
        <MotionDiv initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
          <Card className="border-brand p-5">
            <p className="text-sm font-semibold tracking-wide text-brand-ink">UP NEXT</p>
            <div className="mt-4 flex items-center gap-3.5">
              <Avatar name={next.dog} className="size-14 rounded-2xl font-display text-2xl" />
              <div><h2 className="text-2xl font-semibold">{next.dog}</h2><p className="text-sm text-muted">With {next.person}</p></div>
            </div>
            <Button className="mt-5 w-full" size="lg" asChild><Link href={`/walker/walk?id=${next.id}`}>Start walk</Link></Button>
          </Card>
        </MotionDiv>
      )}

      {walks.length > 0 && (
        <section>
          <h3 className="text-lg font-semibold">All of today</h3>
          <ul>
            {walks.map((w) => (
              <li key={w.id} className="flex items-center gap-3 border-b border-line py-3">
                <div className="min-w-0 flex-1">
                  <p className={cn("font-semibold", w.isCompleted && "text-muted line-through")}>{w.dog}</p>
                  <p className="text-sm text-muted">{w.person}</p>
                </div>
                <span className={cn("text-xs font-semibold", w.isCompleted ? "text-fresh" : "text-brand-ink")}>{w.isCompleted ? "Done" : "To do"}</span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
