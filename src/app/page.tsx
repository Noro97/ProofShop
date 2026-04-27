'use client';

import { useState, useEffect, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Header } from '@/components/shop/Header';
import { Footer } from '@/components/shop/Footer';
import { HomeView } from '@/components/shop/HomeView';
import { ShopView } from '@/components/shop/ShopView';
import { ProductView } from '@/components/shop/ProductView';
import { CartView } from '@/components/shop/CartView';
import { CheckoutView } from '@/components/shop/CheckoutView';
import { OrdersView } from '@/components/shop/OrdersView';
import { OrderSuccessView } from '@/components/shop/OrderSuccessView';
import { Category, Order, ViewPage } from '@/lib/types';

export default function Home() {
  const [currentView, setCurrentView] = useState<ViewPage>('home');
  const [viewData, setViewData] = useState<Record<string, string>>({});
  const [categories, setCategories] = useState<Category[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [lastOrder, setLastOrder] = useState<Order | null>(null);

  // Fetch categories on mount
  useEffect(() => {
    async function fetchCategories() {
      try {
        const res = await fetch('/api/categories');
        const data = await res.json();
        setCategories(data.categories || []);
      } catch (error) {
        console.error('Error fetching categories:', error);
      }
    }
    fetchCategories();
  }, []);

  const handleNavigate = useCallback((view: ViewPage, data?: Record<string, string>) => {
    setViewData(data || {});
    setCurrentView(view);
    if (data?.search) {
      setSearchQuery(data.search);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSearchChange = useCallback((query: string) => {
    setSearchQuery(query);
  }, []);

  const handleOrderCreated = useCallback((order: Order) => {
    setLastOrder(order);
  }, []);

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return <HomeView onNavigate={handleNavigate} categories={categories} />;
      case 'shop':
        return (
          <ShopView
            onNavigate={handleNavigate}
            categories={categories}
            initialCategory={viewData.category}
            initialSearch={viewData.search}
            initialSort={viewData.sort}
          />
        );
      case 'product':
        return <ProductView productId={viewData.id || ''} onNavigate={handleNavigate} />;
      case 'cart':
        return <CartView onNavigate={handleNavigate} />;
      case 'checkout':
        return <CheckoutView onNavigate={handleNavigate} onOrderCreated={handleOrderCreated} />;
      case 'orders':
        return <OrdersView onNavigate={handleNavigate} />;
      case 'order-success':
        return (
          <OrderSuccessView
            orderId={viewData.id || lastOrder?.id || ''}
            onNavigate={handleNavigate}
          />
        );
      default:
        return <HomeView onNavigate={handleNavigate} categories={categories} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        currentView={currentView}
        onNavigate={handleNavigate}
        categories={categories}
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
      />
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentView + JSON.stringify(viewData)}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            {renderView()}
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
