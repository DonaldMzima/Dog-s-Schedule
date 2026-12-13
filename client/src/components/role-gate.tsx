import { getSessionUser, requireRole, type Role } from "@/lib/auth";

/** Server-side guard. With a role, only that role (or an owner) gets in; without one, any signed-in user. Wrap in <Suspense>. */
export async function RoleGate({ role, children }: { role?: Role; children: React.ReactNode }) {
  await (role ? requireRole(role) : getSessionUser());
  return children;
}

export function Loading() {
  return <div className="h-64 animate-pulse rounded-2xl bg-surface-2" aria-label="Loading" />;
}
