import Link from "next/link";
import { PawPrint } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";

export function Empty({ title, text, cta = true }: { title: string; text: string; cta?: boolean }) {
  return (
    <Card className="flex flex-col items-center gap-3 p-10 text-center">
      <span className="grid size-12 place-items-center rounded-2xl bg-amber/15 text-amber-ink"><PawPrint className="size-6" aria-hidden /></span>
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="max-w-sm text-sm text-muted">{text}</p>
      {cta && <Button asChild><Link href="/dashboard/schedule">Add a walk</Link></Button>}
    </Card>
  );
}
