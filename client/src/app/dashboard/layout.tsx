import { Suspense } from "react";
import { UserButton } from "@clerk/nextjs";
import { Logo } from "@/components/logo";
import { Notices } from "@/components/notices";
import { NotificationBell } from "@/components/notifications";
import { SignOut } from "@/components/sign-out";
import { SideNav, type NavItem } from "@/components/nav";
import { Loading, RoleGate } from "@/components/role-gate";
import { ThemeToggle } from "@/components/theme";

const items: NavItem[] = [
  { href: "/dashboard", label: "Today", icon: "LayoutGrid" },
  { href: "/dashboard/schedule", label: "Schedule", icon: "CalendarDays" },
  { href: "/dashboard/clients", label: "Clients and pets", icon: "Users" },
  { href: "/dashboard/walkers", label: "Walkers", icon: "UserRound" },
  { href: "/dashboard/invoices", label: "Invoices", icon: "FileText" },
  { href: "/dashboard/insights", label: "Insights", icon: "BarChart3" },
  { href: "/dashboard/settings", label: "Settings", icon: "Settings" },
];

export default function DashboardLayout({ children }: LayoutProps<"/dashboard">) {
  return (
    <div className="flex min-h-screen flex-wrap">
      <aside className="flex w-full flex-col gap-6 border-line p-4 md:sticky md:top-0 md:h-screen md:w-64 md:border-r md:py-6">
        <div className="flex items-center justify-between px-2">
          <Logo href="/dashboard" />
          <div className="flex items-center">
            <Suspense fallback={<NotificationBell notices={[]} />}><Notices /></Suspense>
            <ThemeToggle />
            <span className="md:hidden"><SignOut compact /></span>
          </div>
        </div>
        <Suspense><SideNav items={items} root="/dashboard" /></Suspense>
        <div className="mt-auto hidden space-y-3 md:block">
          <div className="flex items-center gap-3 px-2"><UserButton /><span className="text-sm text-muted">Your account</span></div>
          <SignOut />
        </div>
      </aside>
      <main className="min-w-0 flex-[999_1_560px] px-5 py-7 sm:px-8">
        <Suspense fallback={<Loading />}>
          <RoleGate>{children}</RoleGate>
        </Suspense>
      </main>
    </div>
  );
}
