import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, MessageCircle } from 'lucide-react';
import { getClientSessionId, sanitizeClientInput } from '../lib/clientSession';
import type { PlanTier } from './Pricing';

const AUTOMATION_TASKS = [
  'WhatsApp booking',
  'Website + AI agent',
  'Missed-call follow-up',
  'Appointment reminders',
  'Lead qualification',
  'Other',
] as const;

type AutomationTask = (typeof AUTOMATION_TASKS)[number];

interface AutomationFormProps {
  selectedPlan?: PlanTier;
}

export function AutomationForm({ selectedPlan }: AutomationFormProps) {
  const [email, setEmail] = useState('');
  const [companyWebsite, setCompanyWebsite] = useState('');
  const [location, setLocation] = useState('');
  const [task, setTask] = useState<AutomationTask>('WhatsApp booking');
  const [customTask, setCustomTask] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedTask, setSubmittedTask] = useState<string | null>(null);

  useEffect(() => {
    if (selectedPlan) {
      setTask('Website + AI agent');
    }
  }, [selectedPlan]);

  const handleTaskChange = (nextTask: AutomationTask) => {
    setTask(nextTask);
    if (nextTask !== 'Other') {
      setCustomTask('');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setError('');

    const cleanEmail = sanitizeClientInput(email).toLowerCase();
    const cleanWebsite = sanitizeClientInput(companyWebsite);
    const cleanLocation = sanitizeClientInput(location);
    const cleanCustomTask = sanitizeClientInput(customTask);

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    if (cleanWebsite.length < 3) {
      setError('Please enter your company website (or "None yet" if you need one built).');
      return;
    }

    if (cleanLocation.length < 2) {
      setError('Please enter your clinic or salon location.');
      return;
    }

    if (task === 'Other' && cleanCustomTask.length < 3) {
      setError('Please type the task you want automated.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/automation-requests', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Client-Id': getClientSessionId(),
        },
        body: JSON.stringify({
          email: cleanEmail,
          companyWebsite: cleanWebsite,
          location: cleanLocation,
          task,
          ...(task === 'Other' ? { customTask: cleanCustomTask } : {}),
        }),
      });

      const data = (await response.json().catch(() => null)) as
        | { message?: string }
        | null;

      if (response.status === 429) {
        setError(
          data?.message ??
            'Too many demo requests submitted. Please wait a few minutes or WhatsApp us on 0713260939.',
        );
        return;
      }

      if (!response.ok) {
        setError(data?.message ?? 'Please check your details and try again.');
        return;
      }

      setEmail(cleanEmail);
      setCompanyWebsite(cleanWebsite);
      setLocation(cleanLocation);
      setSubmittedTask(task === 'Other' ? cleanCustomTask : task);
    } catch {
      setError('Could not reach the server. Please try again or WhatsApp us on 0713260939.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmittedTask(null);
    setEmail('');
    setCompanyWebsite('');
    setLocation('');
    setTask('WhatsApp booking');
    setCustomTask('');
    setError('');
  };

  return (
    <section
      id="contact"
      className="bg-[#FAF6EE] py-16 sm:py-24"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2
            className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#14213D]"
            style={{ textWrap: 'balance' }}
          >
            Get your automation
          </h2>
          <p className="text-base sm:text-lg text-[#14213D]/75 mt-3 leading-relaxed">
            Tell us what you want automated and we&apos;ll show you a free demo.
          </p>
        </div>

        {/* Form strictly on Cream #F4EDE0 background with Navy #14213D labels and Coral #FF6B5B submit button */}
        <div className="rounded-2xl bg-[#F4EDE0] border border-[#14213D]/20 p-6 sm:p-8 md:p-10 shadow-sm">
          {submittedTask ? (
            <div className="py-6 text-center sm:text-left" role="status" aria-live="polite">
              <div className="w-12 h-12 rounded-xl bg-[#14213D] text-[#F4EDE0] flex items-center justify-center mb-5 mx-auto sm:mx-0">
                <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
              </div>
              <h3 className="font-display text-2xl font-bold text-[#14213D]">
                Your Custom Demo Is On The Way
              </h3>
              <p className="mt-3 text-base text-[#14213D]/85 leading-relaxed">
                We&apos;ll send your free demo to{' '}
                <span className="font-semibold text-[#14213D]">{email}</span> for{' '}
                <span className="font-semibold text-[#14213D]">{submittedTask}</span> ({location}).
              </p>
              <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <a
                  href={`https://wa.me/254713260939?text=${encodeURIComponent(
                    `Hi Roki Automations! I requested a free demo for "${submittedTask}" (${companyWebsite}, ${location}). My email is ${email}.`,
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-bold text-[#F4EDE0] bg-[#14213D] hover:bg-[#1C2C50] rounded-xl transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#F4EDE0]" aria-hidden="true" />
                  Chat on WhatsApp (0713260939)
                </a>
                <button
                  type="button"
                  onClick={handleReset}
                  className="min-h-[48px] inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-[#14213D] bg-[#FAF6EE] border border-[#14213D]/20 hover:border-[#14213D] rounded-xl transition-colors cursor-pointer"
                >
                  Submit Another Request
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="auto-email"
                    className="block text-sm font-semibold text-[#14213D] mb-1.5"
                  >
                    Email
                  </label>
                  <input
                    id="auto-email"
                    type="email"
                    required
                    maxLength={120}
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@yourclinic.co.ke"
                    className="w-full min-h-[48px] bg-[#FAF6EE] border border-[#14213D]/25 rounded-xl px-4 py-2.5 text-base text-[#14213D] placeholder:text-[#14213D]/45 focus:outline-none focus:border-[#14213D]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="auto-website"
                    className="block text-sm font-semibold text-[#14213D] mb-1.5"
                  >
                    Company website
                  </label>
                  <input
                    id="auto-website"
                    type="text"
                    required
                    maxLength={160}
                    value={companyWebsite}
                    onChange={(e) => setCompanyWebsite(e.target.value)}
                    placeholder="e.g. uzimaclinic.co.ke or None yet"
                    className="w-full min-h-[48px] bg-[#FAF6EE] border border-[#14213D]/25 rounded-xl px-4 py-2.5 text-base text-[#14213D] placeholder:text-[#14213D]/45 focus:outline-none focus:border-[#14213D]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="auto-location"
                    className="block text-sm font-semibold text-[#14213D] mb-1.5"
                  >
                    Location
                  </label>
                  <input
                    id="auto-location"
                    type="text"
                    required
                    maxLength={100}
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g. Rongai, Nairobi"
                    className="w-full min-h-[48px] bg-[#FAF6EE] border border-[#14213D]/25 rounded-xl px-4 py-2.5 text-base text-[#14213D] placeholder:text-[#14213D]/45 focus:outline-none focus:border-[#14213D]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="auto-task"
                    className="block text-sm font-semibold text-[#14213D] mb-1.5"
                  >
                    What task do you want automated?
                  </label>
                  <select
                    id="auto-task"
                    value={task}
                    onChange={(e) => handleTaskChange(e.target.value as AutomationTask)}
                    className="w-full min-h-[48px] bg-[#FAF6EE] border border-[#14213D]/25 rounded-xl px-4 py-2.5 text-base text-[#14213D] font-medium focus:outline-none focus:border-[#14213D]"
                  >
                    {AUTOMATION_TASKS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {task === 'Other' && (
                <div>
                  <label
                    htmlFor="auto-custom-task"
                    className="block text-sm font-semibold text-[#14213D] mb-1.5"
                  >
                    Describe the task you want automated
                  </label>
                  <input
                    id="auto-custom-task"
                    type="text"
                    required
                    maxLength={200}
                    value={customTask}
                    onChange={(e) => setCustomTask(e.target.value)}
                    placeholder="e.g. Automated lab result notifications and patient follow-ups"
                    className="w-full min-h-[48px] bg-[#FAF6EE] border border-[#14213D]/25 rounded-xl px-4 py-2.5 text-base text-[#14213D] placeholder:text-[#14213D]/45 focus:outline-none focus:border-[#14213D]"
                  />
                </div>
              )}

              {error && (
                <p
                  role="alert"
                  className="text-sm font-semibold text-[#F4EDE0] bg-[#14213D] rounded-xl px-4 py-3"
                >
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full min-h-[52px] inline-flex items-center justify-center gap-2 px-6 py-3.5 text-base font-bold text-[#14213D] bg-[#FF6B5B] hover:bg-[#F25A49] disabled:opacity-60 active:scale-[0.99] rounded-xl transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14213D]"
              >
                {submitting ? 'Sending Request...' : 'Get My Free Demo'}
                <ArrowRight className="w-4 h-4 text-[#14213D]" aria-hidden="true" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
