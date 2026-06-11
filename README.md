# sbm-l2-front

Frontend do desafio SBM L2.

## Stack e recursos

- Node.js 20+
- npm 10+
- React 19
- Vite
- TanStack Router
- TanStack Query
- SignalR
- shadcn/ui
- i18n com PT, EN e ES

## O que esse frontend faz

- dashboard de monitoramento de pagamentos
- histórico de pagamentos processados
- simulador de webhook
- importação de lotes de webhook
- atualização em tempo real do processamento via SignalR
- tutorial inicial e modal de configurações locais

## Rodando localmente

```bash
npm install --legacy-peer-deps
npm run dev -- --host 127.0.0.1
```

O projeto sobe em:

- `http://localhost:3000`

## Dependencia do backend

O frontend espera a API rodando em `http://localhost:5133`.

## Observacoes tecnicas

- usa TanStack Query para cache e sincronização das requisições
- usa rotas privadas para dashboard e histórico
- o socket de progresso acompanha o processamento assíncrono disparado pelo backend
- a interface já está preparada para integração com o backend que usa Redis, Neon/PostgreSQL e fallback local temporário
