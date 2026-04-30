'use client';

import { useState } from 'react';
import { Check, Zap } from 'lucide-react';

const plans = [
  {
    name: 'Starter',
    monthlyPrice: 0,
    yearlyPrice: 0,
    description: 'Perfect for side projects and experimentation',
    features: [
      '5 projects',
      '100k AI tokens / month',
      'Community support',
      'Public GitHub repos',
      'Vercel deployment',
      '1 team member',
    ],
    cta: 'Start for free',
    highlighted: false,
    badge: null,
  },
  {
    name: 'Pro',
    monthlyPrice: 29,
    yearlyPrice: 19,
    description: 'For professionals and growing startups',
    features: [
      'Unlimited projects',
      '2M AI tokens / month',
      'Priority support',
      'Private repos',
      'Custom domains',
      '5 team members',
      'Advanced integrations',
      'Analytics dashboard',
    ],
    cta: 'Start Pro trial',
    highlighted: true,
    badge: 'Most popular',
  },
  {
    name: 'Team',
    monthlyPrice: 99,
    yearlyPrice: 79,
    description: 'For teams building serious products',
    features: [
      'Unlimited projects',
      '10M AI tokens / month',
      'Dedicated support',
      'SOC2 compliance',
      'SSO / SAML',
      'Unlimited members',
      'Custom integrations',
      'SLA guarantee',
    ],
    cta: 'Start Team trial',
    highlighted: false,
    badge: null,
  },
];

export default function Pricing() {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <section id="pricing" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-brand-purple/10 border border-brand-purple/30 rounded-full px-4 py-1.5 mb-6">
            <span className="text-brand-violet text-xs font-semibold tracking-wide uppercase">Pricing</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">
            Simple,{' '}
            <span className="gradient-text">transparent</span>{' '}pricing
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-8">
            Start free. Scale when you're ready. No hidden fees, no surprises.
          </p>

          {/* Toggle */}
          <div className="inline-flex items-center gap-3 bg-brand-card border border-brand-border rounded-xl p-1">
            <button
              onClick={() => setIsYearly(false)}
              className={`px-5 py-2 rounded-lg text-sm font-medium transition-all ${
                !isYearly ? 'bg-brand-purple text-white' : 'text-gray-400 hover:text-white'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setIsYearly(true)}
              className={`px-5 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${
                isYearly ? 'bg-brand-purple text-white' : 'text-gray-400 hover:text-white'
              }`}
            >
              Yearly
              <span className="text-xs bg-green-500/20 text-green-400 px-1.5 py-0.5 rounded-full">-35%</span>
            </button>
          </div>
        </div>

        {/* Plans */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl p-6 border transition-all duration-300 ${
                plan.highlighted
                  ? 'border-brand-purple/60 bg-gradient-to-b from-brand-purple/10 to-brand-card glow-card'
                  : 'border-brand-border card-bg hover:border-brand-purple/30'
              }`}
            >
              {/* Badge */}
              {plan.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <div className="flex items-center gap-1.5 bg-gradient-to-r from-brand-purple to-brand-violet text-white text-xs font-semibold px-3 py-1 rounded-full">
                    <Zap className="w-3 h-3" />
                    {plan.badge}
                  </div>
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-white font-bold text-xl mb-1">{plan.name}</h3>
                <p className="text-gray-500 text-sm mb-4">{plan.description}</p>
                <div className="flex items-end gap-1">
                  <span className="text-4xl font-black text-white">
                    ${isYearly ? plan.yearlyPrice : plan.monthlyPrice}
                  </span>
                  <span className="text-gray-500 text-sm mb-1.5">/mo</span>
                </div>
                {isYearly && plan.yearlyPrice > 0 && (
                  <p className="text-green-400 text-xs mt-1">Billed annually</p>
                )}
              </div>

              <a
                href="#"
                className={`block text-center py-3 px-4 rounded-xl font-semibold text-sm mb-6 transition-all duration-200 ${
                  plan.highlighted
                    ? 'bg-gradient-to-r from-brand-purple to-brand-violet text-white hover:from-brand-violet hover:to-brand-pink glow-purple'
                    : 'bg-brand-border/60 text-white hover:bg-brand-border'
                }`}
              >
                {plan.cta}
              </a>

              <ul className="space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <div className={`w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 ${
                      plan.highlighted ? 'bg-brand-purple/30' : 'bg-brand-border'
                    }`}>
                      <Check className="w-2.5 h-2.5 text-brand-violet" />
                    </div>
                    <span className="text-gray-400 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="text-center text-gray-600 text-sm mt-8">
          All plans include a 14-day free trial. No credit card required.
        </p>
      </div>
    </section>
  );
}
