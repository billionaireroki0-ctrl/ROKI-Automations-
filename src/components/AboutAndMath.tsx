import React from 'react';
import { COMPANY } from '../data/knowledgeBase';

const LOSS_POINTS = [
  'Calls go unanswered during busy clinic hours.',
  'WhatsApp messages sit unanswered between appointments.',
  'Patients reach out after working hours.',
  'Staff forget to follow up with interested enquiries.',
  'Confirmations and reminders are still sent manually.',
];

export function AboutAndMath() {
  return (
    <section id="about" className="bg-[#14213D] text-[#F4EDE0] py-16 sm:py-24 border-b border-[#F4EDE0]/12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-6">
            <p className="text-sm font-semibold text-[#F4EDE0]/70 mb-2">About {COMPANY.name}</p>
            <h2
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F4EDE0] mb-5"
              style={{ textWrap: 'balance' }}
            >
              Built to help clinics respond faster and stay organized.
            </h2>
            <p className="text-base text-[#F4EDE0]/85 leading-relaxed mb-4">
              Founded by <strong className="text-[#F4EDE0]">{COMPANY.founder}</strong> in{' '}
              <strong className="text-[#F4EDE0]">{COMPANY.location}</strong>, {COMPANY.name} works
              exclusively with dental clinics and medical clinics across {COMPANY.markets}.
            </p>
            <p className="text-base text-[#F4EDE0]/80 leading-relaxed mb-6">
              Our mission is to help clinics become more responsive and efficient through practical
              AI automation — reducing missed calls, delayed WhatsApp replies, and manual front-desk
              follow-up.
            </p>

            <ul className="space-y-2.5 text-sm text-[#F4EDE0]/80 border-t border-[#F4EDE0]/15 pt-5">
              {LOSS_POINTS.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#F4EDE0]/70 shrink-0" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl bg-[#1C2C50] border border-[#F4EDE0]/15 p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#F4EDE0]/70 mb-2">
                Illustrative Example
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F4EDE0] leading-tight mb-6">
                What missed enquiries can add up to in a month
              </h3>

              <div className="space-y-4 font-mono tabular-nums">
                <div className="rounded-xl bg-[#14213D] border border-[#F4EDE0]/12 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <span className="text-sm text-[#F4EDE0]/75 font-sans">
                    3 missed calls × 30 days
                  </span>
                  <span className="text-lg sm:text-xl font-bold text-[#F4EDE0]">
                    90 missed opportunities
                  </span>
                </div>

                <div className="rounded-xl bg-[#F4EDE0] text-[#14213D] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <span className="text-sm text-[#14213D]/80 font-sans">
                    90 × KSh 2,000 potential revenue
                  </span>
                  <span className="text-xl sm:text-2xl font-extrabold text-[#14213D]">
                    KSh 180,000 / month
                  </span>
                </div>
              </div>

              <p className="mt-5 text-xs text-[#F4EDE0]/70 leading-relaxed">
                This is an illustration, not a guaranteed loss or revenue result. Actual enquiry
                volumes and patient values vary by clinic.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
