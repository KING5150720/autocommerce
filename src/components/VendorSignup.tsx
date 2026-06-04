'use client';

import { useState } from 'react';
import { Check, ArrowRight } from 'lucide-react';

const plans = [
  {
    name: 'Starter',
    price: '0',
    period: 'forever',
    description: 'Perfect for testing the waters',
    features: [
      'Up to 50 products',
      '3% marketplace fee',
      'Basic analytics',
      'Email support',
      'Standard payout (7 days)'
    ],
    cta: 'Start Free',
    popular: false
  },
  {
    name: 'Professional',
    price: '49',
    period: 'month',
    description: 'For growing businesses',
    features: [
      'Unlimited products',
      '2% marketplace fee',
      'Advanced analytics',
      'Priority support',
      'Fast payout (24 hours)',
      'API access',
      'Custom storefront'
    ],
    cta: 'Start Pro',
    popular: true
  },
  {
    name: 'Enterprise',
    price: '199',
    period: 'month',
    description: 'Maximum power & automation',
    features: [
      'Everything in Pro',
      '1% marketplace fee',
      'AI pricing optimization',
      'Dedicated account manager',
      'Instant payouts',
      'White label options',
      'Custom integrations',
      'Bulk operations'
    ],
    cta: 'Contact Sales',
    popular: false
  }
];

export default function VendorSignup() {
  const [selectedPlan, setSelectedPlan] = useState<number | null>(null);

  return (
    <section className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">
            Choose Your Plan
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Start free and scale as you grow. No hidden fees, cancel anytime.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative bg-slate-800 border rounded-xl p-8 transition-all ${
                plan.popular
                  ? 'border-cyan-500 shadow-lg shadow-cyan-500/20'
                  : 'border-slate-700 hover:border-slate-600'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-cyan-500 to-cyan-600 text-white px-4 py-1 rounded-full text-sm font-medium">
                  Most Popular
                </div>
              )}

              <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
              <p className="text-slate-400 mb-6">{plan.description}</p>

              <div className="mb-6">
                <span className="text-4xl font-bold text-white">${plan.price}</span>
                <span className="text-slate-400">/{plan.period}</span>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center gap-3 text-slate-300">
                    <Check className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => setSelectedPlan(index)}
                className={`w-full py-3 rounded-lg font-semibold transition-all flex items-center justify-center gap-2 ${
                  plan.popular
                    ? 'bg-gradient-to-r from-cyan-500 to-cyan-600 text-white hover:from-cyan-600 hover:to-cyan-700'
                    : 'bg-slate-700 text-white hover:bg-slate-600'
                }`}
              >
                {plan.cta}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
