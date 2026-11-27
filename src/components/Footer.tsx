import React from 'react';
import { RokiLogo } from './RokiLogo';

export function Footer() {
  return (
    <footer className="bg-[#121714] text-white border-t border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/10">
          {/* Brand + Location + Tagline */}
          <div className="md:col-span-5">
            <RokiLogo variant="dark" size="md" />
            <p className="mt-4 text-base font-medium text-white">
              Websites + AI Agents That Qualify Clients
            </p>
            <p className="mt-2 text-sm text-neutral-400">
              Rongai, Nairobi · Kenya
            </p>
            <p className="mt-2 text-sm">
              <a
                href="https://wa.me/254713260939?text=Hi%20Roki%20Automations%2C%20I%27d%20like%20to%20learn%20more%20about%20an%20AI%20website."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-mono font-semibold text-[#00C853] hover:underline underline-offset-4 tabular-nums"
              >
                WhatsApp: 0713260939
              </a>
            </p>
          </div>

          {/* Tiers summary */}
          <div className="md:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-3">
              Packages
            </p>
            <ul className="space-y-2 text-sm text-neutral-300 tabular-nums">
              <li>
                <a href="#pricing" className="hover:text-[#00C853] transition-colors">
                  Starter — KSh 65,000 + KSh 22,750/mo
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-[#00C853] transition-colors">
                  Growth — KSh 80,000 + KSh 28,000/mo
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-[#00C853] transition-colors">
                  Premium — KSh 100,000 + KSh 35,000/mo
                </a>
              </li>
            </ul>
          </div>

          {/* Quick links */}
          <div className="md:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-3">
              Navigation
            </p>
            <ul className="space-y-2 text-sm text-neutral-300">
              <li>
                <a href="#services" className="hover:text-[#00C853] transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="hover:text-[#00C853] transition-colors">
                  How It Works
                </a>
              </li>
              <li>
                <a href="#demo" className="hover:text-[#00C853] transition-colors">
                  Demo
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#00C853] transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-neutral-400">
          <p>&copy; {new Date().getFullYear()} Roki Automations. All rights reserved.</p>
          <p>No clinic should lose a patient because they were too slow to reply.</p>
        </div>
      </div>
    </footer>
  );
}
