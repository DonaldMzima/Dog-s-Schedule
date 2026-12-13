"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore, useTransition } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { Check, Trash2, Undo2, X } from "lucide-react";
import { toast } from "sonner";
import { deleteWalk, saveWalk, setWalkDone, type ActionState } from "@/app/actions";
import { Button } from "./ui/button";
import { cn } from "@/lib/utils";

export type WalkInput = { id?: string; person: string; dog: string; date: string; isCompleted?: boolean };

type Props = {
  walk: WalkInput;
  suggestions?: { walkers: string[]; pets: string[] };
  className?: string;
  label?: string;
  children: React.ReactNode;
};

const field = "mt-1.5 w-full rounded-xl border border-line bg-surface-2 px-3.5 py-2.5 text-ink outline-none transition focus:border-brand focus:ring-4 focus:ring-brand/20";

/** Button that opens an animated modal to add or edit a walk. */
export function WalkDialog({ walk, suggestions, className, label, children }: Props) {
  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");
  const [pending, start] = useTransition();
  const trigger = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const editing = Boolean(walk.id);
  const isClient = useSyncExternalStore(() => () => {}, () => true, () => false);

  const close = () => {
    setOpen(false);
    setError("");
    trigger.current?.focus();
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const run = (fn: () => Promise<ActionState>) =>
    start(async () => {
      try {
        const res = await fn();
        if (!res.ok) return setError(res.message);
        toast.success(res.message);
        close();
      } catch {
        toast.error("That didn't save. Please try again.");
      }
    });

  return (
    <>
      <button ref={trigger} type="button" aria-label={label} onClick={() => setOpen(true)} className={className}>
        {children}
      </button>
      {isClient &&
        createPortal(
          <AnimatePresence>
            {open && (
              <motion.div className="fixed inset-0 z-50 grid place-items-center p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={close} aria-hidden />
                <motion.div
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby={titleId}
                  className="relative w-full max-w-md rounded-3xl border border-line bg-surface p-6 shadow-2xl shadow-black/40"
                  initial={{ opacity: 0, y: 24, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 16, scale: 0.97 }}
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h2 id={titleId} className="text-2xl font-bold">{editing ? "Edit walk" : "New walk"}</h2>
                      <p className="text-sm text-muted">{editing ? "Change the details or mark it done." : "Who's walking which pets, and when."}</p>
                    </div>
                    <Button variant="ghost" size="icon" onClick={close} aria-label="Close"><X className="size-5" /></Button>
                  </div>

                  <form action={(fd) => run(() => saveWalk(walk.id ?? null, fd))} className="mt-5 space-y-4">
                    <label className="block text-sm font-medium">
                      Walker
                      <input name="person" required maxLength={60} defaultValue={walk.person} list="walkers" autoFocus className={field} placeholder="e.g. Thandi" />
                    </label>
                    <label className="block text-sm font-medium">
                      Pets
                      <input name="dog" required maxLength={80} defaultValue={walk.dog} list="pets" className={field} placeholder="e.g. Max, Bella" />
                      <span className="mt-1 block text-xs text-muted">Separate several pets with commas.</span>
                    </label>
                    <label className="block text-sm font-medium">
                      Date
                      <input name="date" type="date" required defaultValue={walk.date} className={field} />
                    </label>
                    <datalist id="walkers">{suggestions?.walkers.map((w) => <option key={w} value={w} />)}</datalist>
                    <datalist id="pets">{suggestions?.pets.map((p) => <option key={p} value={p} />)}</datalist>

                    {error && <p role="alert" className="text-sm text-danger">{error}</p>}

                    <div className="flex flex-wrap gap-2 pt-1">
                      <Button className="flex-1" disabled={pending}>{pending ? "Saving..." : editing ? "Save changes" : "Add walk"}</Button>
                      {editing && (
                        <>
                          <Button type="button" variant="outline" disabled={pending} onClick={() => run(() => setWalkDone(walk.id!, !walk.isCompleted))}>
                            {walk.isCompleted ? <><Undo2 className="size-4" /> Not done</> : <><Check className="size-4" /> Done</>}
                          </Button>
                          <Button type="button" variant="ghost" size="icon" disabled={pending} aria-label="Delete walk"
                            className={cn("hover:bg-danger/10 hover:text-danger")}
                            onClick={() => confirm("Delete this walk?") && run(() => deleteWalk(walk.id!))}>
                            <Trash2 className="size-4" />
                          </Button>
                        </>
                      )}
                    </div>
                  </form>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
}
