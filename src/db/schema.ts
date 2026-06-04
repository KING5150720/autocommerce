import { pgTable, text, integer, decimal, timestamp, boolean, uuid, jsonb, varchar } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

// Users table (vendors, customers, admins)
export const users = pgTable('users', {
  id: uuid('id').primaryKey().defaultRandom(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  password: varchar('password', { length: 255 }).notNull(),
  name: varchar('name', { length: 255 }).notNull(),
  role: varchar('role', { length: 50 }).notNull().default('customer'), // customer, vendor, admin
  avatar: text('avatar'),
  phone: varchar('phone', { length: 50 }),
  verified: boolean('verified').default(false),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull()
});

// Vendor profiles
export const vendors = pgTable('vendors', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').notNull().references(() => users.id),
  storeName: varchar('store_name', { length: 255 }).notNull(),
  storeDescription: text('store_description'),
  plan: varchar('plan', { length: 50 }).notNull().default('starter'), // starter, professional, enterprise
  commissionRate: decimal('commission_rate', { precision: 5, scale: 2 }).default('3.00'),
  totalSales: decimal('total_sales', { precision: 12, scale: 2 }).default('0.00'),
  totalOrders: integer('total_orders').default(0),
  rating: decimal('rating', { precision: 3, scale: 2 }).default('0.00'),
  status: varchar('status', { length: 50 }).default('pending'), // pending, active, suspended
  settings: jsonb('settings').default({}),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull()
});

// Product categories
export const categories = pgTable('categories', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: varchar('name', { length: 255 }).notNull(),
  slug: varchar('slug', { length: 255 }).notNull().unique(),
  description: text('description'),
  parentId: uuid('parent_id').references((): any => categories.id),
  image: text('image'),
  createdAt: timestamp('created_at').defaultNow().notNull()
});

// Products
export const products = pgTable('products', {
  id: uuid('id').primaryKey().defaultRandom(),
  vendorId: uuid('vendor_id').notNull().references(() => vendors.id),
  categoryId: uuid('category_id').references(() => categories.id),
  name: varchar('name', { length: 255 }).notNull(),
  slug: varchar('slug', { length: 255 }).notNull().unique(),
  description: text('description'),
  price: decimal('price', { precision: 10, scale: 2 }).notNull(),
  originalPrice: decimal('original_price', { precision: 10, scale: 2 }),
  cost: decimal('cost', { precision: 10, scale: 2 }), // For profit calculation
  stock: integer('stock').default(0),
  sku: varchar('sku', { length: 100 }),
  images: jsonb('images').default([]),
  attributes: jsonb('attributes').default({}),
  status: varchar('status', { length: 50 }).default('draft'), // draft, active, inactive
  featured: boolean('featured').default(false),
  trending: boolean('trending').default(false),
  rating: decimal('rating', { precision: 3, scale: 2 }).default('0.00'),
  reviewCount: integer('review_count').default(0),
  salesCount: integer('sales_count').default(0),
  distributorId: uuid('distributor_id'), // For dropshipping
  distributorProductId: varchar('distributor_product_id', { length: 255 }),
  autoPricing: boolean('auto_pricing').default(true),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull()
});

// Orders
export const orders = pgTable('orders', {
  id: uuid('id').primaryKey().defaultRandom(),
  orderNumber: varchar('order_number', { length: 50 }).notNull().unique(),
  customerId: uuid('customer_id').notNull().references(() => users.id),
  status: varchar('status', { length: 50 }).notNull().default('pending'), // pending, processing, shipped, delivered, cancelled, refunded
  subtotal: decimal('subtotal', { precision: 10, scale: 2 }).notNull(),
  tax: decimal('tax', { precision: 10, scale: 2 }).default('0.00'),
  shipping: decimal('shipping', { precision: 10, scale: 2 }).default('0.00'),
  discount: decimal('discount', { precision: 10, scale: 2 }).default('0.00'),
  total: decimal('total', { precision: 10, scale: 2 }).notNull(),
  paymentStatus: varchar('payment_status', { length: 50 }).default('pending'), // pending, paid, failed, refunded
  paymentMethod: varchar('payment_method', { length: 50 }),
  shippingAddress: jsonb('shipping_address').notNull(),
  billingAddress: jsonb('billing_address'),
  notes: text('notes'),
  trackingNumber: varchar('tracking_number', { length: 255 }),
  requiresVerification: boolean('requires_verification').default(false), // For big orders
  verified: boolean('verified').default(false),
  verifiedAt: timestamp('verified_at'),
  verifiedBy: uuid('verified_by').references(() => users.id),
  automationHandled: boolean('automation_handled').default(true),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull()
});

// Order items
export const orderItems = pgTable('order_items', {
  id: uuid('id').primaryKey().defaultRandom(),
  orderId: uuid('order_id').notNull().references(() => orders.id),
  productId: uuid('product_id').notNull().references(() => products.id),
  vendorId: uuid('vendor_id').notNull().references(() => vendors.id),
  quantity: integer('quantity').notNull(),
  price: decimal('price', { precision: 10, scale: 2 }).notNull(),
  total: decimal('total', { precision: 10, scale: 2 }).notNull(),
  commission: decimal('commission', { precision: 10, scale: 2 }), // Platform commission
  status: varchar('status', { length: 50 }).default('pending'),
  distributorOrderId: varchar('distributor_order_id', { length: 255 }), // For dropshipping
  createdAt: timestamp('created_at').defaultNow().notNull()
});

// Reviews
export const reviews = pgTable('reviews', {
  id: uuid('id').primaryKey().defaultRandom(),
  productId: uuid('product_id').notNull().references(() => products.id),
  userId: uuid('user_id').notNull().references(() => users.id),
  orderId: uuid('order_id').references(() => orders.id),
  rating: integer('rating').notNull(),
  title: varchar('title', { length: 255 }),
  content: text('content'),
  images: jsonb('images').default([]),
  verified: boolean('verified').default(false),
  helpful: integer('helpful').default(0),
  createdAt: timestamp('created_at').defaultNow().notNull()
});

// Payouts
export const payouts = pgTable('payouts', {
  id: uuid('id').primaryKey().defaultRandom(),
  vendorId: uuid('vendor_id').notNull().references(() => vendors.id),
  amount: decimal('amount', { precision: 10, scale: 2 }).notNull(),
  status: varchar('status', { length: 50 }).notNull().default('pending'), // pending, processing, completed, failed
  method: varchar('method', { length: 50 }).default('bank_transfer'),
  accountDetails: jsonb('account_details'),
  periodStart: timestamp('period_start').notNull(),
  periodEnd: timestamp('period_end').notNull(),
  processedAt: timestamp('processed_at'),
  createdAt: timestamp('created_at').defaultNow().notNull()
});

// Distributors (for sourcing)
export const distributors = pgTable('distributors', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: varchar('name', { length: 255 }).notNull(),
  apiEndpoint: text('api_endpoint'),
  apiKey: text('api_key'),
  commissionRate: decimal('commission_rate', { precision: 5, scale: 2 }).default('0.00'),
  categories: jsonb('categories').default([]),
  status: varchar('status', { length: 50 }).default('active'),
  syncEnabled: boolean('sync_enabled').default(true),
  lastSync: timestamp('last_sync'),
  createdAt: timestamp('created_at').defaultNow().notNull()
});

// Automation logs
export const automationLogs = pgTable('automation_logs', {
  id: uuid('id').primaryKey().defaultRandom(),
  task: varchar('task', { length: 255 }).notNull(),
  action: varchar('action', { length: 255 }).notNull(),
  status: varchar('status', { length: 50 }).notNull(), // success, failed, warning
  details: jsonb('details').default({}),
  error: text('error'),
  duration: integer('duration'), // in milliseconds
  createdAt: timestamp('created_at').defaultNow().notNull()
});

// Revenue tracking
export const revenueStreams = pgTable('revenue_streams', {
  id: uuid('id').primaryKey().defaultRandom(),
  type: varchar('type', { length: 50 }).notNull(), // marketplace_fee, dropshipping, affiliate, subscription, distribution, white_label
  amount: decimal('amount', { precision: 10, scale: 2 }).notNull(),
  orderId: uuid('order_id').references(() => orders.id),
  vendorId: uuid('vendor_id').references(() => vendors.id),
  description: text('description'),
  createdAt: timestamp('created_at').defaultNow().notNull()
});

// User wallets
export const wallets = pgTable('wallets', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').notNull().unique().references(() => users.id),
  balance: decimal('balance', { precision: 12, scale: 2 }).default('0.00'),
  pendingBalance: decimal('pending_balance', { precision: 12, scale: 2 }).default('0.00'),
  totalEarned: decimal('total_earned', { precision: 12, scale: 2 }).default('0.00'),
  totalWithdrawn: decimal('total_withdrawn', { precision: 12, scale: 2 }).default('0.00'),
  currency: varchar('currency', { length: 3 }).default('USD'),
  autoPayoutEnabled: boolean('auto_payout_enabled').default(true),
  payoutFrequency: varchar('payout_frequency', { length: 50 }).default('weekly'), // daily, weekly, monthly
  minimumPayout: decimal('minimum_payout', { precision: 10, scale: 2 }).default('100.00'),
  nextPayoutDate: timestamp('next_payout_date'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull()
});

// Payment methods
export const paymentMethods = pgTable('payment_methods', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').notNull().references(() => users.id),
  type: varchar('type', { length: 50 }).notNull(), // card, bank_account
  provider: varchar('provider', { length: 50 }), // stripe, paypal, etc.
  providerCustomerId: varchar('provider_customer_id', { length: 255 }),
  last4: varchar('last4', { length: 10 }),
  brand: varchar('brand', { length: 50 }), // visa, mastercard, etc.
  bankName: varchar('bank_name', { length: 255 }),
  accountType: varchar('account_type', { length: 50 }), // checking, savings
  expiry: varchar('expiry', { length: 10 }), // MM/YY for cards
  isDefault: boolean('is_default').default(false),
  isVerified: boolean('is_verified').default(false),
  metadata: jsonb('metadata').default({}),
  createdAt: timestamp('created_at').defaultNow().notNull()
});

// Wallet transactions
export const walletTransactions = pgTable('wallet_transactions', {
  id: uuid('id').primaryKey().defaultRandom(),
  walletId: uuid('wallet_id').notNull().references(() => wallets.id),
  type: varchar('type', { length: 50 }).notNull(), // earning, withdrawal, refund, adjustment
  category: varchar('category', { length: 50 }), // marketplace_fee, dropshipping, affiliate, subscription, payout, etc.
  amount: decimal('amount', { precision: 10, scale: 2 }).notNull(),
  balanceBefore: decimal('balance_before', { precision: 12, scale: 2 }),
  balanceAfter: decimal('balance_after', { precision: 12, scale: 2 }),
  description: text('description'),
  reference: varchar('reference', { length: 255 }), // order_id, payout_id, etc.
  status: varchar('status', { length: 50 }).notNull().default('pending'), // pending, completed, processing, failed
  metadata: jsonb('metadata').default({}),
  processedAt: timestamp('processed_at'),
  createdAt: timestamp('created_at').defaultNow().notNull()
});

// Payouts (enhanced)
export const payoutsEnhanced = pgTable('payouts_enhanced', {
  id: uuid('id').primaryKey().defaultRandom(),
  walletId: uuid('wallet_id').notNull().references(() => wallets.id),
  userId: uuid('user_id').notNull().references(() => users.id),
  paymentMethodId: uuid('payment_method_id').references(() => paymentMethods.id),
  amount: decimal('amount', { precision: 10, scale: 2 }).notNull(),
  fee: decimal('fee', { precision: 10, scale: 2 }).default('0.00'),
  netAmount: decimal('net_amount', { precision: 10, scale: 2 }).notNull(),
  status: varchar('status', { length: 50 }).notNull().default('pending'), // pending, processing, completed, failed, cancelled
  method: varchar('method', { length: 50 }).default('bank_transfer'), // bank_transfer, card, paypal, etc.
  destinationLast4: varchar('destination_last4', { length: 10 }),
  bankName: varchar('bank_name', { length: 255 }),
  estimatedArrival: timestamp('estimated_arrival'),
  actualArrival: timestamp('actual_arrival'),
  failureReason: text('failure_reason'),
  providerId: varchar('provider_id', { length: 255 }), // Stripe payout ID, etc.
  metadata: jsonb('metadata').default({}),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
  processedAt: timestamp('processed_at')
});

// Relations
export const usersRelations = relations(users, ({ one, many }) => ({
  vendor: one(vendors, {
    fields: [users.id],
    references: [vendors.userId]
  }),
  orders: many(orders),
  reviews: many(reviews)
}));

export const vendorsRelations = relations(vendors, ({ one, many }) => ({
  user: one(users, {
    fields: [vendors.userId],
    references: [users.id]
  }),
  products: many(products),
  orderItems: many(orderItems),
  payouts: many(payouts)
}));

export const productsRelations = relations(products, ({ one, many }) => ({
  vendor: one(vendors, {
    fields: [products.vendorId],
    references: [vendors.id]
  }),
  category: one(categories, {
    fields: [products.categoryId],
    references: [categories.id]
  }),
  orderItems: many(orderItems),
  reviews: many(reviews)
}));

export const ordersRelations = relations(orders, ({ one, many }) => ({
  customer: one(users, {
    fields: [orders.customerId],
    references: [users.id]
  }),
  items: many(orderItems),
  reviews: many(reviews)
}));

export const orderItemsRelations = relations(orderItems, ({ one }) => ({
  order: one(orders, {
    fields: [orderItems.orderId],
    references: [orders.id]
  }),
  product: one(products, {
    fields: [orderItems.productId],
    references: [products.id]
  }),
  vendor: one(vendors, {
    fields: [orderItems.vendorId],
    references: [vendors.id]
  })
}));
