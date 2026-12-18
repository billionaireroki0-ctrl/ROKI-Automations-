import React from 'react';
import { ArrowRight, Check } from 'lucide-react';

export type PlanTier = 'Starter' | 'Growth' | 'Premium';

interface PricingTier {
  id: PlanTier;
  name: string;
  badge?: string;
  priceLine: string;
  features: string[];
}

const TIERS: PricingTier[] = [
  {
    id: 'Starter',
    name: 'STARTER',
    priceLine: 'KSh 65,000 once + KSh 12,000/mo',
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
    priceLine: 'KSh 80,000 once + KSh 16,000/mo',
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
    priceLine: 'KSh 100,000 once + KSh 20,000/mo',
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
    <section id="pricing" className="bg-[#F4EDE0] py-16 sm:py-24 border-b border-[#14213D]/12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-semibold text-[#14213D]/70 mb-2">Pricing</p>
          <h2
            className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#14213D]"
            style={{ textWrap: 'balance' }}
          >
            Simple, clear pricing for clinics &amp; salons.
          </h2>
          <p className="text-base text-[#14213D]/75 mt-3 leading-relaxed">
            50% M-Pesa deposit to start, 50% on launch.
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
                    ? 'bg-[#14213D] text-[#F4EDE0] border-2 border-[#14213D] shadow-sm'
                    : isSelected
                      ? 'bg-[#FAF6EE] text-[#14213D] border-2 border-[#14213D]'
                      : 'bg-[#FAF6EE] text-[#14213D] border border-[#14213D]/15 hover:border-[#14213D]/50'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <h3 className="font-display text-lg font-bold tracking-wide">
                      {tier.name}
                    </h3>
                    {tier.badge && (
                      <span className="px-2.5 py-1 rounded-md bg-[#F4EDE0] text-[#14213D] text-xs font-extrabold tracking-wide whitespace-nowrap shrink-0">
                        {tier.badge}
                      </span>
                    )}
                  </div>

                  <div className="pb-6 border-b border-current/15">
                    <p className="font-display text-xl sm:text-2xl font-extrabold tabular-nums leading-snug">
                      {tier.priceLine}
                    </p>
                  </div>

                  <ul className="mt-6 space-y-3.5 text-sm sm:text-base">
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <Check
                          className={`w-5 h-5 shrink-0 mt-0.5 ${
                            isPopular ? 'text-[#F4EDE0]' : 'text-[#14213D]'
                          }`}
                          aria-hidden="true"
                        />
                        <span className={isPopular ? 'text-[#F4EDE0]/90' : 'text-[#14213D]/85'}>
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-6 border-t border-current/15">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleChoosePlan(tier.id);
                    }}
                    className={`w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm sm:text-base font-bold transition-all cursor-pointer ${
                      isPopular
                        ? 'bg-[#F4EDE0] hover:bg-[#EAE0CE] text-[#14213D]'
                        : 'bg-[#14213D] hover:bg-[#1C2C50] text-[#F4EDE0]'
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
      </div>
    </section>
  );
}
