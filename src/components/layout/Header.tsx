import { Search, Bell, MessageCircle, User, Settings } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function Header() {
  return (
    <header className="bg-card border-b border-border px-4 py-3 flex items-center justify-between shadow-sm">
      <div className="flex items-center space-x-4">
        <h1 className="text-2xl font-bold text-primary">GastroHub</h1>
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            placeholder="Buscar usuários, receitas, serviços..."
            className="pl-10 bg-muted border-0 focus:ring-2 focus:ring-secondary"
          />
        </div>
      </div>
      <div className="flex items-center space-x-2">
        <Button variant="ghost" size="icon" className="hover-lift">
          <Bell className="h-5 w-5" />
        </Button>
        <Button variant="ghost" size="icon" className="hover-lift">
          <MessageCircle className="h-5 w-5" />
        </Button>
        <Button variant="ghost" size="icon" className="hover-lift">
          <User className="h-5 w-5" />
        </Button>
        <Button variant="ghost" size="icon" className="hover-lift">
          <Settings className="h-5 w-5" />
        </Button>
      </div>
    </header>
  );
}