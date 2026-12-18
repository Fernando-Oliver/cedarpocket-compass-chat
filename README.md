# Cedarpocket Compass Chat

Crie um aplicativo web em português chamado "Assistente Financeiro MCP", cenário banco.

É um chat onde o cliente conversa com o assistente do banco sobre contas, saldos, transações e padrões de gasto.

Use somente estes dados fictícios de sandbox:

- Conta corrente Cedar Valley Bank Everyday Checking: saldo inicial US$ 5.800,25, 30 transações.

- Poupança Cedar Valley Bank Growth Savings: saldo inicial US$ 14.250,80, 30 transações.

- Categorias de saída: moradia/aluguel US$ 7.400,00; transferências automáticas US$ 7.500,00; mercado US$ 638,91; contas domésticas US$ 354,05; compras US$ 163,21; transporte US$ 83,12; alimentação fora US$ 56,20; assinaturas US$ 41,47.

- Entradas: salário US$ 22.800,00; depósitos para reserva US$ 2.850,00; depósitos para viagem US$ 1.600,00; juros US$ 134,59.

- Padrões: aluguel repetido de US$ 1.850,00; transferências automáticas de US$ 500,00; mercado com média de US$ 127,78 por compra.

O assistente deve responder perguntas sobre saldo, maior gasto, categorias e padrões usando apenas esses dados, sem inventar valores. Se perguntarem algo fora dos dados, deve dizer que não tem essa informação no sandbox.

Mostre na tela um aviso visível: "Dados fictícios de sandbox. Não conecte conta bancária real."

Inclua botões de perguntas rápidas: "Qual meu saldo?", "Qual meu maior gasto?", "Quais são meus padrões de gasto?".

Visual limpo de banco digital, responsivo.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://cedarpocket-compass-chat.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/dc0aeb14-0e26-45a8-98fa-497c9d46da90).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
