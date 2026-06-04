'use client';

import { Package, TrendingUp, Shield, Zap, Users, BarChart3 } from 'lucide-react';

const features = [
  {
    icon: Package,
    title: 'Multi-Vendor Marketplace',
    description: 'Connect with thousands of verified distributors and suppliers worldwide',
    color: 'text-cyan-400'
  },
  {
    icon: TrendingUp,
    title: 'Automated Revenue',
    description: 'AI-powered pricing, inventory management, and order routing',
    color: 'text-green-400'
  },
  {
    icon: Shield,
    title: 'Secure Transactions',
    description: 'Enterprise-grade security with escrow protection and fraud detection',
    color: 'text-purple-400'
  },
  {
    icon: Zap,
    title: 'Instant Payouts',
    description: 'Get paid immediately with our automated payment processing',
    color: 'text-yellow-400'
  },
  {
    icon: Users,
    title: 'Vendor Network',
    description: 'Join a thriving community of successful online entrepreneurs',
    color: 'text-pink-400'
  },
  {
    icon: BarChart3,
    title: 'Real-Time Analytics',
    description: 'Track sales, inventory, and performance with advanced dashboards',
    color: 'text-blue-400'
  }
];

export default function FeatureGrid() {
  return (
    <section className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">
            Everything You Need to Succeed
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Our platform provides all the tools and automation you need to build a profitable online business
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-xl p-6 hover:border-cyan-500/50 transition-all group"
            >
              <feature.icon className={`w-12 h-12 ${feature.color} mb-4`} />
              <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
              <p className="text-slate-400">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
