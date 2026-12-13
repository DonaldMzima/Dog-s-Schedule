import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export function Card({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("rounded-2xl border border-line bg-surface", className)} {...props} />;
}

export function Stat({ label, value, tone, note }: { label: string; value: React.ReactNode; tone?: "fresh" | "brand"; note?: string }) {
  return (
    <Card className="p-5 transition duration-300 hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-xl hover:shadow-brand/5">
      <p className="text-sm text-muted">{label}</p>
      <p className={cn("mt-1 font-display text-4xl font-bold", tone === "fresh" && "text-fresh", tone === "brand" && "text-brand-ink")}>{value}</p>
      {note && <p className="mt-1 text-sm text-muted">{note}</p>}
    </Card>
  );
}

const badgeVariants = cva("inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold", {
  variants: {
    tone: {
      fresh: "bg-fresh/15 text-fresh",
      brand: "bg-brand/20 text-brand-ink",
      muted: "bg-surface-2 text-muted",
      danger: "bg-danger/15 text-danger",
    },
  },
  defaultVariants: { tone: "muted" },
});

export function Badge({ className, tone, ...props }: React.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return <span className={cn(badgeVariants({ tone }), className)} {...props} />;
}

export function Avatar({ name, className }: { name: string; className?: string }) {
  return (
    <span className={cn("inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-brand font-bold text-on-brand", className)}>
      {name[0]}
    </span>
  );
}
