import React from 'react';
import { Banknote, Bot, CheckCircle2, FileBarChart2 } from 'lucide-react';

const STEPS = [
  {
    number: '01',
    title: 'Pay 50% deposit via M-Pesa to start',
    description:
      'Pick your package and pay 50% via M-Pesa. We kick off your website and AI setup the same day.',
    icon: Banknote,
  },
  {
    number: '02',
    title: 'We build & train your AI in 3-10 days',
    description:
      'We design your mobile-first website and train your AI agent on your exact services, prices, and booking rules.',
    icon: Bot,
  },
  {
    number: '03',
    title: 'Pay balance on launch',
    description:
      'Test your website and live AI agent yourself. Once you approve everything, pay the remaining 50% and go live.',
    icon: CheckCircle2,
  },
  {
    number: '04',
    title: 'Monthly management keeps AI running + monthly qualified clients report',
    description:
      'We monitor chats, refine replies, keep uptime steady, and send you a clear monthly report of qualified clients.',
    icon: FileBarChart2,
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-white py-16 sm:py-24 border-b border-neutral-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-semibold text-[#008F3B] mb-2">How It Works</p>
          <h2
            className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#141916]"
            style={{ textWrap: 'balance' }}
          >
            From M-Pesa deposit to a live AI website in 3 to 10 days.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="rounded-2xl bg-neutral-50 border border-neutral-200 p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="font-mono text-sm font-semibold text-[#008F3B] tabular-nums">
                      {step.number}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-white border border-neutral-200 flex items-center justify-center text-[#141916]">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#141916] leading-snug mb-2.5">
                    {step.title}
                  </h3>
                  <p className="text-sm text-neutral-600 leading-relaxed">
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
