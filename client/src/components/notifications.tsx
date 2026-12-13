"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { Bell, BellRing } from "lucide-react";
import { Button } from "./ui/button";
import type { Notice } from "@/lib/notifications";
import { cn } from "@/lib/utils";

const KEY = "ambletail:seen";
const ALERTED = "ambletail:alerted";

// "Seen" ids live in this browser's localStorage, shared across tabs.
const read = (key: string): string[] => {
  try { return JSON.parse(localStorage.getItem(key) ?? "[]"); } catch { return []; }
};
const write = (key: string, ids: string[]) => {
  try { localStorage.setItem(key, JSON.stringify(ids.slice(-300))); window.dispatchEvent(new Event("storage")); } catch {}
};
const subscribe = (cb: () => void) => (window.addEventListener("storage", cb), () => window.removeEventListener("storage", cb));

const dot = { brand: "bg-brand", fresh: "bg-fresh", danger: "bg-danger" };

export function NotificationBell({ notices, align = "left" }: { notices: Notice[]; align?: "left" | "right" }) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const seenRaw = useSyncExternalStore(subscribe, () => localStorage.getItem(KEY) ?? "[]", () => "[]");
  const seen = new Set<string>(JSON.parse(seenRaw));
  const unread = notices.filter((n) => !seen.has(n.id));
  const permission = useSyncExternalStore(subscribe, () => ("Notification" in window ? Notification.permission : "denied"), () => "default");

  // Desktop alert for anything new, once per notice, when the user allowed it.
  useEffect(() => {
    if (permission !== "granted") return;
    const alerted = new Set(read(ALERTED));
    const fresh = unread.filter((n) => !alerted.has(n.id)).slice(0, 3);
    for (const n of fresh) new Notification(n.title, { body: n.body, tag: n.id, icon: "/favicon.ico" });
    if (fresh.length) write(ALERTED, [...alerted, ...fresh.map((n) => n.id)]);
  }, [permission, unread]);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => !box.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("pointerdown", onDown); document.removeEventListener("keydown", onKey); };
  }, [open]);

  const markAll = () => write(KEY, [...seen, ...notices.map((n) => n.id)]);

  return (
    <div ref={box} className="relative">
      <Button variant="ghost" size="icon" aria-label={`Notifications${unread.length ? `, ${unread.length} new` : ""}`} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        <motion.span animate={unread.length ? { rotate: [0, -14, 12, -8, 0] } : {}} transition={{ duration: 0.8, repeat: unread.length ? Infinity : 0, repeatDelay: 4 }}>
          {unread.length ? <BellRing className="size-5" /> : <Bell className="size-5" />}
        </motion.span>
        {unread.length > 0 && (
          <span className="absolute right-1.5 top-1.5 grid min-w-4 place-items-center rounded-full bg-danger px-1 text-[10px] font-bold text-white">{unread.length}</span>
        )}
      </Button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.18 }}
            className={cn("absolute top-12 z-50 w-[min(22rem,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl shadow-black/30", align === "right" ? "right-0" : "left-0")}
          >
            <div className="flex items-center justify-between border-b border-line px-4 py-3">
              <p className="font-semibold">Notifications</p>
              {unread.length > 0 && <button onClick={markAll} className="text-sm font-medium text-brand-ink hover:underline">Mark all as read</button>}
            </div>
            <ul className="max-h-96 overflow-y-auto">
              {notices.length === 0 && <li className="px-4 py-8 text-center text-sm text-muted">You&apos;re all caught up.</li>}
              {notices.map((n) => (
                <li key={n.id}>
                  <Link href={n.href} onClick={() => { write(KEY, [...seen, n.id]); setOpen(false); }}
                    className={cn("flex gap-3 border-b border-line px-4 py-3 transition hover:bg-surface-2 last:border-0", seen.has(n.id) && "opacity-60")}>
                    <span className={cn("mt-1.5 size-2 shrink-0 rounded-full", dot[n.tone])} />
                    <span><span className="block text-sm font-semibold">{n.title}</span><span className="block text-sm text-muted">{n.body}</span></span>
                  </Link>
                </li>
              ))}
            </ul>
            {permission === "default" && (
              <button onClick={() => Notification.requestPermission().then(() => window.dispatchEvent(new Event("storage")))}
                className="w-full bg-surface-2 px-4 py-3 text-left text-sm font-medium text-brand-ink hover:underline">
                Turn on desktop alerts
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
