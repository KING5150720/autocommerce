import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { distributors, products } from '@/db/schema';
import { eq } from 'drizzle-orm';
import { v4 as uuidv4 } from 'uuid';

// Major distributors for sourcing
const MAJOR_DISTRIBUTORS = [
  { name: 'Amazon Distribution', categories: ['Electronics', 'Home & Garden', 'Fashion', 'Sports', 'Beauty'] },
  { name: 'Alibaba Wholesale', categories: ['Electronics', 'Fashion', 'Home & Garden', 'Sports'] },
  { name: 'Walmart Marketplace', categories: ['Electronics', 'Home & Garden', 'Fashion', 'Beauty'] },
  { name: 'Target Plus', categories: ['Home & Garden', 'Electronics', 'Fashion', 'Sports'] },
  { name: 'eBay Wholesale', categories: ['Electronics', 'Fashion', 'Sports', 'Beauty'] },
  { name: 'Shopify Exchange', categories: ['Fashion', 'Beauty', 'Home & Garden'] }
];

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');

    let query = db.select().from(distributors);

    if (status) {
      // @ts-ignore - Drizzle type issue
      query = query.where(eq(distributors.status, status));
    }

    const distributorList = await query;

    // If no distributors exist, seed with major ones
    if (distributorList.length === 0) {
      const seededDistributors = [];
      for (const dist of MAJOR_DISTRIBUTORS) {
        const newDist = await db.insert(distributors).values({
          id: uuidv4(),
          name: dist.name,
          commissionRate: '0.00',
          categories: dist.categories,
          status: 'active',
          syncEnabled: true
        }).returning();
        seededDistributors.push(newDist[0]);
      }
      return NextResponse.json({
        success: true,
        data: seededDistributors,
        seeded: true,
        message: 'Distributors initialized'
      });
    }

    return NextResponse.json({
      success: true,
      data: distributorList,
      count: distributorList.length
    });
  } catch (error) {
    console.error('Error fetching distributors:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch distributors' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      name,
      apiEndpoint,
      apiKey,
      commissionRate,
      categories,
      syncEnabled = true
    } = body;

    if (!name) {
      return NextResponse.json(
        { success: false, error: 'Distributor name required' },
        { status: 400 }
      );
    }

    const newDistributor = await db.insert(distributors).values({
      id: uuidv4(),
      name,
      apiEndpoint: apiEndpoint || null,
      apiKey: apiKey || null,
      commissionRate: commissionRate || '0.00',
      categories: categories || [],
      status: 'active',
      syncEnabled
    }).returning();

    return NextResponse.json({
      success: true,
      data: newDistributor[0],
      message: 'Distributor added successfully'
    }, { status: 201 });
  } catch (error) {
    console.error('Error creating distributor:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create distributor' },
      { status: 500 }
    );
  }
}
