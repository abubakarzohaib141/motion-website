
"use client";

import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";

type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
};

const WEBHOOK_URL = process.env.NEXT_PUBLIC_N8N_CHAT_WEBHOOK;

const suggestions = [
  "What services do you offer?",
  "I want to book an appointment",
  "How can physiotherapy help me?",
];

export default function AIChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "Hello! Welcome to MOTION Physio. I'm your virtual assistant. I can help you explore our services, answer general questions, and guide you through booking an appointment. How can I help?",
    },
  ]);

  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [sessionId, setSessionId] = useState("");

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Create a completely new session on every page load.
  // Never restore the previous session from localStorage.
  useEffect(() => {
    setSessionId(crypto.randomUUID());
  }, []);

  // Keep the newest message visible.
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [messages, isLoading]);

  // Focus the input when the assistant opens or expands.
  useEffect(() => {
    if (!isOpen) return;

    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 250);

    return () => window.clearTimeout(timer);
  }, [isOpen, isExpanded]);

  // Escape restores expanded mode to the normal floating window.
  useEffect(() => {
    if (!isOpen || !isExpanded) return;

    const handleEscape = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsExpanded(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, isExpanded]);

  // Send a message to the n8n webhook.
  async function sendMessage(messageText?: string) {
    const message = (messageText ?? input).trim();

    if (!message || isLoading || !sessionId) return;

    if (!WEBHOOK_URL) {
      setError("The assistant is not connected right now.");
      return;
    }

    setMessages((previous) => [
      ...previous,
      {
        id: crypto.randomUUID(),
        role: "user",
        content: message,
      },
    ]);

    setInput("");
    setError("");
    setIsLoading(true);

    try {
      const response = await fetch(WEBHOOK_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          chatInput: message,
          sessionId,
          source: "MOTION Physio Website",
        }),
      });

      if (!response.ok) {
        throw new Error(`Request failed: ${response.status}`);
      }

      const data = await response.json();

      const reply =
        data.output ??
        data.response ??
        data.text ??
        data.message;

      if (typeof reply !== "string" || !reply.trim()) {
        throw new Error("Unexpected response from assistant.");
      }

      setMessages((previous) => [
        ...previous,
        {
          id: crypto.randomUUID(),
          role: "assistant",
          content: reply.trim(),
        },
      ]);
    } catch (err) {
      console.error("MOTION AI error:", err);
      setError("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  function handleKeyDown(event: ReactKeyboardEvent<HTMLInputElement>) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      void sendMessage();
    }
  }

  function closeChat() {
    setIsOpen(false);
    setIsExpanded(false);
  }

  return (
    <>
      <style jsx>{`
        @keyframes motion-chat-enter {
          from {
            opacity: 0;
            transform: translateY(16px) scale(0.97);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes motion-expanded-enter {
          from {
            opacity: 0;
            scale: 0.97;
          }
          to {
            opacity: 1;
            scale: 1;
          }
        }

        @keyframes motion-backdrop-enter {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes motion-message-enter {
          from {
            opacity: 0;
            transform: translateY(8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes motion-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-3px); }
        }

        @keyframes motion-dot {
          0%, 60%, 100% {
            transform: translateY(0);
            opacity: 0.4;
          }
          30% {
            transform: translateY(-4px);
            opacity: 1;
          }
        }

        .motion-chat-window {
          animation: motion-chat-enter 280ms
            cubic-bezier(0.2, 0.8, 0.2, 1) both;
        }

        .motion-expanded-window {
          animation: motion-expanded-enter 300ms
            cubic-bezier(0.2, 0.8, 0.2, 1) both;
        }

        .motion-backdrop {
          animation: motion-backdrop-enter 250ms ease-out both;
        }

        .motion-message {
          animation: motion-message-enter 250ms ease-out both;
        }

        .motion-dot {
          animation: motion-dot 1.2s infinite ease-in-out;
        }

        .motion-dot:nth-child(2) {
          animation-delay: 150ms;
        }

        .motion-dot:nth-child(3) {
          animation-delay: 300ms;
        }

        .motion-launcher-icon {
          animation: motion-float 3s ease-in-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .motion-chat-window,
          .motion-expanded-window,
          .motion-backdrop,
          .motion-message,
          .motion-dot,
          .motion-launcher-icon {
            animation: none !important;
          }
        }
      `}</style>

      {/* Expanded backdrop */}
      {isOpen && isExpanded && (
        <button
          type="button"
          aria-label="Close expanded assistant"
          onClick={() => setIsExpanded(false)}
          className="motion-backdrop fixed inset-0 z-[105] cursor-pointer bg-[#1d3023]/20 backdrop-blur-[3px]"
        />
      )}

      {/* Chat window */}
      {isOpen && (
        <div
          className={
            isExpanded
              ? "fixed inset-0 z-[110] flex items-center justify-center p-6"
              : "contents"
          }
        >
          <section
            aria-label="MOTION AI Assistant"
            className={`${
              isExpanded
                ? "motion-expanded-window relative h-[min(760px,calc(100dvh-48px))] w-[min(1000px,calc(100vw-48px))] rounded-[30px]"
                : "motion-chat-window fixed bottom-24 right-5 h-[min(650px,calc(100dvh-120px))] w-[min(410px,calc(100vw-32px))] rounded-[28px] sm:bottom-24 sm:right-6"
            } z-[110] flex min-h-0 flex-col overflow-hidden border border-[#e9eae2] bg-[#fffefa] shadow-[0_30px_100px_rgba(31,55,39,0.17)]`}
          >
            {/* Header */}
            <header className="shrink-0 border-b border-[#eeeee6] bg-white px-5 py-5 sm:px-7">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[15px] bg-[#edf2eb] text-[#315c43]">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      className="h-5 w-5"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M12 3v18M3 12h18" />
                      <path d="M6 6l12 12M18 6 6 18" />
                    </svg>
                  </div>

                  <div>
                    <p className="text-[14px] font-semibold tracking-[-0.02em] text-[#294331]">
                      MOTION{" "}
                      <span className="font-normal text-[#879287]">AI</span>
                    </p>

                    <div className="mt-1 flex items-center gap-1.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#79a982]" />
                      <span className="text-[10px] tracking-wide text-[#929b91]">
                        YOUR VIRTUAL ASSISTANT
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setIsExpanded((value) => !value)}
                    title={isExpanded ? "Restore chat size" : "Expand chat"}
                    aria-label={
                      isExpanded ? "Restore chat size" : "Expand chat"
                    }
                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl text-[#849083] transition hover:bg-[#f2f4ef] hover:text-[#315c43]"
                  >
                    {isExpanded ? (
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        className="h-[17px] w-[17px]"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M8 3v5H3M16 3v5h5M3 16h5v5M21 16h-5v5" />
                      </svg>
                    ) : (
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        className="h-[17px] w-[17px]"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M8 3H3v5M16 3h5v5M3 16v5h5M21 16v5h-5" />
                      </svg>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={closeChat}
                    aria-label="Close assistant"
                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl text-[#849083] transition hover:bg-[#f2f4ef] hover:text-[#315c43]"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      className="h-[18px] w-[18px]"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="m18 6-12 12M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>
            </header>

            {/* Conversation */}
            <main className="flex min-h-0 flex-1 flex-col overflow-y-auto bg-[#fafaf6] px-4 py-5 sm:px-7 sm:py-7">
              {messages.length === 1 && (
                <div className="mb-7 mt-2 text-center">
                  <div className="mx-auto mb-5 flex h-[66px] w-[66px] items-center justify-center rounded-[23px] border border-[#e7ebdf] bg-white text-[#53765a] shadow-[0_6px_24px_rgba(40,70,45,0.06)]">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      className="h-7 w-7"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M12 3v18M3 12h18" />
                      <path d="M6 6l12 12M18 6 6 18" />
                    </svg>
                  </div>

                  <p className="text-[23px] font-medium tracking-[-0.055em] text-[#294331]">
                    A little help goes a long way.
                  </p>

                  <p className="mx-auto mt-2 max-w-[340px] text-[12px] leading-6 text-[#92998d]">
                    Ask a question, explore our services, or get help with
                    your appointment.
                  </p>
                </div>
              )}

              <div className="space-y-5">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`motion-message flex items-end gap-2.5 ${
                      message.role === "user"
                        ? "justify-end"
                        : "justify-start"
                    }`}
                  >
                    {message.role === "assistant" && (
                      <div className="mb-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-[10px] border border-[#e7ebdf] bg-white text-[#53765a]">
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          className="h-3.5 w-3.5"
                          stroke="currentColor"
                          strokeWidth="1.7"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M12 3v18M3 12h18" />
                        </svg>
                      </div>
                    )}

                    <div
                      className={`max-w-[84%] whitespace-pre-wrap break-words px-4 py-3.5 text-[13px] leading-[1.85] ${
                        message.role === "user"
                          ? "rounded-[19px] rounded-br-[6px] bg-[#315a40] text-white shadow-[0_5px_15px_rgba(49,90,64,0.12)]"
                          : "rounded-[19px] rounded-bl-[6px] border border-[#eeeee7] bg-white text-[#455448] shadow-[0_4px_18px_rgba(40,60,40,0.035)]"
                      }`}
                    >
                      {message.content}
                    </div>
                  </div>
                ))}

                {isLoading && (
                  <div className="flex items-end gap-2.5">
                    <div className="flex h-7 w-7 items-center justify-center rounded-[10px] border border-[#e7ebdf] bg-white text-[#53765a]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#53765a]" />
                    </div>

                    <div className="flex items-center gap-1.5 rounded-[18px] rounded-bl-[6px] border border-[#eeeee7] bg-white px-5 py-4">
                      <span className="motion-dot h-1.5 w-1.5 rounded-full bg-[#78947b]" />
                      <span className="motion-dot h-1.5 w-1.5 rounded-full bg-[#78947b]" />
                      <span className="motion-dot h-1.5 w-1.5 rounded-full bg-[#78947b]" />
                    </div>
                  </div>
                )}

                {error && (
                  <p
                    role="alert"
                    className="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-center text-xs text-red-600"
                  >
                    {error}
                  </p>
                )}
              </div>

              <div ref={messagesEndRef} />
            </main>

            {/* Suggestions */}
            <section className="shrink-0 border-t border-[#eeeee7] bg-[#fffefa] px-4 pb-3 pt-3 sm:px-6">
              <p className="mb-2 px-1 text-[9px] font-semibold uppercase tracking-[0.17em] text-[#a0a697]">
                SUGGESTED QUESTIONS
              </p>

              <div className="flex gap-2 overflow-x-auto pb-1">
                {suggestions.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => void sendMessage(suggestion)}
                    disabled={isLoading || !sessionId}
                    className="shrink-0 cursor-pointer rounded-full border border-[#e6e9df] bg-white px-3.5 py-2 text-[10px] font-medium text-[#60705f] transition duration-200 hover:border-[#b9cbb7] hover:bg-[#f2f6ef] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </section>

            {/* Message input */}
            <footer className="shrink-0 border-t border-[#eeeee7] bg-white px-4 pb-4 pt-3 sm:px-6 sm:pb-5">
              <div className="flex items-center gap-2 rounded-[17px] border border-[#e8eae2] bg-[#fafbf8] p-1.5 transition duration-200 focus-within:border-[#b9cbb7] focus-within:shadow-[0_0_0_4px_rgba(90,125,90,0.07)]">
                <input
                  ref={inputRef}
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Write a message..."
                  aria-label="Your message"
                  disabled={isLoading || !sessionId}
                  className="min-w-0 flex-1 bg-transparent px-3 py-2.5 text-[13px] text-[#344b38] outline-none placeholder:text-[#a8afa4] disabled:opacity-60"
                />

                <button
                  type="button"
                  onClick={() => void sendMessage()}
                  disabled={!input.trim() || isLoading || !sessionId}
                  aria-label="Send message"
                  className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-[13px] bg-[#315a40] text-white transition duration-200 hover:-translate-y-0.5 hover:bg-[#244a32] active:scale-95 disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    className="h-[17px] w-[17px]"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M22 2 11 13" />
                    <path d="m22 2-7 20-4-9-9-4 20-7Z" />
                  </svg>
                </button>
              </div>

              <p className="mt-3 text-center text-[9px] tracking-wide text-[#a4aa9e]">
                MOTION PHYSIO · AI-POWERED SUPPORT · NOT MEDICAL ADVICE
              </p>
            </footer>
          </section>
        </div>
      )}

      {/* Floating launcher */}
      {!isExpanded && (
        <button
          type="button"
          onClick={() => setIsOpen((value) => !value)}
          aria-label={
            isOpen ? "Close MOTION assistant" : "Open MOTION assistant"
          }
          aria-expanded={isOpen}
          className="group fixed bottom-6 right-6 z-[110] flex cursor-pointer items-center gap-3 rounded-full border border-[#e9ece3] bg-white py-2 pl-4 pr-2.5 text-[#294331] shadow-[0_8px_35px_rgba(38,60,40,0.13)] transition duration-300 hover:-translate-y-1 hover:border-[#d4dfd0] hover:shadow-[0_14px_38px_rgba(38,60,40,0.17)] active:scale-[0.97]"
        >
          <span className="text-left">
            <span className="block text-[12px] font-semibold tracking-[-0.01em]">
              {isOpen ? "Close assistant" : "Need a hand?"}
            </span>

            <span className="mt-0.5 block text-[9px] text-[#929c8e]">
              Chat with MOTION AI
            </span>
          </span>

          <span className="motion-launcher-icon flex h-10 w-10 items-center justify-center rounded-full bg-[#315a40] text-white shadow-[0_3px_10px_rgba(49,90,64,0.18)] transition duration-300 group-hover:bg-[#244a32]">
            {isOpen ? (
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="h-[18px] w-[18px]"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m18 6-12 12M6 6l12 12" />
              </svg>
            ) : (
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="h-[19px] w-[19px]"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8A8.5 8.5 0 0 1 8.7 3.9a8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z" />
              </svg>
            )}
          </span>
        </button>
      )}
    </>
  );
}
