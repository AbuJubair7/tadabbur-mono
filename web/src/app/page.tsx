"use client";

import { useRouter } from "next/navigation";
import { CornerOrnament } from "@/components/CornerOrnament";

export default function Home() {
  const router = useRouter();

  return (
    <div
      className="relative flex h-[100dvh] w-full min-h-0 flex-col items-center justify-center overflow-hidden bg-[#efe4ce] text-[#2b1d12] selection:bg-[#b8893b]/25"
      style={{
        padding: "clamp(3px, 1.4dvh, 20px) clamp(4px, 2vw, 24px)",
      }}
    >
      {/* Aged Parchment Vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,249,236,0.68)_0%,rgba(224,203,167,0.55)_65%,rgba(176,143,92,0.45)_100%)]"
      />

      {/* Subtle Islamic Geometric Lattice */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.06]"
      >
        <defs>
          <pattern
            id="islamic-lattice"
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
        <rect width="100%" height="100%" fill="url(#islamic-lattice)" />
      </svg>

      {/* Main Folio */}
      <main
        className="relative z-10 flex max-h-full min-h-0 w-full max-w-2xl flex-col border border-[#9e7738]/60 bg-[#f7eedc]/90 shadow-[0_20px_60px_rgba(43,29,18,0.18)] backdrop-blur-[2px]"
        style={{
          padding: "clamp(3px, 1.1dvh, 12px)",
        }}
      >
        <div
          className="relative flex min-h-0 max-h-full w-full flex-col items-center justify-center border-2 border-[#b4893e] text-center"
          style={{
            paddingBlock: "clamp(6px, 2.4dvh, 28px)",
            paddingInline: "clamp(10px, 4vw, 48px)",
          }}
        >
          {/* Corner Arabesque Ornaments */}
          <CornerOrnament className="top-2 left-2" />
          <CornerOrnament className="top-2 right-2 rotate-90" />
          <CornerOrnament className="bottom-2 right-2 rotate-180" />
          <CornerOrnament className="bottom-2 left-2 -rotate-90" />

          {/* Bismillah Header */}
          <div
            className="flex shrink-0 flex-col items-center"
            style={{
              marginBottom: "clamp(4px, 1.8dvh, 22px)",
            }}
          >
            <div
              className="flex items-center gap-3 text-[#9e7738]"
              style={{
                marginBottom: "clamp(3px, 0.8dvh, 12px)",
              }}
            >
              <span className="h-[1px] w-10 bg-gradient-to-r from-transparent to-[#9e7738]" />
              <span className="text-xs tracking-[0.35em] uppercase">✦ ۞ ✦</span>
              <span className="h-[1px] w-10 bg-gradient-to-l from-transparent to-[#9e7738]" />
            </div>

            <p
              dir="rtl"
              lang="ar"
              style={{
                fontFamily:
                  "var(--font-amiri), 'Amiri', 'Traditional Arabic', serif",
                fontSize: "clamp(14px, min(5dvh, 5vw), 36px)",
                lineHeight: 1.25,
              }}
              className="font-bold text-[#3b2313] drop-shadow-[0_1px_0_rgba(255,255,255,0.8)]"
            >
              بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
            </p>

            <span
              className="mt-1 tracking-[0.22em] text-[#7c5b36] uppercase"
              style={{
                fontSize: "clamp(9px, min(1.8dvh, 2.5vw), 11px)",
              }}
            >
              In the Name of Allah, the Most Merciful
            </span>
          </div>

          {/* Ornamental Divider */}
          <div
            className="flex w-full max-w-xs shrink-0 items-center justify-center gap-3"
            style={{
              marginBlock: "clamp(3px, 1.2dvh, 14px)",
            }}
          >
            <div className="h-[1px] flex-1 bg-[#b4893e]/60" />

            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-5 w-5 shrink-0 text-[#9e7738]"
            >
              <path d="M12 1l2.8 6.2L21 10l-6.2 2.8L12 19l-2.8-6.2L3 10l6.2-2.8L12 1z" />
            </svg>

            <div className="h-[1px] flex-1 bg-[#b4893e]/60" />
          </div>

          {/* Title & Supplication */}
          <div
            className="flex w-full max-w-lg shrink-0 flex-col items-center"
            style={{
              gap: "clamp(3px, 0.9dvh, 10px)",
              marginBlock: "clamp(3px, 1dvh, 12px)",
            }}
          >
            <p
              dir="rtl"
              lang="ar"
              style={{
                fontFamily: "var(--font-amiri), 'Amiri', serif",
                fontSize: "clamp(14px, min(3.5dvh, 4vw), 24px)",
                lineHeight: 1.3,
              }}
              className="text-[#7a3e26]"
            >
              وَقُل رَّبِّ زِدْنِي عِلْمًا
            </p>

            <h1
              style={{
                fontFamily: "var(--font-cormorant), Georgia, serif",
                fontSize: "clamp(18px, min(5.5dvh, 7.5vw), 40px)",
                lineHeight: 1.1,
              }}
              className="max-w-full font-bold tracking-wide text-[#24160c] text-balance"
            >
              Sacred Knowledge &amp; Reflection
            </h1>

            <p
              style={{
                fontFamily: "var(--font-cormorant), Georgia, serif",
                fontSize: "clamp(12px, min(2.5dvh, 3.2vw), 18px)",
                lineHeight: 1.35,
              }}
              className="max-w-md text-[#57402b]"
            >
              Seek gentle, grounded answers rooted in the verses of the Noble
              Qur’an—illuminated with clarity, reverence, and calm.
            </p>
          </div>

          {/* Primary Navigation Action */}
          <div
            className="flex shrink-0 flex-col items-center"
            style={{
              marginTop: "clamp(5px, 2.4dvh, 24px)",
              gap: "clamp(4px, 0.9dvh, 10px)",
            }}
          >
            <button
              type="button"
              onClick={() => router.push("/chat")}
              style={{
                fontFamily: "var(--font-cormorant), Georgia, serif",
                fontSize: "clamp(14px, min(3.8dvh, 4vw), 19px)",
                paddingBlock: "clamp(7px, 1.7dvh, 14px)",
                paddingInline: "clamp(18px, 4vw, 36px)",
              }}
              className="group relative inline-flex max-w-full cursor-pointer items-center justify-center gap-3 border border-[#6e471b] bg-gradient-to-b from-[#3d2314] to-[#26140a] font-semibold tracking-[0.14em] text-[#f5e6c8] uppercase shadow-[0_6px_20px_rgba(38,20,10,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#d4a44c] hover:from-[#4f2e1b] hover:to-[#2e180c] hover:shadow-[0_10px_28px_rgba(148,104,36,0.35)] active:translate-y-0"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-[3px] border border-[#c89b4b]/50 transition-colors group-hover:border-[#e4ba6a]/80"
              />

              <span className="text-sm text-[#d4a44c] transition-transform duration-300 group-hover:rotate-45">
                ۞
              </span>

              <span className="whitespace-nowrap">Open chat</span>

              <span
                dir="rtl"
                lang="ar"
                style={{
                  fontFamily: "var(--font-amiri), 'Amiri', serif",
                  fontSize: "clamp(13px, 3.2vw, 17px)",
                }}
                className="whitespace-nowrap border-l border-[#c89b4b]/40 pl-3 font-normal tracking-normal text-[#e6c88a] normal-case"
              >
                ابدأ الحوار
              </span>
            </button>

            <span
              className="text-center tracking-[0.18em] text-[#7c5b36]/80 uppercase"
              style={{
                fontSize: "clamp(9px, min(1.7dvh, 2.5vw), 11px)",
              }}
            >
              Folio I • Enter the Sanctuary of Inquiry
            </span>
          </div>
        </div>
      </main>
    </div>
  );
}
