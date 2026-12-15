# Sistema de Gerenciamento de Projetos

Aplicação full stack para organizar projetos e tarefas em quadros Kanban. O repositório já inclui uma interface demonstrativa em React, uma API Express, modelo inicial Prisma e PostgreSQL local.

## O que já funciona

- Interface responsiva de quadro Kanban com tarefas demonstrativas.
- Adição de cartões em memória durante a sessão.
- API `GET /api/health` e `GET /api/health/ready`.
- Verificação visual da conexão entre frontend e API.
- Modelo inicial de usuários, projetos, membros, colunas e tarefas.

> A interface usa dados locais de demonstração. Ainda não há autenticação, persistência de tarefas nem colaboração em tempo real.

## Tecnologias

React, TypeScript, Vite, Node.js, Express, Prisma e PostgreSQL.

## Requisitos

Node.js 22+ e Docker Compose (ou uma instalação local do PostgreSQL).

## Executar localmente

1. Inicie o banco: `docker compose up -d db`.
2. Copie `apps/api/.env.example` para `apps/api/.env`.
3. Na raiz do projeto, instale os pacotes com `npm install`.
4. Gere o cliente e crie as tabelas: `npm run db:generate` e `npm run db:push`.
5. Inicie API e frontend: `npm run dev`.

Frontend: `http://localhost:5173`. API: `http://localhost:4002/api/health`. O Vite encaminha `/api` para o backend.

## Estrutura

```text
apps/
	api/  # Express, Prisma e PostgreSQL
	web/  # React, Vite e interface Kanban
compose.yaml
```

## Próximos passos

1. Criar endpoints e persistir projetos, colunas e tarefas.
2. Adicionar autenticação e autorização por projeto.
3. Implementar movimentação de cartões com ordenação consistente.
4. Adicionar testes, comentários, anexos controlados e notificações em tempo real.

## Segurança

Credenciais no Compose são somente locais. Não versione `.env` nem use os valores demonstrativos em produção. Permissões precisam ser verificadas pela API, e não apenas pela interface.

## Publicar como repositório independente

Esta pasta é a raiz do repositório. Crie um repositório vazio no GitHub e conecte-o como remoto antes do primeiro push.
