import React from 'react';
import { ArrowRight, CheckCircle2, MessageCircle, Play } from 'lucide-react';
import { RokiGreenHeroAccent, RokiLogoMark } from './RokiLogo';

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#121714] text-white">
      {/* Subtle green-background logo accent */}
      <RokiGreenHeroAccent />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-12 pb-14 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left column: Value proposition, mission, CTAs, stats */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="text-sm font-medium text-[#00C853] tracking-wide mb-4">
                AI Websites For Clinics in Kenya · Rongai, Nairobi
              </p>

              <h1
                className="font-display font-extrabold tracking-tight text-white leading-[1.06] mb-5"
                style={{
                  fontSize: 'clamp(2.25rem, 4.8vw, 3.75rem)',
                  textWrap: 'balance',
                }}
              >
                Never Miss A Client Again.
              </h1>

              <p className="text-base sm:text-lg text-neutral-300 leading-relaxed max-w-2xl mb-4">
                We build clinic websites with AI agents that answer, qualify, book &amp; follow up with
                your patients — 24/7, so your front desk only talks to real, ready-to-book patients.
              </p>

              <p className="text-sm text-neutral-400 leading-relaxed max-w-xl mb-8">
                No clinic should lose a patient because they were too slow to reply.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 mb-5">
                <a
                  href="#pricing"
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3.5 text-base font-bold text-[#0B140E] bg-[#00C853] hover:bg-[#00B54B] active:scale-[0.99] rounded-xl transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  See Pricing
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href="#demo"
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3.5 text-base font-semibold text-white bg-white/8 hover:bg-white/14 border border-white/15 rounded-xl transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00C853]"
                >
                  <Play className="w-4 h-4 text-[#00C853]" aria-hidden="true" />
                  Watch 60-sec Demo
                </a>
              </div>

              <div className="mb-8">
                <a
                  href="https://wa.me/254713260939?text=Hi%20Roki%20Automations%2C%20I%27d%20like%20to%20get%20an%20AI%20website%20for%20my%20clinic."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-neutral-300 hover:text-[#00C853] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#00C853] shrink-0" aria-hidden="true" />
                  <span>
                    Or talk to us directly on WhatsApp:{' '}
                    <span className="font-mono font-semibold text-white underline underline-offset-4 decoration-[#00C853] tabular-nums">
                      0713260939
                    </span>
                  </span>
                </a>
              </div>
            </div>

            {/* Clean stats row */}
            <dl className="grid grid-cols-3 gap-4 sm:gap-8 pt-6 border-t border-white/12 max-w-xl">
              <div>
                <dt className="text-xs sm:text-sm text-neutral-400">Clear packages</dt>
                <dd className="font-display text-xl sm:text-2xl font-bold text-white tabular-nums mt-0.5">
                  3 tiers
                </dd>
              </div>
              <div>
                <dt className="text-xs sm:text-sm text-neutral-400">Client replies</dt>
                <dd className="font-display text-xl sm:text-2xl font-bold text-[#00C853] tabular-nums mt-0.5">
                  24/7 AI
                </dd>
              </div>
              <div>
                <dt className="text-xs sm:text-sm text-neutral-400">Fast delivery</dt>
                <dd className="font-display text-xl sm:text-2xl font-bold text-white tabular-nums mt-0.5">
                  3-10 day launch
                </dd>
              </div>
            </dl>
          </div>

          {/* Right column: Subtle green-accented Qualification Snapshot */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="h-full rounded-2xl bg-[#1A211D] border border-white/10 p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-4 pb-5 border-b border-white/10">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-[#00C853] flex items-center justify-center shrink-0">
                      <RokiLogoMark variant="light" className="w-7 h-7" />
                    </div>
                    <div>
                      <p className="font-display font-semibold text-white text-base">
                        Client Qualification Flow
                      </p>
                      <p className="text-xs text-neutral-400">
                        Website + WhatsApp AI Assistant
                      </p>
                    </div>
                  </div>
                </div>

                {/* Clean 3-step preview */}
                <div className="mt-6 space-y-4">
                  <div className="rounded-xl bg-[#121714] border border-white/8 p-4">
                    <p className="text-xs font-medium text-neutral-400 mb-1">
                      10:42 PM · Incoming client message
                    </p>
                    <p className="text-sm text-white">
                      “Hi, I have tooth pain. Are you open tomorrow and do you take SHA?”
                    </p>
                  </div>

                  <div className="rounded-xl bg-[#00C853]/12 border border-[#00C853]/30 p-4">
                    <p className="text-xs font-semibold text-[#00C853] mb-1">
                      10:42 PM · Roki AI replied in 3 seconds
                    </p>
                    <p className="text-sm text-neutral-100">
                      Checked urgency, confirmed SHA coverage, and offered 9:00 AM or 11:30 AM slot.
                    </p>
                  </div>

                  <div className="rounded-xl bg-[#121714] border border-white/8 p-4 flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#00C853] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-semibold text-white">
                        Qualified Client Booked · 9:00 AM
                      </p>
                      <p className="text-xs text-neutral-400 mt-0.5">
                        Dental Checkup · Urgent · SHA Verified · Reminder Scheduled
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-white/10 flex items-center justify-between gap-4">
                <span className="text-xs text-neutral-400">
                  Ready to test it yourself?
                </span>
                <a
                  href="#demo"
                  className="text-sm font-semibold text-[#00C853] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
                >
                  Try Live Demo
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
