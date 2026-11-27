/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { TrustedFor } from './components/TrustedFor';
import { HowItWorks } from './components/HowItWorks';
import { WhatAiDoes } from './components/WhatAiDoes';
import { LiveDemo } from './components/LiveDemo';
import { Pricing, type PlanTier } from './components/Pricing';
import { WhyRoki } from './components/WhyRoki';
import { Faq } from './components/Faq';
import { ContactForm } from './components/ContactForm';
import { Footer } from './components/Footer';
import { WhatsAppFab } from './components/WhatsAppFab';

export default function App() {
  const [selectedPlan, setSelectedPlan] = useState<PlanTier>('Growth');

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#141916]">
      <Header />
      <main className="flex-1">
        <Hero />
        <TrustedFor />
        <HowItWorks />
        <WhatAiDoes />
        <LiveDemo />
        <Pricing selectedPlan={selectedPlan} onSelectPlan={setSelectedPlan} />
        <WhyRoki />
        <Faq />
        <ContactForm selectedPlan={selectedPlan} onSelectPlan={setSelectedPlan} />
      </main>
      <Footer />
      <WhatsAppFab selectedPlan={selectedPlan} />
    </div>
  );
}
