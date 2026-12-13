import { requireRole, type Role } from "@/lib/auth";

/** Server-side guard: renders children only for the right role. Wrap in <Suspense>. */
export async function RoleGate({ role, children }: { role: Role; children: React.ReactNode }) {
  await requireRole(role);
  return children;
}

export function Loading() {
  return <div className="h-64 animate-pulse rounded-2xl bg-surface-2" aria-label="Loading" />;
}
