import type { NavItem } from "@/components/nav";
import { PhoneShell } from "@/components/phone-shell";

const tabs: NavItem[] = [
  { href: "/walker", label: "Today", icon: "Home" },
  { href: "/walker/walk", label: "Walk", icon: "Map" },
  { href: "/walker/messages", label: "Messages", icon: "MessageCircle" },
  { href: "/walker/me", label: "Me", icon: "UserRound" },
];

export default function WalkerLayout({ children }: LayoutProps<"/walker">) {
  return <PhoneShell role="walker" tabs={tabs} root="/walker">{children}</PhoneShell>;
}
