import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { wallets, walletTransactions, paymentMethods } from '@/db/schema';
import { eq, and, desc } from 'drizzle-orm';
import { v4 as uuidv4 } from 'uuid';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');

    if (!userId) {
      return NextResponse.json(
        { success: false, error: 'User ID required' },
        { status: 400 }
      );
    }

    // Get wallet
    const walletList = await db.select().from(wallets).where(eq(wallets.userId, userId));
    const wallet = walletList[0];

    // Get payment methods
    const methods = await db.select()
      .from(paymentMethods)
      .where(eq(paymentMethods.userId, userId))
      .orderBy(desc(paymentMethods.createdAt));

    // Get recent transactions
    const transactions = await db.select()
      .from(walletTransactions)
      .where(eq(walletTransactions.walletId, wallet?.id || ''))
      .orderBy(desc(walletTransactions.createdAt))
      .limit(50);

    return NextResponse.json({
      success: true,
      data: {
        wallet: wallet || {
          balance: '0.00',
          pendingBalance: '0.00',
          totalEarned: '0.00',
          totalWithdrawn: '0.00',
          currency: 'USD',
          autoPayoutEnabled: true,
          payoutFrequency: 'weekly',
          minimumPayout: '100.00'
        },
        paymentMethods: methods,
        transactions
      }
    });
  } catch (error) {
    console.error('Error fetching wallet:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch wallet data' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userId, action, ...data } = body;

    if (!userId) {
      return NextResponse.json(
        { success: false, error: 'User ID required' },
        { status: 400 }
      );
    }

    // Get or create wallet
    let walletList = await db.select().from(wallets).where(eq(wallets.userId, userId));
    let wallet = walletList[0];

    if (!wallet) {
      const walletId = uuidv4();
      const [newWallet] = await db.insert(wallets).values({
        id: walletId,
        userId,
        balance: '0.00',
        pendingBalance: '0.00',
        totalEarned: '0.00',
        totalWithdrawn: '0.00',
        autoPayoutEnabled: true,
        payoutFrequency: 'weekly',
        minimumPayout: '100.00'
      }).returning();
      wallet = newWallet;
    }

    switch (action) {
      case 'add_funds':
        return await addFunds(wallet, data);
      case 'withdraw':
        return await withdraw(wallet, data);
      case 'update_settings':
        return await updateSettings(wallet, data);
      default:
        return NextResponse.json(
          { success: false, error: 'Invalid action' },
          { status: 400 }
        );
    }
  } catch (error) {
    console.error('Error processing wallet action:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to process wallet action' },
      { status: 500 }
    );
  }
}

async function addFunds(wallet: any, data: any) {
  const { amount, description, reference, category } = data;
  
  if (!amount || amount <= 0) {
    return NextResponse.json(
      { success: false, error: 'Invalid amount' },
      { status: 400 }
    );
  }

  const amountStr = parseFloat(amount).toFixed(2);
  const balanceBefore = parseFloat(wallet.balance);
  const balanceAfter = balanceBefore + parseFloat(amountStr);

  // Update wallet balance
  const [updatedWallet] = await db.update(wallets)
    .set({
      balance: balanceAfter.toFixed(2),
      totalEarned: (parseFloat(wallet.totalEarned) + parseFloat(amountStr)).toFixed(2),
      updatedAt: new Date()
    })
    .where(eq(wallets.id, wallet.id))
    .returning();

  // Create transaction record
  await db.insert(walletTransactions).values({
    id: uuidv4(),
    walletId: wallet.id,
    type: 'earning',
    category: category || 'other',
    amount: amountStr,
    balanceBefore: balanceBefore.toFixed(2),
    balanceAfter: balanceAfter.toFixed(2),
    description: description || 'Funds added',
    reference: reference || null,
    status: 'completed',
    processedAt: new Date()
  });

  return NextResponse.json({
    success: true,
    data: {
      wallet: updatedWallet,
      message: 'Funds added successfully'
    }
  });
}

async function withdraw(wallet: any, data: any) {
  const { amount, paymentMethodId, description } = data;

  if (!amount || amount <= 0) {
    return NextResponse.json(
      { success: false, error: 'Invalid amount' },
      { status: 400 }
    );
  }

  const amountStr = parseFloat(amount).toFixed(2);
  const balanceBefore = parseFloat(wallet.balance);

  if (balanceBefore < parseFloat(amountStr)) {
    return NextResponse.json(
      { success: false, error: 'Insufficient balance' },
      { status: 400 }
    );
  }

  const balanceAfter = balanceBefore - parseFloat(amountStr);

  // Update wallet balance
  const [updatedWallet] = await db.update(wallets)
    .set({
      balance: balanceAfter.toFixed(2),
      totalWithdrawn: (parseFloat(wallet.totalWithdrawn) + parseFloat(amountStr)).toFixed(2),
      updatedAt: new Date()
    })
    .where(eq(wallets.id, wallet.id))
    .returning();

  // Create transaction record
  await db.insert(walletTransactions).values({
    id: uuidv4(),
    walletId: wallet.id,
    type: 'withdrawal',
    category: 'payout',
    amount: `-${amountStr}`,
    balanceBefore: balanceBefore.toFixed(2),
    balanceAfter: balanceAfter.toFixed(2),
    description: description || 'Withdrawal',
    reference: paymentMethodId || null,
    status: 'processing',
    processedAt: new Date()
  });

  // In production: Trigger actual payout via Stripe/PayPal
  // TODO: Integrate with payment processor

  return NextResponse.json({
    success: true,
    data: {
      wallet: updatedWallet,
      message: 'Withdrawal initiated. Funds will arrive in 1-2 business days.',
      estimatedArrival: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000)
    }
  });
}

async function updateSettings(wallet: any, data: any) {
  const { autoPayoutEnabled, payoutFrequency, minimumPayout } = data;

  const [updatedWallet] = await db.update(wallets)
    .set({
      autoPayoutEnabled: autoPayoutEnabled !== undefined ? autoPayoutEnabled : wallet.autoPayoutEnabled,
      payoutFrequency: payoutFrequency || wallet.payoutFrequency,
      minimumPayout: minimumPayout || wallet.minimumPayout,
      updatedAt: new Date()
    })
    .where(eq(wallets.id, wallet.id))
    .returning();

  return NextResponse.json({
    success: true,
    data: {
      wallet: updatedWallet,
      message: 'Settings updated successfully'
    }
  });
}
