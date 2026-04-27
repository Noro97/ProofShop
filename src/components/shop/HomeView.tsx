'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, Zap, Sparkles, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { ProductCard } from './ProductCard';
import { Category, Product, ViewPage } from '@/lib/types';

interface HomeViewProps {
  onNavigate: (view: ViewPage, data?: Record<string, string>) => void;
  categories: Category[];
}

export function HomeView({ onNavigate, categories }: HomeViewProps) {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [dealProducts, setDealProducts] = useState<Product[]>([]);
  const [newProducts, setNewProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [featuredRes, dealsRes, newRes] = await Promise.all([
          fetch('/api/products?featured=true&limit=8'),
          fetch('/api/products?sort=featured&limit=6'),
          fetch('/api/products?sort=newest&limit=6'),
        ]);

        const featuredData = await featuredRes.json();
        const dealsData = await dealsRes.json();
        const newData = await newRes.json();

        // Deals = products that have originalPrice (on sale)
        const saleProducts = dealsData.products?.filter(
          (p: Product) => p.originalPrice && p.originalPrice > p.price
        ) || [];
        setDealProducts(saleProducts.length > 0 ? saleProducts : dealsData.products?.slice(0, 6) || []);

        setFeaturedProducts(featuredData.products || []);
        setNewProducts(newData.products || []);
      } catch (error) {
        console.error('Error fetching home data:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  const handleProductClick = (productId: string) => {
    onNavigate('product', { id: productId });
  };

  return (
    <div className="space-y-12 pb-8">
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary via-primary to-secondary">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0djZoLTZWMzRoLTZWMjhoNnYtNmg2djZoNnY2aC02eiIvPjwvZz48L2c+PC9zdmc+')] opacity-30" />
        <div className="container mx-auto px-4 py-16 md:py-24 relative">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight">
                Discover Amazing
                <br />
                <span className="text-accent">Deals Today</span>
              </h1>
              <p className="text-white/90 text-lg md:text-xl mb-8 max-w-lg">
                Shop thousands of products with free shipping on orders over $75.
                Find the best prices on everything you love.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button
                  size="lg"
                  onClick={() => onNavigate('shop')}
                  className="bg-white text-primary hover:bg-white/90 font-semibold rounded-full px-8"
                >
                  Shop Now
                  <ArrowRight className="size-4 ml-2" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => onNavigate('shop', { sort: 'newest' })}
                  className="border-white text-white hover:bg-white/10 rounded-full px-8"
                >
                  New Arrivals
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
        {/* Decorative shapes */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-white/5 rounded-full translate-y-1/2" />
      </section>

      {/* Categories */}
      <section className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display text-2xl font-bold">Shop by Category</h2>
          <Button
            variant="ghost"
            onClick={() => onNavigate('shop')}
            className="text-primary hover:text-primary"
          >
            View All <ArrowRight className="size-4 ml-1" />
          </Button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
            >
              <Card
                className="cursor-pointer overflow-hidden py-0 gap-0 hover:shadow-lg transition-shadow group"
                onClick={() => onNavigate('shop', { category: category.slug })}
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={category.image}
                    alt={category.name}
                    unoptimized
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-3">
                    <h3 className="text-white font-semibold text-sm">{category.name}</h3>
                    <p className="text-white/70 text-xs">
                      {category._count?.products || 0} products
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Sparkles className="size-5 text-primary" />
            <h2 className="font-display text-2xl font-bold">Featured Products</h2>
          </div>
          <Button
            variant="ghost"
            onClick={() => onNavigate('shop', { sort: 'featured' })}
            className="text-primary hover:text-primary"
          >
            View All <ArrowRight className="size-4 ml-1" />
          </Button>
        </div>
        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <Card key={i} className="overflow-hidden py-0 gap-0">
                <Skeleton className="aspect-square" />
                <div className="p-4 space-y-2">
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                  <Skeleton className="h-8 w-full" />
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onProductClick={handleProductClick}
              />
            ))}
          </div>
        )}
      </section>

      {/* Today's Deals */}
      <section className="bg-gradient-to-r from-muted to-muted py-10">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <Zap className="size-5 text-red-500" />
              <h2 className="font-display text-2xl font-bold">Today&apos;s Deals</h2>
            </div>
            <Button
              variant="ghost"
              onClick={() => onNavigate('shop', { sort: 'featured' })}
              className="text-primary hover:text-primary"
            >
              View All <ArrowRight className="size-4 ml-1" />
            </Button>
          </div>
          {loading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {Array.from({ length: 6 }).map((_, i) => (
                <Card key={i} className="overflow-hidden py-0 gap-0">
                  <Skeleton className="aspect-square" />
                  <div className="p-4 space-y-2">
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-4 w-1/2" />
                    <Skeleton className="h-8 w-full" />
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            <div className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide">
              {dealProducts.map((product) => (
                <div key={product.id} className="min-w-[220px] sm:min-w-[260px] snap-start">
                  <ProductCard
                    product={product}
                    onProductClick={handleProductClick}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* New Arrivals */}
      <section className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <TrendingUp className="size-5 text-primary" />
            <h2 className="font-display text-2xl font-bold">New Arrivals</h2>
          </div>
          <Button
            variant="ghost"
            onClick={() => onNavigate('shop', { sort: 'newest' })}
            className="text-primary hover:text-primary"
          >
            View All <ArrowRight className="size-4 ml-1" />
          </Button>
        </div>
        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <Card key={i} className="overflow-hidden py-0 gap-0">
                <Skeleton className="aspect-square" />
                <div className="p-4 space-y-2">
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                  <Skeleton className="h-8 w-full" />
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-4">
            {newProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onProductClick={handleProductClick}
              />
            ))}
          </div>
        )}
      </section>

      {/* CTA Banner */}
      <section className="container mx-auto px-4">
        <div className="bg-gradient-to-r from-primary to-secondary rounded-2xl p-8 md:p-12 text-center text-white">
          <h2 className="font-display text-3xl font-bold mb-3">Ready to Start Shopping?</h2>
          <p className="text-white/90 mb-6 max-w-md mx-auto">
            Join thousands of happy customers and discover the best deals on quality products.
          </p>
          <Button
            size="lg"
            onClick={() => onNavigate('shop')}
            className="bg-white text-primary hover:bg-white/90 font-semibold rounded-full px-8"
          >
            Browse All Products
            <ArrowRight className="size-4 ml-2" />
          </Button>
        </div>
      </section>
    </div>
  );
}
