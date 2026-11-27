import React from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';

const WITHOUT_ROKI = [
  {
    title: 'Missed calls',
    detail: 'Clients message after 5 PM or during busy hours, get no reply, and move on to your competitor.',
  },
  {
    title: 'Time-wasters',
    detail: 'Your staff spend hours chatting with people who are only window shopping or cannot afford your service.',
  },
  {
    title: 'No follow-up',
    detail: 'Interested people ask for prices, get busy, and forget to book because nobody follows up.',
  },
];

const WITH_ROKI = [
  {
    title: 'Every message answered',
    detail: 'Your AI replies on your website and WhatsApp within seconds, 24 hours a day, 7 days a week.',
  },
  {
    title: 'Only qualified clients',
    detail: 'Your team only talks to people whose need, urgency, SHA/insurance or budget, and timing are already confirmed.',
  },
  {
    title: 'Automatic booking',
    detail: 'Ready clients pick a time, receive instant confirmations and reminders, and show up prepared.',
  },
];

export function WhyRoki() {
  return (
    <section className="bg-white py-16 sm:py-24 border-b border-neutral-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-semibold text-[#008F3B] mb-2">Why Roki</p>
          <h2
            className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#141916]"
            style={{ textWrap: 'balance' }}
          >
            Stop losing ready clients to slow replies.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {/* Without Roki */}
          <div className="rounded-2xl bg-neutral-50 border border-neutral-200 p-6 sm:p-8">
            <h3 className="font-display text-xl font-bold text-[#141916] pb-4 border-b border-neutral-200">
              Without Roki
            </h3>
            <ul className="mt-6 space-y-5">
              {WITHOUT_ROKI.map((item) => (
                <li key={item.title} className="flex items-start gap-3.5">
                  <XCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-display font-semibold text-[#141916] text-base">
                      {item.title}
                    </p>
                    <p className="text-sm text-neutral-600 leading-relaxed mt-1">
                      {item.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* With Roki */}
          <div className="rounded-2xl bg-[#121714] text-white border border-[#00C853] p-6 sm:p-8">
            <h3 className="font-display text-xl font-bold text-white pb-4 border-b border-white/12">
              With Roki
            </h3>
            <ul className="mt-6 space-y-5">
              {WITH_ROKI.map((item) => (
                <li key={item.title} className="flex items-start gap-3.5">
                  <CheckCircle2 className="w-5 h-5 text-[#00C853] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-display font-semibold text-white text-base">
                      {item.title}
                    </p>
                    <p className="text-sm text-neutral-300 leading-relaxed mt-1">
                      {item.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
