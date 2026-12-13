import Link from "next/link";
import { ChevronLeft, PawPrint } from "lucide-react";
import { NumberTicker, Reveal } from "@/components/motion";
import { Button } from "@/components/ui/button";
import { Badge, Card } from "@/components/ui/card";
import { report } from "@/lib/demo";

export const metadata = { title: "Report card" };

export function generateStaticParams() {
  return [{ id: "latest" }];
}

const Photo = ({ className }: { className: string }) => (
  <div className={`grid place-items-center rounded-2xl ${className}`}><PawPrint className="size-8 text-white/45" aria-hidden /></div>
);

export default function ReportCard() {
  const r = report;
  const share = `https://wa.me/?text=${encodeURIComponent(`${r.dog} walked ${r.km} km today with PawRoute!`)}`;
  return (
    <div className="space-y-4 p-5">
      <div className="flex items-center justify-between">
        <Button variant="outline" size="icon" asChild aria-label="Back"><Link href="/portal"><ChevronLeft className="size-5" /></Link></Button>
        <span className="text-sm text-muted">{r.window}</span>
      </div>
      <Reveal><h1 className="text-3xl font-bold leading-tight">{r.dog} had a <span className="text-amber-ink">great</span> walk</h1></Reveal>

      <Reveal delay={0.1} className="grid h-52 grid-cols-[2fr_1fr] grid-rows-2 gap-2">
        <Photo className="row-span-2 bg-[#3a4a73]" /><Photo className="bg-[#2f5a4d]" /><Photo className="bg-[#6b4e2a]" />
      </Reveal>

      <div className="grid grid-cols-4 gap-2 text-center">
        {([[r.km, "km", 1], [r.minutes, "min", 0], [r.pees, "pees", 0], [r.poops, "poop", 0]] as const).map(([v, l, d]) => (
          <Card key={l} className="py-2.5">
            <p className="font-display text-xl font-bold"><NumberTicker value={v} decimals={d} /></p>
            <p className="text-xs text-muted">{l}</p>
          </Card>
        ))}
      </div>

      <Card className="p-4 text-sm leading-relaxed text-muted">&ldquo;{r.note}&rdquo; · {r.walker}</Card>
      <div className="flex items-center justify-between text-sm"><span className="text-muted">Mood</span><Badge tone="amber">{r.mood}</Badge></div>

      <div className="flex gap-2.5">
        <Button variant="outline" className="flex-1">Rate walk</Button>
        <Button variant="mint" className="flex-[1.4]" asChild><a href={share} target="_blank" rel="noopener noreferrer">Share on WhatsApp</a></Button>
      </div>
    </div>
  );
}
