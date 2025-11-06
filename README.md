# Clinic System Backend (protótipo)

Este repositório contém um backend Node.js + TypeScript usando Prisma (Postgres) para o sistema da clínica.

## Passos para rodar localmente
1. Copie `.env.example` para `.env` e ajuste `DATABASE_URL` e `JWT_SECRET`.
2. Rode o docker-compose (opcional) para Postgres + MinIO:
   ```bash
   docker-compose up -d
   ```
3. Instale dependências:
   ```bash
   npm install
   ```
4. Gere Prisma Client e rode migrations:
   ```bash
   npx prisma generate
   npm run prisma:migrate
   npm run seed
   ```
5. Rode em dev:
   ```bash
   npm run dev
   ```

## Observações
- Substitua valores AWS por S3 ou MinIO.
- Proteja `JWT_SECRET` em produção.
