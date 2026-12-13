import { notFound } from "next/navigation";
import { Card } from "@/components/ui/card";

const sections = { walkers: "Walkers", invoices: "Invoices", settings: "Settings" } as const;

export function generateStaticParams() {
  return Object.keys(sections).map((section) => ({ section }));
}

export default async function ComingSoon({ params }: PageProps<"/dashboard/[section]">) {
  const { section } = await params;
  const title = sections[section as keyof typeof sections];
  if (!title) notFound();
  return (
    <Card className="mx-auto mt-16 max-w-md p-8 text-center">
      <h1 className="text-3xl font-bold">{title}</h1>
      <p className="mt-2 text-muted">This screen is in the next release.</p>
    </Card>
  );
}
