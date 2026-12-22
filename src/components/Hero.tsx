import React from 'react';
import { ArrowRight, CheckCircle2, MessageCircle } from 'lucide-react';
import { COMPANY, buildWhatsAppUrl } from '../data/knowledgeBase';
import { RokiHeroAccent, RokiLogoMark } from './RokiLogo';

export function Hero() {
  const whatsappUrl = buildWhatsAppUrl(
    'Hello Roki Automations, I would like to learn how AI automation can help my dental or medical clinic.',
  );

  return (
    <section className="relative overflow-hidden bg-[#14213D] text-[#F4EDE0]">
      <RokiHeroAccent />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-12 pb-14 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="text-sm font-medium text-[#F4EDE0]/80 tracking-wide mb-4">
                Dental &amp; Medical Clinics · Kenya &amp; the United States · {COMPANY.location}
              </p>

              <h1
                className="font-display font-extrabold tracking-tight text-[#F4EDE0] leading-[1.06] mb-5"
                style={{
                  fontSize: 'clamp(2.25rem, 4.8vw, 3.65rem)',
                  textWrap: 'balance',
                }}
              >
                Your Next Customer Should Never Hear Silence.
              </h1>

              <p className="text-base sm:text-lg text-[#F4EDE0]/85 leading-relaxed max-w-2xl mb-8">
                Never miss another patient enquiry. Roki Automations helps dental and medical
                clinics respond faster with AI-powered websites, WhatsApp assistants, and voice
                receptionists.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 mb-5">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3.5 text-base font-bold text-[#14213D] bg-[#FF6B5B] hover:bg-[#F25A49] active:scale-[0.99] rounded-xl transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4EDE0]"
                >
                  Book a Discovery Call
                  <ArrowRight className="w-4 h-4 text-[#14213D]" aria-hidden="true" />
                </a>

                <a
                  href="#demo"
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3.5 text-base font-semibold text-[#F4EDE0] bg-[#F4EDE0]/8 hover:bg-[#F4EDE0]/14 border border-[#F4EDE0]/25 rounded-xl transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4EDE0]"
                >
                  Try Live Demo
                </a>
              </div>

              <div className="mb-8">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-[#F4EDE0]/80 hover:text-[#F4EDE0] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#F4EDE0] shrink-0" aria-hidden="true" />
                  <span>
                    Or message David on WhatsApp:{' '}
                    <span className="font-mono font-semibold text-[#F4EDE0] underline underline-offset-4 decoration-[#F4EDE0]/50 tabular-nums">
                      {COMPANY.whatsappDisplay}
                    </span>
                  </span>
                </a>
              </div>
            </div>

            <dl className="grid grid-cols-3 gap-4 sm:gap-8 pt-6 border-t border-[#F4EDE0]/15 max-w-xl">
              <div>
                <dt className="text-xs sm:text-sm text-[#F4EDE0]/70">Built strictly for</dt>
                <dd className="font-display text-lg sm:text-2xl font-bold text-[#F4EDE0] mt-0.5">
                  Dental &amp; Medical
                </dd>
              </div>
              <div>
                <dt className="text-xs sm:text-sm text-[#F4EDE0]/70">Target markets</dt>
                <dd className="font-display text-lg sm:text-2xl font-bold text-[#F4EDE0] mt-0.5">
                  Kenya &amp; US
                </dd>
              </div>
              <div>
                <dt className="text-xs sm:text-sm text-[#F4EDE0]/70">Start with</dt>
                <dd className="font-display text-lg sm:text-2xl font-bold text-[#F4EDE0] tabular-nums mt-0.5">
                  15-min Call
                </dd>
              </div>
            </dl>
          </div>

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
                        After-Hours Clinic Enquiry
                      </p>
                      <p className="text-xs text-[#F4EDE0]/70">
                        Illustrative WhatsApp &amp; Website Preview
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 space-y-4">
                  <div className="rounded-xl bg-[#14213D] border border-[#F4EDE0]/12 p-4">
                    <p className="text-xs font-medium text-[#F4EDE0]/65 mb-1">
                      10:42 PM · Incoming enquiry
                    </p>
                    <p className="text-sm text-[#F4EDE0]">
                      “Hi, do you take SHA or private insurance for a dental consultation tomorrow?”
                    </p>
                  </div>

                  <div className="rounded-xl bg-[#F4EDE0] text-[#14213D] p-4">
                    <p className="text-xs font-semibold text-[#14213D]/70 mb-1">
                      Automated reply · Instant response
                    </p>
                    <p className="text-sm text-[#14213D] font-medium">
                      Shares your clinic’s approved insurance rules, asks preferred time, and notes
                      urgent pain enquiries should contact the clinic directly or seek urgent care.
                    </p>
                  </div>

                  <div className="rounded-xl bg-[#14213D] border border-[#F4EDE0]/15 p-4 flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#F4EDE0] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-semibold text-[#F4EDE0]">
                        Enquiry Ready for Your Front Desk
                      </p>
                      <p className="text-xs text-[#F4EDE0]/70 mt-0.5">
                        Name, clinic need, insurance/cash preference, and requested callback window.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-[#F4EDE0]/15 flex items-center justify-between gap-4">
                <span className="text-xs text-[#F4EDE0]/70">
                  Illustrative preview · No medical advice
                </span>
                <a
                  href="#demo"
                  className="text-sm font-semibold text-[#F4EDE0] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
                >
                  Open Live Demo
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
