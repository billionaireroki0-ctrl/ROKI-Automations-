import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { RokiLogo } from './RokiLogo';

const NAV_LINKS = [
  { label: 'Demo', href: '#demo' },
  { label: '10:42 PM Flow', href: '#after-hours' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Contact', href: '#contact' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#14213D]/95 backdrop-blur-md border-b border-[#F4EDE0]/12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand mark + wordmark */}
        <a
          href="#"
          className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F4EDE0] rounded-md shrink-0"
          aria-label="Roki Automations home"
        >
          <RokiLogo variant="dark" size="md" />
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#F4EDE0]/80"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#F4EDE0] hover:underline underline-offset-4 decoration-[#F4EDE0] decoration-2 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F4EDE0] rounded"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Coral CTA "Get My Free Demo" + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2.5 text-sm font-bold text-[#14213D] bg-[#FF6B5B] hover:bg-[#F25A49] active:scale-[0.99] rounded-lg transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4EDE0]"
          >
            Get My Free Demo
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#F4EDE0]/20 text-[#F4EDE0] hover:bg-[#F4EDE0]/10 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4EDE0]"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="lg:hidden bg-[#14213D] border-b border-[#F4EDE0]/15 px-4 pb-5 pt-2"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="min-h-[44px] flex items-center px-3 text-base font-medium text-[#F4EDE0] hover:bg-[#F4EDE0]/10 rounded-lg transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={handleLinkClick}
              className="mt-2 min-h-[48px] flex items-center justify-center px-5 py-3 text-base font-bold text-[#14213D] bg-[#FF6B5B] hover:bg-[#F25A49] rounded-lg transition-colors"
            >
              Get My Free Demo
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
