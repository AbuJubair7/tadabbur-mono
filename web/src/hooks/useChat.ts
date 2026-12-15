import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { fetchAnswer, fetchAnswerStream } from "@/services/chat.service";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { useState } from "react";

export function useChatMutation() {
  return useMutation({
    mutationFn: fetchAnswer,
    onSuccess: () => {
      toast.success("Answer fetched successfully");
    },
    onError: (error) => {
      toast.error(`Error fetching answer: ${error.message}`);
    },
  });
}

export function useStreamChat() {
  const baseUrl = (process.env.NEXT_PUBLIC_SERVER_URL || "").replace(/\/$/, "");
  const [transport] = useState(() => {
    return new DefaultChatTransport({
      api: `${baseUrl}/chat/stream`,
    });
  });
  const { messages, setMessages, sendMessage, status, stop } = useChat({
    transport,
    onError: (error) => {
      toast.error(`Error fetching answer: ${error.message}`);
    },
  });
  return { messages, setMessages, sendMessage, status, stop };
}
