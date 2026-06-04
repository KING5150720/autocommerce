'use client';

import { useState, useEffect } from 'react';
import { 
  Wallet, CreditCard, Building, ArrowUpRight, ArrowDownLeft, 
  Shield, Clock, CheckCircle, AlertCircle, Plus, Eye, EyeOff,
  DollarSign, TrendingUp, Download, Settings, Bell
} from 'lucide-react';

export default function WalletPage() {
  const [loading, setLoading] = useState(true);
  const [balanceHidden, setBalanceHidden] = useState(false);
  const [showAddCard, setShowAddCard] = useState(false);
  const [showAddBank, setShowAddBank] = useState(false);
  const [showPayout, setShowPayout] = useState(false);

  const [walletData, setWalletData] = useState({
    balance: 24593.47,
    pendingBalance: 3847.20,
    totalEarned: 48293.85,
    totalWithdrawn: 23700.38,
    currency: 'USD'
  });

  const [paymentMethods, setPaymentMethods] = useState([
    { id: 1, type: 'card', last4: '4242', brand: 'visa', expiry: '12/25', isDefault: true },
    { id: 2, type: 'bank', last4: '6789', bankName: 'Chase Bank', accountType: 'checking', isDefault: false }
  ]);

  const [transactions, setTransactions] = useState([
    { id: 1, type: 'earning', description: 'Marketplace fees - Order #ORD-2847', amount: 234.50, status: 'completed', date: '2024-01-15' },
    { id: 2, type: 'earning', description: 'Dropshipping margin - 3 orders', amount: 847.20, status: 'completed', date: '2024-01-14' },
    { id: 3, type: 'withdrawal', description: 'Bank transfer to Chase ****6789', amount: -5000.00, status: 'completed', date: '2024-01-13' },
    { id: 4, type: 'earning', description: 'Vendor subscription - Professional Plan', amount: 147.00, status: 'completed', date: '2024-01-12' },
    { id: 5, type: 'earning', description: 'Affiliate commission - 12 referrals', amount: 523.80, status: 'pending', date: '2024-01-11' },
    { id: 6, type: 'withdrawal', description: 'Card payout to Visa ****4242', amount: -2500.00, status: 'processing', date: '2024-01-10' },
    { id: 7, type: 'earning', description: 'Distribution partnership fee', amount: 1500.00, status: 'completed', date: '2024-01-09' }
  ]);

  const [payoutStats, setPayoutStats] = useState({
    nextPayoutDate: '2024-01-20',
    autoPayoutEnabled: true,
    minimumPayout: 100,
    payoutFrequency: 'weekly'
  });

  useEffect(() => {
    // Simulate loading wallet data
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900">
        <div className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-cyan-400"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-900">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-cyan-500/10 rounded-lg">
                  <Wallet className="w-6 h-6 text-cyan-400" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-white">Wallet</h1>
                  <p className="text-xs text-slate-400">Manage your earnings & payouts</p>
                </div>
              </div>
              <span className="text-xs bg-green-500/10 text-green-400 px-2 py-1 rounded-full border border-green-500/20 flex items-center gap-1">
                <Shield className="w-3 h-3" />
                Secure & Encrypted
              </span>
            </div>
            <div className="flex items-center gap-4">
              <button className="p-2 hover:bg-slate-800 rounded-lg">
                <Bell className="w-5 h-5 text-slate-400" />
              </button>
              <button className="p-2 hover:bg-slate-800 rounded-lg">
                <Settings className="w-5 h-5 text-slate-400" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Balance Card */}
        <div className="bg-gradient-to-br from-cyan-500 to-cyan-700 rounded-2xl p-8 mb-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/20 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl"></div>
          
          <div className="relative">
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="text-cyan-100 text-sm mb-2">Available Balance</p>
                <div className="flex items-center gap-3">
                  <h2 className="text-4xl font-bold text-white">
                    {balanceHidden ? '$•••••••' : `$${walletData.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}`}
                  </h2>
                  <button
                    onClick={() => setBalanceHidden(!balanceHidden)}
                    className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                  >
                    {balanceHidden ? <Eye className="w-5 h-5 text-cyan-100" /> : <EyeOff className="w-5 h-5 text-cyan-100" />}
                  </button>
                </div>
              </div>
              <button
                onClick={() => setShowPayout(true)}
                className="bg-white text-cyan-600 px-6 py-3 rounded-lg font-semibold hover:bg-cyan-50 transition-colors flex items-center gap-2"
              >
                Withdraw
                <ArrowUpRight className="w-5 h-5" />
              </button>
            </div>

            <div className="grid sm:grid-cols-3 gap-4">
              <div className="bg-white/10 backdrop-blur rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Clock className="w-4 h-4 text-cyan-200" />
                  <p className="text-cyan-100 text-xs">Pending Balance</p>
                </div>
                <p className="text-xl font-bold text-white">${walletData.pendingBalance.toLocaleString('en-US', { minimumFractionDigits: 2 })}</p>
              </div>
              <div className="bg-white/10 backdrop-blur rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp className="w-4 h-4 text-green-200" />
                  <p className="text-cyan-100 text-xs">Total Earned</p>
                </div>
                <p className="text-xl font-bold text-white">${walletData.totalEarned.toLocaleString('en-US', { minimumFractionDigits: 2 })}</p>
              </div>
              <div className="bg-white/10 backdrop-blur rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <ArrowDownLeft className="w-4 h-4 text-purple-200" />
                  <p className="text-cyan-100 text-xs">Total Withdrawn</p>
                </div>
                <p className="text-xl font-bold text-white">${walletData.totalWithdrawn.toLocaleString('en-US', { minimumFractionDigits: 2 })}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Payment Methods */}
          <div className="lg:col-span-2 bg-slate-800 border border-slate-700 rounded-xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-cyan-400" />
                Payment Methods
              </h3>
              <div className="flex gap-2">
                <button
                  onClick={() => setShowAddCard(true)}
                  className="text-cyan-400 hover:text-cyan-300 text-sm flex items-center gap-1"
                >
                  <Plus className="w-4 h-4" />
                  Add Card
                </button>
                <button
                  onClick={() => setShowAddBank(true)}
                  className="text-purple-400 hover:text-purple-300 text-sm flex items-center gap-1"
                >
                  <Plus className="w-4 h-4" />
                  Add Bank
                </button>
              </div>
            </div>

            <div className="space-y-4">
              {paymentMethods.map((method) => (
                <div
                  key={method.id}
                  className="flex items-center justify-between p-4 bg-slate-900/50 rounded-lg border border-slate-700"
                >
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-lg ${
                      method.type === 'card' ? 'bg-cyan-500/10' : 'bg-purple-500/10'
                    }`}>
                      {method.type === 'card' ? (
                        <CreditCard className="w-6 h-6 text-cyan-400" />
                      ) : (
                        <Building className="w-6 h-6 text-purple-400" />
                      )}
                    </div>
                    <div>
                      <p className="text-white font-medium">
                        {method.type === 'card' 
                          ? `${method.brand?.toUpperCase()} ****${method.last4}`
                          : `${method.bankName} ****${method.last4}`
                        }
                      </p>
                      <p className="text-slate-400 text-sm">
                        {method.type === 'card' 
                          ? `Expires ${method.expiry}`
                          : (method.accountType || 'account').charAt(0).toUpperCase() + (method.accountType || 'account').slice(1)
                        }
                      </p>
                    </div>
                    {method.isDefault && (
                      <span className="text-xs bg-green-500/10 text-green-400 px-2 py-1 rounded-full">
                        Default
                      </span>
                    )}
                  </div>
                  <button className="text-slate-400 hover:text-white text-sm">
                    Remove
                  </button>
                </div>
              ))}
            </div>

            {/* Security Info */}
            <div className="mt-6 p-4 bg-cyan-500/10 border border-cyan-500/20 rounded-lg">
              <div className="flex items-start gap-3">
                <Shield className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-cyan-100 text-sm font-medium">Bank-Level Security</p>
                  <p className="text-cyan-200/70 text-xs mt-1">
                    Your payment information is encrypted with 256-bit SSL. We never store your full card or bank account numbers.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Payout Settings */}
          <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-green-400" />
              Payout Settings
            </h3>

            <div className="space-y-4">
              <div className="p-4 bg-slate-900/50 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-slate-400 text-sm">Next Payout</span>
                  <span className="text-white font-medium">{payoutStats.nextPayoutDate}</span>
                </div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-slate-400 text-sm">Frequency</span>
                  <span className="text-white font-medium capitalize">{payoutStats.payoutFrequency}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400 text-sm">Minimum Payout</span>
                  <span className="text-white font-medium">${payoutStats.minimumPayout}</span>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 bg-slate-900/50 rounded-lg">
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <span className="text-white text-sm">Auto-Payout Enabled</span>
                </div>
                <button className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" defaultChecked />
                  <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-cyan-500 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-cyan-500"></div>
                </button>
              </div>

              <button className="w-full bg-cyan-500 hover:bg-cyan-600 text-white py-3 rounded-lg font-medium transition-colors flex items-center justify-center gap-2">
                <Download className="w-4 h-4" />
                Request Payout Now
              </button>

              <button className="w-full bg-slate-700 hover:bg-slate-600 text-white py-3 rounded-lg font-medium transition-colors flex items-center justify-center gap-2">
                <Settings className="w-4 h-4" />
                Configure Payouts
              </button>
            </div>
          </div>
        </div>

        {/* Transaction History */}
        <div className="mt-8 bg-slate-800 border border-slate-700 rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-white flex items-center gap-2">
              <Clock className="w-5 h-5 text-cyan-400" />
              Transaction History
            </h3>
            <button className="text-cyan-400 hover:text-cyan-300 text-sm flex items-center gap-1">
              <Download className="w-4 h-4" />
              Export CSV
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-700">
                  <th className="text-left py-3 px-4 text-slate-400 font-medium">Date</th>
                  <th className="text-left py-3 px-4 text-slate-400 font-medium">Description</th>
                  <th className="text-left py-3 px-4 text-slate-400 font-medium">Type</th>
                  <th className="text-left py-3 px-4 text-slate-400 font-medium">Status</th>
                  <th className="text-right py-3 px-4 text-slate-400 font-medium">Amount</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((tx) => (
                  <tr key={tx.id} className="border-b border-slate-700/50 hover:bg-slate-700/30">
                    <td className="py-3 px-4 text-slate-300 text-sm">{tx.date}</td>
                    <td className="py-3 px-4 text-white">{tx.description}</td>
                    <td className="py-3 px-4">
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        tx.type === 'earning' 
                          ? 'bg-green-500/10 text-green-400' 
                          : 'bg-purple-500/10 text-purple-400'
                      }`}>
                        {tx.type}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <span className={`text-xs px-2 py-1 rounded-full flex items-center gap-1 w-fit ${
                        tx.status === 'completed' ? 'bg-green-500/10 text-green-400' :
                        tx.status === 'processing' ? 'bg-blue-500/10 text-blue-400' :
                        'bg-yellow-500/10 text-yellow-400'
                      }`}>
                        {tx.status === 'completed' && <CheckCircle className="w-3 h-3" />}
                        {tx.status === 'processing' && <Clock className="w-3 h-3" />}
                        {tx.status}
                      </span>
                    </td>
                    <td className={`py-3 px-4 text-right font-medium ${
                      tx.amount > 0 ? 'text-green-400' : 'text-purple-400'
                    }`}>
                      {tx.amount > 0 ? '+' : ''}{tx.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {/* Add Card Modal */}
      {showAddCard && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-slate-800 border border-slate-700 rounded-xl max-w-md w-full p-6">
            <h3 className="text-xl font-semibold text-white mb-6">Add Debit/Credit Card</h3>
            <form className="space-y-4">
              <div>
                <label className="block text-slate-400 text-sm mb-2">Card Number</label>
                <input
                  type="text"
                  placeholder="1234 5678 9012 3456"
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-500"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-400 text-sm mb-2">Expiry Date</label>
                  <input
                    type="text"
                    placeholder="MM/YY"
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 text-sm mb-2">CVV</label>
                  <input
                    type="text"
                    placeholder="123"
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-500"
                  />
                </div>
              </div>
              <div>
                <label className="block text-slate-400 text-sm mb-2">Cardholder Name</label>
                <input
                  type="text"
                  placeholder="John Doe"
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-500"
                />
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" id="default" className="rounded bg-slate-900 border-slate-700" />
                <label htmlFor="default" className="text-slate-300 text-sm">Set as default payout method</label>
              </div>
            </form>
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowAddCard(false)}
                className="flex-1 bg-slate-700 hover:bg-slate-600 text-white py-3 rounded-lg font-medium transition-colors"
              >
                Cancel
              </button>
              <button className="flex-1 bg-cyan-500 hover:bg-cyan-600 text-white py-3 rounded-lg font-medium transition-colors">
                Add Card
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Bank Modal */}
      {showAddBank && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-slate-800 border border-slate-700 rounded-xl max-w-md w-full p-6">
            <h3 className="text-xl font-semibold text-white mb-6">Add Bank Account</h3>
            <form className="space-y-4">
              <div>
                <label className="block text-slate-400 text-sm mb-2">Bank Name</label>
                <input
                  type="text"
                  placeholder="Chase, Bank of America, etc."
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500"
                />
              </div>
              <div>
                <label className="block text-slate-400 text-sm mb-2">Account Number</label>
                <input
                  type="text"
                  placeholder="1234567890"
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500"
                />
              </div>
              <div>
                <label className="block text-slate-400 text-sm mb-2">Routing Number</label>
                <input
                  type="text"
                  placeholder="021000021"
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500"
                />
              </div>
              <div>
                <label className="block text-slate-400 text-sm mb-2">Account Type</label>
                <select className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500">
                  <option value="checking">Checking</option>
                  <option value="savings">Savings</option>
                </select>
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" id="default-bank" className="rounded bg-slate-900 border-slate-700" />
                <label htmlFor="default-bank" className="text-slate-300 text-sm">Set as default payout method</label>
              </div>
            </form>
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowAddBank(false)}
                className="flex-1 bg-slate-700 hover:bg-slate-600 text-white py-3 rounded-lg font-medium transition-colors"
              >
                Cancel
              </button>
              <button className="flex-1 bg-purple-500 hover:bg-purple-600 text-white py-3 rounded-lg font-medium transition-colors">
                Add Bank
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Payout Modal */}
      {showPayout && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-slate-800 border border-slate-700 rounded-xl max-w-md w-full p-6">
            <h3 className="text-xl font-semibold text-white mb-6">Request Payout</h3>
            <div className="mb-6">
              <p className="text-slate-400 text-sm mb-2">Available Balance</p>
              <p className="text-3xl font-bold text-white">${walletData.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}</p>
            </div>
            <form className="space-y-4">
              <div>
                <label className="block text-slate-400 text-sm mb-2">Amount</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">$</span>
                  <input
                    type="number"
                    placeholder="0.00"
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg pl-8 pr-4 py-3 text-white focus:outline-none focus:border-cyan-500"
                  />
                </div>
                <button type="button" className="text-cyan-400 text-sm mt-2 hover:text-cyan-300">
                  Max: ${walletData.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </button>
              </div>
              <div>
                <label className="block text-slate-400 text-sm mb-2">Payout Method</label>
                <select className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-500">
                  <option value="card">Visa ****4242 (Default)</option>
                  <option value="bank">Chase Bank ****6789</option>
                </select>
              </div>
              <div className="p-4 bg-slate-900/50 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-slate-400 text-sm">Processing Fee</span>
                  <span className="text-white text-sm">$0.00</span>
                </div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-slate-400 text-sm">Estimated Arrival</span>
                  <span className="text-white text-sm">1-2 business days</span>
                </div>
              </div>
            </form>
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowPayout(false)}
                className="flex-1 bg-slate-700 hover:bg-slate-600 text-white py-3 rounded-lg font-medium transition-colors"
              >
                Cancel
              </button>
              <button className="flex-1 bg-cyan-500 hover:bg-cyan-600 text-white py-3 rounded-lg font-medium transition-colors">
                Confirm Payout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
