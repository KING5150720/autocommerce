import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { products, vendors, categories } from '@/db/schema';
import { eq, desc, and, gte } from 'drizzle-orm';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');
    const vendorId = searchParams.get('vendorId');
    const trending = searchParams.get('trending');
    const featured = searchParams.get('featured');
    const limit = parseInt(searchParams.get('limit') || '20');
    const minPrice = searchParams.get('minPrice');
    const maxPrice = searchParams.get('maxPrice');

    let conditions = [eq(products.status, 'active')];

    if (category) {
      conditions.push(eq(products.categoryId, category));
    }

    if (vendorId) {
      conditions.push(eq(products.vendorId, vendorId));
    }

    if (trending === 'true') {
      conditions.push(eq(products.trending, true));
    }

    if (featured === 'true') {
      conditions.push(eq(products.featured, true));
    }

    if (minPrice) {
      // @ts-ignore - Drizzle type issue
      conditions.push(gte(products.price, minPrice));
    }

    const productList = await db.select().from(products)
      .where(and(...conditions))
      .orderBy(desc(products.salesCount))
      .limit(limit);

    return NextResponse.json({
      success: true,
      data: productList,
      count: productList.length
    });
  } catch (error) {
    console.error('Error fetching products:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch products' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      vendorId,
      categoryId,
      name,
      description,
      price,
      originalPrice,
      cost,
      stock,
      sku,
      images,
      attributes,
      distributorId,
      distributorProductId,
      autoPricing = true
    } = body;

    // Validate required fields
    if (!vendorId || !name || !price) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Generate slug from name
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

    // Check if slug already exists
    const existing = await db.select({ id: products.id }).from(products).where(eq(products.slug, slug));
    const finalSlug = existing.length > 0 ? `${slug}-${Date.now()}` : slug;

    const newProduct = await db.insert(products).values({
      vendorId,
      categoryId: categoryId || null,
      name,
      slug: finalSlug,
      description: description || '',
      price,
      originalPrice: originalPrice || null,
      cost: cost || null,
      stock: stock || 0,
      sku: sku || null,
      images: images || [],
      attributes: attributes || {},
      status: 'active',
      featured: false,
      trending: false,
      distributorId: distributorId || null,
      distributorProductId: distributorProductId || null,
      autoPricing
    }).returning();

    return NextResponse.json({
      success: true,
      data: newProduct[0],
      message: 'Product created successfully'
    }, { status: 201 });
  } catch (error) {
    console.error('Error creating product:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create product' },
      { status: 500 }
    );
  }
}
