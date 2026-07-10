# AI-Powered Finance Management Platform

## Overview
A multi-user finance platform with shared budgets, role-based households, recurring transactions, and real-time notifications — the first full-stack architecture project, introducing queues and WebSockets on top of REST fundamentals.

## Tech Stack
- Frontend: Next.js
- Backend: NestJS + TypeORM
- Database: PostgreSQL
- Queue: BullMQ (Redis-backed)
- Real-time: Socket.io
- Cache: Redis

## Key Features
- Multi-user "households" with roles (Owner/Member/Viewer)
- Shared and personal budgets/wallets
- Recurring transactions via scheduled BullMQ jobs
- Real-time balance/notification updates via Socket.io
- AI-assisted spending insights (LLM-generated monthly summary)
- CSV import/export, category-wise analytics

## Architecture Overview

[Next.js] --REST--> [NestJS API] --> [PostgreSQL] (via TypeORM)
    |                    |
    |--WS (JWT auth)-->  [NestJS Gateway] (household-scoped rooms)
                          |
                    [BullMQ + Redis] --> recurring txn jobs
                                     --> notification jobs
                                     --> monthly AI summary jobs
                                     --> dead-letter/retry queue
                          |
                    [Redis Cache] --> analytics query cache

## Setup
```bash
cd server && npm install
docker-compose up -d   # postgres + redis
npm run typeorm:migrate
npm run start:dev

cd client && npm install && npm run dev
```

## Interview Talking Points
- TypeORM entity relations for households/roles/transactions
- Idempotent recurring job design (avoiding duplicate charges)
- Real-time notification delivery via Socket.io + BullMQ event bridge
- Role-based data isolation within a shared household model

## Folder structure

finance-platform/
│
├── apps/
│   │
│   ├── api/                                 # NestJS Backend
│   │   ├── src/
│   │   │
│   │   ├── config/
│   │   │   ├── app.config.ts
│   │   │   ├── database.config.ts
│   │   │   ├── redis.config.ts
│   │   │   ├── jwt.config.ts
│   │   │   ├── bullmq.config.ts
│   │   │   ├── env.validation.ts
│   │   │   └── index.ts
│   │   │
│   │   ├── common/
│   │   │   ├── constants/
│   │   │   ├── decorators/
│   │   │   ├── dto/
│   │   │   ├── enums/
│   │   │   ├── exceptions/
│   │   │   ├── filters/
│   │   │   ├── guards/
│   │   │   ├── interceptors/
│   │   │   ├── interfaces/
│   │   │   ├── middleware/
│   │   │   ├── pipes/
│   │   │   ├── serializers/
│   │   │   └── utils/
│   │   │
│   │   ├── infrastructure/
│   │   │   ├── infrastructure.module.ts
│   │   │   │
│   │   │   ├── database/
│   │   │   │   ├── database.module.ts
│   │   │   │   └── typeorm.config.ts
│   │   │   │
│   │   │   ├── redis/
│   │   │   │   ├── redis.constants.ts
│   │   │   │   ├── redis.provider.ts
│   │   │   │   ├── redis-client.service.ts
│   │   │   │   └── redis.module.ts
│   │   │   │
│   │   │   ├── queue/
│   │   │   │   └── queue.module.ts
│   │   │   │
│   │   │   ├── logger/
│   │   │   │   ├── logger.module.ts
│   │   │   │   └── logger.service.ts
│   │   │   │
│   │   │   ├── websocket/
│   │   │   │   └── websocket.module.ts
│   │   │   │
│   │   │   ├── cache/
│   │   │   │   └── cache.module.ts
│   │   │   │
│   │   │   ├── storage/
│   │   │   │   └── storage.module.ts
│   │   │   │
│   │   │   ├── mail/
│   │   │   │   └── mail.module.ts
│   │   │   │
│   │   │   └── health/
│   │   │       ├── health.controller.ts
│   │   │       ├── health.service.ts
│   │   │       └── health.module.ts
│   │   │
│   │   ├── modules/
│   │   │
│   │   │   ├── auth/
│   │   │   │   ├── controllers/
│   │   │   │   ├── services/
│   │   │   │   ├── dto/
│   │   │   │   ├── entities/
│   │   │   │   ├── strategies/
│   │   │   │   ├── guards/
│   │   │   │   ├── decorators/
│   │   │   │   ├── auth.module.ts
│   │   │   │   ├── auth.controller.ts
│   │   │   │   └── auth.service.ts
│   │   │   │
│   │   │   ├── users/
│   │   │   ├── households/
│   │   │   ├── wallets/
│   │   │   ├── budgets/
│   │   │   ├── categories/
│   │   │   ├── transactions/
│   │   │   ├── recurring-transactions/
│   │   │   ├── notifications/
│   │   │   ├── analytics/
│   │   │   ├── ai-insights/
│   │   │   └── audit-log/
│   │   │
│   │   ├── database/
│   │   │   ├── migrations/
│   │   │   ├── seeds/
│   │   │   └── data-source.ts
│   │   │
│   │   ├── app.module.ts
│   │   └── main.ts
│   │
│   ├── test/
│   │   ├── e2e/
│   │   └── unit/
│   │
│   └── package.json
│
│
├── web/
│   ├── src/
│   │
│   ├── app/
│   │   ├── (auth)/
│   │   ├── (dashboard)/
│   │   ├── api/
│   │   └── layout.tsx
│   │
│   ├── components/
│   │   ├── ui/
│   │   ├── charts/
│   │   ├── forms/
│   │   ├── layout/
│   │   └── notifications/
│   │
│   ├── hooks/
│   │
│   ├── lib/
│   │
│   ├── providers/
│   │
│   ├── services/
│   │
│   ├── store/
│   │
│   ├── styles/
│   │
│   ├── theme/
│   │
│   ├── types/
│   │
│   └── utils/
│   │
│   └── package.json
│
├── packages/
│   │
│   ├── shared-types/
│   │
│   ├── shared-utils/
│   │
│   ├── ui/
│   │
│   ├── eslint-config/
│   │
│   └── tsconfig/
│
├── docker/
│   ├── postgres/
│   └── redis/
│
├── .github/
│   └── workflows/
│
├── docker-compose.yml
├── turbo.json
├── pnpm-workspace.yaml
├── package.json
├── .gitignore
├── .env.example
└── README.md