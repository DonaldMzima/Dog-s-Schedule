import { Suspense } from "react";
import { Notices } from "@/components/notices";
import { NotificationBell } from "@/components/notifications";
import { ThemeToggle } from "@/components/theme";

/** Page title on the left; page actions, then notifications, then dark mode on the right. */
export function PageHeader({ eyebrow, title, children }: { eyebrow: string; title: string; children?: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div>
        <p className="text-sm text-muted">{eyebrow}</p>
        <h1 className="mt-1 text-3xl font-bold sm:text-4xl">{title}</h1>
      </div>
      <div className="flex flex-wrap items-center gap-2.5">
        {children}
        <Suspense fallback={<NotificationBell notices={[]} />}><Notices align="right" /></Suspense>
        <ThemeToggle />
      </div>
    </div>
  );
}
