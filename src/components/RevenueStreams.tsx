'use client';

import { DollarSign, ShoppingCart, Percent, Crown, Link, Package } from 'lucide-react';

const revenueStreams = [
  {
    icon: DollarSign,
    title: 'Marketplace Fees',
    description: 'Earn 3-15% commission on every transaction',
    potential: '$500-$5,000/month',
    color: 'from-green-500 to-emerald-600'
  },
  {
    icon: ShoppingCart,
    title: 'Dropshipping',
    description: 'Sell products without holding inventory',
    potential: '$1,000-$10,000/month',
    color: 'from-cyan-500 to-blue-600'
  },
  {
    icon: Percent,
    title: 'Affiliate Commissions',
    description: 'Earn on referred sales across the network',
    potential: '$200-$2,000/month',
    color: 'from-purple-500 to-pink-600'
  },
  {
    icon: Crown,
    title: 'Premium Subscriptions',
    description: 'Vendor tiers with advanced features',
    potential: '$500-$5,000/month',
    color: 'from-yellow-500 to-orange-600'
  },
  {
    icon: Link,
    title: 'Distribution Partnerships',
    description: 'Connect brands with retailers',
    potential: '$2,000-$20,000/month',
    color: 'from-red-500 to-rose-600'
  },
  {
    icon: Package,
    title: 'White Label Products',
    description: 'Create your own branded products',
    potential: '$1,000-$15,000/month',
    color: 'from-indigo-500 to-violet-600'
  }
];

export default function RevenueStreams() {
  return (
    <section className="py-20 px-4 bg-slate-900/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">
            Multiple Revenue Streams
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Diversify your income with 6+ automated revenue channels working simultaneously
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {revenueStreams.map((stream, index) => (
            <div
              key={index}
              className="relative overflow-hidden bg-slate-800 border border-slate-700 rounded-xl p-6 hover:border-slate-600 transition-all"
            >
              <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${stream.color} opacity-10 rounded-bl-full`}></div>
              <stream.icon className={`w-10 h-10 bg-gradient-to-br ${stream.color} bg-clip-text text-transparent mb-4`} />
              <h3 className="text-xl font-semibold text-white mb-2">{stream.title}</h3>
              <p className="text-slate-400 mb-4">{stream.description}</p>
              <div className="flex items-center gap-2">
                <span className="text-green-400 font-bold">{stream.potential}</span>
                <span className="text-xs text-slate-500">potential</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="inline-block bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-500/20 rounded-xl px-8 py-6">
            <p className="text-2xl font-bold text-white mb-2">
              Total Potential: $5,200 - $57,000/month
            </p>
            <p className="text-slate-400">With all revenue streams activated</p>
          </div>
        </div>
      </div>
    </section>
  );
}
