/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { LiveDemo } from './components/LiveDemo';
import { NightInquirySection } from './components/NightInquirySection';
import { MissedCallsMath } from './components/MissedCallsMath';
import { HowItWorks } from './components/HowItWorks';
import { Pricing, type PlanTier } from './components/Pricing';
import { Faq } from './components/Faq';
import { AutomationForm } from './components/AutomationForm';
import { Footer } from './components/Footer';
import { WhatsAppFab } from './components/WhatsAppFab';

export default function App() {
  const [selectedPlan, setSelectedPlan] = useState<PlanTier>('Growth');

  return (
    <div className="min-h-screen flex flex-col bg-[#F4EDE0] text-[#14213D]">
      <Header />
      <main className="flex-1">
        <Hero />
        <LiveDemo />
        <NightInquirySection />
        <MissedCallsMath />
        <HowItWorks />
        <Pricing selectedPlan={selectedPlan} onSelectPlan={setSelectedPlan} />
        <Faq />
        <AutomationForm selectedPlan={selectedPlan} />
      </main>
      <Footer />
      <WhatsAppFab selectedPlan={selectedPlan} />
    </div>
  );
}
