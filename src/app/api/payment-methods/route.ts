import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { paymentMethods } from '@/db/schema';
import { eq, and } from 'drizzle-orm';
import { v4 as uuidv4 } from 'uuid';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');
    const type = searchParams.get('type');

    if (!userId) {
      return NextResponse.json(
        { success: false, error: 'User ID required' },
        { status: 400 }
      );
    }

    let query = db.select()
      .from(paymentMethods)
      .where(eq(paymentMethods.userId, userId));

    if (type) {
      // @ts-ignore - Drizzle type issue
      query = db.select()
        .from(paymentMethods)
        .where(and(
          eq(paymentMethods.userId, userId),
          eq(paymentMethods.type, type)
        ));
    }

    const methods = await query;

    return NextResponse.json({
      success: true,
      data: methods,
      count: methods.length
    });
  } catch (error) {
    console.error('Error fetching payment methods:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch payment methods' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      userId,
      type,
      last4,
      brand,
      bankName,
      accountType,
      expiry,
      isDefault = false,
      provider = 'stripe',
      metadata = {}
    } = body;

    if (!userId || !type) {
      return NextResponse.json(
        { success: false, error: 'User ID and type required' },
        { status: 400 }
      );
    }

    // If setting as default, unset other defaults
    if (isDefault) {
      await db.update(paymentMethods)
        .set({ isDefault: false })
        .where(eq(paymentMethods.userId, userId));
    }

    const paymentMethodId = uuidv4();
    const newMethod = await db.insert(paymentMethods).values({
      id: paymentMethodId,
      userId,
      type,
      provider,
      last4: last4 || null,
      brand: brand || null,
      bankName: bankName || null,
      accountType: accountType || null,
      expiry: expiry || null,
      isDefault,
      isVerified: false, // Requires verification
      metadata
    }).returning();

    return NextResponse.json({
      success: true,
      data: newMethod[0],
      message: 'Payment method added successfully'
    }, { status: 201 });
  } catch (error) {
    console.error('Error adding payment method:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to add payment method' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    const userId = searchParams.get('userId');

    if (!id || !userId) {
      return NextResponse.json(
        { success: false, error: 'Payment method ID and User ID required' },
        { status: 400 }
      );
    }

    // Verify ownership
    const methods = await db.select()
      .from(paymentMethods)
      .where(and(
        eq(paymentMethods.id, id),
        eq(paymentMethods.userId, userId)
      ));

    if (methods.length === 0) {
      return NextResponse.json(
        { success: false, error: 'Payment method not found' },
        { status: 404 }
      );
    }

    await db.delete(paymentMethods).where(eq(paymentMethods.id, id));

    return NextResponse.json({
      success: true,
      message: 'Payment method removed successfully'
    });
  } catch (error) {
    console.error('Error deleting payment method:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to delete payment method' },
      { status: 500 }
    );
  }
}
