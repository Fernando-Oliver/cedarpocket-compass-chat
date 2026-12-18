// Dados fictícios de sandbox: a única fonte de valores do app e do assistente.

export type Account = {
  id: string;
  kind: string;
  name: string;
  openingBalance: number;
  transactionCount: number;
};

export type AmountLine = { label: string; amount: number };

export const BANK_NAME = "Cedar Valley Bank";

export const SANDBOX_NOTICE = "Dados fictícios de sandbox. Não conecte conta bancária real.";

export const ACCOUNTS: Account[] = [
  {
    id: "checking",
    kind: "Conta corrente",
    name: "Cedar Valley Bank Everyday Checking",
    openingBalance: 5800.25,
    transactionCount: 30,
  },
  {
    id: "savings",
    kind: "Poupança",
    name: "Cedar Valley Bank Growth Savings",
    openingBalance: 14250.8,
    transactionCount: 30,
  },
];

export const OUTFLOW_CATEGORIES: AmountLine[] = [
  { label: "Moradia/aluguel", amount: 7400 },
  { label: "Transferências automáticas", amount: 7500 },
  { label: "Mercado", amount: 638.91 },
  { label: "Contas domésticas", amount: 354.05 },
  { label: "Compras", amount: 163.21 },
  { label: "Transporte", amount: 83.12 },
  { label: "Alimentação fora", amount: 56.2 },
  { label: "Assinaturas", amount: 41.47 },
];

export const INFLOWS: AmountLine[] = [
  { label: "Salário", amount: 22800 },
  { label: "Depósitos para reserva", amount: 2850 },
  { label: "Depósitos para viagem", amount: 1600 },
  { label: "Juros", amount: 134.59 },
];

export const PATTERNS: { label: string; amount: number; detail: string }[] = [
  { label: "Aluguel", amount: 1850, detail: "pagamento repetido" },
  { label: "Transferências automáticas", amount: 500, detail: "por transferência" },
  { label: "Mercado", amount: 127.78, detail: "média por compra" },
];

export const QUICK_QUESTIONS = [
  "Qual meu saldo?",
  "Qual meu maior gasto?",
  "Quais são meus padrões de gasto?",
];

const usd = new Intl.NumberFormat("pt-BR", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

/** Formata como "US$ 5.800,25". */
export function formatUSD(amount: number): string {
  return `US$ ${usd.format(amount)}`;
}
