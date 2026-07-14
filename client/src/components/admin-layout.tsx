import { Link } from "wouter";
import { useState } from "react";
import { 
  LayoutDashboard, 
  Package, 
  ShoppingBag, 
  Settings, 
  FolderTree,
  Menu
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

function AdminNavLinks({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <nav className="space-y-2">
      <Link href="/admin" onClick={onNavigate}>
        <Button variant="ghost" className="w-full justify-start text-muted-foreground hover:text-primary hover:bg-primary/10">
          <LayoutDashboard className="mr-2 h-4 w-4" /> Dashboard
        </Button>
      </Link>
      <Link href="/admin/products" onClick={onNavigate}>
        <Button variant="ghost" className="w-full justify-start text-muted-foreground hover:text-primary hover:bg-primary/10">
          <Package className="mr-2 h-4 w-4" /> Products
        </Button>
      </Link>
      <Link href="/admin/categories" onClick={onNavigate}>
        <Button variant="ghost" className="w-full justify-start text-muted-foreground hover:text-primary hover:bg-primary/10">
          <FolderTree className="mr-2 h-4 w-4" /> Categories
        </Button>
      </Link>
      <Link href="/admin/orders" onClick={onNavigate}>
        <Button variant="ghost" className="w-full justify-start text-muted-foreground hover:text-primary hover:bg-primary/10">
          <ShoppingBag className="mr-2 h-4 w-4" /> Orders
        </Button>
      </Link>
      <Link href="/admin/settings" onClick={onNavigate}>
        <Button variant="ghost" className="w-full justify-start text-muted-foreground hover:text-primary hover:bg-primary/10">
          <Settings className="mr-2 h-4 w-4" /> Settings
        </Button>
      </Link>
    </nav>
  );
}

function AdminSidebar() {
  return (
    <div className="w-64 bg-primary min-h-screen p-4 hidden md:block fixed left-0 top-0 bottom-0">
      <div className="mb-8 px-2">
        <h1 className="font-serif text-xl font-semibold text-primary-foreground">
          Kaur <span className="text-secondary">&</span> Kollection
        </h1>
        <p className="text-[10px] tracking-[0.2em] uppercase text-primary-foreground/60 mt-1">Admin Dashboard</p>
      </div>
      <nav className="space-y-2">
        <Link href="/admin">
          <Button variant="ghost" className="w-full justify-start text-primary-foreground/70 hover:text-secondary hover:bg-primary-foreground/10">
            <LayoutDashboard className="mr-2 h-4 w-4" /> Dashboard
          </Button>
        </Link>
        <Link href="/admin/products">
          <Button variant="ghost" className="w-full justify-start text-primary-foreground/70 hover:text-secondary hover:bg-primary-foreground/10">
            <Package className="mr-2 h-4 w-4" /> Products
          </Button>
        </Link>
        <Link href="/admin/categories">
          <Button variant="ghost" className="w-full justify-start text-primary-foreground/70 hover:text-secondary hover:bg-primary-foreground/10">
            <FolderTree className="mr-2 h-4 w-4" /> Categories
          </Button>
        </Link>
        <Link href="/admin/orders">
          <Button variant="ghost" className="w-full justify-start text-primary-foreground/70 hover:text-secondary hover:bg-primary-foreground/10">
            <ShoppingBag className="mr-2 h-4 w-4" /> Orders
          </Button>
        </Link>
        <Link href="/admin/settings">
          <Button variant="ghost" className="w-full justify-start text-primary-foreground/70 hover:text-secondary hover:bg-primary-foreground/10">
            <Settings className="mr-2 h-4 w-4" /> Settings
          </Button>
        </Link>
      </nav>
    </div>
  );
}

function MobileAdminHeader() {
  const [open, setOpen] = useState(false);
  
  return (
    <div className="md:hidden bg-primary border-b border-primary-foreground/10 p-4 flex items-center justify-between sticky top-0 z-50">
      <h1 className="font-serif text-lg font-semibold text-primary-foreground">
        S<span className="text-secondary">&</span>S Admin
      </h1>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon" className="text-primary-foreground hover:bg-primary-foreground/10" data-testid="button-mobile-menu">
            <Menu className="h-5 w-5" />
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="w-64">
          <SheetHeader className="mb-6">
            <SheetTitle className="text-left font-serif text-primary">Menu</SheetTitle>
          </SheetHeader>
          <AdminNavLinks onNavigate={() => setOpen(false)} />
        </SheetContent>
      </Sheet>
    </div>
  );
}

interface AdminLayoutProps {
  children: React.ReactNode;
}

export function AdminLayout({ children }: AdminLayoutProps) {
  return (
    <div className="md:pl-64 min-h-screen bg-background">
      <AdminSidebar />
      <MobileAdminHeader />
      <main className="p-4 md:p-8">
        {children}
      </main>
    </div>
  );
}
