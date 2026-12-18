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
      'We train your AI strictly on your approved services, prices, opening hours, and SHA/insurance rules before launch, and tune replies so the AI stays accurate and never guesses.',
  },
  {
    question: 'How do I pay?',
    answer:
      'Pay a 50% deposit via M-Pesa to start, pay the remaining 50% balance when you approve and go live, and then pay the flat monthly fee (KSh 12,000 to KSh 20,000/mo depending on your tier).',
  },
];

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id="faq" className="bg-[#FAF6EE] py-16 sm:py-24 border-b border-[#14213D]/12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="mb-10">
          <p className="text-sm font-semibold text-[#14213D]/70 mb-2">FAQ</p>
          <h2
            className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#14213D]"
            style={{ textWrap: 'balance' }}
          >
            Straight answers before you start.
          </h2>
        </div>

        <div className="divide-y divide-[#14213D]/12 rounded-2xl bg-[#F4EDE0] border border-[#14213D]/15 overflow-hidden">
          {FAQS.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${index}`}
                  onClick={() => toggle(index)}
                  className="w-full min-h-[60px] px-6 py-5 flex items-center justify-between gap-4 text-left hover:bg-[#FAF6EE]/60 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#14213D]"
                >
                  <span className="font-display text-base sm:text-lg font-bold text-[#14213D]">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#14213D]/70 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#14213D]' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div
                    id={`faq-panel-${index}`}
                    className="px-6 pb-6 pt-1 text-sm sm:text-base text-[#14213D]/80 leading-relaxed"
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
