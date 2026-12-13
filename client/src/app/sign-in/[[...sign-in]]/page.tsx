import { Suspense } from "react";
import { SignIn } from "@clerk/nextjs";

export default function Page() {
  return (
    <main className="grid min-h-screen place-items-center p-6">
      <Suspense>
        <SignIn path="/sign-in" />
      </Suspense>
    </main>
  );
}
