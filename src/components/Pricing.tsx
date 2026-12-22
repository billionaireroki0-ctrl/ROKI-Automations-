import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { PACKAGES, PAYMENT_TERMS, type PlanTier } from '../data/knowledgeBase';

export type { PlanTier };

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
    <section id="pricing" className="bg-[#FAF6EE] py-16 sm:py-24 border-b border-[#14213D]/12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-semibold text-[#14213D]/70 mb-2">Packages &amp; Pricing</p>
          <h2
            className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#14213D]"
            style={{ textWrap: 'balance' }}
          >
            Three clear packages for dental and medical clinics.
          </h2>
          <p className="text-base text-[#14213D]/75 mt-3 leading-relaxed">
            50% M-Pesa deposit to begin. Remaining 50% payable on launch. David confirms monthly
            management fees during your 15-minute discovery call.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {PACKAGES.map((tier) => {
            const isPopular = Boolean(tier.popular);
            const isSelected = selectedPlan === tier.id;

            return (
              <div
                key={tier.id}
                onClick={() => handleChoosePlan(tier.id)}
                className={`rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-colors cursor-pointer ${
                  isPopular
                    ? 'bg-[#14213D] text-[#F4EDE0] border-2 border-[#14213D] shadow-sm'
                    : isSelected
                      ? 'bg-[#F4EDE0] text-[#14213D] border-2 border-[#14213D]'
                      : 'bg-[#F4EDE0] text-[#14213D] border border-[#14213D]/15 hover:border-[#14213D]/50'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <h3 className="font-display text-lg font-bold tracking-wide uppercase">
                      {tier.name}
                    </h3>
                    {isPopular && (
                      <span className="px-2.5 py-1 rounded-md bg-[#F4EDE0] text-[#14213D] text-xs font-extrabold tracking-wide whitespace-nowrap shrink-0">
                        MOST POPULAR
                      </span>
                    )}
                  </div>

                  <div className="pb-6 border-b border-current/15">
                    <p className="font-display text-3xl font-extrabold tabular-nums leading-snug">
                      {tier.price}
                    </p>
                    <p
                      className={`text-sm mt-1.5 ${
                        isPopular ? 'text-[#F4EDE0]/75' : 'text-[#14213D]/70'
                      }`}
                    >
                      {tier.launchEstimate}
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
                    Ask About {tier.name}
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-8 rounded-2xl bg-[#F4EDE0] border border-[#14213D]/15 p-5 sm:p-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#14213D]/65 mb-2.5">
            Payment Terms
          </p>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm text-[#14213D]/85">
            {PAYMENT_TERMS.map((term) => (
              <li key={term} className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#14213D] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{term}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
