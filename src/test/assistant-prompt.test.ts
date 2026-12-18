import { describe, expect, it } from "vitest";

import { buildSystemPrompt } from "@/lib/assistant.server";
import { QUICK_QUESTIONS, SANDBOX_NOTICE, formatUSD } from "@/lib/sandbox-data";

describe("dados de sandbox do assistente", () => {
  const prompt = buildSystemPrompt();

  it("formata valores como US$ com separadores brasileiros", () => {
    expect(formatUSD(5800.25)).toBe("US$ 5.800,25");
  });

  it("entrega ao assistente exatamente os valores informados", () => {
    const values = [
      "Cedar Valley Bank Everyday Checking: saldo inicial US$ 5.800,25, 30 transações",
      "Cedar Valley Bank Growth Savings: saldo inicial US$ 14.250,80, 30 transações",
      "Moradia/aluguel: US$ 7.400,00",
      "Transferências automáticas: US$ 7.500,00",
      "Mercado: US$ 638,91",
      "Contas domésticas: US$ 354,05",
      "Compras: US$ 163,21",
      "Transporte: US$ 83,12",
      "Alimentação fora: US$ 56,20",
      "Assinaturas: US$ 41,47",
      "Salário: US$ 22.800,00",
      "Depósitos para reserva: US$ 2.850,00",
      "Depósitos para viagem: US$ 1.600,00",
      "Juros: US$ 134,59",
      "Aluguel: US$ 1.850,00",
      "Transferências automáticas: US$ 500,00",
      "Mercado: US$ 127,78",
    ];
    for (const value of values) expect(prompt).toContain(value);
  });

  it("instrui a recusar o que está fora dos dados", () => {
    expect(prompt).toContain("Não tenho essa informação no sandbox.");
  });

  it("mantém o aviso e as perguntas rápidas pedidas", () => {
    expect(SANDBOX_NOTICE).toBe("Dados fictícios de sandbox. Não conecte conta bancária real.");
    expect(QUICK_QUESTIONS).toEqual([
      "Qual meu saldo?",
      "Qual meu maior gasto?",
      "Quais são meus padrões de gasto?",
    ]);
  });
});
