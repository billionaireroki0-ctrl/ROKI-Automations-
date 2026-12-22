import React from 'react';
import {
  BarChart3,
  BellRing,
  Globe,
  MessageSquare,
  PhoneCall,
  Repeat,
  ArrowUpRight,
} from 'lucide-react';
import { SERVICES, buildWhatsAppUrl } from '../data/knowledgeBase';

const SERVICE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  'website-ai': Globe,
  'whatsapp-ai': MessageSquare,
  'voice-receptionist': PhoneCall,
  reminders: BellRing,
  'follow-up': Repeat,
  'monthly-reports': BarChart3,
};

export function ServicesSection() {
  return (
    <section id="services" className="bg-[#FAF6EE] py-16 sm:py-24 border-b border-[#14213D]/12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-semibold text-[#14213D]/70 mb-2">Services</p>
          <h2
            className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#14213D]"
            style={{ textWrap: 'balance' }}
          >
            Practical AI automation for dental and medical clinics.
          </h2>
          <p className="text-base text-[#14213D]/75 mt-3 leading-relaxed">
            Every system is built around your clinic’s real services, approved prices, and booking
            rules. Ask directly about any service on WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {SERVICES.map((service) => {
            const Icon = SERVICE_ICONS[service.id] ?? Globe;
            const askUrl = buildWhatsAppUrl(service.askMessage);

            return (
              <div
                key={service.id}
                className="rounded-2xl bg-[#F4EDE0] border border-[#14213D]/15 p-6 flex flex-col justify-between transition-colors hover:border-[#14213D]/40"
              >
                <div>
                  <div className="w-11 h-11 rounded-xl bg-[#14213D] text-[#F4EDE0] flex items-center justify-center mb-5">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#14213D] leading-snug mb-2.5">
                    {service.name}
                  </h3>
                  <p className="text-sm text-[#14213D]/80 leading-relaxed mb-4">
                    {service.description}
                  </p>
                  <p className="text-xs font-medium text-[#14213D]/65 leading-relaxed">
                    {service.pricingNote}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-[#14213D]/12">
                  <a
                    href={askUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-bold text-[#14213D] bg-[#FAF6EE] hover:bg-[#14213D] hover:text-[#F4EDE0] border border-[#14213D]/25 rounded-xl transition-colors"
                  >
                    Ask About This Service
                    <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
