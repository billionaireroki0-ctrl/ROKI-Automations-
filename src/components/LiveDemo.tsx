import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, RotateCcw, Send } from 'lucide-react';
import { RokiLogoMark } from './RokiLogo';
import { getClientSessionId, resetClientSessionId, sanitizeClientInput } from '../lib/clientSession';

type DemoStage = 'intro' | 'q1' | 'q2' | 'q3' | 'q4' | 'q5' | 'done';
type DemoMode = 'simulate' | 'ai';

interface ChatMessage {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  time: string;
}

interface BookingData {
  name: string;
  clinicAndLocation: string;
  serviceNeed: string;
  missedEnquiries: string;
  paymentMix: string;
  preferredTime: string;
}

const INITIAL_BOOKING: BookingData = {
  name: '',
  clinicAndLocation: '',
  serviceNeed: '',
  missedEnquiries: '',
  paymentMix: '',
  preferredTime: '',
};

const INITIAL_QUICK_REPLIES = [
  'Dr. Amina, Greenview Dental Nairobi',
  'David Mwangi, Rongai Medical Clinic',
  'Dr. Patel, Austin Dental Care TX',
];

const AI_QUICK_QUESTIONS = [
  'What is included in Growth (KSh 80,000)?',
  'We already have a website — can you still help?',
  'How do payments and launch estimates work?',
];

function getCurrentTime(): string {
  const now = new Date();
  return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function renderFormattedMessage(text: string): React.ReactNode {
  const segments = text.split(/(\*\*[^*]+\*\*)/g);
  return segments.map((segment, index) => {
    if (segment.startsWith('**') && segment.endsWith('**') && segment.length > 4) {
      return (
        <strong key={index} className="font-semibold">
          {segment.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={index}>{segment}</React.Fragment>;
  });
}

function getIntroMessage(): ChatMessage {
  return {
    id: 'm-0',
    sender: 'ai',
    text: 'Welcome to the Roki Automations demo for dental and medical clinics. No real booking is created here. Question 1 of 6: What is your name?',
    time: getCurrentTime(),
  };
}

function getAiWelcome(): ChatMessage {
  return {
    id: 'ai-0',
    sender: 'ai',
    text: 'Ask anything about Roki Automations packages (Starter, Growth, Premium), services, or booking a 15-minute discovery call with David. Note: I do not give medical advice.',
    time: getCurrentTime(),
  };
}

export function LiveDemo() {
  const [mode, setMode] = useState<DemoMode>('simulate');
  const [stage, setStage] = useState<DemoStage>('intro');
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [demoError, setDemoError] = useState('');
  const [sessionId, setSessionId] = useState(() => getClientSessionId());
  const [booking, setBooking] = useState<BookingData>(INITIAL_BOOKING);
  const [quickReplies, setQuickReplies] = useState<string[]>(INITIAL_QUICK_REPLIES);
  const [messages, setMessages] = useState<ChatMessage[]>([getIntroMessage()]);

  const [aiMessages, setAiMessages] = useState<ChatMessage[]>([getAiWelcome()]);
  const [aiInput, setAiInput] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState('');

  const chatScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
    }
  }, [messages, isTyping, aiMessages, aiLoading, mode]);

  const resetDemo = () => {
    setStage('intro');
    setInputValue('');
    setIsTyping(false);
    setDemoError('');
    setSessionId(resetClientSessionId());
    setBooking(INITIAL_BOOKING);
    setQuickReplies(INITIAL_QUICK_REPLIES);
    setMessages([getIntroMessage()]);
    setAiMessages([getAiWelcome()]);
    setAiInput('');
    setAiError('');
    setAiLoading(false);
  };

  const handleUserSend = async (rawText: string) => {
    const text = sanitizeClientInput(rawText);
    if (!text || isTyping || stage === 'done') return;

    if (text.length > 300) {
      setDemoError('Please keep your message under 300 characters.');
      return;
    }

    setDemoError('');
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text,
      time: getCurrentTime(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    try {
      const response = await fetch('/api/demo/qualify', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Client-Id': sessionId,
        },
        body: JSON.stringify({
          sessionId,
          stage,
          userInput: text,
          context: {
            ...(booking.name ? { name: booking.name } : {}),
            ...(booking.clinicAndLocation ? { clinicAndLocation: booking.clinicAndLocation } : {}),
            ...(booking.serviceNeed ? { serviceNeed: booking.serviceNeed } : {}),
            ...(booking.missedEnquiries ? { missedEnquiries: booking.missedEnquiries } : {}),
            ...(booking.paymentMix ? { paymentMix: booking.paymentMix } : {}),
          },
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        nextStage?: DemoStage;
        reply?: string;
        bookingUpdate?: Partial<BookingData>;
        quickReplies?: string[];
        message?: string;
      } | null;

      if (response.status === 429) {
        setDemoError(
          data?.message ?? 'Too many messages sent quickly. Please wait a moment and try again.',
        );
        return;
      }

      if (!response.ok || !data?.nextStage || !data?.reply) {
        setDemoError(data?.message ?? 'Could not process that message. Please try again.');
        return;
      }

      if (data.bookingUpdate) {
        setBooking((prev) => ({
          ...prev,
          ...(data.bookingUpdate?.name ? { name: data.bookingUpdate.name } : {}),
          ...(data.bookingUpdate?.clinicAndLocation
            ? { clinicAndLocation: data.bookingUpdate.clinicAndLocation }
            : {}),
          ...(data.bookingUpdate?.serviceNeed
            ? { serviceNeed: data.bookingUpdate.serviceNeed }
            : {}),
          ...(data.bookingUpdate?.missedEnquiries
            ? { missedEnquiries: data.bookingUpdate.missedEnquiries }
            : {}),
          ...(data.bookingUpdate?.paymentMix ? { paymentMix: data.bookingUpdate.paymentMix } : {}),
          ...(data.bookingUpdate?.preferredTime
            ? { preferredTime: data.bookingUpdate.preferredTime }
            : {}),
        }));
      }
      setStage(data.nextStage);
      setQuickReplies(Array.isArray(data.quickReplies) ? data.quickReplies : []);
      setMessages((prev) => [
        ...prev,
        {
          id: `ai-${Date.now()}`,
          sender: 'ai',
          text: data.reply as string,
          time: getCurrentTime(),
        },
      ]);
    } catch {
      setDemoError('Network error reaching the demo server. Please try again.');
    } finally {
      setIsTyping(false);
    }
  };

  const handleAiSend = async (rawText: string) => {
    const text = sanitizeClientInput(rawText);
    if (!text || aiLoading) return;

    if (text.length < 2 || text.length > 400) {
      setAiError('Please enter a question between 2 and 400 characters.');
      return;
    }

    setAiError('');
    setAiMessages((prev) => [
      ...prev,
      { id: `au-${Date.now()}`, sender: 'user', text, time: getCurrentTime() },
    ]);
    setAiInput('');
    setAiLoading(true);

    try {
      const response = await fetch('/api/ai/clinic-assistant', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Client-Id': sessionId,
        },
        body: JSON.stringify({ sessionId, message: text }),
      });

      const data = (await response.json().catch(() => null)) as {
        reply?: string;
        message?: string;
      } | null;

      if (!response.ok || !data?.reply) {
        setAiError(
          data?.message ??
            'The AI receptionist is unavailable right now. Please try the simulator or WhatsApp 0713260939.',
        );
        return;
      }

      setAiMessages((prev) => [
        ...prev,
        { id: `ar-${Date.now()}`, sender: 'ai', text: data.reply as string, time: getCurrentTime() },
      ]);
    } catch {
      setAiError('Network error reaching the AI receptionist. Please try again.');
    } finally {
      setAiLoading(false);
    }
  };

  const stageStepMap: Record<DemoStage, number> = {
    intro: 1,
    q1: 2,
    q2: 3,
    q3: 4,
    q4: 5,
    q5: 6,
    done: 6,
  };
  const stepIndex = stageStepMap[stage];

  const activeMessages = mode === 'simulate' ? messages : aiMessages;
  const activeBusy = mode === 'simulate' ? isTyping : aiLoading;
  const activeError = mode === 'simulate' ? demoError : aiError;
  const activeQuickReplies = mode === 'simulate' ? quickReplies : AI_QUICK_QUESTIONS;

  return (
    <section id="demo" className="bg-[#F4EDE0] py-16 sm:py-24 border-b border-[#14213D]/12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#14213D]/70 mb-2">
              Interactive Preview · Dental &amp; Medical Clinics Only
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#14213D]"
              style={{ textWrap: 'balance' }}
            >
              Try it - Play the customer
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              role="tablist"
              aria-label="Demo mode"
              className="inline-flex rounded-xl bg-[#FAF6EE] border border-[#14213D]/15 p-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'simulate'}
                onClick={() => setMode('simulate')}
                className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
                  mode === 'simulate'
                    ? 'bg-[#14213D] text-[#F4EDE0]'
                    : 'text-[#14213D]/75 hover:text-[#14213D]'
                }`}
              >
                Simulate Qualification
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'ai'}
                onClick={() => setMode('ai')}
                className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
                  mode === 'ai'
                    ? 'bg-[#14213D] text-[#F4EDE0]'
                    : 'text-[#14213D]/75 hover:text-[#14213D]'
                }`}
              >
                Ask AI Receptionist
              </button>
            </div>

            <button
              type="button"
              onClick={resetDemo}
              className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 text-sm font-medium text-[#14213D] bg-[#FAF6EE] hover:bg-[#EAE0CE] border border-[#14213D]/15 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              Restart
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Phone Chat (8 cols) */}
          <div className="lg:col-span-8 flex flex-col">
            <div className="rounded-3xl overflow-hidden border-2 border-[#14213D]/25 shadow-md flex flex-col bg-[#FAF6EE]">
              <div className="bg-[#14213D] text-[#F4EDE0] px-5 py-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full bg-[#F4EDE0] flex items-center justify-center shrink-0">
                    <RokiLogoMark variant="light" className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-display font-semibold text-base leading-tight text-[#F4EDE0]">
                      {mode === 'simulate'
                        ? 'Roki Qualification Demo'
                        : 'Roki AI Receptionist'}
                    </p>
                    <p className="text-xs text-[#F4EDE0]/75 mt-0.5">
                      {activeBusy
                        ? 'typing...'
                        : mode === 'simulate'
                          ? 'Simulated 6-question flow · No booking created'
                          : 'Answers from the verified Roki knowledge base'}
                    </p>
                  </div>
                </div>
                {mode === 'simulate' && (
                  <span className="font-mono text-xs bg-[#F4EDE0]/15 px-3 py-1 rounded text-[#F4EDE0] tabular-nums shrink-0">
                    {stage === 'done' ? 'Summary Ready' : `Q${stepIndex}/6`}
                  </span>
                )}
              </div>

              <div
                ref={chatScrollRef}
                className="min-h-[380px] max-h-[470px] overflow-y-auto p-5 sm:p-6 space-y-3.5 bg-[#F4EDE0]"
                aria-live="polite"
              >
                {activeMessages.map((msg) => {
                  const isUser = msg.sender === 'user';
                  return (
                    <div
                      key={msg.id}
                      className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[85%] sm:max-w-[78%] rounded-2xl px-4 py-3 text-sm sm:text-base leading-relaxed shadow-[0_1px_1px_rgba(20,33,61,0.08)] ${
                          isUser
                            ? 'bg-[#14213D] text-[#F4EDE0] rounded-tr-xs'
                            : 'bg-[#FAF6EE] text-[#14213D] border border-[#14213D]/12 rounded-tl-xs'
                        }`}
                      >
                        <p className="whitespace-pre-line">{renderFormattedMessage(msg.text)}</p>
                        <div
                          className={`flex items-center justify-end gap-1 mt-1.5 text-[11px] tabular-nums ${
                            isUser ? 'text-[#F4EDE0]/70' : 'text-[#14213D]/60'
                          }`}
                        >
                          <span>{msg.time}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}

                {activeBusy && (
                  <div className="flex justify-start">
                    <div className="bg-[#FAF6EE] text-[#14213D]/70 border border-[#14213D]/12 rounded-2xl rounded-tl-xs px-4 py-2.5 text-sm">
                      Thinking…
                    </div>
                  </div>
                )}
              </div>

              {activeQuickReplies.length > 0 && (mode === 'ai' || stage !== 'done') && (
                <div className="px-5 py-3 bg-[#FAF6EE] border-t border-[#14213D]/12 flex flex-wrap gap-2">
                  {activeQuickReplies.map((reply) => (
                    <button
                      key={reply}
                      type="button"
                      disabled={activeBusy}
                      onClick={() =>
                        void (mode === 'simulate' ? handleUserSend(reply) : handleAiSend(reply))
                      }
                      className="min-h-[38px] px-3.5 py-1.5 text-xs sm:text-sm font-medium text-[#14213D] bg-[#F4EDE0] hover:bg-[#14213D] hover:text-[#F4EDE0] border border-[#14213D]/20 rounded-lg transition-colors cursor-pointer disabled:opacity-50"
                    >
                      {reply}
                    </button>
                  ))}
                </div>
              )}

              {activeError && (
                <p
                  role="alert"
                  className="px-5 py-2.5 bg-[#14213D] text-[#F4EDE0] border-t border-[#F4EDE0]/15 text-xs sm:text-sm font-medium"
                >
                  {activeError}
                </p>
              )}

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  void (mode === 'simulate' ? handleUserSend(inputValue) : handleAiSend(aiInput));
                }}
                className="bg-[#FAF6EE] px-4 py-3.5 border-t border-[#14213D]/12 flex items-center gap-2.5"
              >
                <label htmlFor="demo-chat-input" className="sr-only">
                  Type your message
                </label>
                <input
                  id="demo-chat-input"
                  type="text"
                  maxLength={mode === 'simulate' ? 300 : 400}
                  value={mode === 'simulate' ? inputValue : aiInput}
                  disabled={activeBusy || (mode === 'simulate' && stage === 'done')}
                  onChange={(e) =>
                    mode === 'simulate' ? setInputValue(e.target.value) : setAiInput(e.target.value)
                  }
                  placeholder={
                    mode === 'simulate'
                      ? stage === 'done'
                        ? 'Summary complete — click Restart to try again'
                        : 'Type your answer or tap a quick option above...'
                      : 'Ask about packages, timelines, or discovery calls...'
                  }
                  className="flex-1 min-h-[46px] bg-[#F4EDE0] border border-[#14213D]/20 rounded-xl px-4 py-2 text-sm sm:text-base text-[#14213D] placeholder:text-[#14213D]/45 focus:outline-none focus:border-[#14213D] disabled:opacity-60"
                />
                <button
                  type="submit"
                  disabled={
                    activeBusy ||
                    (mode === 'simulate'
                      ? !inputValue.trim() || stage === 'done'
                      : !aiInput.trim())
                  }
                  aria-label="Send message"
                  className="w-12 h-12 rounded-xl bg-[#14213D] hover:bg-[#1C2C50] disabled:bg-[#14213D]/30 text-[#F4EDE0] flex items-center justify-center transition-colors cursor-pointer shrink-0"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                </button>
              </form>
            </div>
          </div>

          {/* Lead Summary Card (4 cols) */}
          <div className="lg:col-span-4 flex flex-col">
            <div
              className={`rounded-2xl border p-5 flex flex-col justify-between transition-colors ${
                stage === 'done'
                  ? 'bg-[#14213D] text-[#F4EDE0] border-[#14213D]'
                  : 'bg-[#FAF6EE] text-[#14213D] border-[#14213D]/15'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-current/15">
                  <div>
                    <p
                      className={`text-[11px] font-semibold uppercase tracking-wider ${
                        stage === 'done' ? 'text-[#F4EDE0]/75' : 'text-[#14213D]/65'
                      }`}
                    >
                      {stage === 'done' ? 'Simulated Summary' : 'Lead Card'}
                    </p>
                    <h3 className="font-display text-base font-bold mt-0.5">
                      {stage === 'done' ? 'Ready for David' : 'What Your Team Sees'}
                    </h3>
                  </div>

                  {stage === 'done' && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#F4EDE0] text-[#14213D] text-xs font-bold shrink-0">
                      <Check className="w-3 h-3" aria-hidden="true" />
                      Preview
                    </span>
                  )}
                </div>

                <dl className="mt-4 space-y-2.5 text-xs sm:text-sm">
                  <div className="pb-2 border-b border-current/12">
                    <dt className={stage === 'done' ? 'text-[#F4EDE0]/65' : 'text-[#14213D]/60'}>
                      1. Name
                    </dt>
                    <dd className="font-semibold mt-0.5">{booking.name || 'Waiting…'}</dd>
                  </div>

                  <div className="pb-2 border-b border-current/12">
                    <dt className={stage === 'done' ? 'text-[#F4EDE0]/65' : 'text-[#14213D]/60'}>
                      2. Clinic &amp; Location
                    </dt>
                    <dd className="font-semibold mt-0.5">
                      {booking.clinicAndLocation || 'Waiting…'}
                    </dd>
                  </div>

                  <div className="pb-2 border-b border-current/12">
                    <dt className={stage === 'done' ? 'text-[#F4EDE0]/65' : 'text-[#14213D]/60'}>
                      3. What They Need
                    </dt>
                    <dd className="font-semibold mt-0.5">{booking.serviceNeed || 'Waiting…'}</dd>
                  </div>

                  <div className="pb-2 border-b border-current/12">
                    <dt className={stage === 'done' ? 'text-[#F4EDE0]/65' : 'text-[#14213D]/60'}>
                      4. Missed Enquiries / Day
                    </dt>
                    <dd className="font-semibold mt-0.5">
                      {booking.missedEnquiries || 'Waiting…'}
                    </dd>
                  </div>

                  <div className="pb-2 border-b border-current/12">
                    <dt className={stage === 'done' ? 'text-[#F4EDE0]/65' : 'text-[#14213D]/60'}>
                      5. SHA / Insurance / Cash
                    </dt>
                    <dd className="font-semibold mt-0.5">{booking.paymentMix || 'Waiting…'}</dd>
                  </div>

                  <div>
                    <dt className={stage === 'done' ? 'text-[#F4EDE0]/65' : 'text-[#14213D]/60'}>
                      6. Preferred 15-min Call (EAT)
                    </dt>
                    <dd className="font-semibold mt-0.5">{booking.preferredTime || 'Waiting…'}</dd>
                  </div>
                </dl>
              </div>

              <div className="mt-4 pt-3 border-t border-current/15">
                {stage === 'done' ? (
                  <a
                    href="#contact"
                    className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-bold text-[#14213D] bg-[#FF6B5B] hover:bg-[#F25A49] rounded-xl transition-colors"
                  >
                    Book a Discovery Call
                    <ArrowRight className="w-4 h-4 text-[#14213D]" aria-hidden="true" />
                  </a>
                ) : (
                  <p className="text-xs text-[#14213D]/65 leading-relaxed">
                    Simulated preview only. No appointment is booked and no medical advice is
                    provided.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
