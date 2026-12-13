import { UserButton } from "@clerk/nextjs";
import { getSessionUser } from "@/lib/auth";
import { SignOut } from "./sign-out";
import { ThemeToggle } from "./theme";
import { Card } from "./ui/card";

/** Profile, theme and sign out for the phone apps. */
export async function AccountPanel() {
  const user = await getSessionUser();
  return (
    <div className="space-y-4 p-5">
      <h1 className="text-3xl font-bold">Account</h1>
      <Card className="flex items-center gap-3 p-4">
        <UserButton />
        <div className="min-w-0"><p className="font-semibold">{user.name}</p><p className="truncate text-sm text-muted">{user.email}</p></div>
      </Card>
      <Card className="flex items-center justify-between p-4">
        <div><p className="font-semibold">Appearance</p><p className="text-sm text-muted">Dark or light mode</p></div>
        <ThemeToggle />
      </Card>
      <SignOut />
    </div>
  );
}
