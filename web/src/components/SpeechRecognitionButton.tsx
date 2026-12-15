"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";

/* Web Speech API Types */

type SpeechRecognitionResult = {
  readonly isFinal: boolean;
  readonly [index: number]: {
    readonly transcript: string;
  };
};

type SpeechRecognitionEvent = {
  readonly resultIndex: number;
  readonly results: ArrayLike<SpeechRecognitionResult>;
};

type SpeechRecognitionErrorEvent = {
  readonly error: string;
};

interface BrowserSpeechRecognition {
  lang: string;
  interimResults: boolean;
  continuous: boolean;

  onresult: ((event: SpeechRecognitionEvent) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEvent) => void) | null;
  onend: (() => void) | null;

  start: () => void;
  stop: () => void;
}

type SpeechRecognitionConstructor = new () => BrowserSpeechRecognition;

type SpeechRecognitionWindow = Window & {
  SpeechRecognition?: SpeechRecognitionConstructor;
  webkitSpeechRecognition?: SpeechRecognitionConstructor;
};

/* Browser Support Detection */

const subscribeSpeechSupport = (_callback: () => void) => {
  return () => {};
};

const getSpeechSupport = (): boolean => {
  if (typeof window === "undefined") return false;

  const speechWindow = window as SpeechRecognitionWindow;

  return Boolean(
    speechWindow.SpeechRecognition || speechWindow.webkitSpeechRecognition,
  );
};

const getServerSpeechSupport = (): boolean => false;

/* Component Props */

interface SpeechRecognitionButtonProps {
  question: string;
  setQuestion: (question: string) => void;
  isListening: boolean;
  setIsListening: (listening: boolean) => void;
  isBusy: boolean;
}

export function SpeechRecognitionButton({
  question,
  setQuestion,
  isListening,
  setIsListening,
  isBusy,
}: SpeechRecognitionButtonProps) {
  const isSupported = useSyncExternalStore(
    subscribeSpeechSupport,
    getSpeechSupport,
    getServerSpeechSupport,
  );

  const recognitionRef = useRef<BrowserSpeechRecognition | null>(null);
  const shouldListenRef = useRef(false);

  const baseTextRef = useRef("");
  const finalTranscriptRef = useRef("");
  const lastSyncedQuestionRef = useRef(question);

  /* Update transcription */

  const syncQuestion = (interim = "") => {
    const combined = [
      baseTextRef.current.trim(),
      finalTranscriptRef.current.trim(),
      interim.trim(),
    ]
      .filter(Boolean)
      .join(" ");

    lastSyncedQuestionRef.current = combined;
    setQuestion(combined);
  };

  /* Keep manually edited input synchronized */

  useEffect(() => {
    if (lastSyncedQuestionRef.current !== question) {
      baseTextRef.current = question;
      finalTranscriptRef.current = "";
      lastSyncedQuestionRef.current = question;
    }
  }, [question]);

  /* Initialize Speech Recognition */

  useEffect(() => {
    const speechWindow = window as SpeechRecognitionWindow;

    const SpeechRecognition =
      speechWindow.SpeechRecognition || speechWindow.webkitSpeechRecognition;

    if (!SpeechRecognition) return;

    const recognition = new SpeechRecognition();

    recognition.lang = "en-US";
    recognition.interimResults = true;
    recognition.continuous = true;

    recognition.onresult = (event) => {
      let interim = "";
      let committed = "";

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const result = event.results[i];
        const text = result[0].transcript;

        if (result.isFinal) {
          committed += `${text} `;
        } else {
          interim += text;
        }
      }

      if (committed) {
        finalTranscriptRef.current =
          `${finalTranscriptRef.current} ${committed}`.trim();
      }

      syncQuestion(interim);
    };

    recognition.onerror = (event) => {
      if (
        event.error === "not-allowed" ||
        event.error === "audio-capture" ||
        event.error === "service-not-allowed"
      ) {
        shouldListenRef.current = false;
        setIsListening(false);
      }
    };

    recognition.onend = () => {
      if (shouldListenRef.current) {
        try {
          recognition.start();
        } catch {
          shouldListenRef.current = false;
          setIsListening(false);
        }
      } else {
        setIsListening(false);
      }
    };

    recognitionRef.current = recognition;

    return () => {
      shouldListenRef.current = false;

      recognition.onresult = null;
      recognition.onerror = null;
      recognition.onend = null;

      try {
        recognition.stop();
      } catch {
        // Recognition may already be stopped.
      }

      recognitionRef.current = null;
    };
  }, [setIsListening, setQuestion]);

  /* Stop when parent changes isListening to false */

  useEffect(() => {
    if (isListening) return;

    shouldListenRef.current = false;

    try {
      recognitionRef.current?.stop();
    } catch {
      // Recognition may already be stopped.
    }
  }, [isListening]);

  /* Toggle Microphone */

  const toggleMic = () => {
    const recognition = recognitionRef.current;

    if (!recognition || isBusy) return;

    if (isListening) {
      shouldListenRef.current = false;

      try {
        recognition.stop();
      } catch {
        // Recognition may already be stopped.
      }

      setIsListening(false);
    } else {
      baseTextRef.current = question;
      finalTranscriptRef.current = "";
      lastSyncedQuestionRef.current = question;

      shouldListenRef.current = true;

      try {
        recognition.start();
        setIsListening(true);
      } catch {
        shouldListenRef.current = false;
        setIsListening(false);
      }
    }
  };

  if (!isSupported) return null;

  return (
    <button
      type="button"
      onClick={toggleMic}
      disabled={isBusy}
      aria-label={isListening ? "Stop voice input" : "Start voice input"}
      aria-pressed={isListening}
      title={isListening ? "Stop listening" : "Start voice input"}
      className={`flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-50 ${
        isListening
          ? "bg-red-100 text-red-700 hover:bg-red-200"
          : "text-[#795832] hover:bg-[#ead9ba] hover:text-[#3d2314]"
      }`}
    >
      {isListening ? (
        /* Stop Icon */

        <svg
          className="h-4 w-4"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <rect x="6" y="6" width="12" height="12" rx="1.5" />
        </svg>
      ) : (
        /* Microphone Icon */

        <svg
          className="h-4 w-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
          <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
          <line x1="12" x2="12" y1="19" y2="22" />
        </svg>
      )}
    </button>
  );
}
