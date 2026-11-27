import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FaqItem {
  question: string;
  answer: string;
}

const FAQS: FaqItem[] = [
  {
    question: 'How fast?',
    answer:
      'We launch in 3 to 10 days depending on your tier: 3-4 days for Starter, 5-7 days for Growth, and 7-10 days for Premium.',
  },
  {
    question: 'Do I need a website already?',
    answer:
      'No. We build your complete mobile-first website and connect the AI agent from scratch. If you already have a website, we can also upgrade it with the AI qualification system.',
  },
  {
    question: 'What if AI makes a mistake?',
    answer:
      'We train your AI strictly on your approved services, prices, opening hours, and SHA/insurance rules before launch. During monthly management, we review conversations and tune replies so the AI stays accurate and never guesses.',
  },
  {
    question: 'How do I pay?',
    answer:
      'You pay a 50% deposit via M-Pesa to start, pay the remaining 50% balance when your website and AI launch, and then pay the monthly management fee (35% of website value) to keep everything running with monthly reports.',
  },
];

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id="faq" className="bg-neutral-50 py-16 sm:py-24 border-b border-neutral-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="mb-10">
          <p className="text-sm font-semibold text-[#008F3B] mb-2">FAQ</p>
          <h2
            className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#141916]"
            style={{ textWrap: 'balance' }}
          >
            Straight answers before you start.
          </h2>
        </div>

        <div className="divide-y divide-neutral-200 rounded-2xl bg-white border border-neutral-200 overflow-hidden">
          {FAQS.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${index}`}
                  onClick={() => toggle(index)}
                  className="w-full min-h-[60px] px-6 py-5 flex items-center justify-between gap-4 text-left hover:bg-neutral-50 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#00C853]"
                >
                  <span className="font-display text-base sm:text-lg font-bold text-[#141916]">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-neutral-500 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#008F3B]' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div
                    id={`faq-panel-${index}`}
                    className="px-6 pb-6 pt-1 text-sm sm:text-base text-neutral-600 leading-relaxed"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
