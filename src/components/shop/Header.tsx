'use client';

import { useState, useRef, useSyncExternalStore } from 'react';
import Image from 'next/image';
import {
  ShoppingCart,
  Search,
  Menu,
  X,
  Package,
  Home,
  Store,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { useCartStore } from '@/store/cart';
import { Category, ViewPage } from '@/lib/types';

interface HeaderProps {
  currentView: ViewPage;
  onNavigate: (view: ViewPage, data?: Record<string, string>) => void;
  categories: Category[];
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export function Header({
  currentView,
  onNavigate,
  categories,
  searchQuery,
  onSearchChange,
}: HeaderProps) {
  const itemCount = useCartStore((s) => s.getItemCount());
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onNavigate('shop', { search: searchQuery.trim() });
    }
  };

  const handleCategoryClick = (slug: string) => {
    onNavigate('shop', { category: slug });
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      {/* Top bar */}
      <div className="bg-primary text-primary-foreground text-xs text-center py-1 px-4">
        Free shipping on orders over $75! Shop now and save big.
      </div>

      {/* Main header */}
      <div className="container mx-auto px-4">
        <div className="flex items-center h-16 gap-4">
          {/* Mobile menu */}
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild className="lg:hidden">
              <Button variant="ghost" size="icon" className="shrink-0">
                <Menu className="size-5" />
                <span className="sr-only">Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-80 p-0">
              <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
              <div className="flex flex-col h-full">
                <div className="p-4 border-b">
                  <div
                    className="flex items-center gap-2 cursor-pointer"
                    onClick={() => {
                      onNavigate('home');
                      setMobileMenuOpen(false);
                    }}
                  >
                    <div className="relative w-8 h-8">
                      <Image
                        src="/logo.svg"
                        alt="Proof Shop"
                        fill
                        className="object-contain"
                      />
                    </div>
                    <span className="font-display font-bold text-xl">
                      Proof <span className="text-primary">Shop</span>
                    </span>
                  </div>
                </div>
                <nav className="flex-1 overflow-y-auto p-4 space-y-1">
                  <button
                    onClick={() => {
                      onNavigate('home');
                      setMobileMenuOpen(false);
                    }}
                    className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm font-medium hover:bg-accent transition-colors"
                  >
                    <Home className="size-4" />
                    Home
                  </button>
                  <button
                    onClick={() => {
                      onNavigate('shop');
                      setMobileMenuOpen(false);
                    }}
                    className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm font-medium hover:bg-accent transition-colors"
                  >
                    <Store className="size-4" />
                    All Products
                  </button>
                  <button
                    onClick={() => {
                      onNavigate('orders');
                      setMobileMenuOpen(false);
                    }}
                    className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm font-medium hover:bg-accent transition-colors"
                  >
                    <Package className="size-4" />
                    My Orders
                  </button>

                  <div className="pt-4 pb-2">
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider px-3">
                      Categories
                    </p>
                  </div>
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => handleCategoryClick(cat.slug)}
                      className="flex items-center justify-between w-full px-3 py-2.5 rounded-lg text-sm hover:bg-accent transition-colors"
                    >
                      <span>{cat.name}</span>
                      <Badge variant="secondary" className="text-xs">
                        {cat._count?.products || 0}
                      </Badge>
                    </button>
                  ))}
                </nav>
              </div>
            </SheetContent>
          </Sheet>

          {/* Logo */}
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2 shrink-0"
          >
            <div className="relative w-8 h-8">
              <Image
                src="/logo.svg"
                alt="Proof Shop"
                fill
                className="object-contain"
              />
            </div>
            <span className="font-display font-bold text-xl hidden sm:inline">
              Proof <span className="text-primary">Shop</span>
            </span>
          </button>

          {/* Search bar */}
          <form onSubmit={handleSearch} className="flex-1 max-w-2xl mx-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
              <Input
                ref={searchInputRef}
                type="search"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="pl-9 pr-4 h-10 w-full rounded-full border-primary/30 focus-visible:border-primary focus-visible:ring-primary/20"
              />
            </div>
          </form>

          {/* Right actions */}
          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            {/* Orders */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onNavigate('orders')}
              className={`hidden sm:flex ${currentView === 'orders' ? 'text-primary' : ''}`}
            >
              <Package className="size-4 mr-1" />
              Orders
            </Button>

            {/* Cart */}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onNavigate('cart')}
              className="relative"
            >
              <ShoppingCart className="size-5" />
              {mounted && itemCount > 0 && (
                <Badge className="absolute -top-1 -right-1 size-5 flex items-center justify-center p-0 bg-primary text-primary-foreground text-xs border-0 hover:bg-primary">
                  {itemCount > 99 ? '99+' : itemCount}
                </Badge>
              )}
              <span className="sr-only">{mounted ? `Cart (${itemCount} items)` : 'Cart'}</span>
            </Button>
          </div>
        </div>
      </div>

      {/* Category nav (desktop) */}
      <div className="hidden lg:block border-t">
        <div className="container mx-auto px-4">
          <nav className="flex items-center gap-1 h-10 overflow-x-auto">
            <button
              onClick={() => onNavigate('shop')}
              className={`px-3 py-1.5 text-sm font-medium rounded-md whitespace-nowrap transition-colors ${
                currentView === 'shop'
                  ? 'bg-primary text-primary-foreground'
                  : 'hover:bg-accent'
              }`}
            >
              All Products
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => handleCategoryClick(cat.slug)}
                className="px-3 py-1.5 text-sm font-medium rounded-md whitespace-nowrap hover:bg-accent transition-colors"
              >
                {cat.name}
              </button>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
