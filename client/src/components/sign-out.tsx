"use client";

import { SignOutButton } from "@clerk/nextjs";
import { LogOut } from "lucide-react";
import { Button } from "./ui/button";
import { cn } from "@/lib/utils";

export function SignOut({ compact, className }: { compact?: boolean; className?: string }) {
  return (
    <SignOutButton redirectUrl="/">
      <Button variant={compact ? "ghost" : "outline"} size={compact ? "icon" : "md"} aria-label="Sign out" className={cn(!compact && "w-full justify-start", className)}>
        <LogOut className="size-[18px]" aria-hidden />
        {!compact && "Sign out"}
      </Button>
    </SignOutButton>
  );
}
