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

export default function BottomNavigation() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border px-2 py-2 flex justify-around md:hidden">
      {navItems.map((item) => (
        <Link key={item.href} href={item.href}>
          <Button variant="ghost" size="icon" className="flex flex-col items-center space-y-1 hover-lift">
            <item.icon className="h-5 w-5" />
            <span className="text-xs">{item.label}</span>
          </Button>
        </Link>
      ))}
    </nav>
  );
}