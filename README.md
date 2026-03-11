# HR Management SaaS (Next.js + NestJS + PostgreSQL)

A multi-tenant HR platform scaffold with strict company data isolation (`companyId`), role-based access control, and core HR workflows.

## Stack
- **Frontend:** Next.js 14 (App Router), TypeScript
- **Backend:** NestJS + Prisma
- **Database:** PostgreSQL
- **Authentication:** JWT
- **Password security:** salted scrypt hashing
- **AI extraction:** PDF/text contract field extraction

## Architecture
```
apps/
  frontend/        # Dashboard UI for Admin / HR / Employee
  backend/         # REST API + business logic
prisma/
  schema.prisma    # Multi-tenant relational model
docker-compose.yml # PostgreSQL service
```

## Core Product Capabilities
- Employee profiles (personal data, title, department, salary, contract data)
- Attendance check-in / check-out
- Payroll generation (base salary + bonuses - deductions)
- Leave requests with HR/Admin approval workflow
- Employee document records (contract/certificate metadata)
- Admin panel APIs for company and user provisioning
- RBAC for `ADMIN`, `HR_MANAGER`, `EMPLOYEE`
- Company-level analytics overview
- AI contract extraction from text or uploaded PDF (base64 payload)

## Multi-Company Data Isolation
All business entities are scoped by `companyId`, and service methods use the authenticated user's company context before reading or writing data.

## API Highlights
- `POST /auth/login`
- `POST /companies` (ADMIN)
- `POST /users` (ADMIN)
- `GET|POST /employees` (ADMIN/HR)
- `POST /attendance/check-in|check-out` (EMPLOYEE)
- `POST /payroll` (ADMIN/HR)
- `POST /leaves/request` (EMPLOYEE)
- `PATCH /leaves/:id/review` (ADMIN/HR)
- `POST /documents` (ADMIN/HR)
- `GET /dashboard/overview`
- `POST /ai/contracts/extract` (ADMIN/HR)

## Quick Start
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
