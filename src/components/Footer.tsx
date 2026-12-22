import React from 'react';
import { COMPANY, PACKAGES, buildWhatsAppUrl } from '../data/knowledgeBase';
import { RokiLogo } from './RokiLogo';

export function Footer() {
  const whatsappUrl = buildWhatsAppUrl(
    'Hello Roki Automations, I would like to learn more about AI automation for my clinic.',
  );

  return (
    <footer className="bg-[#14213D] text-[#F4EDE0] border-t border-[#F4EDE0]/12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#F4EDE0]/12">
          <div className="md:col-span-5">
            <RokiLogo variant="dark" size="md" />
            <p className="mt-4 text-sm font-medium text-[#F4EDE0]">
              AI-powered websites, WhatsApp assistants, and voice receptionists for dental and
              medical clinics.
            </p>
            <p className="mt-2 text-sm text-[#F4EDE0]/75">
              Founder: {COMPANY.founder} · {COMPANY.location}
            </p>
            <p className="mt-1 text-xs text-[#F4EDE0]/65">
              Serving Kenya and the United States · {COMPANY.website.replace('https://', '')}
            </p>
            <p className="mt-3 text-sm">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-mono font-semibold text-[#F4EDE0] hover:underline underline-offset-4 tabular-nums"
              >
                WhatsApp: {COMPANY.whatsappDisplay}
              </a>
            </p>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#F4EDE0]/65 mb-3">
              Packages
            </p>
            <ul className="space-y-2 text-sm text-[#F4EDE0]/85 tabular-nums">
              {PACKAGES.map((pkg) => (
                <li key={pkg.id}>
                  <a
                    href="#pricing"
                    className="hover:text-[#F4EDE0] hover:underline underline-offset-4 transition-colors"
                  >
                    {pkg.name} — {pkg.price}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-[#F4EDE0]/65">
              50% M-Pesa deposit to begin. Remaining 50% on launch.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#F4EDE0]/65 mb-3">
              Navigation
            </p>
            <ul className="space-y-2 text-sm text-[#F4EDE0]/85">
              <li>
                <a href="#services" className="hover:text-[#F4EDE0] hover:underline underline-offset-4 transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-[#F4EDE0] hover:underline underline-offset-4 transition-colors">
                  Packages
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="hover:text-[#F4EDE0] hover:underline underline-offset-4 transition-colors">
                  How We Work
                </a>
              </li>
              <li>
                <a href="#demo" className="hover:text-[#F4EDE0] hover:underline underline-offset-4 transition-colors">
                  Live Demo
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#F4EDE0] hover:underline underline-offset-4 transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#F4EDE0]/70">
          <p>&copy; {new Date().getFullYear()} {COMPANY.name}. All rights reserved.</p>
          <p>Dental clinics and medical clinics only · {COMPANY.timezone} timezone.</p>
        </div>
      </div>
    </footer>
  );
}
