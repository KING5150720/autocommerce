'use client';

import { useState, useEffect } from 'react';
import { ShoppingCart, Star, TrendingUp } from 'lucide-react';

const categories = ['All', 'Electronics', 'Fashion', 'Home & Garden', 'Sports', 'Beauty'];

const products = [
  {
    id: 1,
    name: 'Wireless Earbuds Pro',
    category: 'Electronics',
    price: 79.99,
    originalPrice: 149.99,
    rating: 4.8,
    reviews: 2847,
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400',
    trending: true
  },
  {
    id: 2,
    name: 'Smart Watch Ultra',
    category: 'Electronics',
    price: 199.99,
    originalPrice: 349.99,
    rating: 4.7,
    reviews: 1923,
    image: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=400',
    trending: true
  },
  {
    id: 3,
    name: 'Premium Leather Bag',
    category: 'Fashion',
    price: 89.99,
    originalPrice: 179.99,
    rating: 4.9,
    reviews: 856,
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400',
    trending: false
  },
  {
    id: 4,
    name: 'Running Shoes Elite',
    category: 'Sports',
    price: 129.99,
    originalPrice: 199.99,
    rating: 4.6,
    reviews: 3421,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400',
    trending: true
  },
  {
    id: 5,
    name: 'Organic Skincare Set',
    category: 'Beauty',
    price: 59.99,
    originalPrice: 99.99,
    rating: 4.8,
    reviews: 1247,
    image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=400',
    trending: false
  },
  {
    id: 6,
    name: 'Smart Home Hub',
    category: 'Home & Garden',
    price: 149.99,
    originalPrice: 249.99,
    rating: 4.7,
    reviews: 892,
    image: 'https://images.unsplash.com/photo-1558002038-10917738179d?w=400',
    trending: true
  }
];

export default function ProductShowcase() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [filteredProducts, setFilteredProducts] = useState(products);

  useEffect(() => {
    if (activeCategory === 'All') {
      setFilteredProducts(products);
    } else {
      setFilteredProducts(products.filter(p => p.category === activeCategory));
    }
  }, [activeCategory]);

  return (
    <section className="py-20 px-4 bg-slate-900/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-4">
            Featured Products
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Discover trending products from our verified distributors
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                activeCategory === category
                  ? 'bg-cyan-500 text-white'
                  : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-slate-800 border border-slate-700 rounded-xl overflow-hidden hover:border-cyan-500/50 transition-all group"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                {product.trending && (
                  <div className="absolute top-3 left-3 bg-orange-500 text-white px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1">
                    <TrendingUp className="w-3 h-3" />
                    Trending
                  </div>
                )}
                <div className="absolute top-3 right-3 bg-slate-900/80 text-white px-3 py-1 rounded-full text-sm font-bold">
                  -{Math.round((1 - product.price / product.originalPrice) * 100)}%
                </div>
              </div>

              <div className="p-6">
                <p className="text-cyan-400 text-sm mb-2">{product.category}</p>
                <h3 className="text-lg font-semibold text-white mb-3">{product.name}</h3>

                <div className="flex items-center gap-2 mb-4">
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
                  <span className="text-slate-400 text-sm">({product.reviews.toLocaleString()})</span>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-2xl font-bold text-white">${product.price}</span>
                    <span className="text-slate-500 line-through ml-2">${product.originalPrice}</span>
                  </div>
                  <button className="bg-cyan-500 hover:bg-cyan-600 text-white p-3 rounded-lg transition-colors">
                    <ShoppingCart className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="bg-slate-800 text-white px-8 py-4 rounded-lg font-semibold hover:bg-slate-700 transition-all border border-slate-700">
            View All Products
          </button>
        </div>
      </div>
    </section>
  );
}
