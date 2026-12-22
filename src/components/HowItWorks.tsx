import React from 'react';
import { Banknote, Bot, CalendarClock, CheckCircle2, ShieldCheck } from 'lucide-react';
import { HOW_WE_WORK } from '../data/knowledgeBase';

const STEP_ICONS = [CalendarClock, Banknote, Bot, ShieldCheck, CheckCircle2];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-[#F4EDE0] py-16 sm:py-24 border-b border-[#14213D]/12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-semibold text-[#14213D]/70 mb-2">How We Work</p>
          <h2
            className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#14213D]"
            style={{ textWrap: 'balance' }}
          >
            From discovery call to launch in 5 clear steps.
          </h2>
          <p className="text-sm sm:text-base text-[#14213D]/75 mt-3 leading-relaxed">
            Build timelines are estimates and are always confirmed by David before work begins.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5 items-stretch">
          {HOW_WE_WORK.map((step, index) => {
            const Icon = STEP_ICONS[index] ?? CheckCircle2;
            return (
              <div
                key={step.number}
                className="rounded-2xl bg-[#FAF6EE] border border-[#14213D]/15 p-5 sm:p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-sm font-semibold text-[#14213D] tabular-nums">
                      {step.number}
                    </span>
                    <div className="w-9 h-9 rounded-xl bg-[#F4EDE0] border border-[#14213D]/15 flex items-center justify-center text-[#14213D]">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </div>
                  </div>
                  <h3 className="font-display text-base font-bold text-[#14213D] leading-snug mb-2">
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
