import { notFound } from "next/navigation";
import { PageHeader } from "@/components/page-header";
import { Card } from "@/components/ui/card";

const sections = { invoices: "Invoices" } as const;

export function generateStaticParams() {
  return Object.keys(sections).map((section) => ({ section }));
}

export default async function ComingSoon({ params }: PageProps<"/dashboard/[section]">) {
  const { section } = await params;
  const title = sections[section as keyof typeof sections];
  if (!title) notFound();
  return (
    <div className="space-y-7">
      <PageHeader eyebrow="Coming soon" title={title} />
      <Card className="mx-auto mt-16 max-w-md p-8 text-center text-muted">This screen is in the next release.</Card>
    </div>
  );
}
