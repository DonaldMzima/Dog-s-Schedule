import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { Empty } from "@/components/empty";
import { Button } from "@/components/ui/button";
import { Avatar, Badge, Card } from "@/components/ui/card";
import { RealMap } from "@/components/real-map";
import { addDays, formatDate, getToday } from "@/lib/dates";
import { listSchedules } from "@/lib/schedules";
import { dogsOf } from "@/lib/stats";

export const metadata = { title: "Report card" };

export default async function ReportCard({ params }: PageProps<"/portal/report/[id]">) {
  const { id } = await params;
  const today = await getToday();
  const walks = await listSchedules(addDays(today, -365), today);
  const done = walks.filter((w) => w.isCompleted);
  const walk = id === "latest" ? done.at(-1) : walks.find((w) => w.id === id);

  if (!walk) return <div className="p-5"><Empty title="No report yet" text="A report card appears once a walk is marked done." cta={false} /></div>;

  const dogs = dogsOf(walk);
  const countFor = (dog: string) => done.filter((w) => dogsOf(w).includes(dog)).length;
  const share = `https://wa.me/?text=${encodeURIComponent(`${walk.dog} went for a walk with ${walk.person} on ${formatDate(walk.date)} 🐾`)}`;

  return (
    <div className="space-y-4 p-5">
      <div className="flex items-center justify-between">
        <Button variant="outline" size="icon" asChild aria-label="Back"><Link href="/portal"><ChevronLeft className="size-5" /></Link></Button>
        <span className="text-sm text-muted">{formatDate(walk.date, { weekday: "long", day: "numeric", month: "long" })}</span>
      </div>
      <div>
        <h1 className="text-3xl font-bold leading-tight">
          {walk.dog} {walk.isCompleted ? <>had a <span className="text-brand-ink">great</span> walk</> : "is booked for a walk"}
        </h1>
      </div>
      <Card className="overflow-hidden"><RealMap className="h-44" interactive={false} zoom={14} label="Street map of the walk area" /></Card>

      <div className="grid grid-cols-2 gap-2 text-center">
        {dogs.map((d) => (
          <Card key={d} className="py-3"><p className="font-display text-2xl font-bold">{countFor(d)}</p><p className="text-xs text-muted">walks done for {d}</p></Card>
        ))}
      </div>

      <Card className="flex items-center gap-3 p-4">
        <Avatar name={walk.person} />
        <div className="flex-1"><p className="font-semibold">{walk.person}</p><p className="text-sm text-muted">Walker</p></div>
        <Badge tone={walk.isCompleted ? "fresh" : "brand"}>{walk.isCompleted ? "Done" : "Booked"}</Badge>
      </Card>

      {walk.isCompleted && (
        <Button variant="fresh" size="lg" className="w-full" asChild><a href={share} target="_blank" rel="noopener noreferrer">Share on WhatsApp</a></Button>
      )}
    </div>
  );
}
