'use client';

import { useState } from 'react';
import { 
  ShoppingCart, TrendingUp, Star, Filter, Search, 
  Zap, Award, Truck, Shield, ChevronDown, Plus,
  Gauge, Wrench, Settings, Calendar, Bike
} from 'lucide-react';

const categories = [
  'All Products',
  'Engine Kits',
  '2-Stroke Engines',
  '4-Stroke Engines',
  'Performance Parts',
  'Cylinders & Pistons',
  'Carburetors',
  'Clutches',
  'Exhaust Systems',
  'Ignition Systems',
  'Fuel Tanks',
  'Chains & Sprockets',
  'Brakes',
  'Frames & Mounts',
  'Accessories'
];

const products = [
  {
    id: 1,
    name: '80cc 2-Stroke Engine Kit - Complete',
    category: 'Engine Kits',
    price: 189.99,
    originalPrice: 299.99,
    rating: 4.7,
    reviews: 1847,
    image: 'https://images.unsplash.com/photo-1558981806-ec527fa84f3d?w=400',
    inStock: true,
    shipping: 'Free',
    seller: 'GoMax Direct',
    specs: ['80cc', '2-Stroke', 'Air Cooled', 'Single Speed']
  },
  {
    id: 2,
    name: '100cc 2-Stroke Big Bore Engine Kit',
    category: 'Engine Kits',
    price: 249.99,
    originalPrice: 399.99,
    rating: 4.8,
    reviews: 923,
    image: 'https://images.unsplash.com/photo-1558981806-ec527fa84f3d?w=400',
    inStock: true,
    shipping: 'Free',
    seller: 'BikeBerry Wholesale',
    specs: ['100cc', '2-Stroke', 'Air Cooled', '2-Speed']
  },
  {
    id: 3,
    name: '66cc Performance Cylinder Kit',
    category: 'Cylinders & Pistons',
    price: 79.99,
    originalPrice: 129.99,
    rating: 4.6,
    reviews: 456,
    image: 'https://images.unsplash.com/photo-1558981806-ec527fa84f3d?w=400',
    inStock: true,
    shipping: '$9.99',
    seller: 'Industrial Motors',
    specs: ['66cc', 'Alloy', 'High Compression']
  },
  {
    id: 4,
    name: 'Racing Clutch Assembly - Heavy Duty',
    category: 'Clutches',
    price: 45.99,
    originalPrice: 69.99,
    rating: 4.5,
    reviews: 328,
    image: 'https://images.unsplash.com/photo-1558981806-ec527fa84f3d?w=400',
    inStock: true,
    shipping: '$5.99',
    seller: 'California Motorized',
    specs: ['Heavy Duty', 'Steel Plates', 'Performance Spring']
  },
  {
    id: 5,
    name: 'Performance Carburetor 16mm',
    category: 'Carburetors',
    price: 34.99,
    originalPrice: 54.99,
    rating: 4.4,
    reviews: 567,
    image: 'https://images.unsplash.com/photo-1558981806-ec527fa84f3d?w=400',
    inStock: true,
    shipping: '$4.99',
    seller: 'GoMax Direct',
    specs: ['16mm', 'Adjustable', 'Aluminum']
  },
  {
    id: 6,
    name: 'Expansion Chamber Exhaust - Tuned',
    category: 'Exhaust Systems',
    price: 89.99,
    originalPrice: 139.99,
    rating: 4.7,
    reviews: 412,
    image: 'https://images.unsplash.com/photo-1558981806-ec527fa84f3d?w=400',
    inStock: true,
    shipping: 'Free',
    seller: 'BikeBerry Wholesale',
    specs: ['Tuned Pipe', 'Steel', 'Chrome Finish']
  },
  {
    id: 7,
    name: 'CDI Ignition System - Performance',
    category: 'Ignition Systems',
    price: 29.99,
    originalPrice: 49.99,
    rating: 4.5,
    reviews: 289,
    image: 'https://images.unsplash.com/photo-1558981806-ec527fa84f3d?w=400',
    inStock: true,
    shipping: '$3.99',
    seller: 'Industrial Motors',
    specs: ['CDI', 'High Output', 'Universal Fit']
  },
  {
    id: 8,
    name: '5L Aluminum Fuel Tank',
    category: 'Fuel Tanks',
    price: 39.99,
    originalPrice: 59.99,
    rating: 4.3,
    reviews: 234,
    image: 'https://images.unsplash.com/photo-1558981806-ec527fa84f3d?w=400',
    inStock: true,
    shipping: '$7.99',
    seller: 'California Motorized',
    specs: ['5L Capacity', 'Aluminum', 'With Cap']
  },
  {
    id: 9,
    name: 'Chain & Sprocket Kit - Heavy Duty',
    category: 'Chains & Sprockets',
    price: 44.99,
    originalPrice: 69.99,
    rating: 4.6,
    reviews: 378,
    image: 'https://images.unsplash.com/photo-1558981806-ec527fa84f3d?w=400',
    inStock: true,
    shipping: '$5.99',
    seller: 'GoMax Direct',
    specs: ['415 Chain', 'Steel Sprocket', '44 Tooth']
  },
  {
    id: 10,
    name: 'Disc Brake Kit - Front/Rear',
    category: 'Brakes',
    price: 79.99,
    originalPrice: 119.99,
    rating: 4.7,
    reviews: 445,
    image: 'https://images.unsplash.com/photo-1558981806-ec527fa84f3d?w=400',
    inStock: true,
    shipping: 'Free',
    seller: 'BikeBerry Wholesale',
    specs: ['160mm Rotor', 'Hydraulic', 'Universal Mount']
  },
  {
    id: 11,
    name: 'Engine Mounting Kit - Universal',
    category: 'Frames & Mounts',
    price: 34.99,
    originalPrice: 54.99,
    rating: 4.4,
    reviews: 267,
    image: 'https://images.unsplash.com/photo-1558981806-ec527fa84f3d?w=400',
    inStock: true,
    shipping: '$6.99',
    seller: 'Industrial Motors',
    specs: ['Steel', 'Adjustable', 'All Frames']
  },
  {
    id: 12,
    name: 'Piston Kit - 80cc Standard',
    category: 'Cylinders & Pistons',
    price: 24.99,
    originalPrice: 39.99,
    rating: 4.5,
    reviews: 312,
    image: 'https://images.unsplash.com/photo-1558981806-ec527fa84f3d?w=400',
    inStock: true,
    shipping: '$3.99',
    seller: 'California Motorized',
    specs: ['80cc', 'Standard Bore', 'With Rings']
  }
];

const featuredSellers = [
  { name: 'GoMax Direct', rating: 4.8, products: 234, verified: true },
  { name: 'BikeBerry Wholesale', rating: 4.7, products: 189, verified: true },
  { name: 'Industrial Motors', rating: 4.6, products: 156, verified: true },
  { name: 'California Motorized', rating: 4.5, products: 142, verified: true }
];

export default function MotorizedBikesPage() {
  const [activeCategory, setActiveCategory] = useState('All Products');
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  const filteredProducts = products.filter(product => {
    const matchesCategory = activeCategory === 'All Products' || product.category === activeCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-slate-900">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-orange-500 to-red-600 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-white/10 rounded-lg">
              <Zap className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">Motorized Bicycle Parts & Engines</h1>
              <p className="text-orange-100">80cc • 100cc • 2-Stroke • 4-Stroke • Performance Parts</p>
            </div>
          </div>

          {/* Trust Badges */}
          <div className="grid sm:grid-cols-4 gap-4 mt-8">
            <div className="flex items-center gap-3 bg-white/10 backdrop-blur rounded-lg p-4">
              <Truck className="w-6 h-6" />
              <div>
                <p className="font-semibold">Free Shipping</p>
                <p className="text-sm text-orange-100">On orders over $100</p>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-white/10 backdrop-blur rounded-lg p-4">
              <Shield className="w-6 h-6" />
              <div>
                <p className="font-semibold">90-Day Warranty</p>
                <p className="text-sm text-orange-100">On all engine kits</p>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-white/10 backdrop-blur rounded-lg p-4">
              <Award className="w-6 h-6" />
              <div>
                <p className="font-semibold">Verified Sellers</p>
                <p className="text-sm text-orange-100">Top-rated suppliers</p>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-white/10 backdrop-blur rounded-lg p-4">
              <TrendingUp className="w-6 h-6" />
              <div>
                <p className="font-semibold">Best Prices</p>
                <p className="text-sm text-orange-100">Direct from distributors</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="sticky top-0 z-50 bg-slate-900/95 backdrop-blur border-b border-slate-800 py-4 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search engines, parts, accessories..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg pl-10 pr-4 py-3 text-white focus:outline-none focus:border-orange-500"
              />
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center justify-center gap-2 bg-slate-800 border border-slate-700 rounded-lg px-6 py-3 text-white hover:bg-slate-700 transition-colors"
            >
              <Filter className="w-5 h-5" />
              Filters
              <ChevronDown className={`w-4 h-4 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
            </button>
          </div>

          {/* Category Pills */}
          <div className="flex gap-2 overflow-x-auto mt-4 pb-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                  activeCategory === category
                    ? 'bg-orange-500 text-white'
                    : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Featured Sellers */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
            <Award className="w-5 h-5 text-orange-400" />
            Verified Distributors
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {featuredSellers.map((seller, index) => (
              <div
                key={index}
                className="bg-slate-800 border border-slate-700 rounded-lg p-4 hover:border-orange-500/50 transition-colors"
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold text-white">{seller.name}</h3>
                  {seller.verified && (
                    <span className="text-xs bg-green-500/10 text-green-400 px-2 py-1 rounded-full flex items-center gap-1">
                      <Shield className="w-3 h-3" />
                      Verified
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < Math.floor(seller.rating)
                            ? 'text-yellow-400 fill-yellow-400'
                            : 'text-slate-600'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-slate-400 text-sm">{seller.rating}</span>
                </div>
                <p className="text-slate-400 text-sm">{seller.products} products available</p>
              </div>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-white">
              {filteredProducts.length} Products Found
            </h2>
            <select className="bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-orange-500">
              <option>Sort by: Featured</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Best Selling</option>
              <option>Highest Rated</option>
            </select>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="bg-slate-800 border border-slate-700 rounded-xl overflow-hidden hover:border-orange-500/50 transition-all group"
              >
                <div className="relative h-48 overflow-hidden bg-slate-700">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  {!product.inStock && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                      <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                        Out of Stock
                      </span>
                    </div>
                  )}
                  <div className="absolute top-3 right-3 bg-slate-900/80 text-white px-3 py-1 rounded-full text-sm font-bold">
                    -{Math.round((1 - product.price / product.originalPrice) * 100)}%
                  </div>
                </div>

                <div className="p-4">
                  <p className="text-orange-400 text-xs mb-2">{product.category}</p>
                  <h3 className="text-white font-semibold mb-2 line-clamp-2">{product.name}</h3>

                  {/* Specs */}
                  <div className="flex flex-wrap gap-1 mb-3">
                    {product.specs.map((spec, index) => (
                      <span
                        key={index}
                        className="text-xs bg-slate-700 text-slate-300 px-2 py-1 rounded"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-2 mb-3">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < Math.floor(product.rating)
                              ? 'text-yellow-400 fill-yellow-400'
                              : 'text-slate-600'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-slate-400 text-sm">({product.reviews})</span>
                  </div>

                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <span className="text-xl font-bold text-white">${product.price}</span>
                      <span className="text-slate-500 line-through text-sm ml-2">${product.originalPrice}</span>
                    </div>
                    <span className={`text-xs ${product.shipping === 'Free' ? 'text-green-400' : 'text-slate-400'}`}>
                      {product.shipping} shipping
                    </span>
                  </div>

                  <p className="text-slate-400 text-xs mb-3">Seller: {product.seller}</p>

                  <button
                    disabled={!product.inStock}
                    className={`w-full py-3 rounded-lg font-medium transition-colors flex items-center justify-center gap-2 ${
                      product.inStock
                        ? 'bg-orange-500 hover:bg-orange-600 text-white'
                        : 'bg-slate-700 text-slate-500 cursor-not-allowed'
                    }`}
                  >
                    <ShoppingCart className="w-4 h-4" />
                    {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-12 bg-gradient-to-r from-orange-500/10 to-red-500/10 border border-orange-500/20 rounded-xl p-8">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-white mb-4">
              Become a Motorized Bike Parts Seller
            </h2>
            <p className="text-slate-400 mb-6 max-w-2xl mx-auto">
              Sell your engine kits, performance parts, and accessories to thousands of motorized bicycle enthusiasts. 
              We handle payments, you ship products.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2">
                <Plus className="w-5 h-5" />
                Start Selling
              </button>
              <button className="bg-slate-800 hover:bg-slate-700 text-white px-8 py-4 rounded-lg font-semibold transition-colors border border-slate-700">
                View Seller Requirements
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
