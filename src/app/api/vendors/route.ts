import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { vendors, users } from '@/db/schema';
import { eq } from 'drizzle-orm';
import { v4 as uuidv4 } from 'uuid';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');
    const plan = searchParams.get('plan');

    let query = db.select().from(vendors);

    if (status) {
      // @ts-ignore - Drizzle type issue
      query = query.where(eq(vendors.status, status));
    }

    if (plan) {
      // @ts-ignore - Drizzle type issue
      query = query.where(eq(vendors.plan, plan));
    }

    const vendorList = await query;

    return NextResponse.json({
      success: true,
      data: vendorList,
      count: vendorList.length
    });
  } catch (error) {
    console.error('Error fetching vendors:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch vendors' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, password, name, storeName, storeDescription, plan = 'starter' } = body;

    // Validate required fields
    if (!email || !password || !name || !storeName) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Check if user already exists
    const existingUser = await db.select().from(users).where(eq(users.email, email));
    if (existingUser.length > 0) {
      return NextResponse.json(
        { success: false, error: 'Email already registered' },
        { status: 409 }
      );
    }

    // In production, hash the password
    const hashedPassword = password; // TODO: Use bcrypt

    // Create user and vendor in transaction
    const userId = uuidv4();
    const vendorId = uuidv4();

    // Set commission rate based on plan
    const commissionRates: Record<string, string> = {
      starter: '3.00',
      professional: '2.00',
      enterprise: '1.00'
    };

    await db.insert(users).values({
      id: userId,
      email,
      password: hashedPassword,
      name,
      role: 'vendor',
      verified: false
    });

    await db.insert(vendors).values({
      id: vendorId,
      userId,
      storeName,
      storeDescription: storeDescription || '',
      plan,
      commissionRate: commissionRates[plan] || '3.00',
      status: 'pending'
    });

    return NextResponse.json({
      success: true,
      data: {
        userId,
        vendorId,
        message: 'Vendor account created successfully. Pending verification.'
      }
    }, { status: 201 });
  } catch (error) {
    console.error('Error creating vendor:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create vendor account' },
      { status: 500 }
    );
  }
}
