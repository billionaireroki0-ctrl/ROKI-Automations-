import React from 'react';
import { ArrowRight, CheckCircle2, MessageCircle } from 'lucide-react';
import { RokiHeroAccent, RokiLogoMark } from './RokiLogo';

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#14213D] text-[#F4EDE0]">
      <RokiHeroAccent />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-12 pb-14 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left column: Headline, value prop, CTAs, stats */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="text-sm font-medium text-[#F4EDE0]/80 tracking-wide mb-4">
                AI Websites For Clinics &amp; Salons · Rongai, Nairobi
              </p>

              <h1
                className="font-display font-extrabold tracking-tight text-[#F4EDE0] leading-[1.06] mb-5"
                style={{
                  fontSize: 'clamp(2.25rem, 4.8vw, 3.75rem)',
                  textWrap: 'balance',
                }}
              >
                Never Miss A Client Again.
              </h1>

              <p className="text-base sm:text-lg text-[#F4EDE0]/85 leading-relaxed max-w-2xl mb-4">
                We build websites with AI agents that answer, qualify, book &amp; follow up with
                your clients — 24/7, so your front desk only talks to ready-to-book clients.
              </p>

              <p className="text-sm text-[#F4EDE0]/70 leading-relaxed max-w-xl mb-8">
                No clinic or salon should lose a client because they were too slow to reply.
              </p>

              {/* Coral #FF6B5B ONLY on "Try Live Demo" and "Get My Free Demo" */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 mb-5">
                <a
                  href="#demo"
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3.5 text-base font-bold text-[#14213D] bg-[#FF6B5B] hover:bg-[#F25A49] active:scale-[0.99] rounded-xl transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4EDE0]"
                >
                  Try Live Demo
                  <ArrowRight className="w-4 h-4 text-[#14213D]" aria-hidden="true" />
                </a>

                <a
                  href="#pricing"
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3.5 text-base font-semibold text-[#F4EDE0] bg-[#F4EDE0]/8 hover:bg-[#F4EDE0]/14 border border-[#F4EDE0]/25 rounded-xl transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4EDE0]"
                >
                  See Pricing
                </a>
              </div>

              <div className="mb-8">
                <a
                  href="https://wa.me/254713260939?text=Hi%20Roki%20Automations%2C%20I%27d%20like%20to%20get%20an%20AI%20website%20for%20my%20clinic%20or%20salon."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-[#F4EDE0]/80 hover:text-[#F4EDE0] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#F4EDE0] shrink-0" aria-hidden="true" />
                  <span>
                    Or talk on WhatsApp:{' '}
                    <span className="font-mono font-semibold text-[#F4EDE0] underline underline-offset-4 decoration-[#F4EDE0]/50 tabular-nums">
                      0713260939
                    </span>
                  </span>
                </a>
              </div>
            </div>

            {/* Clean stats row */}
            <dl className="grid grid-cols-3 gap-4 sm:gap-8 pt-6 border-t border-[#F4EDE0]/15 max-w-xl">
              <div>
                <dt className="text-xs sm:text-sm text-[#F4EDE0]/70">Clear packages</dt>
                <dd className="font-display text-xl sm:text-2xl font-bold text-[#F4EDE0] tabular-nums mt-0.5">
                  3 tiers
                </dd>
              </div>
              <div>
                <dt className="text-xs sm:text-sm text-[#F4EDE0]/70">Client replies</dt>
                <dd className="font-display text-xl sm:text-2xl font-bold text-[#F4EDE0] tabular-nums mt-0.5">
                  24/7 AI
                </dd>
              </div>
              <div>
                <dt className="text-xs sm:text-sm text-[#F4EDE0]/70">Fast delivery</dt>
                <dd className="font-display text-xl sm:text-2xl font-bold text-[#F4EDE0] tabular-nums mt-0.5">
                  3-10 day launch
                </dd>
              </div>
            </dl>
          </div>

          {/* Right column: Kept 10:42 PM tooth pain, SHA, 9:00 AM slot example */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="h-full rounded-2xl bg-[#1C2C50] border border-[#F4EDE0]/15 p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#F4EDE0]/15">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-[#F4EDE0] flex items-center justify-center shrink-0">
                      <RokiLogoMark variant="light" className="w-7 h-7" />
                    </div>
                    <div>
                      <p className="font-display font-semibold text-[#F4EDE0] text-base">
                        Client Qualification Flow
                      </p>
                      <p className="text-xs text-[#F4EDE0]/70">
                        Website + WhatsApp AI Assistant
                      </p>
                    </div>
                  </div>
                </div>

                {/* 10:42 PM tooth pain + SHA + 9:00 AM slot */}
                <div className="mt-6 space-y-4">
                  <div className="rounded-xl bg-[#14213D] border border-[#F4EDE0]/12 p-4">
                    <p className="text-xs font-medium text-[#F4EDE0]/65 mb-1">
                      10:42 PM · Incoming client message
                    </p>
                    <p className="text-sm text-[#F4EDE0]">
                      “Hi, I have tooth pain. Are you open tomorrow and do you take SHA?”
                    </p>
                  </div>

                  <div className="rounded-xl bg-[#F4EDE0] text-[#14213D] p-4">
                    <p className="text-xs font-semibold text-[#14213D]/70 mb-1">
                      10:42 PM · Roki AI replied in 3 seconds
                    </p>
                    <p className="text-sm text-[#14213D] font-medium">
                      Checked urgency, confirmed SHA coverage, and offered 9:00 AM or 11:30 AM slot.
                    </p>
                  </div>

                  <div className="rounded-xl bg-[#14213D] border border-[#F4EDE0]/15 p-4 flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#F4EDE0] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-semibold text-[#F4EDE0]">
                        Qualified Client Booked · 9:00 AM
                      </p>
                      <p className="text-xs text-[#F4EDE0]/70 mt-0.5">
                        Dental Checkup · Urgent · SHA Verified · Reminder Scheduled
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-[#F4EDE0]/15 flex items-center justify-between gap-4">
                <span className="text-xs text-[#F4EDE0]/70">
                  See it in action below
                </span>
                <a
                  href="#after-hours"
                  className="text-sm font-semibold text-[#F4EDE0] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
                >
                  Read 10:42 PM Chat
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
