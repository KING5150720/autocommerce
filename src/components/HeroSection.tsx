'use client';

import { useState, useEffect } from 'react';
import { ArrowRight, Zap, Shield, Globe } from 'lucide-react';

export default function HeroSection() {
  const [stats, setStats] = useState({
    vendors: 0,
    products: 0,
    revenue: 0,
    automation: 100
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      setStats({
        vendors: 1247,
        products: 89432,
        revenue: 2847000,
        automation: 100
      });
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative pt-32 pb-20 px-4 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative max-w-7xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 bg-cyan-500/10 border border-cyan-500/20 rounded-full px-4 py-2 mb-8">
          <Zap className="w-4 h-4 text-cyan-400" />
          <span className="text-cyan-400 text-sm font-medium">100% Automated Revenue Network</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
          The Future of
          <span className="block bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            Automated Commerce
          </span>
        </h1>

        <p className="text-xl text-slate-400 max-w-3xl mx-auto mb-12">
          A self-sufficient marketplace network connecting distributors, vendors, and buyers. 
          Zero manual work. Maximum revenue. Complete automation from sourcing to delivery.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <button className="group bg-gradient-to-r from-cyan-500 to-cyan-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:from-cyan-600 hover:to-cyan-700 transition-all flex items-center justify-center gap-2">
            Start Selling Now
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="bg-slate-800 text-white px-8 py-4 rounded-lg font-semibold text-lg border border-slate-700 hover:bg-slate-700 transition-all">
            Become a Vendor
          </button>
        </div>

        {/* Live Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-xl p-6">
            <div className="text-3xl font-bold text-cyan-400 mb-2">{stats.vendors.toLocaleString()}+</div>
            <div className="text-slate-400">Active Vendors</div>
          </div>
          <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-xl p-6">
            <div className="text-3xl font-bold text-purple-400 mb-2">{stats.products.toLocaleString()}</div>
            <div className="text-slate-400">Products Listed</div>
          </div>
          <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-xl p-6">
            <div className="text-3xl font-bold text-green-400 mb-2">${(stats.revenue / 1000000).toFixed(1)}M</div>
            <div className="text-slate-400">Revenue Generated</div>
          </div>
          <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-xl p-6">
            <div className="text-3xl font-bold text-pink-400 mb-2">{stats.automation}%</div>
            <div className="text-slate-400">Automation Rate</div>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="mt-16 flex flex-wrap justify-center gap-8 opacity-60">
          <div className="flex items-center gap-2 text-slate-400">
            <Shield className="w-5 h-5" />
            <span>Secure Transactions</span>
          </div>
          <div className="flex items-center gap-2 text-slate-400">
            <Globe className="w-5 h-5" />
            <span>Global Distribution</span>
          </div>
          <div className="flex items-center gap-2 text-slate-400">
            <Zap className="w-5 h-5" />
            <span>Instant Payouts</span>
          </div>
        </div>
      </div>
    </section>
  );
}
