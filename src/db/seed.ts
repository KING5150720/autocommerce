import { db } from '@/db';
import { users, vendors, categories, products, distributors } from '@/db/schema';
import { v4 as uuidv4 } from 'uuid';

export async function seed() {
  console.log('🌱 Seeding database...');

  // Create admin user
  const adminId = uuidv4();
  await db.insert(users).values({
    id: adminId,
    email: 'admin@autocommerce.network',
    password: 'admin123', // In production, hash this
    name: 'System Admin',
    role: 'admin',
    verified: true
  }).onConflictDoNothing();

  // Create sample vendors
  const vendor1Id = uuidv4();
  const vendor2Id = uuidv4();
  const vendor3Id = uuidv4();

  await db.insert(users).values([
    {
      id: vendor1Id,
      email: 'techsupply@example.com',
      password: 'vendor123',
      name: 'Tech Supply Co',
      role: 'vendor',
      verified: true
    },
    {
      id: vendor2Id,
      email: 'fashionhub@example.com',
      password: 'vendor123',
      name: 'Fashion Hub',
      role: 'vendor',
      verified: true
    },
    {
      id: vendor3Id,
      email: 'homegoods@example.com',
      password: 'vendor123',
      name: 'Home Goods Plus',
      role: 'vendor',
      verified: true
    }
  ]).onConflictDoNothing();

  await db.insert(vendors).values([
    {
      id: uuidv4(),
      userId: vendor1Id,
      storeName: 'Tech Supply Co',
      storeDescription: 'Premium electronics and gadgets',
      plan: 'professional',
      commissionRate: '2.00',
      status: 'active',
      totalSales: '45230.00',
      totalOrders: 342,
      rating: '4.8'
    },
    {
      id: uuidv4(),
      userId: vendor2Id,
      storeName: 'Fashion Hub',
      storeDescription: 'Trendy fashion and accessories',
      plan: 'professional',
      commissionRate: '2.00',
      status: 'active',
      totalSales: '32150.00',
      totalOrders: 287,
      rating: '4.7'
    },
    {
      id: uuidv4(),
      userId: vendor3Id,
      storeName: 'Home Goods Plus',
      storeDescription: 'Quality home and garden products',
      plan: 'starter',
      commissionRate: '3.00',
      status: 'active',
      totalSales: '18920.00',
      totalOrders: 156,
      rating: '4.6'
    }
  ]).onConflictDoNothing();

  // Create categories
  const catElectronics = uuidv4();
  const catFashion = uuidv4();
  const catHome = uuidv4();
  const catSports = uuidv4();
  const catBeauty = uuidv4();
  const catMotorized = uuidv4();
  const catEngineKits = uuidv4();
  const catPerformance = uuidv4();
  const catCarburetors = uuidv4();
  const catExhaust = uuidv4();

  await db.insert(categories).values([
    { id: catElectronics, name: 'Electronics', slug: 'electronics', description: 'Electronic devices and accessories' },
    { id: catFashion, name: 'Fashion', slug: 'fashion', description: 'Clothing and accessories' },
    { id: catHome, name: 'Home & Garden', slug: 'home-garden', description: 'Home improvement and garden supplies' },
    { id: catSports, name: 'Sports', slug: 'sports', description: 'Sports equipment and apparel' },
    { id: catBeauty, name: 'Beauty', slug: 'beauty', description: 'Beauty and personal care products' },
    { id: catMotorized, name: 'Motorized Bicycles', slug: 'motorized-bicycles', description: 'Engine kits, performance parts, and accessories' },
    { id: catEngineKits, name: 'Engine Kits', slug: 'engine-kits', description: '2-stroke and 4-stroke engine kits', parentId: catMotorized },
    { id: catPerformance, name: 'Performance Parts', slug: 'performance-parts', description: 'Cylinders, pistons, clutches', parentId: catMotorized },
    { id: catCarburetors, name: 'Carburetors', slug: 'carburetors', description: 'Fuel system components', parentId: catMotorized },
    { id: catExhaust, name: 'Exhaust Systems', slug: 'exhaust-systems', description: 'Expansion chambers and pipes', parentId: catMotorized }
  ]).onConflictDoNothing();

  // Create sample products
  const vendor = await db.select().from(vendors).limit(1);
  if (vendor.length > 0) {
    await db.insert(products).values([
      {
        id: uuidv4(),
        vendorId: vendor[0].id,
        categoryId: catElectronics,
        name: 'Wireless Earbuds Pro',
        slug: 'wireless-earbuds-pro',
        description: 'Premium wireless earbuds with active noise cancellation',
        price: '79.99',
        originalPrice: '149.99',
        cost: '35.00',
        stock: 150,
        status: 'active',
        featured: true,
        trending: true,
        rating: '4.8',
        reviewCount: 2847,
        salesCount: 5234,
        images: ['https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400'],
        autoPricing: true
      },
      {
        id: uuidv4(),
        vendorId: vendor[0].id,
        categoryId: catElectronics,
        name: 'Smart Watch Ultra',
        slug: 'smart-watch-ultra',
        description: 'Advanced smartwatch with health monitoring',
        price: '199.99',
        originalPrice: '349.99',
        cost: '85.00',
        stock: 75,
        status: 'active',
        featured: true,
        trending: true,
        rating: '4.7',
        reviewCount: 1923,
        salesCount: 3421,
        images: ['https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=400'],
        autoPricing: true
      },
      {
        id: uuidv4(),
        vendorId: vendor[0].id,
        categoryId: catFashion,
        name: 'Premium Leather Bag',
        slug: 'premium-leather-bag',
        description: 'Handcrafted leather bag for professionals',
        price: '89.99',
        originalPrice: '179.99',
        cost: '40.00',
        stock: 50,
        status: 'active',
        featured: false,
        trending: false,
        rating: '4.9',
        reviewCount: 856,
        salesCount: 1234,
        images: ['https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400'],
        autoPricing: true
      }
    ]).onConflictDoNothing();
  }

  // Create motorized bicycle sample products
  if (vendor.length > 0) {
    await db.insert(products).values([
      {
        id: uuidv4(),
        vendorId: vendor[0].id,
        categoryId: catEngineKits,
        name: '80cc 2-Stroke Engine Kit - Complete',
        slug: '80cc-2-stroke-engine-kit-complete',
        description: 'Complete 80cc 2-stroke engine kit for motorized bicycles. Includes engine, carburetor, exhaust, CDI, and all mounting hardware.',
        price: '189.99',
        originalPrice: '299.99',
        cost: '95.00',
        stock: 50,
        status: 'active',
        featured: true,
        trending: true,
        rating: '4.7',
        reviewCount: 1847,
        salesCount: 3234,
        images: ['https://images.unsplash.com/photo-1558981806-ec527fa84f3d?w=400'],
        autoPricing: true,
        attributes: { engineType: '2-Stroke', displacement: '80cc', cooling: 'Air Cooled' }
      },
      {
        id: uuidv4(),
        vendorId: vendor[0].id,
        categoryId: catEngineKits,
        name: '100cc 2-Stroke Big Bore Engine Kit',
        slug: '100cc-2-stroke-big-bore-engine-kit',
        description: 'High-performance 100cc big bore 2-stroke engine kit. More power and torque for serious riders.',
        price: '249.99',
        originalPrice: '399.99',
        cost: '125.00',
        stock: 30,
        status: 'active',
        featured: true,
        trending: true,
        rating: '4.8',
        reviewCount: 923,
        salesCount: 1876,
        images: ['https://images.unsplash.com/photo-1558981806-ec527fa84f3d?w=400'],
        autoPricing: true,
        attributes: { engineType: '2-Stroke', displacement: '100cc', cooling: 'Air Cooled' }
      },
      {
        id: uuidv4(),
        vendorId: vendor[0].id,
        categoryId: catPerformance,
        name: 'Performance Cylinder Kit - 66cc',
        slug: 'performance-cylinder-kit-66cc',
        description: 'High-compression aluminum alloy cylinder kit for increased power and performance.',
        price: '79.99',
        originalPrice: '129.99',
        cost: '35.00',
        stock: 75,
        status: 'active',
        featured: false,
        trending: true,
        rating: '4.6',
        reviewCount: 456,
        salesCount: 892,
        images: ['https://images.unsplash.com/photo-1558981806-ec527fa84f3d?w=400'],
        autoPricing: true,
        attributes: { displacement: '66cc', material: 'Alloy', compression: 'High' }
      },
      {
        id: uuidv4(),
        vendorId: vendor[0].id,
        categoryId: catPerformance,
        name: 'Racing Clutch Assembly - Heavy Duty',
        slug: 'racing-clutch-assembly-heavy-duty',
        description: 'Heavy-duty racing clutch with steel plates and performance spring for reliable power transfer.',
        price: '45.99',
        originalPrice: '69.99',
        cost: '20.00',
        stock: 100,
        status: 'active',
        featured: false,
        trending: false,
        rating: '4.5',
        reviewCount: 328,
        salesCount: 654,
        images: ['https://images.unsplash.com/photo-1558981806-ec527fa84f3d?w=400'],
        autoPricing: true,
        attributes: { type: 'Racing', material: 'Steel', plates: 'Heavy Duty' }
      },
      {
        id: uuidv4(),
        vendorId: vendor[0].id,
        categoryId: catCarburetors,
        name: 'Performance Carburetor 16mm',
        slug: 'performance-carburetor-16mm',
        description: 'Adjustable 16mm carburetor for optimal fuel-air mixture and improved throttle response.',
        price: '34.99',
        originalPrice: '54.99',
        cost: '12.00',
        stock: 120,
        status: 'active',
        featured: false,
        trending: false,
        rating: '4.4',
        reviewCount: 567,
        salesCount: 1123,
        images: ['https://images.unsplash.com/photo-1558981806-ec527fa84f3d?w=400'],
        autoPricing: true,
        attributes: { size: '16mm', type: 'Adjustable', material: 'Aluminum' }
      }
    ]).onConflictDoNothing();
  }

  // Create distributors
  const distributors_list = [
    { name: 'Amazon Distribution', categories: ['Electronics', 'Home & Garden', 'Fashion', 'Sports', 'Beauty'] },
    { name: 'Alibaba Wholesale', categories: ['Electronics', 'Fashion', 'Home & Garden', 'Sports', 'Motorized Bicycles'] },
    { name: 'Walmart Marketplace', categories: ['Electronics', 'Home & Garden', 'Fashion', 'Beauty'] },
    { name: 'Target Plus', categories: ['Home & Garden', 'Electronics', 'Fashion', 'Sports'] },
    { name: 'eBay Wholesale', categories: ['Electronics', 'Fashion', 'Sports', 'Beauty', 'Motorized Bicycles'] },
    { name: 'Shopify Exchange', categories: ['Fashion', 'Beauty', 'Home & Garden'] },
    { name: 'GoMax Direct', categories: ['Motorized Bicycles', 'Engine Kits', 'Performance Parts'] },
    { name: 'BikeBerry Wholesale', categories: ['Motorized Bicycles', 'Engine Kits', 'Accessories'] },
    { name: 'California Motorized Bicycle', categories: ['Motorized Bicycles', 'Engines', 'Frames'] },
    { name: 'Industrial Motors', categories: ['Motorized Bicycles', 'Commercial Grade', 'Parts'] }
  ];

  for (const dist of distributors_list) {
    await db.insert(distributors).values({
      id: uuidv4(),
      name: dist.name,
      commissionRate: '0.00',
      categories: dist.categories,
      status: 'active',
      syncEnabled: true
    }).onConflictDoNothing();
  }

  console.log('✅ Database seeded successfully!');
  console.log('📦 Created:');
  console.log('   - 1 admin user');
  console.log('   - 3 sample vendors');
  console.log('   - 10+ product categories (including Motorized Bicycles)');
  console.log('   - 8 sample products (including 5 motorized bike parts)');
  console.log('   - 10 distributors (including GoMax, BikeBerry, California Motorized)');
}

// Run seed if executed directly
if (require.main === module) {
  seed().catch(console.error);
}
