import React from 'react';
import { RokiLogo } from './RokiLogo';

export function Footer() {
  return (
    <footer className="bg-[#14213D] text-[#F4EDE0] border-t border-[#F4EDE0]/12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#F4EDE0]/12">
          {/* Brand + Location + Tagline */}
          <div className="md:col-span-5">
            <RokiLogo variant="dark" size="md" />
            <p className="mt-4 text-base font-medium text-[#F4EDE0]">
              Websites + AI Agents That Qualify Clients
            </p>
            <p className="mt-2 text-sm text-[#F4EDE0]/70">
              Rongai, Nairobi · Kenya
            </p>
            <p className="mt-2 text-sm">
              <a
                href="https://wa.me/254713260939?text=Hi%20Roki%20Automations%2C%20I%27d%20like%20to%20learn%20more%20about%20an%20AI%20website."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-mono font-semibold text-[#F4EDE0] hover:underline underline-offset-4 tabular-nums"
              >
                WhatsApp: 0713260939
              </a>
            </p>
          </div>

          {/* Simplified tiers summary */}
          <div className="md:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#F4EDE0]/65 mb-3">
              Packages
            </p>
            <ul className="space-y-2 text-sm text-[#F4EDE0]/85 tabular-nums">
              <li>
                <a href="#pricing" className="hover:text-[#F4EDE0] hover:underline underline-offset-4 transition-colors">
                  Starter — KSh 65,000 once + KSh 12,000/mo
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-[#F4EDE0] hover:underline underline-offset-4 transition-colors">
                  Growth — KSh 80,000 once + KSh 16,000/mo
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-[#F4EDE0] hover:underline underline-offset-4 transition-colors">
                  Premium — KSh 100,000 once + KSh 20,000/mo
                </a>
              </li>
            </ul>
          </div>

          {/* Quick links */}
          <div className="md:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#F4EDE0]/65 mb-3">
              Navigation
            </p>
            <ul className="space-y-2 text-sm text-[#F4EDE0]/85">
              <li>
                <a href="#demo" className="hover:text-[#F4EDE0] hover:underline underline-offset-4 transition-colors">
                  Demo
                </a>
              </li>
              <li>
                <a href="#after-hours" className="hover:text-[#F4EDE0] hover:underline underline-offset-4 transition-colors">
                  10:42 PM Flow
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="hover:text-[#F4EDE0] hover:underline underline-offset-4 transition-colors">
                  How It Works
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-[#F4EDE0] hover:underline underline-offset-4 transition-colors">
                  Pricing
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
          <p>&copy; {new Date().getFullYear()} Roki Automations. All rights reserved.</p>
          <p>No clinic or salon should lose a client because they were too slow to reply.</p>
        </div>
      </div>
    </footer>
  );
}
