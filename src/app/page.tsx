import { Suspense } from 'react';
import Link from 'next/link';
import HeroSection from '@/components/HeroSection';
import FeatureGrid from '@/components/FeatureGrid';
import RevenueStreams from '@/components/RevenueStreams';
import VendorSignup from '@/components/VendorSignup';
import ProductShowcase from '@/components/ProductShowcase';
import AutomationDashboard from '@/components/AutomationDashboard';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900">
      {/* Motorized Bikes Banner */}
      <div className="bg-gradient-to-r from-orange-500 to-red-600 text-white py-3 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium">🏍️ NEW: Motorized Bicycle Parts!</span>
            <span className="text-xs bg-white/20 px-2 py-1 rounded-full">80cc/100cc engines & performance parts</span>
          </div>
          <Link href="/motorized-bikes" className="text-sm font-semibold hover:underline flex items-center gap-1">
            Shop Now <span>→</span>
          </Link>
        </div>
      </div>

      {/* Wallet CTA Banner */}
      <div className="bg-gradient-to-r from-cyan-500 to-purple-500 text-white py-3 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium">💰 New: Wallet System Live!</span>
            <span className="text-xs bg-white/20 px-2 py-1 rounded-full">Access your earnings instantly</span>
          </div>
          <Link href="/wallet" className="text-sm font-semibold hover:underline flex items-center gap-1">
            Open Wallet <span>→</span>
          </Link>
        </div>
      </div>

      <Suspense fallback={
        <div className="min-h-screen flex items-center justify-center">
          <div className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-cyan-400"></div>
        </div>
      }>
        <HeroSection />
        <FeatureGrid />
        <RevenueStreams />
        <ProductShowcase />
        <VendorSignup />
        <AutomationDashboard />
      </Suspense>
    </main>
  );
}
