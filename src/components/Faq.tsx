import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { OBJECTION_FAQS } from '../data/knowledgeBase';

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
            Straight answers for clinic owners.
          </h2>
          <p className="text-sm sm:text-base text-[#14213D]/75 mt-2">
            No hype, no hidden terms — just honest answers before you book a 15-minute call with
            David.
          </p>
        </div>

        <div className="divide-y divide-[#14213D]/12 rounded-2xl bg-[#F4EDE0] border border-[#14213D]/15 overflow-hidden">
          {OBJECTION_FAQS.map((item, index) => {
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
