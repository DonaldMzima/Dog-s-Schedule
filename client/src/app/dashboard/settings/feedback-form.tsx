"use client";

import { toast } from "sonner";
import { useActionState } from "react";
import { sendFeedback, type ActionState } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function FeedbackForm() {
  const [state, action, pending] = useActionState<ActionState, FormData>(async (prev, form) => {
    const res = await sendFeedback(prev, form);
    (res.ok ? toast.success : toast.error)(res.message);
    return res;
  }, { ok: false, message: "" });
  return (
    <form action={action} className="space-y-3">
      <label className="block text-sm text-muted">
        Your message
        <textarea name="message" required minLength={3} maxLength={2000} rows={5}
          className="mt-1.5 w-full rounded-xl border border-line bg-surface-2 p-3 text-ink outline-none focus:border-brand" />
      </label>
      <Button disabled={pending}>{pending ? "Sending..." : "Send feedback"}</Button>
      {state.message && <p role="status" className={cn("text-sm", state.ok ? "text-fresh" : "text-danger")}>{state.message}</p>}
    </form>
  );
}
