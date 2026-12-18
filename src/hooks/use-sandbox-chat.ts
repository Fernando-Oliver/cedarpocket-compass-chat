import { useCallback, useRef, useState } from "react";

export type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  parts: { type: "text"; text: string }[];
};

export type ChatStatus = "ready" | "submitted" | "streaming" | "error";

const FALLBACK_ERROR = "Não foi possível responder agora. Tente novamente em instantes.";

function textOf(message: ChatMessage): string {
  return message.parts.map((p) => p.text).join("");
}

export function useSandboxChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [status, setStatus] = useState<ChatStatus>("ready");
  const [error, setError] = useState<string | null>(null);
  const messagesRef = useRef<ChatMessage[]>([]);
  const abortRef = useRef<AbortController | null>(null);
  const busyRef = useRef(false);

  const update = useCallback((next: ChatMessage[]) => {
    messagesRef.current = next;
    setMessages(next);
  }, []);

  const sendMessage = useCallback(
    async (rawText: string) => {
      const text = rawText.trim();
      if (!text || busyRef.current) return;
      busyRef.current = true;
      setError(null);

      const userMessage: ChatMessage = {
        id: crypto.randomUUID(),
        role: "user",
        parts: [{ type: "text", text }],
      };
      const history = [...messagesRef.current, userMessage];
      update(history);
      setStatus("submitted");

      const controller = new AbortController();
      abortRef.current = controller;
      const assistantId = crypto.randomUUID();
      let answer = "";
      let failure: string | null = null;

      const handleLine = (raw: string) => {
        if (!raw.trim()) return;
        const event = JSON.parse(raw) as
          { type: "delta"; text: string } | { type: "error"; message: string };
        if (event.type === "delta") {
          answer += event.text;
          setStatus("streaming");
          update([
            ...history,
            { id: assistantId, role: "assistant", parts: [{ type: "text", text: answer }] },
          ]);
        } else {
          failure = event.message;
        }
      };

      try {
        const response = await fetch("/api/chat", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({
            messages: history
              .map((m) => ({ role: m.role, content: textOf(m).slice(0, 2000) }))
              .filter((m) => m.content.trim().length > 0)
              .slice(-40),
          }),
          signal: controller.signal,
        });
        if (!response.ok || !response.body) throw new Error(`HTTP ${response.status}`);

        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let buffer = "";
        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split("\n");
          buffer = lines.pop() ?? "";
          lines.forEach(handleLine);
        }
        handleLine(buffer);
        if (!failure && !answer) failure = FALLBACK_ERROR;
      } catch (err) {
        if (!controller.signal.aborted) {
          console.error(err);
          failure = FALLBACK_ERROR;
        }
      } finally {
        abortRef.current = null;
        busyRef.current = false;
        if (failure) {
          setError(failure);
          setStatus("error");
        } else {
          setStatus("ready");
        }
      }
    },
    [update],
  );

  const stop = useCallback(() => {
    abortRef.current?.abort();
  }, []);

  return { messages, status, error, sendMessage, stop };
}
