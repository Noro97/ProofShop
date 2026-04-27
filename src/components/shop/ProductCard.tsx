'use client';

import Image from 'next/image';
import { ShoppingCart, Heart } from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { StarRating } from './StarRating';
import { useCartStore } from '@/store/cart';
import { Product } from '@/lib/types';
import { toast } from 'sonner';

interface ProductCardProps {
  product: Product;
  onProductClick: (productId: string) => void;
}

export function ProductCard({ product, onProductClick }: ProductCardProps) {
  const addItem = useCartStore((s) => s.addItem);
  const images = product.images ? product.images.split(',') : [];
  const mainImage = images[0] || '/placeholder.png';
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (product.stock <= 0) {
      toast.error('Out of stock');
      return;
    }
    addItem({
      productId: product.id,
      productName: product.name,
      productImage: mainImage,
      price: product.price,
      stock: product.stock,
    });
    toast.success(`${product.name} added to cart`);
  };

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
    >
      <Card
        className="cursor-pointer overflow-hidden py-0 gap-0 group h-full flex flex-col"
        onClick={() => onProductClick(product.id)}
      >
        <div className="relative aspect-square overflow-hidden bg-muted">
          <Image
            src={mainImage}
            alt={product.name}
            unoptimized
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
          {discount > 0 && (
            <Badge className="absolute top-2 left-2 bg-red-500 text-white hover:bg-red-600 border-0">
              -{discount}%
            </Badge>
          )}
          {product.stock <= 0 && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
              <span className="text-white font-semibold text-lg">Out of Stock</span>
            </div>
          )}
          <button
            onClick={(e) => {
              e.stopPropagation();
            }}
            className="absolute top-2 right-2 p-1.5 rounded-full bg-white/80 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white"
          >
            <Heart className="size-4 text-muted-foreground" />
          </button>
        </div>
        <CardContent className="p-4 flex flex-col flex-1">
          {product.category && (
            <p className="text-xs text-primary font-medium mb-1">{product.category.name}</p>
          )}
          <h3 className="font-semibold text-sm line-clamp-2 mb-2 flex-1">{product.name}</h3>
          <StarRating rating={product.rating} reviewCount={product.reviewCount} size="sm" />
          <div className="flex items-center gap-2 mt-2">
            <span className="text-lg font-bold">${product.price.toFixed(2)}</span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="text-sm text-muted-foreground line-through">
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>
          <Button
            onClick={handleAddToCart}
            size="sm"
            className="w-full mt-3 bg-primary hover:bg-primary/90 text-primary-foreground"
            disabled={product.stock <= 0}
          >
            <ShoppingCart className="size-4 mr-1" />
            {product.stock <= 0 ? 'Out of Stock' : 'Add to Cart'}
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  );
}
