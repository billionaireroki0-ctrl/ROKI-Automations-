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
    'Grace, bridal hair & spa',
    'Brian, back pain physio',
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
      'Grace, bridal hair & spa',
      'Brian, back pain physio',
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
    <section id="demo" className="bg-[#F4EDE0] py-16 sm:py-24 border-b border-[#14213D]/12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#14213D]/70 mb-2">
              Afya Care Clinic · Live Qualification Demo
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#14213D]"
              style={{ textWrap: 'balance' }}
            >
              Try it - Play the customer
            </h2>
          </div>
          <button
            type="button"
            onClick={resetDemo}
            className="inline-flex items-center gap-2 self-start md:self-auto min-h-[40px] px-4 py-2 text-sm font-medium text-[#14213D] bg-[#FAF6EE] hover:bg-[#EAE0CE] border border-[#14213D]/15 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            Restart Demo
          </button>
        </div>

        {/* Bigger phone chat (8 cols) and smaller qualification card (4 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Larger Phone Chat */}
          <div className="lg:col-span-8 flex flex-col">
            <div className="rounded-3xl overflow-hidden border-2 border-[#14213D]/25 shadow-md flex flex-col bg-[#FAF6EE]">
              {/* Phone Chat Header */}
              <div className="bg-[#14213D] text-[#F4EDE0] px-5 py-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full bg-[#F4EDE0] flex items-center justify-center shrink-0">
                    <RokiLogoMark variant="light" className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-display font-semibold text-base leading-tight text-[#F4EDE0]">
                      Afya Care Clinic · AI Agent
                    </p>
                    <p className="text-xs text-[#F4EDE0]/75 mt-0.5">
                      {isTyping ? 'typing...' : 'replies 24/7 on WhatsApp & Web'}
                    </p>
                  </div>
                </div>
                <span className="font-mono text-xs bg-[#F4EDE0]/15 px-3 py-1 rounded text-[#F4EDE0] tabular-nums shrink-0">
                  {stage === 'done' ? 'Booked' : `Step ${stepIndex}/4`}
                </span>
              </div>

              {/* Taller Chat History */}
              <div
                ref={chatScrollRef}
                className="min-h-[380px] max-h-[470px] overflow-y-auto p-5 sm:p-6 space-y-3.5 bg-[#F4EDE0]"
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
                        className={`max-w-[85%] sm:max-w-[78%] rounded-2xl px-4 py-3 text-sm sm:text-base leading-relaxed shadow-[0_1px_1px_rgba(20,33,61,0.08)] ${
                          isUser
                            ? 'bg-[#14213D] text-[#F4EDE0] rounded-tr-xs'
                            : 'bg-[#FAF6EE] text-[#14213D] border border-[#14213D]/12 rounded-tl-xs'
                        }`}
                      >
                        <p>{msg.text}</p>
                        <div
                          className={`flex items-center justify-end gap-1 mt-1.5 text-[11px] tabular-nums ${
                            isUser ? 'text-[#F4EDE0]/70' : 'text-[#14213D]/60'
                          }`}
                        >
                          <span>{msg.time}</span>
                          {isUser && (
                            <CheckCheck className="w-3.5 h-3.5 text-[#F4EDE0]" aria-hidden="true" />
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}

                {isTyping && (
                  <div className="flex justify-start">
                    <div className="bg-[#FAF6EE] text-[#14213D]/70 border border-[#14213D]/12 rounded-2xl rounded-tl-xs px-4 py-2.5 text-sm">
                      Typing…
                    </div>
                  </div>
                )}
              </div>

              {/* Quick Reply Chips */}
              {quickReplies.length > 0 && (
                <div className="px-5 py-3 bg-[#FAF6EE] border-t border-[#14213D]/12 flex flex-wrap gap-2">
                  {quickReplies.map((reply) => (
                    <button
                      key={reply}
                      type="button"
                      disabled={isTyping}
                      onClick={() => void handleUserSend(reply)}
                      className="min-h-[38px] px-3.5 py-1.5 text-xs sm:text-sm font-medium text-[#14213D] bg-[#F4EDE0] hover:bg-[#14213D] hover:text-[#F4EDE0] border border-[#14213D]/20 rounded-lg transition-colors cursor-pointer disabled:opacity-50"
                    >
                      {reply}
                    </button>
                  ))}
                </div>
              )}

              {demoError && (
                <p
                  role="alert"
                  className="px-5 py-2.5 bg-[#14213D] text-[#F4EDE0] border-t border-[#F4EDE0]/15 text-xs sm:text-sm font-medium"
                >
                  {demoError}
                </p>
              )}

              {/* Message Input Bar */}
              <form
                onSubmit={handleSubmit}
                className="bg-[#FAF6EE] px-4 py-3.5 border-t border-[#14213D]/12 flex items-center gap-2.5"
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
                  className="flex-1 min-h-[46px] bg-[#F4EDE0] border border-[#14213D]/20 rounded-xl px-4 py-2 text-sm sm:text-base text-[#14213D] placeholder:text-[#14213D]/45 focus:outline-none focus:border-[#14213D] disabled:opacity-60"
                />
                <button
                  type="submit"
                  disabled={!inputValue.trim() || stage === 'done' || isTyping}
                  aria-label="Send message"
                  className="w-12 h-12 rounded-xl bg-[#14213D] hover:bg-[#1C2C50] disabled:bg-[#14213D]/30 text-[#F4EDE0] flex items-center justify-center transition-colors cursor-pointer shrink-0"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                </button>
              </form>
            </div>
          </div>

          {/* Smaller Qualification Summary Card */}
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
                      {stage === 'done' ? 'Booking Summary' : 'Lead Card'}
                    </p>
                    <h3 className="font-display text-base font-bold mt-0.5">
                      {stage === 'done' ? 'Client Ready' : 'What Your Team Sees'}
                    </h3>
                  </div>

                  {stage === 'done' && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#F4EDE0] text-[#14213D] text-xs font-bold shrink-0">
                      <Check className="w-3 h-3" aria-hidden="true" />
                      Booked
                    </span>
                  )}
                </div>

                <dl className="mt-4 space-y-3 text-xs sm:text-sm">
                  <div className="pb-2.5 border-b border-current/12">
                    <dt className={stage === 'done' ? 'text-[#F4EDE0]/65' : 'text-[#14213D]/60'}>
                      Client
                    </dt>
                    <dd className="font-semibold mt-0.5">
                      {booking.name || 'Waiting for intro…'}
                    </dd>
                  </div>

                  <div className="pb-2.5 border-b border-current/12">
                    <dt className={stage === 'done' ? 'text-[#F4EDE0]/65' : 'text-[#14213D]/60'}>
                      Need &amp; Urgency
                    </dt>
                    <dd className="font-semibold mt-0.5">
                      {booking.serviceAndUrgency || booking.initialNeed || 'Question 1…'}
                    </dd>
                  </div>

                  <div className="pb-2.5 border-b border-current/12">
                    <dt className={stage === 'done' ? 'text-[#F4EDE0]/65' : 'text-[#14213D]/60'}>
                      SHA / Insurance or Cash
                    </dt>
                    <dd className="font-semibold mt-0.5">
                      {booking.paymentMethod || 'Question 2…'}
                    </dd>
                  </div>

                  <div className="pb-2.5 border-b border-current/12">
                    <dt className={stage === 'done' ? 'text-[#F4EDE0]/65' : 'text-[#14213D]/60'}>
                      Visit Time
                    </dt>
                    <dd className="font-semibold mt-0.5">
                      {booking.preferredTime || 'Question 3…'}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-4 pt-3 border-t border-current/15">
                {stage === 'done' ? (
                  <a
                    href="#contact"
                    className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-bold text-[#14213D] bg-[#FF6B5B] hover:bg-[#F25A49] rounded-xl transition-colors"
                  >
                    Get My Free Demo
                    <ArrowRight className="w-4 h-4 text-[#14213D]" aria-hidden="true" />
                  </a>
                ) : (
                  <p className="text-xs text-[#14213D]/65 leading-relaxed">
                    Complete the 4 chat steps on the left to fill this card.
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
