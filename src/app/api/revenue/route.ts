import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { revenueStreams, orders, vendors } from '@/db/schema';
import { sql } from 'drizzle-orm';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const period = searchParams.get('period') || '30'; // days
    const type = searchParams.get('type');

    const daysAgo = new Date();
    daysAgo.setDate(daysAgo.getDate() - parseInt(period));

    // Get total revenue by stream type
    let revenueQuery = db.select({
      type: revenueStreams.type,
      total: sql<string>`SUM(${revenueStreams.amount})`.mapWith(Number),
      count: sql<number>`COUNT(*)`.mapWith(Number)
    })
    .from(revenueStreams)
    .where(sql`${revenueStreams.createdAt} >= ${daysAgo}`)
    .groupBy(revenueStreams.type);

    if (type) {
      revenueQuery = db.select({
        type: revenueStreams.type,
        total: sql<string>`SUM(${revenueStreams.amount})`.mapWith(Number),
        count: sql<number>`COUNT(*)`.mapWith(Number)
      })
      .from(revenueStreams)
      .where(sql`${revenueStreams.createdAt} >= ${daysAgo} AND ${revenueStreams.type} = ${type}`)
      .groupBy(revenueStreams.type);
    }

    const revenueByType = await revenueQuery;

    // Get total revenue
    const totalRevenue = await db.select({
      total: sql<string>`SUM(${revenueStreams.amount})`.mapWith(Number)
    })
    .from(revenueStreams)
    .where(sql`${revenueStreams.createdAt} >= ${daysAgo}`);

    // Get order stats
    const orderStats = await db.select({
      total: sql<number>`COUNT(*)`.mapWith(Number),
      revenue: sql<string>`SUM(${orders.total})`.mapWith(Number)
    })
    .from(orders)
    .where(sql`${orders.createdAt} >= ${daysAgo}`);

    // Get vendor stats
    const vendorStats = await db.select({
      total: sql<number>`COUNT(*)`.mapWith(Number),
      active: sql<number>`COUNT(CASE WHEN ${vendors.status} = 'active' THEN 1 END)`.mapWith(Number)
    })
    .from(vendors);

    // Revenue breakdown
    const breakdown = {
      marketplace_fees: revenueByType.find(r => r.type === 'marketplace_fee')?.total || 0,
      dropshipping: revenueByType.find(r => r.type === 'dropshipping')?.total || 0,
      affiliate: revenueByType.find(r => r.type === 'affiliate')?.total || 0,
      subscriptions: revenueByType.find(r => r.type === 'subscription')?.total || 0,
      distribution: revenueByType.find(r => r.type === 'distribution')?.total || 0,
      white_label: revenueByType.find(r => r.type === 'white_label')?.total || 0
    };

    return NextResponse.json({
      success: true,
      data: {
        totalRevenue: totalRevenue[0]?.total || 0,
        totalOrders: orderStats[0]?.total || 0,
        orderRevenue: orderStats[0]?.revenue || 0,
        totalVendors: vendorStats[0]?.total || 0,
        activeVendors: vendorStats[0]?.active || 0,
        revenueByType: breakdown,
        period: `${period} days`
      }
    });
  } catch (error) {
    console.error('Error fetching revenue data:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch revenue data' },
      { status: 500 }
    );
  }
}
