import { Link, useLocation } from "wouter";
import { ShoppingBag, Menu, Phone, MapPin, ChevronDown } from "lucide-react";
import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useCart } from "@/lib/cart-context";
import { useCategories, Category } from "@/lib/categories-context";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface CategoryWithChildren extends Category {
  children: Category[];
}

export default function Layout({ children }: { children: React.ReactNode }) {
  const [location, navigate] = useLocation();
  const { itemCount } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { categories: allCategories } = useCategories();

  const categories = useMemo(() => {
    const parentCategories = allCategories.filter(c => c.parentId === null);
    return parentCategories.map(parent => ({
      ...parent,
      children: allCategories.filter(c => c.parentId === parent.id)
    })) as CategoryWithChildren[];
  }, [allCategories]);

  const isAdmin = location.startsWith('/admin');

  if (isAdmin) {
    return (
      <div className="min-h-screen bg-gray-50 font-sans">
        {children}
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col font-sans bg-background">
      {/* Top Bar */}
      <div className="bg-primary text-primary-foreground py-2.5 px-4 text-xs text-center tracking-[0.2em] uppercase">
        <span className="font-medium">Clothing, Homeware & Curated Living</span>
        <span className="mx-3 opacity-40">|</span>
        <span className="inline-flex items-center gap-1">
          <Phone className="h-3 w-3" /> 0430 056 254
        </span>
        <span className="mx-3 opacity-40 hidden sm:inline">|</span>
        <span className="hidden sm:inline-flex items-center gap-1">
          <MapPin className="h-3 w-3" /> 2/94 Kildare Road, Blacktown 2148
        </span>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-border/40 shadow-sm">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          
          {/* Mobile Menu */}
          <div className="md:hidden">
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" data-testid="button-mobile-menu">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[300px] sm:w-[400px]">
                <nav className="flex flex-col gap-4 mt-8">
                  <Link href="/" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium" data-testid="link-mobile-home">Home</Link>
                  
                  {categories.map(parent => (
                    <div key={parent.id} className="py-2">
                      <Link 
                        href={`/category/${parent.slug}`} 
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="text-lg font-semibold text-primary"
                        data-testid={`link-mobile-category-${parent.slug}`}
                      >
                        {parent.name}
                      </Link>
                      {parent.children.length > 0 && (
                        <div className="pl-4 mt-2 space-y-2">
                          {parent.children.map(child => (
                            <Link 
                              key={child.id} 
                              href={`/category/${child.slug}`}
                              onClick={() => setIsMobileMenuOpen(false)}
                              className="block text-muted-foreground hover:text-primary"
                              data-testid={`link-mobile-subcategory-${child.slug}`}
                            >
                              {child.name}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                  
                  <Link href="/admin" onClick={() => setIsMobileMenuOpen(false)} className="text-sm text-muted-foreground mt-auto" data-testid="link-mobile-admin">Admin Login</Link>
                </nav>
              </SheetContent>
            </Sheet>
          </div>

          {/* Logo */}
          <Link href="/" className="flex-shrink-0" data-testid="link-logo">
            <h1 className="font-serif text-xl md:text-2xl font-semibold tracking-wide text-primary cursor-pointer">
              KAUR <span className="text-secondary">&</span> KOLLECTION
              <span className="block text-[8px] md:text-[9px] font-sans font-medium tracking-[0.3em] text-muted-foreground uppercase">Clothing, Homeware & Curated Living</span>
            </h1>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center justify-center flex-1 mx-8">
            <div className="flex items-center gap-1">
              <Link href="/" className="px-4 py-2 text-sm font-medium uppercase tracking-widest hover:text-primary transition-colors" data-testid="link-nav-home">
                Home
              </Link>
              
              {categories.map(parent => (
                parent.children.length > 0 ? (
                  <DropdownMenu key={parent.id}>
                    <DropdownMenuTrigger className="px-4 py-2 text-sm font-medium uppercase tracking-widest hover:text-primary transition-colors inline-flex items-center gap-1 outline-none" data-testid={`nav-trigger-${parent.slug}`}>
                      {parent.name}
                      <ChevronDown className="h-3 w-3" />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="center" className="w-48">
                      <DropdownMenuItem 
                        onClick={() => navigate(`/category/${parent.slug}`)}
                        className="font-medium cursor-pointer"
                        data-testid={`link-nav-category-${parent.slug}`}
                      >
                        All {parent.name}
                      </DropdownMenuItem>
                      {parent.children.map(child => (
                        <DropdownMenuItem 
                          key={child.id}
                          onClick={() => navigate(`/category/${child.slug}`)}
                          className="cursor-pointer"
                          data-testid={`link-nav-subcategory-${child.slug}`}
                        >
                          {child.name}
                        </DropdownMenuItem>
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
                ) : (
                  <Link 
                    key={parent.id} 
                    href={`/category/${parent.slug}`} 
                    className="px-4 py-2 text-sm font-medium uppercase tracking-widest hover:text-primary transition-colors"
                    data-testid={`link-nav-category-${parent.slug}`}
                  >
                    {parent.name}
                  </Link>
                )
              ))}
            </div>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <Link href="/cart">
              <Button variant="ghost" size="icon" className="relative" data-testid="button-cart">
                <ShoppingBag className="h-5 w-5" />
                {itemCount > 0 && (
                  <span className="absolute top-0 right-0 h-4 w-4 bg-secondary text-secondary-foreground text-[10px] flex items-center justify-center rounded-full font-bold" data-testid="text-cart-count">
                    {itemCount}
                  </span>
                )}
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground pt-16 pb-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div>
              <h3 className="font-serif text-2xl font-semibold mb-4">Kaur <span className="text-secondary">&</span> Kollection</h3>
              <p className="text-sm text-primary-foreground/70 leading-relaxed">
                Clothing, homeware & curated living.
                Thoughtfully handpicked for the modern home.
              </p>
            </div>
            <div>
              <h4 className="font-medium mb-4 uppercase text-xs tracking-[0.2em] text-secondary">Collections</h4>
              <ul className="space-y-2 text-sm text-primary-foreground/70">
                {categories.slice(0, 4).map(cat => (
                  <li key={cat.id}>
                    <Link href={`/category/${cat.slug}`} className="hover:text-secondary transition-colors" data-testid={`link-footer-category-${cat.slug}`}>
                      {cat.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-4 uppercase text-xs tracking-[0.2em] text-secondary">Customer Care</h4>
              <ul className="space-y-2 text-sm text-primary-foreground/70">
                <li><a href="#" className="hover:text-secondary transition-colors">Shipping Policy</a></li>
                <li><a href="#" className="hover:text-secondary transition-colors">Returns & Exchanges</a></li>
                <li><a href="#" className="hover:text-secondary transition-colors">Size Guide</a></li>
                <li><a href="#" className="hover:text-secondary transition-colors">Contact Us</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-4 uppercase text-xs tracking-[0.2em] text-secondary">Visit Us</h4>
              <ul className="space-y-2 text-sm text-primary-foreground/70">
                <li className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-secondary" /> 0430 056 254
                </li>
                <li className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 mt-0.5 text-secondary" /> 
                  <span>2/94 Kildare Road<br/>Blacktown NSW 2148</span>
                </li>
                <li>
                  <Button variant="outline" className="mt-4 w-full border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground" data-testid="button-whatsapp">
                    WhatsApp Us
                  </Button>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-primary-foreground/20 pt-8 text-center text-xs text-primary-foreground/50">
            &copy; {new Date().getFullYear()} Kaur Kollection. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
