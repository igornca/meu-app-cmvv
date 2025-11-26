import { Home, Users, GraduationCap, ShoppingCart, DollarSign, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const navItems = [
  { icon: Home, label: "Dashboard", href: "/" },
  { icon: Users, label: "Comunidade", href: "/comunidade" },
  { icon: GraduationCap, label: "Academia", href: "/academia" },
  { icon: ShoppingCart, label: "Marketplace", href: "/marketplace" },
  { icon: DollarSign, label: "Financeiro", href: "/financeiro" },
  { icon: User, label: "Perfil", href: "/perfil" },
];

export default function Sidebar() {
  return (
    <aside className="hidden md:flex flex-col w-64 bg-card border-r border-border p-4 space-y-2">
      {navItems.map((item) => (
        <Link key={item.href} href={item.href}>
          <Button variant="ghost" className="w-full justify-start hover-lift">
            <item.icon className="h-5 w-5 mr-3" />
            {item.label}
          </Button>
        </Link>
      ))}
    </aside>
  );
}