'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { CheckCircle2, ShoppingBag, ArrowRight, Package } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { Order, ViewPage } from '@/lib/types';

interface OrderSuccessViewProps {
  orderId: string;
  onNavigate: (view: ViewPage) => void;
}

export function OrderSuccessView({ orderId, onNavigate }: OrderSuccessViewProps) {
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchOrder() {
      try {
        const res = await fetch(`/api/orders/${orderId}`);
        const data = await res.json();
        setOrder(data.order || null);
      } catch (error) {
        console.error('Error fetching order:', error);
      } finally {
        setLoading(false);
      }
    }
    if (orderId) {
      fetchOrder();
    }
  }, [orderId]);

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'confirmed':
        return 'bg-green-100 text-green-700 border-0';
      default:
        return 'bg-gray-100 text-gray-700 border-0';
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      {/* Success Animation */}
      <motion.div
        className="text-center mb-8"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 15, duration: 0.6 }}
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
        >
          <CheckCircle2 className="size-20 text-green-500 mx-auto mb-4" />
        </motion.div>
        <motion.h1
          className="text-3xl font-bold mb-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          Order Confirmed!
        </motion.h1>
        <motion.p
          className="text-muted-foreground"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          Thank you for your purchase. Your order has been placed successfully.
        </motion.p>
      </motion.div>

      {loading ? (
        <Card>
          <CardContent className="p-6 space-y-4">
            <div className="animate-pulse space-y-3">
              <div className="h-5 bg-muted rounded w-1/2" />
              <div className="h-4 bg-muted rounded w-1/3" />
              <div className="h-4 bg-muted rounded w-2/3" />
            </div>
          </CardContent>
        </Card>
      ) : order ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-base flex items-center gap-2">
                  <Package className="size-4 text-primary" />
                  Order #{order.id.slice(-8).toUpperCase()}
                </CardTitle>
                <Badge className={getStatusColor(order.status)}>
                  {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground">
                Placed on{' '}
                {new Date(order.createdAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Items */}
              <div className="space-y-3">
                {order.items.map((item) => (
                  <div key={item.id} className="flex items-center gap-3">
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
                      <p className="text-sm font-medium line-clamp-1">{item.productName}</p>
                      <p className="text-xs text-muted-foreground">
                        Qty: {item.quantity} &times; ${item.price.toFixed(2)}
                      </p>
                    </div>
                    <span className="text-sm font-medium">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              <Separator />

              {/* Totals */}
              <div className="space-y-1 text-sm">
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
                <Separator />
                <div className="flex justify-between text-lg font-bold pt-1">
                  <span>Total</span>
                  <span>${order.total.toFixed(2)}</span>
                </div>
              </div>

              <Separator />

              {/* Shipping Info */}
              <div className="p-3 bg-muted/50 rounded-lg space-y-1">
                <p className="text-xs font-medium text-muted-foreground">Shipping Address</p>
                <p className="text-sm">
                  {order.firstName} {order.lastName}
                </p>
                <p className="text-sm text-muted-foreground">
                  {order.address}, {order.city}, {order.state} {order.zipCode}
                </p>
                <p className="text-sm text-muted-foreground">{order.email}</p>
              </div>

              {/* Payment Info */}
              {order.paymentLast4 && (
                <div className="p-3 bg-muted/50 rounded-lg space-y-1">
                  <p className="text-xs font-medium text-muted-foreground">Payment Method</p>
                  <p className="text-sm">Card ending in ****{order.paymentLast4}</p>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      ) : (
        <Card>
          <CardContent className="p-6 text-center">
            <p className="text-muted-foreground">Could not load order details.</p>
          </CardContent>
        </Card>
      )}

      {/* Actions */}
      <motion.div
        className="flex flex-col sm:flex-row gap-3 mt-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
      >
        <Button
          onClick={() => onNavigate('shop')}
          className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
        >
          <ShoppingBag className="size-4 mr-2" />
          Continue Shopping
        </Button>
        <Button
          variant="outline"
          onClick={() => onNavigate('orders')}
          className="flex-1"
        >
          View My Orders
          <ArrowRight className="size-4 ml-2" />
        </Button>
      </motion.div>
    </div>
  );
}
