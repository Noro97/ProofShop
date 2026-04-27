import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const email = searchParams.get('email');

    if (!email) {
      return NextResponse.json({ error: 'Email is required' }, { status: 400 });
    }

    const orders = await db.order.findMany({
      where: { email },
      include: { items: true },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({ orders });
  } catch (error) {
    console.error('Error fetching orders:', error);
    return NextResponse.json({ error: 'Failed to fetch orders' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, firstName, lastName, address, city, state, zipCode, country, phone, items, subtotal, tax, shipping, total, paymentMethod, paymentLast4 } = body;

    if (!email || !firstName || !lastName || !address || !city || !state || !zipCode || !country || !items || items.length === 0) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const order = await db.$transaction(async (tx) => {
      const productIds = items.map((it: { productId: string }) => it.productId);
      const products = await tx.product.findMany({ where: { id: { in: productIds } } });

      for (const item of items) {
        const product = products.find((p) => p.id === item.productId);
        if (!product) {
          throw Object.assign(new Error(`Product not found: ${item.productId}`), { httpStatus: 400 });
        }
        if (product.stock < item.quantity) {
          throw Object.assign(new Error(`Insufficient stock for: ${product.name}`), { httpStatus: 400 });
        }
      }

      const created = await tx.order.create({
        data: {
          email,
          firstName,
          lastName,
          address,
          city,
          state,
          zipCode,
          country,
          phone,
          subtotal: parseFloat(subtotal),
          tax: parseFloat(tax),
          shipping: parseFloat(shipping),
          total: parseFloat(total),
          paymentMethod: paymentMethod || 'card',
          paymentLast4: paymentLast4 || '4242',
          status: 'confirmed',
          items: {
            create: items.map((item: { productId: string; productName: string; productImage: string; quantity: number; price: number | string }) => ({
              productId: item.productId,
              productName: item.productName,
              productImage: item.productImage,
              quantity: item.quantity,
              price: parseFloat(String(item.price)),
            })),
          },
        },
        include: { items: true },
      });

      for (const item of items) {
        await tx.product.update({
          where: { id: item.productId },
          data: { stock: { decrement: item.quantity } },
        });
      }

      return created;
    });

    return NextResponse.json({ order }, { status: 201 });
  } catch (error) {
    console.error('Error creating order:', error);
    const httpStatus = (error as Error & { httpStatus?: number }).httpStatus;
    if (typeof httpStatus === 'number' && error instanceof Error) {
      return NextResponse.json({ error: error.message }, { status: httpStatus });
    }
    return NextResponse.json({ error: 'Failed to create order' }, { status: 500 });
  }
}
