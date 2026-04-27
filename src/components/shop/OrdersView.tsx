'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Package, ChevronDown, ChevronUp, Mail } from 'lucide-react';
import { z } from 'zod';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Order, ViewPage } from '@/lib/types';

const emailSchema = z.string().email();

interface OrdersViewProps {
  onNavigate: (view: ViewPage) => void;
}

export function OrdersView({ onNavigate }: OrdersViewProps) {
  const [email, setEmail] = useState('');
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null);

  const trimmedEmail = email.trim();
  const isEmailValid = emailSchema.safeParse(trimmedEmail).success;

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isEmailValid) {
      toast.error('Please enter a valid email address');
      return;
    }

    setLoading(true);
    setSearched(true);
    try {
      const res = await fetch(`/api/orders?email=${encodeURIComponent(trimmedEmail)}`);
      if (!res.ok) {
        throw new Error('Failed to look up orders');
      }
      const data = await res.json();
      setOrders(data.orders || []);
    } catch (error) {
      console.error('Error fetching orders:', error);
      toast.error(error instanceof Error ? error.message : 'Failed to look up orders');
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'confirmed':
        return 'bg-green-100 text-green-700 border-0';
      case 'pending':
        return 'bg-accent/10 text-accent-foreground border-0';
      case 'shipped':
        return 'bg-blue-100 text-blue-700 border-0';
      case 'delivered':
        return 'bg-emerald-100 text-emerald-700 border-0';
      case 'cancelled':
        return 'bg-red-100 text-red-700 border-0';
      default:
        return 'bg-gray-100 text-gray-700 border-0';
    }
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className="container mx-auto px-4 py-6">
      <h1 className="text-2xl font-bold mb-6">My Orders</h1>

      {/* Search */}
      <Card className="mb-8">
        <CardContent className="p-6">
          <p className="text-muted-foreground mb-4">
            Enter your email address to look up your order history.
          </p>
          <form onSubmit={handleSearch} className="flex gap-3">
            <div className="relative flex-1">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
              <Input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="pl-9"
                required
              />
            </div>
            <Button
              type="submit"
              disabled={loading || !isEmailValid}
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              {loading ? (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                >
                  <Search className="size-4" />
                </motion.div>
              ) : (
                <>
                  <Search className="size-4 mr-1" />
                  Search
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Results */}
      {loading && (
        <div className="space-y-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <Card key={i}>
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <Skeleton className="h-5 w-32" />
                  <Skeleton className="h-5 w-20" />
                </div>
                <Skeleton className="h-4 w-48 mb-2" />
                <Skeleton className="h-4 w-24" />
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {!loading && searched && orders.length === 0 && (
        <div className="text-center py-16">
          <Package className="size-16 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">No orders found</h3>
          <p className="text-muted-foreground mb-6">
            No orders were found for this email address.
          </p>
          <Button
            onClick={() => onNavigate('shop')}
            className="bg-primary hover:bg-primary/90 text-primary-foreground"
          >
            Start Shopping
          </Button>
        </div>
      )}

      {!loading && orders.length > 0 && (
        <div className="space-y-4">
          <p className="text-sm text-muted-foreground">
            Found {orders.length} order{orders.length !== 1 ? 's' : ''} for {email}
          </p>

          <AnimatePresence>
            {orders.map((order) => (
              <motion.div
                key={order.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <Card>
                  <CardHeader
                    className="cursor-pointer"
                    onClick={() =>
                      setExpandedOrder(expandedOrder === order.id ? null : order.id)
                    }
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <CardTitle className="text-base">
                          Order #{order.id.slice(-8).toUpperCase()}
                        </CardTitle>
                        <Badge className={getStatusColor(order.status)}>
                          {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="text-lg font-bold">${order.total.toFixed(2)}</span>
                        {expandedOrder === order.id ? (
                          <ChevronUp className="size-5 text-muted-foreground" />
                        ) : (
                          <ChevronDown className="size-5 text-muted-foreground" />
                        )}
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">
                      Placed on {formatDate(order.createdAt)} &bull; {order.items.length} item
                      {order.items.length !== 1 ? 's' : ''}
                    </p>
                  </CardHeader>

                  <AnimatePresence>
                    {expandedOrder === order.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <CardContent>
                          <div className="space-y-3">
                            {order.items.map((item) => (
                              <div
                                key={item.id}
                                className="flex items-center gap-3 py-2 border-b last:border-0"
                              >
                                <div className="relative w-14 h-14 rounded-md overflow-hidden bg-muted shrink-0">
                                  <Image
                                    src={item.productImage}
                                    alt={item.productName}
                                    unoptimized
                                    fill
                                    className="object-cover"
                                  />
                                </div>
                                <div className="flex-1 min-w-0">
                                  <p className="text-sm font-medium line-clamp-1">
                                    {item.productName}
                                  </p>
                                  <p className="text-xs text-muted-foreground">
                                    Qty: {item.quantity} &times; ${item.price.toFixed(2)}
                                  </p>
                                </div>
                                <span className="text-sm font-medium">
                                  ${(item.price * item.quantity).toFixed(2)}
                                </span>
                              </div>
                            ))}

                            <div className="pt-3 space-y-1 text-sm">
                              <div className="flex justify-between">
                                <span className="text-muted-foreground">Subtotal</span>
                                <span>${order.subtotal.toFixed(2)}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-muted-foreground">Tax</span>
                                <span>${order.tax.toFixed(2)}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-muted-foreground">Shipping</span>
                                <span>
                                  {order.shipping === 0 ? (
                                    <span className="text-green-600">FREE</span>
                                  ) : (
                                    `$${order.shipping.toFixed(2)}`
                                  )}
                                </span>
                              </div>
                              <div className="flex justify-between font-bold pt-1">
                                <span>Total</span>
                                <span>${order.total.toFixed(2)}</span>
                              </div>
                            </div>

                            {/* Shipping info */}
                            <div className="mt-3 p-3 bg-muted/50 rounded-lg">
                              <p className="text-xs font-medium text-muted-foreground mb-1">
                                Shipping Address
                              </p>
                              <p className="text-sm">
                                {order.firstName} {order.lastName}
                              </p>
                              <p className="text-sm text-muted-foreground">
                                {order.address}, {order.city}, {order.state} {order.zipCode}
                              </p>
                            </div>
                          </div>
                        </CardContent>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {!searched && !loading && (
        <div className="text-center py-16">
          <Package className="size-16 text-muted-foreground/30 mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">Look up your orders</h3>
          <p className="text-muted-foreground">
            Enter your email above to find your order history.
          </p>
        </div>
      )}
    </div>
  );
}
