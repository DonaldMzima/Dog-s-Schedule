import Link from "next/link";
import { MotionDiv, ProgressRing } from "@/components/motion";
import { ThemeToggle } from "@/components/theme";
import { Button } from "@/components/ui/button";
import { Avatar, Badge, Card } from "@/components/ui/card";
import { getSessionUser } from "@/lib/auth";
import { walkerDay } from "@/lib/demo";
import { cn } from "@/lib/utils";

export const metadata = { title: "Today" };

export default async function WalkerToday() {
  const user = await getSessionUser();
  const { next, rest } = walkerDay;
  const done = rest.filter((w) => w.done).length;
  const total = rest.length + 1;

  return (
    <div className="space-y-5 p-5">
      <header className="flex items-center justify-between">
        <div><p className="text-sm text-muted">Today</p><h1 className="text-3xl font-bold">Hi {user.name}</h1></div>
        <div className="flex items-center gap-1">
          <ThemeToggle />
          <ProgressRing done={done} total={total} />
        </div>
      </header>

      <MotionDiv initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
        <Card className="border-amber p-5">
          <div className="flex justify-between text-sm"><span className="font-semibold tracking-wide text-amber-ink">UP NEXT · {next.time}</span><span className="text-muted">6 min away</span></div>
          <div className="mt-4 flex items-center gap-3.5">
            <Avatar name={next.dog} className="size-14 rounded-2xl font-display text-2xl" />
            <div><h2 className="text-2xl font-semibold">{next.dog}</h2><p className="text-sm text-muted">{next.service}</p></div>
          </div>
          <p className="mt-4 text-sm text-muted">{next.address}</p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            <Badge>Gate code in app</Badge>
            {next.tags.map((t) => <Badge key={t} tone={t.startsWith("Not") ? "danger" : "muted"}>{t}</Badge>)}
          </div>
          <div className="mt-4 flex gap-2.5">
            <Button variant="outline" className="flex-1" asChild>
              <a href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(next.address)}`} target="_blank" rel="noopener noreferrer">Directions</a>
            </Button>
            <Button className="flex-[2]" asChild><Link href="/walker/walk">Start walk</Link></Button>
          </div>
        </Card>
      </MotionDiv>

      <section>
        <h3 className="text-lg font-semibold">Rest of today</h3>
        <ul>
          {rest.map((w) => (
            <li key={w.time} className="flex items-center gap-3 border-b border-line py-3">
              <span className={cn("w-12 text-sm font-semibold", w.done ? "text-mint" : "text-muted")}>{w.time}</span>
              <div className="min-w-0 flex-1">
                <p className={cn("font-semibold", w.done && "text-muted line-through")}>{w.dogs}</p>
                <p className="text-sm text-muted">{w.where}</p>
              </div>
              {w.done && <span className="text-xs text-muted">Done</span>}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
