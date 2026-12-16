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

**Implementado:** React 19, TypeScript, Vite, Node.js, Express, Prisma e PostgreSQL.

**Planejado para as próximas funcionalidades:** Socket.IO para eventos de colaboração; `@dnd-kit` para arrastar cartões com suporte a teclado; TanStack Query para estado remoto; Zod para contratos compartilhados; Vitest e Playwright para testes. O backend atual permanece Express; NestJS é uma alternativa para um futuro refactor se os módulos e a equipe crescerem, não uma dependência a adicionar agora.

## Requisitos

Node.js 22+ e Docker Compose (ou uma instalação local do PostgreSQL).

## Executar localmente

1. Inicie o banco: `docker compose up -d db`.
2. Copie `apps/api/.env.example` para `apps/api/.env`.
3. Na raiz do projeto, instale os pacotes com `npm install`.
4. Gere o cliente e crie as tabelas: `npm run db:generate` e `npm run db:push`.
5. Inicie API e frontend: `npm run dev`.

Frontend: `http://localhost:5173`. API: `http://localhost:4002/api/health`. O Vite encaminha `/api` para o backend.

Para validar a API: `npm test --workspace @portfolio/api` e `npm run build`. Os testes atuais cobrem os endpoints de health/readiness com o banco mockado; mutações de projetos e tarefas ainda não foram implementadas.

## Estrutura

```text
apps/
	api/  # Express, Prisma e PostgreSQL
	web/  # React, Vite e interface Kanban
compose.yaml
```

## Próximos passos detalhados

### Curto prazo
1. Implementar endpoints REST completos para projetos, colunas e tarefas.
2. Substituir dados locais por TanStack Query e invalidação consistente após mutações.
3. Persistir tarefas e a posição das colunas com migrations Prisma.
4. Implementar autenticação e autorização por projeto, incluindo owners e membros.
5. Definir regras de ordenação que permaneçam consistentes em concorrência.

### Médio prazo
1. Adicionar arrastar e soltar com `@dnd-kit`, suporte a teclado e atualização otimista reversível.
2. Implementar comentários, anexos controlados, responsáveis, datas e etiquetas.
3. Integrar Socket.IO para tarefas, movimentações e presença em tempo real.
4. Implementar convites, notificações e histórico de alterações por projeto.
5. Separar casos de uso da API em serviços testáveis, evitando regras importantes apenas nos controllers.

### Qualidade e entrega
- Cobrir regras críticas com Vitest e componentes com React Testing Library.
- Criar fluxos Playwright para login, quadro Kanban e colaboração entre usuários.
- Validar payloads com Zod compartilhado entre frontend e backend.
- Só considerar NestJS após os módulos atuais evidenciar problemas reais de escala organizacional.

## Segurança

Credenciais no Compose são somente locais. Não versione `.env` nem use os valores demonstrativos em produção. Permissões precisam ser verificadas pela API, e não apenas pela interface.

## Publicar como repositório independente

Esta pasta é a raiz do repositório. Crie um repositório vazio no GitHub e conecte-o como remoto antes do primeiro push.
