export function ThinkingArea(props: {
  assistantReasoning: string;
  isDone: boolean;
}) {
  const { assistantReasoning, isDone } = props;

  return (
    <details className="group mb-5 w-full min-w-0">
      <summary className="flex w-fit cursor-pointer select-none list-none items-center gap-2 rounded-md py-1 text-sm text-[#7c5b36] transition-colors hover:text-[#3d2314] [&::-webkit-details-marker]:hidden">
        <span className="font-medium">{isDone ? "Thought" : "Thinking"}</span>

        <svg
          className="h-3.5 w-3.5 -rotate-90 transition-transform duration-200 group-open:rotate-0"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="m4 6 4 4 4-4" />
        </svg>
      </summary>

      <div className="mt-2 max-h-36 min-w-0 overflow-x-hidden overflow-y-auto overscroll-y-contain border-l border-zinc-200 pl-4 pr-2 dark:border-zinc-800 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <p className="m-0 whitespace-pre-wrap break-words text-sm leading-6 text-[#76593c]">
          {assistantReasoning}
        </p>
      </div>
    </details>
  );
}
