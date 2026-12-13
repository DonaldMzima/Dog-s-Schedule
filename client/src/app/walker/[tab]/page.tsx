import { notFound } from "next/navigation";
import { Card } from "@/components/ui/card";

const tabs = { messages: "Messages", me: "Me" } as const;

export function generateStaticParams() {
  return Object.keys(tabs).map((tab) => ({ tab }));
}

export default async function ComingSoon({ params }: PageProps<"/walker/[tab]">) {
  const title = tabs[(await params).tab as keyof typeof tabs];
  if (!title) notFound();
  return (
    <Card className="m-5 p-8 text-center">
      <h1 className="text-2xl font-bold">{title}</h1>
      <p className="mt-2 text-muted">Coming in the next release.</p>
    </Card>
  );
}
