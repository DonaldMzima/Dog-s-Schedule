import { Suspense } from "react";
import { Logo } from "./logo";
import { TabBar, type NavItem } from "./nav";
import { Notices } from "./notices";
import { NotificationBell } from "./notifications";
import { SignOut } from "./sign-out";
import { ThemeToggle } from "./theme";
import { Loading, RoleGate } from "./role-gate";
import type { Role } from "@/lib/auth";

/** Mobile-first app frame used by the walker app and the client portal. */
export function PhoneShell({ role, tabs, root, children }: { role?: Role; tabs: NavItem[]; root: string; children: React.ReactNode }) {
  return (
    <div className="mx-auto flex min-h-screen max-w-md flex-col border-line sm:border-x">
      <header className="sticky top-0 z-40 flex items-center justify-between border-b border-line bg-bg/80 px-4 py-2.5 backdrop-blur-xl">
        <Logo href={root} />
        <div className="flex items-center">
          <Suspense fallback={<NotificationBell notices={[]} align="right" />}><Notices align="right" /></Suspense>
          <ThemeToggle />
          <SignOut compact />
        </div>
      </header>
      <main className="flex-1">
        <Suspense fallback={<div className="p-5"><Loading /></div>}>
          <RoleGate role={role}>{children}</RoleGate>
        </Suspense>
      </main>
      <Suspense><TabBar items={tabs} root={root} /></Suspense>
    </div>
  );
}
