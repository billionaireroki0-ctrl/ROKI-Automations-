import React from 'react';
import { Banknote, Bot, CheckCircle2 } from 'lucide-react';

const STEPS = [
  {
    number: '01',
    title: 'Pay 50% M-Pesa deposit',
    description:
      'Pick your package and pay 50% via M-Pesa. We start your website and AI setup the same day.',
    icon: Banknote,
  },
  {
    number: '02',
    title: 'We build in 3-10 days',
    description:
      'We build your mobile-first website and train your AI agent on your services, prices, SHA rules, and schedule.',
    icon: Bot,
  },
  {
    number: '03',
    title: 'You approve and go live',
    description:
      'Test your website and AI agent yourself. Pay the remaining 50% on launch and start receiving qualified bookings.',
    icon: CheckCircle2,
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-[#FAF6EE] py-16 sm:py-24 border-b border-[#14213D]/12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-semibold text-[#14213D]/70 mb-2">How It Works</p>
          <h2
            className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#14213D]"
            style={{ textWrap: 'balance' }}
          >
            Live in 3 simple steps.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="rounded-2xl bg-[#F4EDE0] border border-[#14213D]/12 p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="font-mono text-sm font-semibold text-[#14213D] tabular-nums">
                      {step.number}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-[#FAF6EE] border border-[#14213D]/15 flex items-center justify-center text-[#14213D]">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#14213D] leading-snug mb-2.5">
                    {step.title}
                  </h3>
                  <p className="text-sm text-[#14213D]/75 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
