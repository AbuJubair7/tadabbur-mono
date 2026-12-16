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

  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const MIN_EDITOR_HEIGHT = 32;
  const MAX_EDITOR_HEIGHT = 160;

  // Automatically resize the textarea as the user types.
  const resizeEditor = () => {
    const editor = textareaRef.current;
    if (!editor) return;

    editor.style.height = "auto";

    const newHeight = Math.min(
      Math.max(editor.scrollHeight, MIN_EDITOR_HEIGHT),
      MAX_EDITOR_HEIGHT,
    );

    editor.style.height = `${newHeight}px`;
    editor.style.overflowY =
      editor.scrollHeight > MAX_EDITOR_HEIGHT ? "auto" : "hidden";
  };

  // Update editor height whenever the question changes.
  useEffect(() => {
    resizeEditor();
  }, [question]);

  const submitQuestion = () => {
    if (isBusy || !question.trim()) return;

    setIsListening(false);
    handleSubmit();
  };

  // Enter sends; Shift + Enter creates a new line.
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      submitQuestion();
    }
  };

  // Toggle styling
  const toggleBase =
    "inline-flex h-7 cursor-pointer items-center justify-center whitespace-nowrap rounded-full border px-2.5 text-xs font-medium transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9e7738]";

  const activeToggle =
    "border-[#8f6b32] bg-[#ead8b6] text-[#3b2818] hover:bg-[#e2cea7]";

  const inactiveToggle =
    "border-transparent bg-transparent text-[#806c50] hover:border-[#b4893e]/30 hover:bg-[#f3e8d3] hover:text-[#3b2818]";

  return (
    <div
      className="mx-auto w-full max-w-3xl"
      style={{
        paddingBottom: "calc(env(safe-area-inset-bottom, 0px) + 12px)",
      }}
    >
      {/* Main Composer */}
      <div
        className="
          w-full overflow-hidden rounded-[26px]
          border border-[#b4893e]/45
          bg-[#fffaf0]
          shadow-[0_3px_16px_rgba(70,45,20,0.07)]
          transition-all duration-200
          focus-within:border-[#9e7738]
          focus-within:shadow-[0_4px_20px_rgba(70,45,20,0.11)]
        "
      >
        {/* Text Input */}
        <div className="px-4 pt-2 pb-0">
          <textarea
            ref={textareaRef}
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={isBusy}
            placeholder={isListening ? "Listening..." : "Ask anything..."}
            rows={1}
            aria-label="Ask anything"
            spellCheck={false}
            dir="auto"
            className="
              block w-full
              min-h-[32px] max-h-[160px]
              resize-none overflow-y-hidden
              border-0 bg-transparent
              px-0 py-1
              text-[15px] leading-6
              text-[#2b1d12]
              outline-none
              placeholder:text-[#9a8060]
              focus:outline-none focus:ring-0
              disabled:cursor-not-allowed disabled:opacity-60
            "
          />
        </div>

        {/* Bottom Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-3 pb-2 pt-1">
          {/* Left Controls */}
          <div className="flex flex-wrap items-center gap-1">
            {/* Hadith Toggle */}
            <button
              type="button"
              onClick={() => setIsIncludeHadith(!includeHadith)}
              disabled={isBusy}
              aria-label="Toggle Include Hadith"
              aria-pressed={includeHadith}
              className={`${toggleBase} ${
                includeHadith ? activeToggle : inactiveToggle
              }`}
            >
              + Hadith
            </button>

            {/* Bangla Toggle */}
            <button
              type="button"
              onClick={() => setIsBangla(!isBangla)}
              disabled={isBusy}
              aria-label="Toggle Translate to Bangla"
              aria-pressed={isBangla}
              className={`${toggleBase} ${
                isBangla ? activeToggle : inactiveToggle
              }`}
            >
              বাংলা
            </button>
          </div>

          {/* Right Controls */}
          <div className="flex shrink-0 items-center gap-2">
            {/* Speech Recognition */}
            <SpeechRecognitionButton
              question={question}
              setQuestion={setQuestion}
              isListening={isListening}
              setIsListening={setIsListening}
              isBusy={isBusy}
            />

            {/* Send Button */}
            <button
              type="button"
              onClick={submitQuestion}
              disabled={isBusy || !question.trim()}
              aria-label="Send message"
              className="
                flex h-8 w-8 shrink-0
                cursor-pointer items-center justify-center
                rounded-full
                border border-[#6e471b]
                bg-[#2b1d12]
                p-0 text-[#fffaf0]
                shadow-sm
                transition-all duration-200
                hover:border-[#d4a44c]
                hover:bg-[#50351e]
                active:scale-95
                disabled:cursor-not-allowed
                disabled:border-[#b9a78c]
                disabled:bg-[#b9a78c]
                disabled:text-[#fffaf0]
                disabled:opacity-60
              "
            >
              {isBusy ? (
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-[#fffaf0]/40 border-t-[#fffaf0]" />
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 19V5" />
                  <path d="m5 12 7-7 7 7" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
