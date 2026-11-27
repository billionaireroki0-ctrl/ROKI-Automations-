import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, MessageCircle } from 'lucide-react';
import type { PlanTier } from './Pricing';
import { getClientSessionId, sanitizeClientInput } from '../lib/clientSession';

interface ContactFormProps {
  selectedPlan: PlanTier;
  onSelectPlan: (plan: PlanTier) => void;
}

const CLINIC_TYPES = [
  'Medical Clinic',
  'Dental Clinic',
  'Eye Clinic',
  'Physio Clinic',
  'Diagnostic / Lab',
  'Other Clinic',
] as const;
const PLAN_OPTIONS: { value: PlanTier; label: string }[] = [
  { value: 'Starter', label: 'Starter — KSh 65,000 setup + KSh 22,750/mo' },
  { value: 'Growth', label: 'Growth — KSh 80,000 setup + KSh 28,000/mo' },
  { value: 'Premium', label: 'Premium — KSh 100,000 setup + KSh 35,000/mo' },
];

export function ContactForm({ selectedPlan, onSelectPlan }: ContactFormProps) {
  const [name, setName] = useState('');
  const [clinicName, setClinicName] = useState('');
  const [clinicType, setClinicType] = useState<(typeof CLINIC_TYPES)[number]>('Medical Clinic');
  const [phone, setPhone] = useState('');
  const [plan, setPlan] = useState<PlanTier>(selectedPlan);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setPlan(selectedPlan);
  }, [selectedPlan]);

  const handlePlanChange = (nextPlan: PlanTier) => {
    setPlan(nextPlan);
    onSelectPlan(nextPlan);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setError('');

    const cleanName = sanitizeClientInput(name);
    const cleanClinicName = sanitizeClientInput(clinicName);
    const cleanPhone = phone.replace(/[^0-9+\-\s()]/g, '').trim();

    if (cleanName.length < 2 || cleanClinicName.length < 2 || !cleanPhone) {
      setError('Please enter your name, clinic name, and WhatsApp phone number.');
      return;
    }

    const digitsOnly = cleanPhone.replace(/\D/g, '');
    if (digitsOnly.length < 9 || digitsOnly.length > 15) {
      setError('Please enter a valid Kenyan or international WhatsApp number.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Client-Id': getClientSessionId(),
        },
        body: JSON.stringify({
          name: cleanName,
          clinicName: cleanClinicName,
          clinicType,
          phone: cleanPhone,
          plan,
        }),
      });

      const data = (await response.json().catch(() => null)) as
        | { message?: string; retryAfterSeconds?: number }
        | null;

      if (response.status === 429) {
        setError(
          data?.message ??
            'Too many submissions. Please wait a few minutes or message us on WhatsApp (0713260939).',
        );
        return;
      }

      if (!response.ok) {
        setError(data?.message ?? 'Please check your details and try again.');
        return;
      }

      setName(cleanName);
      setClinicName(cleanClinicName);
      setPhone(cleanPhone);
      setSubmitted(true);
    } catch {
      setError('Could not reach the server. Please try again or WhatsApp us on 0713260939.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setName('');
    setClinicName('');
    setPhone('');
    setError('');
  };

  return (
    <section id="contact" className="bg-white py-16 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left column: Clear agency context */}
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#008F3B] mb-2">Get Started</p>
            <h2
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#141916]"
              style={{ textWrap: 'balance' }}
            >
              Get Your AI Website &amp; Stop Missing Clients.
            </h2>
            <p className="text-base text-neutral-600 mt-4 leading-relaxed">
              Tell us about your clinic and the package you want. We reply directly on WhatsApp within 2 hours.
            </p>

            <div className="mt-8 rounded-2xl bg-neutral-50 border border-neutral-200 p-6 space-y-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                  Location
                </p>
                <p className="font-display font-bold text-[#141916] mt-0.5">
                  Rongai, Nairobi — Serving clinics across Kenya
                </p>
              </div>
              <div className="pt-4 border-t border-neutral-200">
                <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                  Payment Terms
                </p>
                <p className="text-sm text-neutral-700 mt-0.5 leading-relaxed">
                  50% deposit via M-Pesa to start, 50% balance on launch. Monthly = 35% of website value.
                </p>
              </div>
              <div className="pt-4 border-t border-neutral-200">
                <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                  Talk on WhatsApp
                </p>
                <p className="font-mono font-bold text-[#141916] mt-0.5 tabular-nums">
                  0713260939
                </p>
                <a
                  href={`https://wa.me/254713260939?text=${encodeURIComponent(
                    `Hi Roki Automations, I'm interested in the ${plan} AI Website package.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-bold text-white bg-[#121714] hover:bg-[#232B26] rounded-xl transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#00C853]" aria-hidden="true" />
                  Chat on WhatsApp (0713260939)
                </a>
              </div>
            </div>
          </div>

          {/* Right column: Contact / Get Started Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-neutral-50 border border-neutral-200 p-6 sm:p-8">
              {submitted ? (
                <div className="py-8 text-center sm:text-left" role="status" aria-live="polite">
                  <div className="w-12 h-12 rounded-xl bg-[#00C853]/15 text-[#008F3B] flex items-center justify-center mb-5 mx-auto sm:mx-0">
                    <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#141916]">
                    Request Received for {clinicName}
                  </h3>
                  <p className="mt-3 text-base sm:text-lg font-medium text-[#141916] leading-relaxed">
                    Thanks! We&apos;ll WhatsApp you within 2 hours. To start faster, pay 50% deposit via M-Pesa.
                  </p>
                  <p className="mt-3 text-sm text-neutral-600">
                    Selected package: <span className="font-semibold text-[#141916]">{plan}</span> · Clinic type:{' '}
                    <span className="font-semibold text-[#141916]">{clinicType}</span> · WhatsApp:{' '}
                    <span className="font-mono text-[#141916] tabular-nums">{phone}</span>
                  </p>
                  <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                    <a
                      href={`https://wa.me/254713260939?text=${encodeURIComponent(
                        `Hi Roki Automations! I'm ${name} from ${clinicName} (${clinicType}). I just submitted an inquiry for the ${plan} package.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-bold text-[#0B140E] bg-[#00C853] hover:bg-[#00B54B] rounded-xl transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      WhatsApp Us Now (0713260939)
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="min-h-[48px] inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-[#141916] bg-white border border-neutral-300 hover:bg-neutral-100 rounded-xl transition-colors cursor-pointer"
                    >
                      Send Another Request
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-semibold text-[#141916] mb-1.5"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        maxLength={80}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Dr. Jane Muthoni"
                        className="w-full min-h-[46px] bg-white border border-neutral-300 rounded-xl px-4 py-2.5 text-base text-[#141916] placeholder:text-neutral-400 focus:outline-none focus:border-[#00C853]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-clinic-name"
                        className="block text-sm font-semibold text-[#141916] mb-1.5"
                      >
                        Clinic Name
                      </label>
                      <input
                        id="contact-clinic-name"
                        type="text"
                        required
                        maxLength={100}
                        value={clinicName}
                        onChange={(e) => setClinicName(e.target.value)}
                        placeholder="e.g. Uzima Medical Centre"
                        className="w-full min-h-[46px] bg-white border border-neutral-300 rounded-xl px-4 py-2.5 text-base text-[#141916] placeholder:text-neutral-400 focus:outline-none focus:border-[#00C853]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-clinic-type"
                        className="block text-sm font-semibold text-[#141916] mb-1.5"
                      >
                        Clinic Type
                      </label>
                      <select
                        id="contact-clinic-type"
                        value={clinicType}
                        onChange={(e) =>
                          setClinicType(e.target.value as (typeof CLINIC_TYPES)[number])
                        }
                        className="w-full min-h-[46px] bg-white border border-neutral-300 rounded-xl px-4 py-2.5 text-base text-[#141916] focus:outline-none focus:border-[#00C853]"
                      >
                        {CLINIC_TYPES.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-sm font-semibold text-[#141916] mb-1.5"
                      >
                        Phone / WhatsApp
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        maxLength={24}
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="e.g. 0712 345 678"
                        className="w-full min-h-[46px] bg-white border border-neutral-300 rounded-xl px-4 py-2.5 text-base text-[#141916] placeholder:text-neutral-400 focus:outline-none focus:border-[#00C853]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-plan"
                      className="block text-sm font-semibold text-[#141916] mb-1.5"
                    >
                      What do you need?
                    </label>
                    <select
                      id="contact-plan"
                      value={plan}
                      onChange={(e) => handlePlanChange(e.target.value as PlanTier)}
                      className="w-full min-h-[46px] bg-white border border-neutral-300 rounded-xl px-4 py-2.5 text-base text-[#141916] font-medium focus:outline-none focus:border-[#00C853]"
                    >
                      {PLAN_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="text-sm font-medium text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-3"
                    >
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full min-h-[52px] inline-flex items-center justify-center gap-2 px-6 py-3.5 text-base font-bold text-[#0B140E] bg-[#00C853] hover:bg-[#00B54B] disabled:opacity-60 active:scale-[0.99] rounded-xl transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141916]"
                  >
                    {submitting ? 'Submitting...' : 'Get Your AI Website'}
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
