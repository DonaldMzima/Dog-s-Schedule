import type { NavItem } from "@/components/nav";
import { PhoneShell } from "@/components/phone-shell";

const tabs: NavItem[] = [
  { href: "/portal", label: "Home", icon: "Home" },
  { href: "/portal/book", label: "Book", icon: "CalendarDays" },
  { href: "/portal/report/latest", label: "Walks", icon: "PawPrint" },
  { href: "/portal/account", label: "Account", icon: "UserRound" },
];

export default function PortalLayout({ children }: LayoutProps<"/portal">) {
  return <PhoneShell role="client" tabs={tabs} root="/portal">{children}</PhoneShell>;
}
