# HR Management SaaS (Next.js + NestJS + PostgreSQL)

Multi-tenant HR Management SaaS platform scaffold with isolated company data, role-based access control, and core HR modules.

## Tech Stack
- **Frontend:** Next.js 14 (App Router), TypeScript
- **Backend:** NestJS, Prisma ORM
- **Database:** PostgreSQL
- **Auth & RBAC:** JWT + role guard (`ADMIN`, `HR_MANAGER`, `EMPLOYEE`)
- **AI:** PDF contract parsing service endpoint for extraction workflows

## Monorepo Structure
```
apps/
  frontend/     # Next.js HR dashboard
  backend/      # NestJS API
prisma/
  schema.prisma # Multi-tenant relational data model
docker-compose.yml
```

## Multi-tenant design
All core entities include `companyId`. API services scope all reads/writes by `companyId` from authenticated user context.

## Quick start
1. Start PostgreSQL
   ```bash
   docker compose up -d db
   ```
2. Backend
   ```bash
   cd apps/backend
   npm install
   npx prisma migrate dev
   npm run start:dev
   ```
3. Frontend
   ```bash
   cd apps/frontend
   npm install
   npm run dev
   ```

## Core modules
- Company administration
- Employee management
- Attendance check-in/check-out
- Payroll with bonuses and deductions
- Leave request + HR approval/rejection
- Employee document metadata + file links
- Dashboard analytics
- AI contract extraction endpoint
