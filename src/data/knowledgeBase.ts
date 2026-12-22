export const COMPANY = {
  name: 'Roki Automations',
  founder: 'David',
  location: 'Rongai, Nairobi, Kenya',
  website: 'https://roki-automations.vercel.app',
  markets: 'Kenya and the United States',
  niche: 'Dental clinics and medical clinics only',
  whatsappDisplay: '0713260939',
  whatsappDigits: '254713260939',
  timezone: 'Africa/Nairobi',
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${COMPANY.whatsappDigits}?text=${encodeURIComponent(message)}`;
}

/**
 * Reads David's configured Cal.com booking URL from environment.
 * Returns null when unset or invalid so the app never invents a booking URL.
 */
export function getCalComUrl(): string | null {
  const raw = (import.meta.env.VITE_CAL_COM_URL ?? '').trim();
  if (!raw) return null;
  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return null;
    return parsed.toString();
  } catch {
    return null;
  }
}

export interface ServiceItem {
  id: string;
  name: string;
  description: string;
  pricingNote: string;
  askMessage: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'website-ai',
    name: 'Website with AI Agent',
    description:
      'A professional website with an AI assistant that answers clinic questions and qualifies potential patients 24/7.',
    pricingNote: 'Included in Starter (KSh 65,000), Growth (KSh 80,000), and Premium (KSh 100,000)',
    askMessage:
      'Hello Roki Automations, I am interested in your Website with AI Agent service. Could you explain how it would work for my clinic?',
  },
  {
    id: 'whatsapp-ai',
    name: 'WhatsApp AI Assistant',
    description:
      'Responds to patient enquiries quickly on WhatsApp and helps them move toward an appointment enquiry.',
    pricingNote: 'Included in Starter, Growth, and Premium packages',
    askMessage:
      'Hello Roki Automations, I am interested in your WhatsApp AI Assistant service. Could you explain how it would work for my clinic?',
  },
  {
    id: 'voice-receptionist',
    name: 'AI Voice Receptionist',
    description:
      'Answers incoming calls, qualifies enquiries, and helps arrange discovery calls or follow-up callbacks during busy and after-hours periods.',
    pricingNote: 'Included in Growth (KSh 80,000) and Premium (KSh 100,000)',
    askMessage:
      'Hello Roki Automations, I am interested in your AI Voice Receptionist service. Could you explain how it would work for my clinic?',
  },
  {
    id: 'reminders',
    name: 'Appointment Confirmations and Reminders',
    description:
      'Automated confirmations and timely reminders designed to help reduce missed appointments and manual front-desk chasing.',
    pricingNote: 'Included in Starter, Growth, and Premium packages',
    askMessage:
      'Hello Roki Automations, I am interested in your Appointment Confirmations and Reminders service. Could you explain how it would work for my clinic?',
  },
  {
    id: 'follow-up',
    name: 'Lead Follow-Up',
    description:
      'Follows up politely with potential patients who enquired but did not finish booking, without spamming anyone.',
    pricingNote: 'Included in Growth (KSh 80,000) and Premium (KSh 100,000)',
    askMessage:
      'Hello Roki Automations, I am interested in your Lead Follow-Up service. Could you explain how it would work for my clinic?',
  },
  {
    id: 'monthly-reports',
    name: 'Monthly Reports',
    description:
      'Clear summaries of qualified enquiries and automation activity so clinic owners can see what is working.',
    pricingNote: 'Included in Growth (KSh 80,000) and Premium (KSh 100,000)',
    askMessage:
      'Hello Roki Automations, I am interested in your Monthly Reports service. Could you explain how it would work for my clinic?',
  },
];

export type PlanTier = 'Starter' | 'Growth' | 'Premium';

export interface PackageTier {
  id: PlanTier;
  name: string;
  price: string;
  launchEstimate: string;
  popular?: boolean;
  features: string[];
}

export const PACKAGES: PackageTier[] = [
  {
    id: 'Starter',
    name: 'Starter',
    price: 'KSh 65,000',
    launchEstimate: 'Estimated launch: 3–4 days',
    features: [
      '3-page website',
      '1 AI agent for website and WhatsApp',
      'Booking support and reminders',
      'Service catalogue and Google Maps integration',
    ],
  },
  {
    id: 'Growth',
    name: 'Growth',
    price: 'KSh 80,000',
    launchEstimate: 'Estimated launch: 5–7 days',
    popular: true,
    features: [
      '6-page website',
      '2 AI agents',
      'Speed-to-lead automation',
      'Inbound receptionist',
      'SHA and insurance enquiry handling',
      'M-Pesa deposit link',
      'Monthly report',
    ],
  },
  {
    id: 'Premium',
    name: 'Premium',
    price: 'KSh 100,000',
    launchEstimate: 'Estimated launch: 7–10 days',
    features: [
      '7+ page custom website',
      '3+ AI agents',
      'Calendar, CRM, and WhatsApp API integration',
      'Staff dashboard',
      'Priority support',
    ],
  },
];

export const PAYMENT_TERMS = [
  '50% M-Pesa deposit to begin.',
  'Remaining 50% payable on launch.',
  'David confirms monthly management fees during the discovery call.',
] as const;

export const HOW_WE_WORK = [
  {
    number: '01',
    title: 'Book a 15-minute discovery call with David',
    description:
      'Discuss your clinic, missed enquiries, and goals in Africa/Nairobi time (daytime for Kenya; 5 PM–11 PM Nairobi time for US clinics).',
  },
  {
    number: '02',
    title: 'Pay a 50% deposit through M-Pesa',
    description:
      'Once you choose Starter, Growth, or Premium, work begins after the 50% M-Pesa deposit is received.',
  },
  {
    number: '03',
    title: 'We build and train your AI',
    description:
      'We set up your website and train the AI using your clinic’s actual services, prices, and booking rules.',
  },
  {
    number: '04',
    title: 'Test and approve the system',
    description:
      'You review and test everything yourself to confirm replies, flows, and clinic rules are accurate before launch.',
  },
  {
    number: '05',
    title: 'Pay remaining balance on launch',
    description:
      'The final 50% is payable on launch. David confirms monthly management fees during your discovery call.',
  },
] as const;

export const QUALIFICATION_QUESTIONS = [
  'What is your name?',
  "What is your clinic's name and location?",
  'Are you looking for a website, WhatsApp booking support, missed-call automation, or all of these?',
  'Approximately how many calls or WhatsApp enquiries do you miss daily?',
  'Do your patients commonly use SHA, private insurance, or cash?',
  'When would you be available for a 15-minute conversation with David?',
] as const;

export const OBJECTION_FAQS = [
  {
    question: 'Your prices are too high.',
    answer:
      'David can show you a free demo before you make a payment. If the demo does not make sense for your clinic, there is no need to proceed. Let’s arrange a 15-minute conversation.',
  },
  {
    question: 'We already have a website.',
    answer:
      'That’s okay. We can explore adding WhatsApp and voice automation to your existing website rather than replacing everything.',
  },
  {
    question: 'We already have a receptionist.',
    answer:
      'Our AI does not have to replace your receptionist. It can help cover after-hours enquiries, lunch breaks, and busy periods.',
  },
  {
    question: 'Just send me information.',
    answer:
      'We can arrange a live demo built around your clinic so you can see how the system would work.',
  },
  {
    question: 'I need to think about it.',
    answer:
      'Totally fair. Is there something specific you’d like clarified before deciding, or would another conversation with David help?',
  },
  {
    question: 'How do payments and launch timelines work?',
    answer:
      'A 50% M-Pesa deposit starts the build, and the remaining 50% is payable on launch. Starter is estimated at 3–4 days, Growth at 5–7 days, and Premium at 7–10 days — all timelines and monthly management fees are confirmed by David during the discovery call.',
  },
] as const;
