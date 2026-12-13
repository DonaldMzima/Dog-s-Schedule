import Link from "next/link";
import { PawPrint } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center p-6 text-center">
      <div>
        <span className="mx-auto grid size-16 place-items-center rounded-3xl bg-brand/15 text-brand-ink"><PawPrint className="size-8" aria-hidden /></span>
        <h1 className="mt-6 text-4xl font-bold">This trail goes nowhere</h1>
        <p className="mt-2 text-muted">The page you&apos;re looking for doesn&apos;t exist.</p>
        <Button className="mt-6" asChild><Link href="/">Back home</Link></Button>
      </div>
    </main>
  );
}
