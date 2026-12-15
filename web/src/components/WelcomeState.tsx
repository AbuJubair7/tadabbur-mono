export default function WelcomeState(props: { isBusy: boolean }) {
  const { isBusy } = props;

  return (
    /* Welcome / Thinking State */
    <div className="flex flex-1 flex-col items-center justify-center px-3 py-8 text-center">
      <div className="mb-4 text-[#9e7738]" aria-hidden="true">
        <svg viewBox="0 0 48 48" fill="none" className="h-10 w-10">
          <path
            d="M24 2L29.5 18.5L46 24L29.5 29.5L24 46L18.5 29.5L2 24L18.5 18.5L24 2Z"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <circle cx="24" cy="24" r="5" stroke="currentColor" strokeWidth="1" />
        </svg>
      </div>

      <p
        dir="rtl"
        lang="ar"
        style={{
          fontFamily: "var(--font-amiri), 'Amiri', serif",
          fontSize: "clamp(19px, 3.5dvh, 27px)",
        }}
        className="mb-3 text-[#895d35]"
      >
        وَقُل رَّبِّ زِدْنِي عِلْمًا
      </p>

      <h1
        style={{
          fontFamily: "var(--font-cormorant), Georgia, serif",
          fontSize: "clamp(23px, 4.5dvh, 34px)",
        }}
        className="font-semibold leading-tight text-[#392515] text-balance"
      >
        {isBusy
          ? "Contemplating your question..."
          : "What would you like to understand?"}
      </h1>

      <p
        style={{
          fontFamily: "var(--font-cormorant), Georgia, serif",
          fontSize: "clamp(14px, 2.2dvh, 18px)",
        }}
        className="mt-3 max-w-md leading-relaxed text-[#76593c]"
      >
        {isBusy
          ? "Seeking clarity and gathering a thoughtful response."
          : "Explore knowledge, ask questions, and reflect with answers rooted in the guidance of the Noble Qur’an."}
      </p>

      {!isBusy && (
        <div className="mt-6 flex items-center gap-2 text-[#a27d48]">
          <span className="h-px w-8 bg-[#b4893e]/50" />
          <span className="text-xs">۞</span>
          <span className="h-px w-8 bg-[#b4893e]/50" />
        </div>
      )}
    </div>
  );
}
