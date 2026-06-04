import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { payoutsEnhanced, wallets, walletTransactions } from '@/db/schema';
import { eq } from 'drizzle-orm';
import { v4 as uuidv4 } from 'uuid';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');
    const walletId = searchParams.get('walletId');
    const status = searchParams.get('status');

    let conditions = [];

    if (userId) {
      // Get user's payouts through wallet
      const userWallets = await db.select({ id: wallets.id }).from(wallets).where(eq(wallets.userId, userId));
      if (userWallets.length > 0) {
        conditions.push(eq(payoutsEnhanced.walletId, userWallets[0].id));
      }
    }

    if (walletId) {
      conditions.push(eq(payoutsEnhanced.walletId, walletId));
    }

    if (status) {
      conditions.push(eq(payoutsEnhanced.status, status));
    }

    const payouts = conditions.length > 0
      ? await db.select().from(payoutsEnhanced).where(conditions[0] as any).orderBy(payoutsEnhanced.createdAt)
      : await db.select().from(payoutsEnhanced).orderBy(payoutsEnhanced.createdAt);

    return NextResponse.json({
      success: true,
      data: payouts,
      count: payouts.length
    });
  } catch (error) {
    console.error('Error fetching payouts:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch payouts' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      walletId,
      userId,
      paymentMethodId,
      amount,
      method = 'bank_transfer',
      destinationLast4,
      bankName
    } = body;

    if (!walletId || !amount || amount <= 0) {
      return NextResponse.json(
        { success: false, error: 'Wallet ID and valid amount required' },
        { status: 400 }
      );
    }

    // Get wallet
    const walletList = await db.select().from(wallets).where(eq(wallets.id, walletId));
    if (walletList.length === 0) {
      return NextResponse.json(
        { success: false, error: 'Wallet not found' },
        { status: 404 }
      );
    }

    const wallet = walletList[0];
    const amountFloat = parseFloat(amount);
    const currentBalance = parseFloat(wallet.balance || '0.00');

    // Check balance
    if (currentBalance < amountFloat) {
      return NextResponse.json(
        { success: false, error: 'Insufficient balance' },
        { status: 400 }
      );
    }

    // Calculate fee (0% for now, can be configured)
    const fee = 0;
    const netAmount = amountFloat - fee;

    // Create payout record
    const payoutId = uuidv4();
    const estimatedArrival = new Date(Date.now() + 2 * 24 * 60 * 60 * 1000); // 2 business days

    const newPayout = await db.insert(payoutsEnhanced).values({
      id: payoutId,
      walletId,
      userId,
      paymentMethodId: paymentMethodId || null,
      amount: amount.toFixed(2),
      fee: fee.toFixed(2),
      netAmount: netAmount.toFixed(2),
      status: 'processing',
      method,
      destinationLast4: destinationLast4 || null,
      bankName: bankName || null,
      estimatedArrival,
      createdAt: new Date()
    }).returning();

    // Update wallet balance
    const newBalance = currentBalance - amountFloat;
    const currentTotalWithdrawn = parseFloat(wallet.totalWithdrawn || '0.00');
    await db.update(wallets)
      .set({
        balance: newBalance.toFixed(2),
        totalWithdrawn: (currentTotalWithdrawn + amountFloat).toFixed(2),
        updatedAt: new Date()
      })
      .where(eq(wallets.id, walletId));

    // Create transaction record
    await db.insert(walletTransactions).values({
      id: uuidv4(),
      walletId,
      type: 'withdrawal',
      category: 'payout',
      amount: `-${amount.toFixed(2)}`,
      balanceBefore: wallet.balance || '0.00',
      balanceAfter: newBalance.toFixed(2),
      description: `Payout to ${bankName || method} ${destinationLast4 ? '****' + destinationLast4 : ''}`,
      reference: payoutId,
      status: 'processing',
      processedAt: new Date()
    });

    // TODO: In production, trigger actual payout via Stripe/PayPal API
    // Example: await stripe.payouts.create({ amount, currency, destination })

    return NextResponse.json({
      success: true,
      data: {
        payout: newPayout[0],
        estimatedArrival,
        message: `Payout of $${amount.toFixed(2)} initiated. Funds will arrive by ${estimatedArrival.toLocaleDateString()}.`
      }
    }, { status: 201 });
  } catch (error) {
    console.error('Error creating payout:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create payout' },
      { status: 500 }
    );
  }
}
