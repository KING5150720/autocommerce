import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { orders, orderItems, products, vendors, revenueStreams } from '@/db/schema';
import { eq, and } from 'drizzle-orm';
import { v4 as uuidv4 } from 'uuid';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const customerId = searchParams.get('customerId');
    const status = searchParams.get('status');
    const requiresVerification = searchParams.get('requiresVerification');

    let conditions = [];

    if (customerId) {
      conditions.push(eq(orders.customerId, customerId));
    }

    if (status) {
      conditions.push(eq(orders.status, status));
    }

    if (requiresVerification === 'true') {
      conditions.push(eq(orders.requiresVerification, true));
    }

    const orderList = conditions.length > 0
      ? await db.select().from(orders).where(and(...conditions))
      : await db.select().from(orders);

    return NextResponse.json({
      success: true,
      data: orderList,
      count: orderList.length
    });
  } catch (error) {
    console.error('Error fetching orders:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch orders' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      customerId,
      items, // [{ productId, quantity, price }]
      shippingAddress,
      billingAddress,
      paymentMethod,
      notes
    } = body;

    // Validate required fields
    if (!customerId || !items || items.length === 0 || !shippingAddress) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Calculate totals
    let subtotal = 0;
    const orderItemsData = [];

    for (const item of items) {
      const product = await db.select().from(products).where(eq(products.id, item.productId));
      if (product.length === 0) {
        return NextResponse.json(
          { success: false, error: `Product ${item.productId} not found` },
          { status: 404 }
        );
      }

      const itemTotal = parseFloat(product[0].price) * item.quantity;
      subtotal += itemTotal;

      // Get vendor info for commission
      const vendor = await db.select().from(vendors).where(eq(vendors.id, product[0].vendorId));
      const commissionRate = vendor.length > 0 && vendor[0].commissionRate ? parseFloat(vendor[0].commissionRate) : 3.0;
      const commission = (itemTotal * commissionRate) / 100;

      orderItemsData.push({
        id: uuidv4(),
        productId: item.productId,
        vendorId: product[0].vendorId || '',
        quantity: item.quantity,
        price: product[0].price || '0',
        total: itemTotal.toString(),
        commission: commission.toString(),
        status: 'pending'
      });
    }

    const tax = subtotal * 0.08; // 8% tax
    const shipping = subtotal > 100 ? 0 : 9.99; // Free shipping over $100
    const discount = 0; // Could apply promo codes here
    const total = subtotal + tax + shipping - discount;

    // Generate order number
    const orderNumber = `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 4).toUpperCase()}`;

    // Determine if order requires verification (big orders over $1000)
    const requiresVerification = total > 1000;

    // Create order
    const orderId = uuidv4();
    const newOrder = await db.insert(orders).values({
      id: orderId,
      orderNumber,
      customerId,
      status: requiresVerification ? 'pending_verification' : 'processing',
      subtotal: subtotal.toString(),
      tax: tax.toString(),
      shipping: shipping.toString(),
      discount: discount.toString(),
      total: total.toString(),
      paymentStatus: 'pending',
      paymentMethod: paymentMethod || 'card',
      shippingAddress,
      billingAddress: billingAddress || shippingAddress,
      notes: notes || '',
      requiresVerification,
      automationHandled: true
    }).returning();

    // Create order items
    for (const itemData of orderItemsData) {
      await db.insert(orderItems).values({
        ...itemData,
        orderId
      });

      // Update product stock
      const product = await db.select().from(products).where(eq(products.id, itemData.productId));
      if (product.length > 0) {
        const currentStock = product[0].stock || 0;
        const currentSalesCount = product[0].salesCount || 0;
        const newStock = Math.max(0, currentStock - itemData.quantity);
        await db.update(products)
          .set({ stock: newStock, salesCount: currentSalesCount + itemData.quantity })
          .where(eq(products.id, itemData.productId));
      }
    }

    // Track revenue stream (marketplace fee)
    const totalCommission = orderItemsData.reduce((sum, item) => sum + parseFloat(item.commission), 0);
    await db.insert(revenueStreams).values({
      type: 'marketplace_fee',
      amount: totalCommission.toString(),
      orderId,
      description: `Commission from order ${orderNumber}`
    });

    // TODO: Trigger automation for order processing
    // - Send confirmation email
    // - Notify vendor(s)
    // - Route to distributor if dropshipping
    // - Update inventory

    return NextResponse.json({
      success: true,
      data: {
        order: newOrder[0],
        items: orderItemsData
      },
      message: 'Order created successfully'
    }, { status: 201 });
  } catch (error) {
    console.error('Error creating order:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create order' },
      { status: 500 }
    );
  }
}
