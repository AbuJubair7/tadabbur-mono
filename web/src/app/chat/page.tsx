"use client";

import { useState } from "react";
import { useStreamChat } from "@/hooks/useChat";
import { ChatComposer } from "@/components/ChatComposer";
import { ThinkingArea } from "@/components/ThinkingArea";
import Chats from "@/components/Chats";
import WelcomeState from "@/components/WelcomeState";

export default function Chat() {
  const [question, setQuestion] = useState("");
  const { messages, setMessages, sendMessage, status } = useStreamChat();
  const [isBangla, setIsBangla] = useState(false);
  const [includeHadith, setIsIncludeHadith] = useState(false);

  const isBusy = status === "submitted" || status === "streaming";

  const handleSubmit = async () => {
    if (isBusy) return;

    setMessages([]);

    try {
      await sendMessage(
        { text: question },
        { body: { question, isBangla, includeHadith } },
      );
    } catch (error) {
      console.error("Error sending message:", error);
    }
  };

  const assistantMessages = messages.filter((m) => m.role === "assistant");

  const assistantMessage = assistantMessages
    .flatMap((chunk) =>
      chunk.parts
        .filter((part) => part.type === "text")
        .map((part) => part.text),
    )
    .join("");

  const assistantReasoning = assistantMessages
    .flatMap((chunk) =>
      chunk.parts
        .filter((part) => part.type === "reasoning")
        .map((part) => part.text),
    )
    .join("");

  const hasAnswer = assistantMessage.trim().length > 0;
  const hasReasoning = assistantReasoning.trim().length > 0;
  const isDone = status === "ready" || status === "error";

  return (
    <div
      className="relative h-[100dvh] w-full overflow-hidden bg-[#efe4ce] font-sans text-[#2b1d12] selection:bg-[#b8893b]/25"
      style={{
        padding: "clamp(3px, 1dvh, 12px) clamp(4px, 1.5vw, 20px)",
      }}
    >
      {/* Parchment Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,249,236,0.75)_0%,rgba(224,203,167,0.55)_65%,rgba(176,143,92,0.45)_100%)]"
      />

      {/* Islamic Geometric Lattice */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.055]"
      >
        <defs>
          <pattern
            id="chat-islamic-lattice"
            width="80"
            height="80"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M40 0 L50 30 L80 40 L50 50 L40 80 L30 50 L0 40 L30 30 Z"
              fill="none"
              stroke="#5c3d1e"
              strokeWidth="1"
            />
            <rect
              x="16"
              y="16"
              width="48"
              height="48"
              fill="none"
              stroke="#5c3d1e"
              strokeWidth="0.75"
              transform="rotate(45 40 40)"
            />
            <circle
              cx="40"
              cy="40"
              r="8"
              fill="none"
              stroke="#5c3d1e"
              strokeWidth="0.75"
            />
          </pattern>
        </defs>

        <rect width="100%" height="100%" fill="url(#chat-islamic-lattice)" />
      </svg>

      {/* Main Application Frame */}
      <main
        className="relative z-10 mx-auto flex h-full min-h-0 w-full max-w-5xl flex-col"
        style={{
          padding: "clamp(2px, 0.5dvh, 6px)",
        }}
      >
        {/* Illuminated Folio */}
        <div
          className="flex min-h-0 flex-1 flex-col border border-[#9e7738]/60 bg-[#f7eedc]/90 shadow-[0_20px_60px_rgba(43,29,18,0.18)] backdrop-blur-[2px]"
          style={{
            padding: "clamp(3px, 0.8dvh, 10px)",
          }}
        >
          <div className="relative flex min-h-0 flex-1 flex-col overflow-hidden border-2 border-[#b4893e]">
            {/* Header */}
            <header
              className="relative flex shrink-0 flex-col items-center border-b border-[#b4893e]/40 text-center"
              style={{
                paddingBlock: "clamp(7px, 1.5dvh, 16px)",
                paddingInline: "12px",
              }}
            >
              <div className="mb-1 flex items-center gap-3 text-[#9e7738]">
                <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#9e7738]" />
                <span className="text-[10px] tracking-[0.35em]">✦ ۞ ✦</span>
                <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#9e7738]" />
              </div>

              <p
                dir="rtl"
                lang="ar"
                style={{
                  fontFamily:
                    "var(--font-amiri), 'Amiri', 'Traditional Arabic', serif",
                  fontSize: "clamp(15px, 2.8dvh, 23px)",
                  lineHeight: 1.3,
                }}
                className="font-bold text-[#3b2313]"
              >
                بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
              </p>

              <span
                className="mt-1 tracking-[0.23em] text-[#7c5b36]/90 uppercase"
                style={{
                  fontSize: "clamp(8px, 1.2dvh, 10px)",
                }}
              >
                Sacred Knowledge &amp; Reflection
              </span>
            </header>

            {/* Assistant Response Area */}
            <section
              aria-label="Assistant response"
              aria-live="polite"
              className="min-h-0 min-w-0 flex-1 overflow-x-hidden overflow-y-auto"
              style={{
                paddingBlock: "clamp(12px, 2.5dvh, 28px)",
                paddingInline: "clamp(12px, 4vw, 48px)",
                scrollbarWidth: "thin",
                scrollbarColor: "rgba(158,119,56,0.4) transparent",
              }}
            >
              <div className="mx-auto flex min-h-full w-full max-w-3xl flex-col">
                {/* Thinking Dropdown */}
                {hasReasoning && (
                  <ThinkingArea
                    assistantReasoning={assistantReasoning}
                    isDone={isDone}
                  />
                )}

                {/* Assistant Answer */}
                {hasAnswer ? (
                  <Chats assistantMessage={assistantMessage} />
                ) : (
                  <WelcomeState isBusy={isBusy} />
                )}
              </div>
            </section>

            {/* Composer Area */}
            <footer className="relative z-10 shrink-0">
              <ChatComposer
                question={question}
                setQuestion={setQuestion}
                isBusy={isBusy}
                banglaState={{ isBangla, setIsBangla }}
                hadithState={{ includeHadith, setIsIncludeHadith }}
                handleSubmit={handleSubmit}
              />
              <div
                className="border-t border-[#b4893e]/40 bg-[#f7eedc]/95"
                style={{
                  paddingBlock: "clamp(4px, 1dvh, 8px)",
                  paddingInline: "clamp(12px, 4vw, 48px)",
                }}
              >
                <p className="mx-auto max-w-3xl text-center text-[11px] leading-relaxed text-[#7c5b36]/90">
                  Disclaimer: Answers are generated by an AI model from the
                  bundled source texts and may still contain errors. Treat
                  responses as an aid to study and reflection — verify
                  important religious matters against the original texts and
                  qualified scholars.
                </p>
              </div>
            </footer>
          </div>
        </div>
      </main>
    </div>
  );
}
