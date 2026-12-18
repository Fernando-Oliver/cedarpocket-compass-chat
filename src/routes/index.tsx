import { createFileRoute } from "@tanstack/react-router";
import { ShieldAlert } from "lucide-react";
import { useEffect, useRef } from "react";

import {
  Conversation,
  ConversationContent,
  ConversationScrollButton,
} from "@/components/ai-elements/conversation";
import { Message, MessageContent, MessageResponse } from "@/components/ai-elements/message";
import {
  PromptInput,
  PromptInputFooter,
  PromptInputSubmit,
  PromptInputTextarea,
} from "@/components/ai-elements/prompt-input";
import { Shimmer } from "@/components/ai-elements/shimmer";
import { BrandMark } from "@/components/BrandMark";
import { Button } from "@/components/ui/button";
import { useSandboxChat } from "@/hooks/use-sandbox-chat";
import {
  ACCOUNTS,
  BANK_NAME,
  INFLOWS,
  OUTFLOW_CATEGORIES,
  PATTERNS,
  QUICK_QUESTIONS,
  SANDBOX_NOTICE,
  formatUSD,
  type AmountLine,
} from "@/lib/sandbox-data";

const TITLE = "Assistente Financeiro MCP";
const DESCRIPTION =
  "Converse com o assistente do Cedar Valley Bank sobre contas, saldos, transações e padrões de gasto. Dados fictícios de sandbox.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${TITLE} | ${BANK_NAME}` },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: `${TITLE} | ${BANK_NAME}` },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

function AmountList({ title, lines }: { title: string; lines: AmountLine[] }) {
  const max = Math.max(...lines.map((l) => l.amount));
  return (
    <section>
      <h2 className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
        {title}
      </h2>
      <ul className="mt-3 space-y-3">
        {lines.map((line) => (
          <li key={line.label}>
            <div className="flex items-baseline justify-between gap-3 text-sm">
              <span className="min-w-0 truncate">{line.label}</span>
              <span className="shrink-0 font-semibold tabular-nums">{formatUSD(line.amount)}</span>
            </div>
            <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-primary/70"
                style={{ width: `${Math.max(2, (line.amount / max) * 100)}%` }}
              />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Index() {
  const { messages, status, error, sendMessage, stop } = useSandboxChat();
  const composerRef = useRef<HTMLDivElement>(null);
  const busy = status === "submitted" || status === "streaming";

  // Mantém o campo de mensagem em foco ao abrir e depois de cada resposta.
  useEffect(() => {
    composerRef.current?.querySelector("textarea")?.focus();
  }, [status]);

  const lastMessage = messages.at(-1);
  const waiting = status === "submitted" || (busy && lastMessage?.role === "user");

  return (
    <div className="flex h-dvh flex-col bg-background">
      <header className="border-b bg-card">
        <div className="mx-auto flex w-full max-w-6xl items-center gap-3 px-4 py-3 sm:px-6">
          <BrandMark />
          <div className="min-w-0">
            <h1 className="truncate text-base font-bold tracking-tight sm:text-lg">{TITLE}</h1>
            <p className="truncate text-xs text-muted-foreground sm:text-sm">
              {BANK_NAME} · ambiente de sandbox
            </p>
          </div>
        </div>
      </header>

      <div
        role="note"
        className="border-b border-warning-border bg-warning text-warning-foreground"
      >
        <p className="mx-auto flex w-full max-w-6xl items-center gap-2 px-4 py-2.5 text-sm font-semibold sm:px-6">
          <ShieldAlert className="size-4 shrink-0" aria-hidden="true" />
          <span>{SANDBOX_NOTICE}</span>
        </p>
      </div>

      <div className="mx-auto flex min-h-0 w-full max-w-6xl flex-1 flex-col lg:flex-row lg:gap-6 lg:px-6 lg:py-6">
        <aside
          aria-label="Resumo das contas"
          className="shrink-0 lg:w-80 lg:overflow-y-auto lg:pr-1"
        >
          <div className="flex gap-3 overflow-x-auto px-4 py-3 lg:flex-col lg:overflow-visible lg:p-0">
            {ACCOUNTS.map((account) => (
              <article
                key={account.id}
                className="w-64 shrink-0 rounded-2xl border bg-card p-4 shadow-card lg:w-auto"
              >
                <p className="text-xs font-semibold tracking-wide text-primary uppercase">
                  {account.kind}
                </p>
                <p className="mt-1 truncate text-sm text-muted-foreground">{account.name}</p>
                <p className="mt-3 text-2xl font-extrabold tracking-tight tabular-nums">
                  {formatUSD(account.openingBalance)}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Saldo inicial · {account.transactionCount} transações
                </p>
              </article>
            ))}
          </div>

          <div className="mt-4 hidden space-y-6 rounded-2xl border bg-card p-4 shadow-card lg:block">
            <AmountList title="Saídas por categoria" lines={OUTFLOW_CATEGORIES} />
            <AmountList title="Entradas" lines={INFLOWS} />
            <section>
              <h2 className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                Padrões
              </h2>
              <ul className="mt-3 space-y-2 text-sm">
                {PATTERNS.map((pattern) => (
                  <li key={pattern.label} className="flex items-baseline justify-between gap-3">
                    <span className="min-w-0">
                      {pattern.label}
                      <span className="block text-xs text-muted-foreground">{pattern.detail}</span>
                    </span>
                    <span className="shrink-0 font-semibold tabular-nums">
                      {formatUSD(pattern.amount)}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </aside>

        <main className="flex min-h-0 flex-1 flex-col border-t bg-card lg:rounded-2xl lg:border lg:shadow-card">
          <Conversation>
            <ConversationContent className="gap-6 p-4 sm:p-6">
              {messages.length === 0 ? (
                <div className="mx-auto flex max-w-md flex-col items-center gap-3 py-8 text-center">
                  <BrandMark className="size-14" />
                  <h2 className="text-lg font-bold tracking-tight">Olá! Como posso ajudar?</h2>
                  <p className="text-sm text-muted-foreground">
                    Pergunte sobre suas contas, saldos, categorias e padrões de gasto. Respondo
                    apenas com os dados fictícios deste sandbox.
                  </p>
                </div>
              ) : (
                messages.map((message) => (
                  <Message key={message.id} from={message.role}>
                    <MessageContent className="text-[0.9375rem] leading-relaxed group-[.is-user]:rounded-2xl group-[.is-user]:rounded-br-md group-[.is-user]:bg-primary group-[.is-user]:text-primary-foreground">
                      {message.parts.map((part, index) =>
                        message.role === "assistant" ? (
                          <MessageResponse key={index}>{part.text}</MessageResponse>
                        ) : (
                          <p key={index} className="whitespace-pre-wrap">
                            {part.text}
                          </p>
                        ),
                      )}
                    </MessageContent>
                  </Message>
                ))
              )}
              {waiting && (
                <Message from="assistant">
                  <MessageContent>
                    <Shimmer>Consultando os dados do sandbox...</Shimmer>
                  </MessageContent>
                </Message>
              )}
              {error && (
                <p
                  role="alert"
                  className="rounded-xl border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive"
                >
                  {error}
                </p>
              )}
            </ConversationContent>
            <ConversationScrollButton />
          </Conversation>

          <div ref={composerRef} className="border-t p-3 sm:p-4">
            <div className="mb-3 flex flex-wrap gap-2">
              {QUICK_QUESTIONS.map((question) => (
                <Button
                  key={question}
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={busy}
                  onClick={() => void sendMessage(question)}
                  className="shrink-0 rounded-full border-primary/25 bg-secondary text-secondary-foreground hover:bg-accent"
                >
                  {question}
                </Button>
              ))}
            </div>
            <PromptInput
              onSubmit={(message) => {
                void sendMessage(message.text);
              }}
            >
              <PromptInputTextarea
                placeholder="Pergunte sobre saldo, gastos ou padrões..."
                aria-label="Mensagem para o assistente"
                maxLength={2000}
              />
              <PromptInputFooter className="justify-end">
                <PromptInputSubmit
                  status={status}
                  onStop={stop}
                  aria-label={busy ? "Parar resposta" : "Enviar mensagem"}
                />
              </PromptInputFooter>
            </PromptInput>
          </div>
        </main>
      </div>
    </div>
  );
}
