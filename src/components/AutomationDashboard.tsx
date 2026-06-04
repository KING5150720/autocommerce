'use client';

import { Activity, Package, DollarSign, Users, TrendingUp, Clock, CheckCircle, AlertCircle } from 'lucide-react';

const metrics = [
  { label: 'Total Revenue', value: '$24,593.00', change: '+12.5%', icon: DollarSign, color: 'text-green-400' },
  { label: 'Orders Today', value: '147', change: '+8.3%', icon: Package, color: 'text-cyan-400' },
  { label: 'Active Vendors', value: '1,247', change: '+15.2%', icon: Users, color: 'text-purple-400' },
  { label: 'Automation Rate', value: '99.8%', change: '+0.1%', icon: Activity, color: 'text-pink-400' }
];

const recentActivity = [
  { id: 1, type: 'sale', message: 'New order #ORD-2847 completed', time: '2 min ago', status: 'success' },
  { id: 2, type: 'vendor', message: 'Vendor "TechSupply Co" onboarded', time: '15 min ago', status: 'success' },
  { id: 3, type: 'payout', message: 'Automated payout $1,247 processed', time: '1 hour ago', status: 'success' },
  { id: 4, type: 'inventory', message: 'Stock sync completed for 847 products', time: '2 hours ago', status: 'success' },
  { id: 5, type: 'alert', message: 'Low stock alert: Wireless Earbuds Pro', time: '3 hours ago', status: 'warning' }
];

const automationTasks = [
  { task: 'Order Processing', status: 'active', efficiency: '99.9%' },
  { task: 'Inventory Sync', status: 'active', efficiency: '99.7%' },
  { task: 'Price Optimization', status: 'active', efficiency: '98.5%' },
  { task: 'Customer Support', status: 'active', efficiency: '97.2%' },
  { task: 'Payment Processing', status: 'active', efficiency: '99.9%' },
  { task: 'Vendor Onboarding', status: 'active', efficiency: '99.1%' }
];

export default function AutomationDashboard() {
  return (
    <section className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">
            Automation Dashboard
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Monitor your fully automated business in real-time. Only verify big orders and sales.
          </p>
        </div>

        {/* Metrics Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {metrics.map((metric, index) => (
            <div
              key={index}
              className="bg-slate-800 border border-slate-700 rounded-xl p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <metric.icon className={`w-8 h-8 ${metric.color}`} />
                <span className="text-green-400 text-sm font-medium">{metric.change}</span>
              </div>
              <div className="text-2xl font-bold text-white mb-1">{metric.value}</div>
              <div className="text-slate-400 text-sm">{metric.label}</div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Recent Activity */}
          <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
            <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
              <Clock className="w-5 h-5 text-cyan-400" />
              Recent Activity
            </h3>
            <div className="space-y-4">
              {recentActivity.map((activity) => (
                <div
                  key={activity.id}
                  className="flex items-start gap-4 p-4 bg-slate-900/50 rounded-lg"
                >
                  {activity.status === 'success' ? (
                    <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
                  )}
                  <div className="flex-1">
                    <p className="text-white">{activity.message}</p>
                    <p className="text-slate-500 text-sm">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Automation Status */}
          <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
            <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-purple-400" />
              Automation Status
            </h3>
            <div className="space-y-4">
              {automationTasks.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 bg-slate-900/50 rounded-lg"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    <span className="text-white">{item.task}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-cyan-400 font-medium">{item.efficiency}</span>
                    <span className="text-xs text-green-400 bg-green-400/10 px-2 py-1 rounded">
                      {item.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <div className="inline-block bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-500/20 rounded-xl px-8 py-8">
            <h3 className="text-2xl font-bold text-white mb-2">
              Ready to Start Your Automated Empire?
            </h3>
            <p className="text-slate-400 mb-6">
              Join thousands of vendors earning passive income daily
            </p>
            <button className="bg-gradient-to-r from-cyan-500 to-cyan-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:from-cyan-600 hover:to-cyan-700 transition-all">
              Launch Your Store Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
