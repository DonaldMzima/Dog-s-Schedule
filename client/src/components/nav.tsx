"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, CalendarDays, FileText, Home, LayoutGrid, Map, MessageCircle, PawPrint, Settings, UserRound, Users } from "lucide-react";
import { cn } from "@/lib/utils";

// Icons are looked up here so server layouts can pass plain strings.
const icons = { BarChart3, CalendarDays, FileText, Home, LayoutGrid, Map, MessageCircle, PawPrint, Settings, UserRound, Users };

export type NavItem = { href: string; label: string; icon: keyof typeof icons };

const isActive = (path: string, href: string, root: string) => (href === root ? path === href : path.startsWith(href));

/** Owner sidebar links. */
export function SideNav({ items, root }: { items: NavItem[]; root: string }) {
  const path = usePathname();
  return (
    <nav className="flex flex-col gap-1">
      {items.map(({ href, label, icon }) => {
        const Icon = icons[icon];
        return (
        <Link
          key={href}
          href={href}
          aria-current={isActive(path, href, root) ? "page" : undefined}
          className={cn(
            "flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-[15px] text-muted transition-all hover:translate-x-0.5 hover:bg-surface-2/60 hover:text-ink",
            isActive(path, href, root) && "bg-surface-2 text-ink [&_svg]:text-brand-ink",
          )}
        >
          <Icon className="size-[18px]" aria-hidden /> {label}
        </Link>
        );
      })}
    </nav>
  );
}

/** Bottom tab bar for the phone apps. */
export function TabBar({ items, root }: { items: NavItem[]; root: string }) {
  const path = usePathname();
  return (
    <nav className="sticky bottom-0 flex border-t border-line bg-surface/95 px-2 pb-4 pt-1 backdrop-blur">
      {items.map(({ href, label, icon }) => {
        const Icon = icons[icon];
        return (
        <Link
          key={label}
          href={href}
          aria-current={isActive(path, href, root) ? "page" : undefined}
          className={cn("flex flex-1 flex-col items-center gap-1 py-2 text-[11px] text-muted", isActive(path, href, root) && "text-brand-ink")}
        >
          <Icon className="size-[22px]" aria-hidden /> {label}
        </Link>
        );
      })}
    </nav>
  );
}
