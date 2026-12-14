"use client";

import { useState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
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
              className={cn("rounded-full px-5 py-2 text-sm font-semibold transition-colors", yearly === value ? "bg-brand text-on-brand" : "text-muted hover:text-ink")}>
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-10 grid gap-5 lg:grid-cols-3">
        {plans.map((p) => {
          const price = yearly ? Math.round((p.monthly * 10) / 12) : p.monthly;
          return (
            <div key={p.name} className="relative">
              {p.popular && <span className="absolute -top-3 left-1/2 z-10 -translate-x-1/2 rounded-full bg-brand px-3 py-1 text-xs font-bold text-on-brand">Most popular</span>}
              <div className={cn("flex h-full flex-col rounded-2xl border bg-surface p-7 transition-colors hover:border-brand/60", p.popular ? "border-2 border-brand" : "border-line")}>
                <h3 className="text-xl font-semibold">{p.name}</h3>
                <p className="mt-1 text-sm text-muted">{p.who}</p>
                <div className="mt-6 flex items-end gap-1">
                  <span className="font-display text-5xl font-bold">{rand(price)}</span>
                  <span className="pb-1.5 text-muted">/month</span>
                </div>
                <p className="mt-1 h-5 text-sm text-muted">{yearly ? `${rand(p.monthly * 10)} billed yearly` : "Billed monthly"}</p>
                <ul className="mt-6 flex-1 space-y-3 text-sm">
                  {p.features.map((f) => <li key={f} className="flex gap-2.5"><Check className="mt-0.5 size-4 shrink-0 text-fresh" aria-hidden />{f}</li>)}
                </ul>
                <Link href={`/sign-up?plan=${p.name.toLowerCase()}`}
                  className={cn("mt-8 inline-flex h-12 w-full items-center justify-center rounded-xl px-5 font-semibold transition-colors",
                    p.popular ? "bg-brand text-on-brand hover:bg-brand-hover" : "border border-line hover:border-brand hover:bg-surface-2")}>
                  Start 14-day free trial
                </Link>
              </div>
            </div>
          );
        })}
      </div>
      <p className="mt-5 text-center text-sm text-muted">No card needed for the 14-day trial. Cancel any time.</p>

      <div className="mt-14 grid gap-5 md:grid-cols-3">
        {reasons.map((r) => (
          <div key={r.title}>
            <h3 className="flex items-center gap-2 text-lg font-semibold"><span className="size-2 rounded-full bg-fresh" />{r.title}</h3>
            <p className="mt-2 leading-relaxed text-muted">{r.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
