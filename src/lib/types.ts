export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  image: string;
  _count?: { products: number };
  createdAt: string;
  updatedAt: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  originalPrice: number | null;
  images: string;
  categoryId: string;
  category?: { name: string; slug: string };
  stock: number;
  rating: number;
  reviewCount: number;
  featured: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface OrderItem {
  id: string;
  orderId: string;
  productId: string;
  productName: string;
  productImage: string;
  quantity: number;
  price: number;
}

export interface Order {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  phone: string | null;
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
  status: string;
  paymentMethod: string | null;
  paymentLast4: string | null;
  items: OrderItem[];
  createdAt: string;
  updatedAt: string;
}

export type ViewPage = 'home' | 'shop' | 'product' | 'cart' | 'checkout' | 'orders' | 'order-success';
