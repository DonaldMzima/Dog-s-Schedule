"use client";

import { useTransition } from "react";
import { Check, Undo2 } from "lucide-react";
import { toast } from "sonner";
import { setWalkDone } from "@/app/actions";
import { Button } from "./ui/button";

/** Marks a walk done (or not) and confirms with a toast. */
export function DoneButton({ id, done, subtle }: { id: string; done: boolean; subtle?: boolean }) {
  const [pending, start] = useTransition();
  const toggle = () =>
    start(async () => {
      try {
        toast.success((await setWalkDone(id, !done)).message);
      } catch {
        toast.error("That didn't save. Please try again.");
      }
    });
  return (
    <Button variant={done || subtle ? "ghost" : "outline"} size="sm" disabled={pending} onClick={toggle} aria-label={done ? "Mark not done" : "Mark done"}>
      {done ? <Undo2 className="size-4" /> : <Check className={pending ? "size-4 animate-pulse" : "size-4"} />}
    </Button>
  );
}
