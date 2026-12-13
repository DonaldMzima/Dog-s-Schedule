import { Suspense } from "react";
import { TabBar, type NavItem } from "./nav";
import { Loading, RoleGate } from "./role-gate";
import type { Role } from "@/lib/auth";

/** Mobile-first app frame used by the walker app and the client portal. */
export function PhoneShell({ role, tabs, root, children }: { role?: Role; tabs: NavItem[]; root: string; children: React.ReactNode }) {
  return (
    <div className="mx-auto flex min-h-screen max-w-md flex-col border-line sm:border-x">
      <main className="flex-1">
        <Suspense fallback={<div className="p-5"><Loading /></div>}>
          <RoleGate role={role}>{children}</RoleGate>
        </Suspense>
      </main>
      <Suspense><TabBar items={tabs} root={root} /></Suspense>
    </div>
  );
}
