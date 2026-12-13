import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export function Card({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("rounded-2xl border border-line bg-surface", className)} {...props} />;
}

export function Stat({ label, value, tone, note }: { label: string; value: React.ReactNode; tone?: "mint" | "amber"; note?: string }) {
  return (
    <Card className="p-5">
      <p className="text-sm text-muted">{label}</p>
      <p className={cn("mt-1 font-display text-4xl font-bold", tone === "mint" && "text-mint", tone === "amber" && "text-amber-ink")}>{value}</p>
      {note && <p className="mt-1 text-sm text-muted">{note}</p>}
    </Card>
  );
}

const badgeVariants = cva("inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold", {
  variants: {
    tone: {
      mint: "bg-mint/15 text-mint",
      amber: "bg-amber/20 text-amber-ink",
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
    <span className={cn("inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-amber font-bold text-[#0b1020]", className)}>
      {name[0]}
    </span>
  );
}
