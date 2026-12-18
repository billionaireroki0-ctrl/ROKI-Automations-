import React from 'react';
import { CheckCheck } from 'lucide-react';
import { RokiLogoMark } from './RokiLogo';

const CHAT_THREAD = [
  {
    sender: 'patient' as const,
    time: '10:42 PM',
    text: 'Hi, I have tooth pain. Are you open tomorrow and do you take SHA?',
  },
  {
    sender: 'ai' as const,
    time: '10:42 PM',
    text: 'Habari! Yes, we open at 8:00 AM tomorrow and we accept SHA. Is the pain severe tonight or can you come in the morning?',
  },
  {
    sender: 'patient' as const,
    time: '10:43 PM',
    text: 'It started this evening, I can come early morning with my SHA card.',
  },
  {
    sender: 'ai' as const,
    time: '10:43 PM',
    text: "Perfect — I've reserved the 9:00 AM urgent dental slot for you. Bring your ID and SHA details, and we'll send a reminder at 7:30 AM.",
  },
];

export function NightInquirySection() {
  return (
    <section id="after-hours" className="bg-[#FAF6EE] py-16 sm:py-24 border-b border-[#14213D]/12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-sm font-semibold text-[#14213D]/70 mb-2">After-Hours Example</p>
          <h2
            className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#14213D]"
            style={{ textWrap: 'balance' }}
          >
            What happens when a patient messages at 10:42 PM
          </h2>
        </div>

        <div className="rounded-3xl overflow-hidden border border-[#14213D]/20 bg-[#F4EDE0] shadow-sm">
          {/* Chat Header */}
          <div className="bg-[#14213D] text-[#F4EDE0] px-5 py-4 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#F4EDE0] flex items-center justify-center shrink-0">
                <RokiLogoMark variant="light" className="w-6 h-6" />
              </div>
              <div>
                <p className="font-display font-semibold text-sm sm:text-base text-[#F4EDE0]">
                  Clinic WhatsApp · 10:42 PM
                </p>
                <p className="text-xs text-[#F4EDE0]/75">
                  Staff asleep · AI Agent handling the booking
                </p>
              </div>
            </div>
            <span className="font-mono text-xs bg-[#F4EDE0]/15 text-[#F4EDE0] px-3 py-1 rounded tabular-nums shrink-0">
              9:00 AM Slot Booked
            </span>
          </div>

          {/* Chat Thread */}
          <div className="p-5 sm:p-7 space-y-3.5">
            {CHAT_THREAD.map((item, idx) => {
              const isPatient = item.sender === 'patient';
              return (
                <div
                  key={idx}
                  className={`flex ${isPatient ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[88%] sm:max-w-[75%] rounded-2xl px-4 py-3 text-sm sm:text-base leading-relaxed shadow-[0_1px_1px_rgba(20,33,61,0.08)] ${
                      isPatient
                        ? 'bg-[#14213D] text-[#F4EDE0] rounded-tr-xs'
                        : 'bg-[#FAF6EE] text-[#14213D] border border-[#14213D]/12 rounded-tl-xs'
                    }`}
                  >
                    <p>{item.text}</p>
                    <div
                      className={`flex items-center justify-end gap-1 mt-1.5 text-[11px] tabular-nums ${
                        isPatient ? 'text-[#F4EDE0]/70' : 'text-[#14213D]/60'
                      }`}
                    >
                      <span>{item.time}</span>
                      {isPatient && (
                        <CheckCheck className="w-3.5 h-3.5 text-[#F4EDE0]" aria-hidden="true" />
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
