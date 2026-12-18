markdown

# Assistente Financeiro MCP

Projeto final do bootcamp Bradesco - Agentes de IA: Do Zero à Prática (DIO).

A ideia é levar o banco para onde o cliente já está: um chat em português onde o cliente pergunta sobre contas, saldos, transações e padrões de gasto, com dados buscados por MCP em vez de inventados.

App publicado: https://cedarpocket-compass-chat.lovable.app

## Como foi feito

1. Conectei o Codex à documentação da Pluggy pelo servidor MCP `https://mcp.pluggy.ai/mcp` e consultei o que é um Item e os endpoints de Transactions, com fontes da documentação.
2. Configurei o servidor MCP local da Plaid (`mcp-server-plaid`) no Codex, usando apenas o sandbox, com dados fictícios. Nenhuma conta bancária real foi conectada.
3. Criei um Item de teste no sandbox e gerei duas contas fictícias (corrente e poupança), com 60 transações.
4. Pedi tabelas de contas, saldos e transações por categoria, e três padrões de gasto.
5. Levei a especificação ao Lovable, que gerou o chat do assistente no cenário banco.
6. Publiquei o app e exportei o código para este repositório.

## De onde vem cada dado

- Documentação da Pluggy: servidor MCP remoto da Pluggy.
- Contas, saldos e transações: sandbox da Plaid, dados fictícios.
- Chat: gerado no Lovable a partir da especificação.

## Configuração MCP

Pluggy Docs: servidor Streamable HTTP em `https://mcp.pluggy.ai/mcp`, sem chave.

Plaid: servidor local STDIO no `config.toml` do Codex, com Client ID e Sandbox secret próprios (não versionados aqui).

## Aprendizado

Aprendi na prática o que é MCP ligando o agente a ferramentas e dados, a diferença entre documentação (Pluggy) e dados de conta fictícia (Plaid sandbox), e depuração de verdade: a biblioteca da Plaid tinha atualizado e quebrado o servidor MCP, e precisei ler o erro e fixar a versão anterior para ele voltar a funcionar.

Ainda estou aprendendo. Este projeto foi feito com ajuda do bootcamp e de IA, passo a passo.
