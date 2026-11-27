import React from 'react';
import { ArrowRight, Check } from 'lucide-react';

export type PlanTier = 'Starter' | 'Growth' | 'Premium';

interface PricingTier {
  id: PlanTier;
  name: string;
  badge?: string;
  setupPrice: string;
  monthlyPrice: string;
  features: string[];
}

const TIERS: PricingTier[] = [
  {
    id: 'Starter',
    name: 'STARTER',
    setupPrice: 'KSh 65,000',
    monthlyPrice: 'KSh 22,750/month (35%)',
    features: [
      'Chatbot that qualifies leads',
      '3-page website',
      '1 AI Agent Website+WhatsApp',
      'Booking + reminders',
      'Catalogue + Google Maps',
      'Launch 3-4 days',
    ],
  },
  {
    id: 'Growth',
    name: 'GROWTH',
    badge: 'MOST POPULAR',
    setupPrice: 'KSh 80,000',
    monthlyPrice: 'KSh 28,000/month (35%)',
    features: [
      'Speed-to-lead agents',
      'Inbound receptionist that picks calls',
      '6-page website',
      '2 AI Agents (New + Follow-up)',
      'SHA/insurance + price questions',
      'M-Pesa deposit link',
      'Monthly report',
      'Launch 5-7 days',
    ],
  },
  {
    id: 'Premium',
    name: 'PREMIUM',
    setupPrice: 'KSh 100,000',
    monthlyPrice: 'KSh 35,000/month (35%)',
    features: [
      '3D website features',
      'All AI agents included from Starter & Growth',
      '7+ page custom website',
      '3+ AI Agents',
      'Calendar/CRM/WhatsApp API',
      'Auto re-engagement',
      'Staff dashboard',
      'Priority support',
      'Launch 7-10 days',
    ],
  },
];

interface PricingProps {
  selectedPlan: PlanTier;
  onSelectPlan: (plan: PlanTier) => void;
}

export function Pricing({ selectedPlan, onSelectPlan }: PricingProps) {
  const handleChoosePlan = (plan: PlanTier) => {
    onSelectPlan(plan);
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="pricing" className="bg-neutral-50 py-16 sm:py-24 border-b border-neutral-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-semibold text-[#008F3B] mb-2">Pricing</p>
          <h2
            className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#141916]"
            style={{ textWrap: 'balance' }}
          >
            Simple, transparent packages built for Kenyan clinics.
          </h2>
          <p className="text-base text-neutral-600 mt-3 leading-relaxed">
            Click any plan below to pre-select it in our quick start form.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {TIERS.map((tier) => {
            const isPopular = Boolean(tier.badge);
            const isSelected = selectedPlan === tier.id;

            return (
              <div
                key={tier.id}
                onClick={() => handleChoosePlan(tier.id)}
                className={`rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-colors cursor-pointer ${
                  isPopular
                    ? 'bg-[#121714] text-white border-2 border-[#00C853]'
                    : isSelected
                      ? 'bg-white text-[#141916] border-2 border-[#00C853]'
                      : 'bg-white text-[#141916] border border-neutral-200 hover:border-[#00C853]/70'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <h3 className="font-display text-lg font-bold tracking-wide">
                      {tier.name}
                    </h3>
                    {tier.badge && (
                      <span className="px-2.5 py-1 rounded-md bg-[#00C853] text-[#0B140E] text-xs font-extrabold tracking-wide whitespace-nowrap shrink-0">
                        {tier.badge}
                      </span>
                    )}
                  </div>

                  <div className="pb-6 border-b border-current/10">
                    <div className="flex items-baseline gap-2 flex-wrap">
                      <span className="font-display text-3xl sm:text-4xl font-extrabold tabular-nums">
                        {tier.setupPrice}
                      </span>
                      <span
                        className={`text-sm font-medium ${
                          isPopular ? 'text-neutral-300' : 'text-neutral-500'
                        }`}
                      >
                        setup
                      </span>
                    </div>
                    <p
                      className={`mt-1.5 font-mono text-sm font-medium tabular-nums ${
                        isPopular ? 'text-[#00C853]' : 'text-[#008F3B]'
                      }`}
                    >
                      + {tier.monthlyPrice}
                    </p>
                  </div>

                  <ul className="mt-6 space-y-3.5 text-sm sm:text-base">
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <Check
                          className={`w-5 h-5 shrink-0 mt-0.5 ${
                            isPopular ? 'text-[#00C853]' : 'text-[#008F3B]'
                          }`}
                          aria-hidden="true"
                        />
                        <span className={isPopular ? 'text-neutral-200' : 'text-neutral-700'}>
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-6 border-t border-current/10">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleChoosePlan(tier.id);
                    }}
                    className={`w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm sm:text-base font-bold transition-all cursor-pointer ${
                      isPopular
                        ? 'bg-[#00C853] hover:bg-[#00B54B] text-[#0B140E]'
                        : 'bg-[#141916] hover:bg-[#232B26] text-white'
                    }`}
                  >
                    Select {tier.id}
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <p className="mt-8 text-center text-sm sm:text-base font-medium text-[#141916]">
          50% to start, 50% on launch. Monthly = 35% of website value.
        </p>
      </div>
    </section>
  );
}
