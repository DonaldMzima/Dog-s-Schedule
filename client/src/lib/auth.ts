import "server-only";
import { currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export type Role = "owner" | "walker" | "client";

const HOME: Record<Role, string> = { owner: "/dashboard", walker: "/walker", client: "/portal" };

/** Signed-in user plus role. Role lives in Clerk publicMetadata.role (owner | walker); everyone else is a client and only sees their own walks. */
export async function getSessionUser() {
  const user = await currentUser();
  if (!user) redirect("/sign-in");
  const raw = user.publicMetadata?.role;
  const role: Role = raw === "owner" || raw === "walker" ? raw : "client";
  const email = user.primaryEmailAddress?.emailAddress ?? "";
  return { id: user.id, email, role, name: user.firstName ?? "there" };
}

/** Use at the top of every protected area. Owners may open any area. */
export async function requireRole(role: Role) {
  const user = await getSessionUser();
  if (user.role !== role && user.role !== "owner") redirect(HOME[user.role]);
  return user;
}
