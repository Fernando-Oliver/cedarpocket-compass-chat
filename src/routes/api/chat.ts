import { createFileRoute } from "@tanstack/react-router";
import { GatewayError, streamResponse } from "@lovable.dev/ai-gateway";
import { z } from "zod";

import { buildSystemPrompt } from "@/lib/assistant.server";

const bodySchema = z.object({
  messages: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().trim().min(1).max(2000),
      }),
    )
    .min(1)
    .max(40),
});

const GENERIC_ERROR = "Não foi possível responder agora. Tente novamente em instantes.";

function errorMessage(error: unknown): string {
  if (error instanceof GatewayError) {
    console.error("AI gateway error", error.code, error.httpStatus, error.ids);
    if (error.httpStatus === 402) {
      return "O assistente está indisponível: os créditos de IA deste espaço acabaram.";
    }
    if (error.httpStatus === 429) {
      return "Muitas perguntas em pouco tempo. Aguarde um momento e tente de novo.";
    }
  } else {
    console.error(error);
  }
  return GENERIC_ERROR;
}

export const Route = createFileRoute("/api/chat")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let json: unknown;
        try {
          json = await request.json();
        } catch {
          return Response.json({ error: "Requisição inválida." }, { status: 400 });
        }
        const parsed = bodySchema.safeParse(json);
        if (!parsed.success) {
          return Response.json({ error: "Requisição inválida." }, { status: 400 });
        }

        const encoder = new TextEncoder();
        const line = (
          event: { type: "delta"; text: string } | { type: "error"; message: string },
        ) => encoder.encode(`${JSON.stringify(event)}\n`);

        const body = new ReadableStream<Uint8Array>({
          async start(controller) {
            try {
              const stream = await streamResponse(
                {
                  model: "openai/gpt-6-astra",
                  instructions: buildSystemPrompt(),
                  input: parsed.data.messages.map((m) => ({ role: m.role, content: m.content })),
                },
                { signal: request.signal },
              );
              for await (const event of stream) {
                if (event.type === "response.output_text.delta") {
                  controller.enqueue(line({ type: "delta", text: event.delta }));
                }
              }
            } catch (error) {
              if (!request.signal.aborted) {
                controller.enqueue(line({ type: "error", message: errorMessage(error) }));
              }
            } finally {
              controller.close();
            }
          },
        });

        return new Response(body, {
          headers: {
            "content-type": "application/x-ndjson; charset=utf-8",
            "cache-control": "no-store",
          },
        });
      },
    },
  },
});
