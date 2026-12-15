"use client";

import { useEffect, useRef, useState } from "react";
import { SpeechRecognitionButton } from "@/components/SpeechRecognitionButton";

export function ChatComposer(props: {
  question: string;
  setQuestion: (q: string) => void;
  isBusy: boolean;
  handleSubmit: () => void;
  banglaState: { isBangla: boolean; setIsBangla: (b: boolean) => void };
  hadithState: {
    includeHadith: boolean;
    setIsIncludeHadith: (b: boolean) => void;
  };
}) {
  const {
    question,
    setQuestion,
    isBusy,
    banglaState,
    hadithState,
    handleSubmit,
  } = props;
  const { isBangla, setIsBangla } = banglaState;
  const { includeHadith, setIsIncludeHadith } = hadithState;

  const [isListening, setIsListening] = useState(false);
  const [controlsWidth, setControlsWidth] = useState(0);

  const controlsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = controlsRef.current;
    if (!el) return;

    const updateWidth = () => {
      setControlsWidth(Math.ceil(el.getBoundingClientRect().width));
    };

    updateWidth();

    const observer = new ResizeObserver(updateWidth);
    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  /* Submit Question */

  const submitQuestion = () => {
    setIsListening(false);
    handleSubmit();
  };

  return (
    <div
      className="w-full shrink-0 border-t border-[#b4893e]/40 bg-[#f7eedc]/95"
      style={{
        padding: "clamp(8px, 1.8dvh, 18px) clamp(10px, 2.5vw, 28px)",
      }}
    >
      <div className="mx-auto w-full max-w-3xl">
        {/* Top Row: Input + Send */}
        <div className="flex items-center gap-2">
          <div className="relative min-w-0 flex-1">
            <input
              type="text"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  submitQuestion();
                }
              }}
              placeholder={
                isListening
                  ? "Listening... (click stop to finish)"
                  : "Ask anything..."
              }
              disabled={isBusy}
              style={{
                paddingRight:
                  controlsWidth > 0 ? `${controlsWidth + 14}px` : "1rem",
              }}
              className="hidden h-12 w-full rounded-xl border border-[#b4893e]/50 bg-[#fffaf0] py-3 pl-4 text-sm text-[#2b1d12] outline-none transition-all duration-200 placeholder:text-[#9a8060] focus:border-[#9e7738] focus:ring-2 focus:ring-[#b4893e]/15 disabled:opacity-60 md:block"
            />

            {/* Mobile/Compact Input: Full width without cramped inline buttons */}
            <input
              type="text"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  submitQuestion();
                }
              }}
              placeholder={
                isListening
                  ? "Listening... (click stop to finish)"
                  : "Ask anything..."
              }
              disabled={isBusy}
              className="h-12 w-full rounded-xl border border-[#b4893e]/50 bg-[#fffaf0] px-4 py-3 text-sm text-[#2b1d12] outline-none transition-all duration-200 placeholder:text-[#9a8060] focus:border-[#9e7738] focus:ring-2 focus:ring-[#b4893e]/15 disabled:opacity-60 md:hidden"
            />

            {/* Desktop Inline Controls (Measured dynamically via ResizeObserver) */}
            <div
              ref={controlsRef}
              className="absolute top-1/2 right-1.5 hidden -translate-y-1/2 items-center gap-1.5 md:flex"
            >
              <button
                type="button"
                onClick={() => setIsIncludeHadith(!includeHadith)}
                disabled={isBusy}
                aria-label="Toggle Include Hadith"
                aria-pressed={includeHadith}
                className={`flex h-8 cursor-pointer items-center justify-center whitespace-nowrap rounded-lg border px-2.5 text-xs font-semibold transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-50 ${
                  includeHadith
                    ? "border-[#5c3d1e] bg-[#2b1d12] text-[#f5e6c8] shadow-inner"
                    : "border-[#b4893e]/35 bg-[#efe4ce] text-[#795832] hover:border-[#9e7738] hover:bg-[#ead9ba] hover:text-[#2b1d12]"
                }`}
              >
                Include Hadith
              </button>

              <button
                type="button"
                onClick={() => setIsBangla(!isBangla)}
                disabled={isBusy}
                aria-label="Toggle Translate to Bangla"
                aria-pressed={isBangla}
                className={`flex h-8 cursor-pointer items-center justify-center whitespace-nowrap rounded-lg border px-2.5 text-xs font-semibold transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-50 ${
                  isBangla
                    ? "border-[#5c3d1e] bg-[#2b1d12] text-[#f5e6c8] shadow-inner"
                    : "border-[#b4893e]/35 bg-[#efe4ce] text-[#795832] hover:border-[#9e7738] hover:bg-[#ead9ba] hover:text-[#2b1d12]"
                }`}
              >
                Translate to বাংলা
              </button>

              <SpeechRecognitionButton
                question={question}
                setQuestion={setQuestion}
                isListening={isListening}
                setIsListening={setIsListening}
                isBusy={isBusy}
              />
            </div>
          </div>

          {/* Send Button */}
          <button
            type="button"
            onClick={submitQuestion}
            disabled={isBusy}
            className="h-12 shrink-0 cursor-pointer whitespace-nowrap rounded-xl border border-[#6e471b] bg-gradient-to-b from-[#3d2314] to-[#26140a] px-4 text-sm font-medium text-[#f5e6c8] shadow-[0_3px_10px_rgba(38,20,10,0.15)] transition-all duration-200 hover:border-[#d4a44c] hover:from-[#4f2e1b] hover:to-[#2e180c] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 sm:px-5"
          >
            {isBusy ? "Processing..." : "Send"}
          </button>
        </div>

        {/* Mobile/Small Screen Action Row (Wraps cleanly without squeezing input) */}
        <div className="mt-2 flex flex-wrap items-center justify-between gap-1.5 md:hidden">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setIsIncludeHadith(!includeHadith)}
              disabled={isBusy}
              aria-label="Toggle Include Hadith"
              aria-pressed={includeHadith}
              className={`flex h-8 cursor-pointer items-center justify-center whitespace-nowrap rounded-lg border px-2.5 text-xs font-semibold transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-50 ${
                includeHadith
                  ? "border-[#5c3d1e] bg-[#2b1d12] text-[#f5e6c8] shadow-inner"
                  : "border-[#b4893e]/35 bg-[#efe4ce] text-[#795832] hover:border-[#9e7738] hover:bg-[#ead9ba] hover:text-[#2b1d12]"
              }`}
            >
              Include Hadith
            </button>

            <button
              type="button"
              onClick={() => setIsBangla(!isBangla)}
              disabled={isBusy}
              aria-label="Toggle Translate to Bangla"
              aria-pressed={isBangla}
              className={`flex h-8 cursor-pointer items-center justify-center whitespace-nowrap rounded-lg border px-2.5 text-xs font-semibold transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-50 ${
                isBangla
                  ? "border-[#5c3d1e] bg-[#2b1d12] text-[#f5e6c8] shadow-inner"
                  : "border-[#b4893e]/35 bg-[#efe4ce] text-[#795832] hover:border-[#9e7738] hover:bg-[#ead9ba] hover:text-[#2b1d12]"
              }`}
            >
              Translate to বাংলা
            </button>
          </div>

          <SpeechRecognitionButton
            question={question}
            setQuestion={setQuestion}
            isListening={isListening}
            setIsListening={setIsListening}
            isBusy={isBusy}
          />
        </div>
      </div>
    </div>
  );
}
