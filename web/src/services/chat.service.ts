interface ChatResponse {
  answer: string;
}

export async function fetchAnswer(question: string): Promise<ChatResponse> {
  const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/chat`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ question }),
  });

  if (!res.ok) {
    throw new Error("Failed to fetch answer");
  }

  return res.json();
}

export async function fetchAnswerStream(question: string): Promise<ReadableStream> {
  const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/chat/stream`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ question }),
  });

  if (!res.ok) {
    throw new Error("Failed to fetch answer stream");
  }

  return res.body!;
}