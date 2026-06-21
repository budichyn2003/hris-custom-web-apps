# Implementation Plan - Sprint 1 Backend Features (Auth, Multi-Tenancy, Seeder)

Implement the core backend features under `/backend`:
1. **Option 1**: JWT-based Authentication (Login, Sign-out, JWT strategy guards) and Multi-Tenant middleware.
2. **Option 2**: Tenant Registration API (`POST /auth/register-tenant`) that initializes a new Company, default Admin Role, and default Admin User.
3. **Option 3**: Database Seeder (`seed.ts`) to populate permissions.

## User Review Required

> [!IMPORTANT]
> - **JWT Authentication**: We will use `@nestjs/jwt` and `@nestjs/passport` to protect endpoints.
> - **Multi-Tenancy**: We will introduce a `TenantMiddleware` that extracts the `x-company-slug` header to identify the target tenant database context on incoming requests.
> - **Seeding**: The Prisma database seeder will run automatically on deploy/first-run and seed 15+ standard permissions.
> - **Local database**: This assumes you have PostgreSQL running. If you do not have PostgreSQL running, we can use Prisma Client with SQLite for local development so that it runs out-of-the-box, or configure PostgreSQL in `backend/.env`. (We suggest setting up a local `.env` with a PostgreSQL URL or SQLite for testing).

## Open Questions

> [!IMPORTANT]
> 1. Do you want us to set the database provider to **PostgreSQL** (requires a running postgres database URL) or should we temporarily use **SQLite** in `schema.prisma` for testing mock migrations without external dependencies? (We suggest continuing with **PostgreSQL** as specified in PRD, but let us know if you want SQLite for zero-setup local dev).

---

## Proposed Changes

### Prisma & Seeder

#### [MODIFY] [schema.prisma](file:///d:/PortfolioStackplus/backend/prisma/schema.prisma)
- Ensure env variable matches final database URL provider settings.

#### [NEW] [seed.ts](file:///d:/PortfolioStackplus/backend/prisma/seed.ts)
- Populate database with standard permissions (`permissions` table) like `EMPLOYEE_READ`, `ATTENDANCE_CHECKIN`, `LEAVE_APPROVE`, etc.

### Scaffolding Auth & Multi-Tenancy

#### [NEW] [tenant.middleware.ts](file:///d:/PortfolioStackplus/backend/src/common/middleware/tenant.middleware.ts)
- Extracts `x-company-slug` header and verifies company existence, storing company ID in the Request context.

#### [NEW] [auth.module.ts](file:///d:/PortfolioStackplus/backend/src/auth/auth.module.ts)
- Aggregates AuthService, JwtModule, PassportModule, and controllers.

#### [NEW] [auth.controller.ts](file:///d:/PortfolioStackplus/backend/src/auth/auth.controller.ts)
- Exposes routes:
  - `POST /auth/register-tenant` (Creates Company, Admin Role, Admin User)
  - `POST /auth/login` (Verifies credentials and signs JWT)

#### [NEW] [auth.service.ts](file:///d:/PortfolioStackplus/backend/src/auth/auth.service.ts)
- Logic to hash passwords, generate tokens, and create tenant configurations.

---

## Verification Plan

### Automated Tests
- Running the seeder:
  ```bash
  npx prisma db seed
  ```
- Run NestJS compilation and test:
  ```bash
  npm run build --workspace=backend
  ```

### Manual Verification
- Testing `POST /auth/register-tenant` using `curl` or Postman.
- Testing `POST /auth/login` with the registered administrator credentials.
