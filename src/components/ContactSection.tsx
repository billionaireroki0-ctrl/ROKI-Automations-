import React, { useEffect, useState } from 'react';
import { ArrowRight, CalendarClock, CheckCircle2, MessageCircle } from 'lucide-react';
import { COMPANY, buildWhatsAppUrl, getCalComUrl, type PlanTier } from '../data/knowledgeBase';
import { getClientSessionId, sanitizeClientInput } from '../lib/clientSession';

interface ContactSectionProps {
  selectedPlan: PlanTier;
}

export function ContactSection({ selectedPlan }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [helpWith, setHelpWith] = useState(
    `Interested in the ${selectedPlan} package for my clinic.`,
  );
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    setHelpWith(`Interested in the ${selectedPlan} package for my clinic.`);
  }, [selectedPlan]);

  const calComUrl = getCalComUrl();
  const whatsappBookingUrl = buildWhatsAppUrl(
    `Hello David, I would like to arrange a 15-minute discovery call for my dental or medical clinic. I am interested in the ${selectedPlan} package.`,
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');

    const cleanName = sanitizeClientInput(name);
    const cleanContact = sanitizeClientInput(contact);
    const cleanHelpWith = sanitizeClientInput(helpWith);

    if (cleanName.length < 2) {
      setErrorMessage('Please enter your name (at least 2 characters).');
      return;
    }
    if (cleanContact.length < 5) {
      setErrorMessage('Please enter a valid email address or WhatsApp number.');
      return;
    }
    if (cleanHelpWith.length < 3) {
      setErrorMessage('Please tell us briefly what you need help with.');
      return;
    }

    setSubmitting(true);
    try {
      const clientId = getClientSessionId();
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Client-Id': clientId,
        },
        body: JSON.stringify({
          name: cleanName,
          contact: cleanContact,
          helpWith: cleanHelpWith,
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        message?: string;
      } | null;

      if (response.status === 429) {
        setErrorMessage(
          data?.message ??
            `Too many submissions received. Please wait a few minutes or message David on WhatsApp (${COMPANY.whatsappDisplay}).`,
        );
        return;
      }

      if (!response.ok) {
        setErrorMessage(
          data?.message ?? 'Could not submit your details. Please check the fields and try again.',
        );
        return;
      }

      setSuccessMessage(
        data?.message ??
          `Thanks! Your enquiry has been recorded. For a faster response, please message David on WhatsApp (${COMPANY.whatsappDisplay}).`,
      );
      setName('');
      setContact('');
    } catch {
      setErrorMessage(
        `Network error sending your request. Please try again or WhatsApp David on ${COMPANY.whatsappDisplay}.`,
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="bg-[#F4EDE0] py-16 sm:py-24 border-b border-[#14213D]/12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Book a Discovery Call Card */}
          <div className="lg:col-span-5 rounded-2xl bg-[#14213D] text-[#F4EDE0] p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="w-11 h-11 rounded-xl bg-[#F4EDE0] text-[#14213D] flex items-center justify-center mb-5">
                <CalendarClock className="w-5 h-5" aria-hidden="true" />
              </div>

              <p className="text-xs font-semibold uppercase tracking-wider text-[#F4EDE0]/70 mb-2">
                15-Minute Discovery Call
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#F4EDE0] leading-tight mb-4">
                Talk directly with {COMPANY.founder}.
              </h2>
              <p className="text-sm sm:text-base text-[#F4EDE0]/80 leading-relaxed mb-6">
                See a demo tailored to your dental or medical clinic before paying anything.
                Monthly management fees and launch timelines are confirmed on this call.
              </p>

              <dl className="space-y-3 text-sm border-t border-[#F4EDE0]/15 pt-5">
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-[#F4EDE0]/70">Timezone</dt>
                  <dd className="font-semibold text-[#F4EDE0] text-right">Africa/Nairobi (EAT)</dd>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-[#F4EDE0]/70">Kenya clinics</dt>
                  <dd className="font-semibold text-[#F4EDE0] text-right">Suitable daytime hours</dd>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-[#F4EDE0]/70">US clinics</dt>
                  <dd className="font-semibold text-[#F4EDE0] text-right">
                    5 PM – 11 PM Nairobi time
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-[#F4EDE0]/70">WhatsApp</dt>
                  <dd className="font-mono font-semibold text-[#F4EDE0] tabular-nums">
                    {COMPANY.whatsappDisplay}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-8 pt-6 border-t border-[#F4EDE0]/15 space-y-3">
              {calComUrl ? (
                <a
                  href={calComUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 text-sm sm:text-base font-bold text-[#14213D] bg-[#FF6B5B] hover:bg-[#F25A49] rounded-xl transition-colors"
                >
                  Book a Discovery Call
                  <ArrowRight className="w-4 h-4 text-[#14213D]" aria-hidden="true" />
                </a>
              ) : (
                <div className="space-y-3">
                  <a
                    href={whatsappBookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 text-sm sm:text-base font-bold text-[#14213D] bg-[#FF6B5B] hover:bg-[#F25A49] rounded-xl transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-[#14213D]" aria-hidden="true" />
                    Book a Discovery Call
                  </a>
                  <p className="text-xs text-[#F4EDE0]/65 leading-relaxed">
                    Direct Cal.com scheduling link is pending confirmation by David — use WhatsApp{' '}
                    <span className="font-mono">{COMPANY.whatsappDisplay}</span> or the form to
                    request a time.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Simple Lead Form (Cream background, Navy labels, Coral submit button) */}
          <div className="lg:col-span-7 rounded-2xl bg-[#FAF6EE] border border-[#14213D]/15 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <p className="text-sm font-semibold text-[#14213D]/70 mb-2">Request a Free Demo</p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#14213D] leading-tight mb-2">
                Tell us what your clinic needs.
              </h2>
              <p className="text-sm sm:text-base text-[#14213D]/75 leading-relaxed mb-6">
                Leave your details below and we will follow up to show you how the system would work
                for your clinic.
              </p>

              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div>
                  <label
                    htmlFor="lead-name"
                    className="block text-sm font-semibold text-[#14213D] mb-1.5"
                  >
                    Name
                  </label>
                  <input
                    id="lead-name"
                    type="text"
                    required
                    maxLength={80}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Dr. Amina Hassan"
                    className="w-full min-h-[48px] bg-[#F4EDE0] border border-[#14213D]/25 rounded-xl px-4 py-2.5 text-sm sm:text-base text-[#14213D] placeholder:text-[#14213D]/45 focus:outline-none focus:border-[#14213D]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="lead-contact"
                    className="block text-sm font-semibold text-[#14213D] mb-1.5"
                  >
                    Email or WhatsApp number
                  </label>
                  <input
                    id="lead-contact"
                    type="text"
                    required
                    maxLength={120}
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="e.g. clinic@example.com or 0712 345 678"
                    className="w-full min-h-[48px] bg-[#F4EDE0] border border-[#14213D]/25 rounded-xl px-4 py-2.5 text-sm sm:text-base text-[#14213D] placeholder:text-[#14213D]/45 focus:outline-none focus:border-[#14213D]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="lead-help"
                    className="block text-sm font-semibold text-[#14213D] mb-1.5"
                  >
                    What do you need help with?
                  </label>
                  <textarea
                    id="lead-help"
                    required
                    rows={3}
                    maxLength={300}
                    value={helpWith}
                    onChange={(e) => setHelpWith(e.target.value)}
                    placeholder="Website with AI agent, WhatsApp replies, missed-call automation, or reminders..."
                    className="w-full bg-[#F4EDE0] border border-[#14213D]/25 rounded-xl px-4 py-3 text-sm sm:text-base text-[#14213D] placeholder:text-[#14213D]/45 focus:outline-none focus:border-[#14213D] resize-none"
                  />
                </div>

                {errorMessage && (
                  <div
                    role="alert"
                    className="rounded-xl bg-[#14213D] text-[#F4EDE0] px-4 py-3 text-sm font-medium"
                  >
                    {errorMessage}
                  </div>
                )}

                {successMessage && (
                  <div
                    role="status"
                    className="rounded-xl bg-[#F4EDE0] border border-[#14213D]/30 text-[#14213D] px-4 py-3.5 text-sm flex items-start gap-2.5"
                  >
                    <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-[#14213D]" aria-hidden="true" />
                    <span>{successMessage}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full min-h-[50px] inline-flex items-center justify-center gap-2 px-6 py-3.5 text-base font-bold text-[#14213D] bg-[#FF6B5B] hover:bg-[#F25A49] disabled:opacity-60 active:scale-[0.99] rounded-xl transition-all cursor-pointer"
                >
                  {submitting ? 'Sending…' : 'Get My Free Demo'}
                  {!submitting && <ArrowRight className="w-4 h-4 text-[#14213D]" aria-hidden="true" />}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
