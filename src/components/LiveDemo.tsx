import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, CheckCheck, RotateCcw, Send } from 'lucide-react';
import { RokiLogoMark } from './RokiLogo';
import { getClientSessionId, resetClientSessionId, sanitizeClientInput } from '../lib/clientSession';

type DemoStage = 'intro' | 'q1' | 'q2' | 'q3' | 'done';

interface ChatMessage {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  time: string;
}

interface BookingData {
  name: string;
  initialNeed: string;
  serviceAndUrgency: string;
  paymentMethod: string;
  preferredTime: string;
}

const INITIAL_BOOKING: BookingData = {
  name: '',
  initialNeed: '',
  serviceAndUrgency: '',
  paymentMethod: '',
  preferredTime: '',
};

function getCurrentTime(): string {
  const now = new Date();
  return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export function LiveDemo() {
  const [stage, setStage] = useState<DemoStage>('intro');
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [demoError, setDemoError] = useState('');
  const [sessionId, setSessionId] = useState(() => getClientSessionId());
  const [booking, setBooking] = useState<BookingData>(INITIAL_BOOKING);
  const [quickReplies, setQuickReplies] = useState<string[]>([
    'Amina, dental checkup',
    'Brian, back pain physio',
    'Grace, full body checkup',
  ]);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm-0',
      sender: 'ai',
      text: "Habari! I'm the AI Assistant for Afya Care Clinic (Live Demo). Type your name and what you need below — for example: \"Amina, dental checkup\".",
      time: getCurrentTime(),
    },
  ]);

  const chatScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const resetDemo = () => {
    setStage('intro');
    setInputValue('');
    setIsTyping(false);
    setDemoError('');
    setSessionId(resetClientSessionId());
    setBooking(INITIAL_BOOKING);
    setQuickReplies([
      'Amina, dental checkup',
      'Brian, back pain physio',
      'Grace, full body checkup',
    ]);
    setMessages([
      {
        id: 'm-0',
        sender: 'ai',
        text: "Habari! I'm the AI Assistant for Afya Care Clinic (Live Demo). Type your name and what you need below — for example: \"Amina, dental checkup\".",
        time: getCurrentTime(),
      },
    ]);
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
            ...(booking.initialNeed ? { initialNeed: booking.initialNeed } : {}),
            ...(booking.serviceAndUrgency ? { serviceAndUrgency: booking.serviceAndUrgency } : {}),
            ...(booking.paymentMethod ? { paymentMethod: booking.paymentMethod } : {}),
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
        setBooking((prev) => ({ ...prev, ...data.bookingUpdate }));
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void handleUserSend(inputValue);
  };

  const stepIndex =
    stage === 'intro' ? 1 : stage === 'q1' ? 2 : stage === 'q2' ? 3 : stage === 'q3' ? 4 : 5;

  return (
    <section id="demo" className="bg-white py-16 sm:py-24 border-b border-neutral-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#008F3B] mb-2">Live Qualification Demo</p>
            <h2
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#141916]"
              style={{ textWrap: 'balance' }}
            >
              Play the customer. Watch the AI qualify and book you in seconds.
            </h2>
          </div>
          <button
            type="button"
            onClick={resetDemo}
            className="inline-flex items-center gap-2 self-start md:self-auto min-h-[40px] px-4 py-2 text-sm font-medium text-[#141916] bg-neutral-100 hover:bg-neutral-200 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            Restart Demo
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* WhatsApp-style Interactive Chat */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="flex-1 rounded-2xl overflow-hidden border border-neutral-300 shadow-sm flex flex-col bg-[#EFEAE2]">
              {/* WhatsApp Header */}
              <div className="bg-[#075E54] text-white px-4 py-3.5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shrink-0">
                    <RokiLogoMark variant="light" className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-display font-semibold text-sm sm:text-base leading-tight">
                      Afya Care Clinic · AI Agent
                    </p>
                    <p className="text-xs text-emerald-100/90 mt-0.5">
                      {isTyping ? 'typing...' : 'replies 24/7 on WhatsApp & Web'}
                    </p>
                  </div>
                </div>
                <span className="font-mono text-xs bg-white/15 px-2.5 py-1 rounded text-white tabular-nums shrink-0">
                  {stage === 'done' ? 'Booked' : `Step ${stepIndex}/4`}
                </span>
              </div>

              {/* Chat History */}
              <div
                ref={chatScrollRef}
                className="flex-1 min-h-[320px] max-h-[410px] overflow-y-auto p-4 sm:p-5 space-y-3"
                aria-live="polite"
              >
                {messages.map((msg) => {
                  const isUser = msg.sender === 'user';
                  return (
                    <div
                      key={msg.id}
                      className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[85%] sm:max-w-[78%] rounded-xl px-3.5 py-2.5 text-sm leading-relaxed shadow-[0_1px_1px_rgba(0,0,0,0.08)] ${
                          isUser
                            ? 'bg-[#D9FDD3] text-[#111B21] rounded-tr-xs'
                            : 'bg-white text-[#111B21] rounded-tl-xs'
                        }`}
                      >
                        <p>{msg.text}</p>
                        <div className="flex items-center justify-end gap-1 mt-1 text-[11px] text-neutral-500 tabular-nums">
                          <span>{msg.time}</span>
                          {isUser && (
                            <CheckCheck className="w-3.5 h-3.5 text-[#53BDEB]" aria-hidden="true" />
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}

                {isTyping && (
                  <div className="flex justify-start">
                    <div className="bg-white text-neutral-500 rounded-xl rounded-tl-xs px-4 py-2.5 text-sm shadow-[0_1px_1px_rgba(0,0,0,0.08)]">
                      Typing…
                    </div>
                  </div>
                )}
              </div>

              {/* Quick Reply Chips */}
              {quickReplies.length > 0 && (
                <div className="px-4 py-2.5 bg-[#F0F2F5] border-t border-neutral-200 flex flex-wrap gap-2">
                  {quickReplies.map((reply) => (
                    <button
                      key={reply}
                      type="button"
                      disabled={isTyping}
                      onClick={() => void handleUserSend(reply)}
                      className="min-h-[36px] px-3 py-1.5 text-xs sm:text-sm font-medium text-[#075E54] bg-white hover:bg-[#00C853]/12 border border-[#075E54]/25 rounded-lg transition-colors cursor-pointer disabled:opacity-50"
                    >
                      {reply}
                    </button>
                  ))}
                </div>
              )}

              {demoError && (
                <p
                  role="alert"
                  className="px-4 py-2 bg-red-50 border-t border-red-200 text-xs sm:text-sm font-medium text-red-700"
                >
                  {demoError}
                </p>
              )}

              {/* Message Input Bar */}
              <form
                onSubmit={handleSubmit}
                className="bg-[#F0F2F5] px-3 py-3 border-t border-neutral-200 flex items-center gap-2.5"
              >
                <label htmlFor="demo-chat-input" className="sr-only">
                  Type your reply
                </label>
                <input
                  id="demo-chat-input"
                  type="text"
                  maxLength={300}
                  value={inputValue}
                  disabled={stage === 'done' || isTyping}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder={
                    stage === 'intro'
                      ? 'Type your name + need (e.g. Amina, dental checkup)'
                      : stage === 'done'
                        ? 'Demo complete — click Restart Demo to try again'
                        : 'Type your answer or tap a quick option above...'
                  }
                  className="flex-1 min-h-[44px] bg-white border border-neutral-300 rounded-xl px-4 py-2 text-sm text-[#141916] placeholder:text-neutral-400 focus:outline-none focus:border-[#00C853] disabled:bg-neutral-100"
                />
                <button
                  type="submit"
                  disabled={!inputValue.trim() || stage === 'done' || isTyping}
                  aria-label="Send message"
                  className="w-11 h-11 rounded-xl bg-[#00C853] hover:bg-[#00B54B] disabled:bg-neutral-300 text-[#0B140E] flex items-center justify-center transition-colors cursor-pointer shrink-0"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                </button>
              </form>
            </div>
          </div>

          {/* Right Panel: Live Qualified Booking Summary */}
          <div className="lg:col-span-5 flex flex-col">
            <div
              className={`flex-1 rounded-2xl border p-6 sm:p-7 flex flex-col justify-between transition-colors ${
                stage === 'done'
                  ? 'bg-[#121714] text-white border-[#00C853]'
                  : 'bg-neutral-50 text-[#141916] border-neutral-200'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-3 pb-4 border-b border-current/10">
                  <div>
                    <p
                      className={`text-xs font-semibold uppercase tracking-wider ${
                        stage === 'done' ? 'text-[#00C853]' : 'text-neutral-500'
                      }`}
                    >
                      {stage === 'done' ? 'Qualified Booking Summary' : 'Live Qualification Card'}
                    </p>
                    <h3 className="font-display text-xl font-bold mt-1">
                      {stage === 'done'
                        ? 'Client Ready For Your Team'
                        : 'What Your Team Receives'}
                    </h3>
                  </div>

                  {stage === 'done' && (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#00C853] text-[#0B140E] text-xs font-bold shrink-0">
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      Booked
                    </span>
                  )}
                </div>

                <dl className="mt-5 space-y-4 text-sm">
                  <div className="flex items-start justify-between gap-4 pb-3 border-b border-current/10">
                    <dt className={stage === 'done' ? 'text-neutral-400' : 'text-neutral-500'}>
                      Client Name
                    </dt>
                    <dd className="font-semibold text-right">
                      {booking.name || 'Waiting for intro…'}
                    </dd>
                  </div>

                  <div className="flex items-start justify-between gap-4 pb-3 border-b border-current/10">
                    <dt className={stage === 'done' ? 'text-neutral-400' : 'text-neutral-500'}>
                      What They Need &amp; Urgency
                    </dt>
                    <dd className="font-semibold text-right max-w-[60%]">
                      {booking.serviceAndUrgency || booking.initialNeed || 'Question 1 pending…'}
                    </dd>
                  </div>

                  <div className="flex items-start justify-between gap-4 pb-3 border-b border-current/10">
                    <dt className={stage === 'done' ? 'text-neutral-400' : 'text-neutral-500'}>
                      SHA / Insurance or Cash
                    </dt>
                    <dd className="font-semibold text-right">
                      {booking.paymentMethod || 'Question 2 pending…'}
                    </dd>
                  </div>

                  <div className="flex items-start justify-between gap-4 pb-3 border-b border-current/10">
                    <dt className={stage === 'done' ? 'text-neutral-400' : 'text-neutral-500'}>
                      When They Can Come
                    </dt>
                    <dd className="font-semibold text-right">
                      {booking.preferredTime || 'Question 3 pending…'}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-6 pt-5 border-t border-current/10">
                {stage === 'done' ? (
                  <div className="space-y-3">
                    <p className="text-sm text-neutral-300 leading-relaxed">
                      Instead of 15 minutes of back-and-forth calls, your receptionist sees a ready-to-serve booking.
                    </p>
                    <a
                      href="#contact"
                      className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-bold text-[#0B140E] bg-[#00C853] hover:bg-[#00B54B] rounded-xl transition-colors"
                    >
                      Build This For My Clinic
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                ) : (
                  <p className="text-xs sm:text-sm text-neutral-500 leading-relaxed">
                    Answer the 4 chat steps on the left (type anything or tap the quick options) to generate the qualified booking card.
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
