"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

// Shows a safe message; error details stay in the server logs.
export default function DashboardError({ reset }: { error: Error; reset: () => void }) {
  return (
    <Card className="mx-auto mt-16 max-w-md p-8 text-center">
      <h2 className="text-2xl font-semibold">Something went wrong</h2>
      <p className="mt-2 text-muted">We couldn&apos;t load this page. Please try again.</p>
      <Button className="mt-6" onClick={reset}>Try again</Button>
    </Card>
  );
}
