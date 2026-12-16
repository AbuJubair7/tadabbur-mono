"use client";

import ReactMarkdown from "react-markdown";
import { ThinkingArea } from "@/components/ThinkingArea";

interface MessagePart {
  type: string;
  text?: string;
}

interface UIMessage {
  role: "user" | "assistant" | "system";
  parts: MessagePart[];
}

interface ChatMessagesProps {
  messages: UIMessage[];
  isDone: boolean;
}

export function ChatMessages({ messages, isDone }: ChatMessagesProps) {
  const filteredMessages = messages.filter((m) => m.role === "user" || m.role === "assistant");
  return (
    <div className="mx-auto w-full max-w-3xl flex flex-col gap-4">
      {filteredMessages.map((message, index) => (
        <div
          key={index}
          className={`flex w-full ${
            message.role === "user" ? "justify-end" : "justify-start"
          }`}
        >
          <div
            className={`${
              message.role === "user"
                ? "max-w-[70%] rounded-2xl bg-[#3d2314] px-3 py-2.5 text-[#f5e6c8] shadow-[0_2px_8px_rgba(61,35,20,0.3)]"
                : "max-w-[95%] px-4 py-3 text-[#382819] leading-7"
            }`}
          >
            {message.role === "assistant" && (
              <>
                {message.parts
                  .filter((part) => part.type === "reasoning")
                  .map((part, i) => (
                    part.text && (
                      <ThinkingArea
                        key={i}
                        assistantReasoning={part.text}
                        isDone={isDone}
                      />
                    )
                  ))}
                <article
                  className="min-w-0 break-words text-[15px] leading-7 text-[#382819] sm:text-base
                    [&_h1]:mb-4 [&_h1]:mt-7 [&_h1]:font-serif [&_h1]:text-3xl [&_h1]:font-semibold [&_h1]:text-[#3b2313]
                    [&_h2]:mb-3 [&_h2]:mt-6 [&_h2]:font-serif [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:text-[#59391e]
                    [&_h3]:mb-2 [&_h3]:mt-5 [&_h3]:font-serif [&_h3]:text-xl [&_h3]:font-semibold [&_h3]:text-[#59391e]
                    [&_p]:mb-4 [&_p:last-child]:mb-0
                    [&_strong]:font-semibold [&_strong]:text-[#392313]
                    [&_ul]:mb-4 [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-6
                    [&_ol]:mb-4 [&_ol]:list-decimal [&_ol]:space-y-1 [&_ol]:pl-6
                    [&_li]:pl-1
                    [&_a]:text-[#916424] [&_a]:underline [&_a]:decoration-[#b4893e]/60 [&_a]:underline-offset-4
                    [&_blockquote]:my-5 [&_blockquote]:border-l-2 [&_blockquote]:border-[#b4893e] [&_blockquote]:bg-[#efe4ce]/60 [&_blockquote]:py-2 [&_blockquote]:pl-4 [&_blockquote]:pr-3 [&_blockquote]:italic [&_blockquote]:text-[#705237]
                    [&_hr]:my-6 [&_hr]:border-[#b4893e]/40
                    [&_pre]:my-4 [&_pre]:overflow-x-auto [&_pre]:rounded-md [&_pre]:border [&_pre]:border-[#9e7738]/40 [&_pre]:bg-[#302116] [&_pre]:p-4 [&_pre]:text-[#f5e6c8]
                    [&_code]:rounded [&_code]:bg-[#e9dcc2] [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:text-sm [&_code]:text-[#69451f]
                    [&_pre_code]:bg-transparent [&_pre_code]:p-0 [&_pre_code]:text-[#f5e6c8]
                    [&_table]:my-5 [&_table]:w-full [&_table]:border-collapse [&_table]:text-sm
                    [&_th]:border [&_th]:border-[#b4893e]/50 [&_th]:bg-[#ead9ba] [&_th]:p-2 [&_th]:text-left [&_th]:text-[#49311d]
                    [&_td]:border [&_td]:border-[#b4893e]/35 [&_td]:p-2
                            "
                >
                  <ReactMarkdown>
                    {message.parts
                      .filter((part) => part.type === "text")
                      .map((part) => part.text)
                      .join("")}
                  </ReactMarkdown>
                </article>
              </>
            )}
            {message.role === "user" && (
              <p className="whitespace-pre-wrap">{message.parts.find((p) => p.type === "text")?.text}</p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}