import Link from "next/link";
import { CreditCard, MapPin, RefreshCw, Route, Users, WifiOff } from "lucide-react";
import { Logo } from "@/components/logo";
import { Float, ScrollProgress, Spotlight, StaggerText } from "@/components/fx";
import { Reveal, NumberTicker } from "@/components/motion";
import { Pricing } from "@/components/pricing";
import { ThemeToggle } from "@/components/theme";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { WalkMap } from "@/components/walk-map";

const features = [
  { icon: RefreshCw, title: "WhatsApp built in", text: "Walk started, walk done and report card messages go straight to your clients' WhatsApp." },
  { icon: MapPin, title: "Live GPS walks", text: "Clients watch the route draw in real time. Proof of every walk, stamped with the time." },
  { icon: Users, title: "Smart pack planner", text: "Group walks that respect which pets get along, with a limit on pets per walker." },
  { icon: Route, title: "Routes in the right order", text: "The day's stops sorted by suburb and drive time, so walkers spend less time in traffic." },
  { icon: CreditCard, title: "Local payments", text: "Card, instant EFT and debit orders through PayFast, Yoco or Paystack, in Rand." },
  { icon: WifiOff, title: "Works offline", text: "No signal or load-shedding? The walk keeps recording and syncs when you're back online." },
];

const steps = [
  { title: "Clients book", text: "From their own portal or a link you send on WhatsApp. Recurring walks set themselves up." },
  { title: "Walkers walk", text: "One tap to start. GPS, photos and the pee-and-poop log are all captured on the go." },
  { title: "Everyone smiles", text: "The report card lands on WhatsApp, the invoice goes out and payment comes in by itself." },
];

const audiences = [
  { label: "For owners", title: "Run the whole business from one board", items: ["Drag-and-drop schedule", "Staff, roles and payroll reports", "Automatic invoices and reminders"] },
  { label: "For walkers", title: "Your day, in walking order", items: ["Gate codes and pet notes at hand", "One-tap start and end", "Emergency button and vet on file"] },
  { label: "For pet parents", title: "See every step your pet takes", items: ["Live walk map", "Photo report cards to share", "Book and pay in a few taps"] },
];

const wrap = "mx-auto max-w-6xl px-6 sm:px-8";

export default function Landing() {
  return (
    <div className="overflow-x-clip">
      <ScrollProgress />
      <div className="sticky top-0 z-40 border-b border-transparent bg-bg/70 backdrop-blur-xl supports-[backdrop-filter]:bg-bg/60">
      <header className={`${wrap} flex flex-wrap items-center justify-between gap-4 py-4`}>
        <Logo />
        <nav className="flex gap-7 text-[15px] text-muted">
          <a href="#features" className="hover:text-ink">Features</a>
          <a href="#how" className="hover:text-ink">How it works</a>
          <a href="#who" className="hover:text-ink">Who it&apos;s for</a>
          <a href="#pricing" className="hover:text-ink">Pricing</a>
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button variant="outline" asChild><Link href="/sign-in">Sign in</Link></Button>
          <Button asChild><Link href="/sign-up">Start free trial</Link></Button>
        </div>
      </header>
      </div>

      <section className={`${wrap} relative grid items-center gap-14 py-16 lg:grid-cols-2 lg:py-24`}>
        <div className="pointer-events-none absolute -right-20 -top-16 size-[620px] rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--brand)_24%,transparent),transparent_65%)]" />
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-line px-3.5 py-2 text-sm text-muted">
            <span className="size-2 rounded-full bg-fresh" /> Built for dog walkers and pet sitters in South Africa
          </span>
          <h1 className="mt-6 text-5xl font-bold leading-[1.02] tracking-tight sm:text-7xl">
            <StaggerText text="Every walk tracked, shared and" />
            <span className="inline-block bg-gradient-to-r from-brand-ink to-fresh bg-clip-text text-transparent">wagging.</span>
          </h1>
          <p className="mt-6 max-w-lg text-xl leading-relaxed text-muted">
            Bookings, walker routes, live GPS walks, photo report cards and payments in one app. Your clients get WhatsApp updates; you get your evenings back.
          </p>
          <div className="mt-9 flex flex-wrap gap-3.5">
            <Button size="lg" asChild><Link href="/sign-up">Start your 14-day trial</Link></Button>
            <Button size="lg" variant="outline" asChild><a href="#pricing">See pricing</a></Button>
          </div>
          <p className="mt-4 text-sm text-muted">No card needed. Import your clients from a spreadsheet.</p>
        </Reveal>

        <Reveal delay={0.15} className="relative h-[520px]">
          <Float className="absolute left-0 top-0 w-[min(420px,100%)]">
          <Card className="overflow-hidden shadow-2xl shadow-brand/10">
            <WalkMap className="h-[360px]" />
            <div className="flex items-center justify-between p-5">
              <div>
                <p className="font-semibold">Max is on his walk</p>
                <p className="mt-1 text-sm text-muted">Thandi · Parkhurst · 2.4 km · 34 min</p>
              </div>
              <span className="rounded-full bg-fresh/15 px-3 py-1.5 text-xs font-semibold text-fresh">LIVE</span>
            </div>
          </Card>
          </Float>
          <Float delay={1.5} className="absolute bottom-0 right-0 w-64">
          <Card className="p-5 shadow-2xl shadow-black/30">
            <p className="text-sm text-muted">Report card</p>
            <p className="mt-1.5 font-display text-2xl font-semibold">Best walk this week</p>
            <div className="mt-4 grid grid-cols-3 gap-2 text-center">
              {[[3.1, "km", 1], [2, "pees", 0], [1, "poop", 0]].map(([v, l, d]) => (
                <div key={l} className="rounded-xl bg-surface-2 px-1 py-2.5">
                  <p className="text-lg font-bold"><NumberTicker value={v as number} decimals={d as number} /></p>
                  <p className="text-xs text-muted">{l}</p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-sm text-muted">Mood: zoomies all the way home</p>
          </Card>
          </Float>
        </Reveal>
      </section>

      <section id="features" className={`${wrap} scroll-mt-24 py-16`}>
        <p className="text-sm font-semibold tracking-widest text-brand-ink">WHY HAMBAPAW WINS</p>
        <h2 className="mt-3 max-w-3xl text-4xl font-bold sm:text-5xl">Everything the big US apps do, made for how you actually work.</h2>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 0.06}>
              <Spotlight className="h-full p-7">
                <span className={`flex size-11 items-center justify-center rounded-xl transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110 ${i % 2 ? "bg-fresh/15 text-fresh" : "bg-brand/15 text-brand-ink"}`}>
                  <Icon className="size-5" aria-hidden />
                </span>
                <h3 className="mt-5 text-xl font-semibold">{title}</h3>
                <p className="mt-2.5 leading-relaxed text-muted">{text}</p>
              </Spotlight>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="how" className={`${wrap} scroll-mt-24 py-16`}>
        <h2 className="text-4xl font-bold sm:text-5xl">From booking to bark in three steps.</h2>
        <ol className="mt-10 grid gap-5 md:grid-cols-3">
          {steps.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.1}>
              <li className={`group border-t-2 p-7 transition-colors hover:bg-surface/60 ${i === 1 ? "border-fresh" : "border-brand"}`}>
                <span className="font-display text-6xl font-bold text-line transition-colors duration-300 group-hover:text-brand-ink">0{i + 1}</span>
                <h3 className="mt-2 text-2xl font-semibold">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{s.text}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </section>

      <section id="who" className={`${wrap} scroll-mt-24 py-16`}>
        <h2 className="text-4xl font-bold sm:text-5xl">One app, three happy people.</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {audiences.map((a, i) => (
            <Reveal key={a.label} delay={i * 0.1}>
              <Spotlight className="h-full p-8">
                <p className={`text-sm font-semibold uppercase ${i === 1 ? "text-fresh" : "text-brand-ink"}`}>{a.label}</p>
                <h3 className="mt-2.5 text-2xl font-semibold">{a.title}</h3>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-muted">{a.items.map((t) => <li key={t}>{t}</li>)}</ul>
              </Spotlight>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="pricing" className={`${wrap} scroll-mt-24 py-16`}>
        <p className="text-center text-sm font-semibold tracking-widest text-brand-ink">PRICING</p>
        <h2 className="mx-auto mt-3 max-w-2xl text-center text-4xl font-bold sm:text-5xl">Simple Rand pricing. Every plan starts free.</h2>
        <p className="mx-auto mt-4 max-w-xl text-center text-lg text-muted">Try any plan free for 14 days, then pick the one that fits the size of your pack.</p>
        <div className="mt-10"><Pricing /></div>
      </section>

      <section className={`${wrap} pb-24 pt-8`}>
        <Card className="relative overflow-hidden px-8 py-16 text-center">
          <div className="pointer-events-none absolute -top-64 left-1/2 size-[520px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--fresh)_18%,transparent),transparent_65%)]" />
          <h2 className="relative text-4xl font-bold sm:text-5xl">Ready for the walk?</h2>
          <p className="relative mx-auto mt-4 max-w-xl text-lg text-muted">Try HambaPaw free for 14 days. Bring your clients over from WhatsApp and a spreadsheet in minutes.</p>
          <div className="relative mt-8 flex flex-wrap justify-center gap-3.5">
            <Button size="lg" asChild><Link href="/sign-up">Start free trial</Link></Button>
            <Button size="lg" variant="outline" asChild><a href="#contact">Talk to us on WhatsApp</a></Button>
          </div>
        </Card>
      </section>

      <footer id="contact" className={`${wrap} flex flex-wrap justify-between gap-4 border-t border-line py-8 text-sm text-muted`}>
        <span>HambaPaw · Made in Johannesburg · <em>Hamba</em> is isiZulu for &ldquo;go, walk&rdquo;</span>
        <span className="flex gap-6"><a href="#">Privacy (POPIA)</a><a href="#">Terms</a><a href="#">Contact</a></span>
      </footer>
    </div>
  );
}
