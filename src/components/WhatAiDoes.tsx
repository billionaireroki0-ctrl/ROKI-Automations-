import React from 'react';
import { BellRing, CalendarCheck, Clock, Filter, Repeat } from 'lucide-react';

const CAPABILITIES = [
  {
    id: '01',
    title: 'Answers every message 24/7',
    description:
      'Day, night, weekends, or public holidays — your AI replies in seconds on your website and WhatsApp so no enquiry goes cold.',
    icon: Clock,
    featured: true,
  },
  {
    id: '02',
    title: 'Qualifies clients (need, urgency, budget, SHA/insurance, location)',
    description:
      'Asks the right questions upfront — what service they need, how urgent it is, whether they are using SHA, insurance, or cash, and their preferred branch.',
    icon: Filter,
    featured: true,
  },
  {
    id: '03',
    title: 'Books appointments',
    description:
      'Once a client is qualified, the AI schedules their visit into an available time slot without back-and-forth phone calls.',
    icon: CalendarCheck,
    featured: false,
  },
  {
    id: '04',
    title: 'Sends confirmations + reminders',
    description:
      'Automatically sends booking confirmations and timely visit reminders so fewer clients forget or fail to show up.',
    icon: BellRing,
    featured: false,
  },
  {
    id: '05',
    title: "Follows up with clients who didn't book",
    description:
      'Gently checks back in with visitors who asked questions and went quiet, bringing ready clients back to complete their booking.',
    icon: Repeat,
    featured: false,
  },
];

export function WhatAiDoes() {
  return (
    <section id="services" className="bg-neutral-50 py-16 sm:py-24 border-b border-neutral-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-semibold text-[#008F3B] mb-2">What The AI Does</p>
          <h2
            className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#141916]"
            style={{ textWrap: 'balance' }}
          >
            Your front desk assistant that works every hour of the week.
          </h2>
          <p className="text-base text-neutral-600 mt-3 leading-relaxed">
            Built so your staff spend time serving paying clients instead of answering repetitive questions.
          </p>
        </div>

        {/* Asymmetric Bento Grid: 2 larger cards on top row, 3 cards below */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-5">
          {CAPABILITIES.map((item) => {
            const Icon = item.icon;
            const spanClass = item.featured ? 'md:col-span-3' : 'md:col-span-2';
            return (
              <article
                key={item.id}
                className={`${spanClass} rounded-2xl bg-white border border-neutral-200 p-6 sm:p-7 flex flex-col justify-between hover:border-[#00C853]/70 transition-colors`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <div className="w-11 h-11 rounded-xl bg-[#00C853]/12 text-[#008F3B] flex items-center justify-center">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-xs font-medium text-neutral-400 tabular-nums">
                      {item.id}
                    </span>
                  </div>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-[#141916] leading-snug mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
