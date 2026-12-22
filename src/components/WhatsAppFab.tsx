import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { COMPANY, buildWhatsAppUrl, type PlanTier } from '../data/knowledgeBase';

interface WhatsAppFabProps {
  selectedPlan?: PlanTier;
}

export function WhatsAppFab({ selectedPlan }: WhatsAppFabProps) {
  const prefersReducedMotion = useReducedMotion();

  const message = selectedPlan
    ? `Hello Roki Automations, I would like to ask about the ${selectedPlan} package for my dental or medical clinic.`
    : 'Hello Roki Automations, I would like to learn about AI automation for my dental or medical clinic.';

  const whatsappUrl = buildWhatsAppUrl(message);

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat on WhatsApp with ${COMPANY.name} (${COMPANY.whatsappDisplay})`}
      initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.88, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={
        prefersReducedMotion
          ? { duration: 0 }
          : { duration: 0.25, ease: [0.16, 1, 0.3, 1] }
      }
      whileHover={prefersReducedMotion ? undefined : { scale: 1.06, y: -2 }}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.95 }}
      className="group fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#14213D] hover:bg-[#1C2C50] text-[#F4EDE0] p-3.5 sm:px-4 sm:py-3.5 shadow-[0_10px_28px_-6px_rgba(20,33,61,0.4)] ring-1 ring-[#F4EDE0]/25 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14213D]"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-6 h-6 shrink-0"
        aria-hidden="true"
      >
        <path
          d="M12 2.25C6.615 2.25 2.25 6.615 2.25 12c0 1.84.51 3.562 1.396 5.031L2.4 21.6l4.706-1.225A9.707 9.707 0 0 0 12 21.75c5.385 0 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Z"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        <path
          d="M9.35 8.15c-.22-.49-.45-.5-.66-.51h-.56c-.2 0-.52.07-.79.37-.27.3-1.03 1.01-1.03 2.46s1.06 2.86 1.2 3.06c.15.2 2.04 3.27 5.03 4.45 2.49.98 3 .79 3.54.74.54-.05 1.74-.71 1.98-1.4.25-.69.25-1.28.17-1.4-.07-.12-.27-.2-.56-.34-.3-.15-1.74-.86-2.01-.96-.27-.1-.47-.15-.66.15-.2.3-.76.96-.93 1.15-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.64-2.05-.17-.3-.02-.46.13-.6.13-.13.3-.35.44-.52.15-.17.2-.3.3-.49.1-.2.05-.37-.02-.52-.08-.15-.65-1.59-.91-2.16Z"
          fill="currentColor"
        />
      </svg>

      <span className="hidden sm:inline font-display text-sm font-bold tracking-tight whitespace-nowrap pr-0.5">
        WhatsApp
      </span>
    </motion.a>
  );
}
