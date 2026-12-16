"use client";

import { useState } from "react";
import { useStreamChat } from "@/hooks/useChat";
import { ChatComposer } from "@/components/ChatComposer";
import { ChatMessages } from "@/components/ChatMessages";

export default function Chat() {
  const [question, setQuestion] = useState("");
  const { messages, setMessages, sendMessage, status } = useStreamChat();
  const [isBangla, setIsBangla] = useState(false);
  const [includeHadith, setIsIncludeHadith] = useState(false);

  const isBusy = status === "submitted" || status === "streaming";
  const isDone = status === "ready" || status === "error";

  const handleSubmit = async () => {
    if (isBusy) return;
    setQuestion("");
    try {
      await sendMessage(
        { text: question },
        { body: { question, isBangla, includeHadith } },
      );
      
    } catch (error) {
      setQuestion(question);
      console.error("Error sending message:", error);
    }
  };

  return (
    <div className="relative h-[100dvh] w-full overflow-hidden bg-[#efe4ce] font-sans text-[#2b1d12] selection:bg-[#b8893b]/25">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,249,236,0.75)_0%,rgba(224,203,167,0.55)_65%,rgba(176,143,92,0.45)_100%)]" />
      <svg aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.055]">
        <defs>
          <pattern id="chat-islamic-lattice" width="80" height="80" patternUnits="userSpaceOnUse">
            <path d="M40 0 L50 30 L80 40 L50 50 L40 80 L30 50 L0 40 L30 30 Z" fill="none" stroke="#5c3d1e" strokeWidth="1" />
            <rect x="16" y="16" width="48" height="48" fill="none" stroke="#5c3d1e" strokeWidth="0.75" transform="rotate(45 40 40)" />
            <circle cx="40" cy="40" r="8" fill="none" stroke="#5c3d1e" strokeWidth="0.75" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#chat-islamic-lattice)" />
      </svg>

      <main className="relative z-10 mx-auto flex h-full min-h-0 w-full max-w-5xl flex-col">
        <header className="relative flex shrink-0 flex-col items-center border-b border-[#b4893e]/40 text-center" style={{ paddingBlock: "clamp(7px, 1.5dvh, 16px)", paddingInline: "12px" }}>
          <div className="mb-1 flex items-center gap-3 text-[#9e7738]">
            <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#9e7738]" />
            <span className="text-[10px] tracking-[0.35em]">✦ ۞ ✦</span>
            <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#9e7738]" />
          </div>
          <p dir="rtl" lang="ar" style={{ fontFamily: "var(--font-amiri), 'Amiri', 'Traditional Arabic', serif", fontSize: "clamp(15px, 2.8dvh, 23px)", lineHeight: 1.3 }} className="font-bold text-[#3b2313]"> بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ </p>
          <span className="mt-1 tracking-[0.23em] text-[#7c5b36]/90 uppercase" style={{ fontSize: "clamp(8px, 1.2dvh, 10px)" }}> Sacred Knowledge &amp; Reflection </span>
        </header>

        <section aria-label="Chat messages" aria-live="polite" className="min-h-0 min-w-0 flex-1 overflow-x-hidden overflow-y-auto" style={{ paddingBlock: "clamp(12px, 2.5dvh, 28px)", paddingInline: "clamp(12px, 4vw, 48px)", scrollbarWidth: "thin", scrollbarColor: "rgba(158,119,56,0.4) transparent" }}>
          {messages.length > 0 ? (
            <ChatMessages messages={messages} isDone={isDone} />
          ) : (
            <div className="flex flex-1 flex-col items-center justify-center px-3 py-8 text-center">
              <div className="mb-4 text-[#9e7738]" aria-hidden="true">
                <svg viewBox="0 0 48 48" fill="none" className="h-10 w-10">
                  <path d="M24 2L29.5 18.5L46 24L29.5 29.5L24 46L18.5 29.5L2 24L18.5 18.5L24 2Z" stroke="currentColor" strokeWidth="1.2" />
                  <circle cx="24" cy="24" r="5" stroke="currentColor" strokeWidth="1" />
                </svg>
              </div>
              <p dir="rtl" lang="ar" style={{ fontFamily: "var(--font-amiri), 'Amiri', serif", fontSize: "clamp(19px, 3.5dvh, 27px)" }} className="mb-3 text-[#895d35]"> وَقُل رَّبِّ زِدْنِي عِلْمًا </p>
              <h1 style={{ fontFamily: "var(--font-cormorant), Georgia, serif", fontSize: "clamp(23px, 4.5dvh, 34px)" }} className="font-semibold leading-tight text-[#392515] text-balance"> What would you like to understand? </h1>
              <p style={{ fontFamily: "var(--font-cormorant), Georgia, serif", fontSize: "clamp(14px, 2.2dvh, 18px)" }} className="mt-3 max-w-md leading-relaxed text-[#76593c]"> Explore knowledge, ask questions, and reflect with answers rooted in the guidance of the Noble Qur&rsquo;an. </p>
              <div className="mt-6 flex items-center gap-2 text-[#a27d48]">
                <span className="h-px w-8 bg-[#b4893e]/50" />
                <span className="text-xs">۞</span>
                <span className="h-px w-8 bg-[#b4893e]/50" />
              </div>
            </div>
          )}
          <p className="mx-auto max-w-3xl text-center text-[11px] leading-relaxed text-[#7c5b36]/90 pt-6 pb-2"> Answers are AI-generated from bundled texts and may contain errors — verify against original sources and scholars. </p>
        </section>

        <footer className="relative z-10 shrink-0 pb-safe">
          <ChatComposer question={question} setQuestion={setQuestion} isBusy={isBusy} banglaState={{ isBangla, setIsBangla }} hadithState={{ includeHadith, setIsIncludeHadith }} handleSubmit={handleSubmit} />
        </footer>
      </main>
    </div>
  );
}