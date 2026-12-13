"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { Check } from "lucide-react";
import { Spotlight } from "./fx";
import { cn } from "@/lib/utils";

const plans = [
  {
    name: "Solo",
    monthly: 149,
    who: "One walker, up to 30 clients",
    features: ["Schedule, calendar and reminders", "Live GPS walks", "Report cards to share", "Client booking portal", "Automatic invoices"],
  },
  {
    name: "Pack",
    monthly: 499,
    who: "Up to 8 walkers",
    popular: true,
    features: ["Everything in Solo", "Pack planner: who walks with whom", "Routes in driving order", "WhatsApp walk updates", "Payroll and walker reports"],
  },
  {
    name: "Business",
    monthly: 1299,
    who: "Unlimited walkers and locations",
    features: ["Everything in Pack", "Several branches or areas", "Your own branding", "AI scheduling assistant", "Priority support"],
  },
];

const reasons = [
  { title: "One price for the whole team", text: "No per-walker fees. Add your next walker without your bill going up." },
  { title: "It pays for itself", text: "One extra client a month, or one missed walk caught in time, covers the Solo plan." },
  { title: "Priced in Rand", text: "Pay in Rand with local cards and EFT. No dollar exchange-rate surprises." },
];

const rand = (n: number) => `R${n.toLocaleString("en-ZA")}`;

export function Pricing() {
  const [yearly, setYearly] = useState(false);
  return (
    <div>
      <div className="flex justify-center">
        <div role="radiogroup" aria-label="Billing period" className="relative flex rounded-full border border-line bg-surface p-1">
          {[["Monthly", false], ["Yearly · 2 months free", true]].map(([label, value]) => (
            <button key={String(label)} role="radio" aria-checked={yearly === value} onClick={() => setYearly(value as boolean)}
              className={cn("relative z-10 rounded-full px-5 py-2 text-sm font-semibold transition-colors", yearly === value ? "text-on-brand" : "text-muted hover:text-ink")}>
              {yearly === value && <motion.span layoutId="billing" className="absolute inset-0 -z-10 rounded-full bg-brand" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-10 grid gap-5 lg:grid-cols-3">
        {plans.map((p, i) => {
          const price = yearly ? Math.round((p.monthly * 10) / 12) : p.monthly;
          return (
            <motion.div key={p.name} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.5 }}
              className={cn("relative rounded-[20px]", p.popular && "bg-[conic-gradient(from_var(--angle),var(--brand),var(--fresh),var(--brand))] p-[1.5px] [animation:spin-border_6s_linear_infinite]")}>
              {p.popular && <span className="absolute -top-3 left-1/2 z-10 -translate-x-1/2 rounded-full bg-fresh px-3 py-1 text-xs font-bold text-on-brand">Most popular</span>}
              <Spotlight className={cn("flex h-full flex-col p-7", p.popular && "border-transparent")}>
                <h3 className="text-xl font-semibold">{p.name}</h3>
                <p className="mt-1 text-sm text-muted">{p.who}</p>
                <div className="mt-6 flex items-end gap-1">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span key={price} className="font-display text-5xl font-bold" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -20, opacity: 0 }}>
                      {rand(price)}
                    </motion.span>
                  </AnimatePresence>
                  <span className="pb-1.5 text-muted">/month</span>
                </div>
                <p className="mt-1 h-5 text-sm text-muted">{yearly ? `${rand(p.monthly * 10)} billed yearly` : "Billed monthly"}</p>
                <ul className="mt-6 flex-1 space-y-3 text-sm">
                  {p.features.map((f) => <li key={f} className="flex gap-2.5"><Check className="mt-0.5 size-4 shrink-0 text-fresh" aria-hidden />{f}</li>)}
                </ul>
                <Link href={`/sign-up?plan=${p.name.toLowerCase()}`}
                  className={cn("mt-8 inline-flex h-12 w-full items-center justify-center rounded-xl px-5 font-semibold transition active:scale-[.98]",
                    p.popular ? "bg-brand text-on-brand hover:bg-brand-hover" : "border border-line hover:border-brand hover:bg-surface-2")}>
                  Start 14-day free trial
                </Link>
              </Spotlight>
            </motion.div>
          );
        })}
      </div>
      <p className="mt-5 text-center text-sm text-muted">No card needed for the 14-day trial. Cancel any time.</p>

      <div className="mt-14 grid gap-5 md:grid-cols-3">
        {reasons.map((r, i) => (
          <motion.div key={r.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
            <h3 className="flex items-center gap-2 text-lg font-semibold"><span className="size-2 rounded-full bg-fresh" />{r.title}</h3>
            <p className="mt-2 leading-relaxed text-muted">{r.text}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
