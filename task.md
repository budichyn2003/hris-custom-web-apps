# Tasks - StackPlus PeopleOS Sprint 1 Backend

- [x] Foundation specifications (Schema, UI Map, Design System, API Contract, Prompts)
- [x] Workspace monorepo setup (root packages, directories, basic boilerplate)
- [x] Implement Database Seeder (Option 3):
  - [x] Write `backend/prisma/seed.ts` populating default permissions
  - [x] Configure seeder execution in `backend/package.json`
- [x] Implement Multi-Tenancy extraction (Option 1):
  - [x] Write `backend/src/common/middleware/tenant.middleware.ts` to parse `x-company-slug`
  - [x] Register `TenantMiddleware` in NestJS request pipelines
- [x] Implement Authentication Module (Option 1 & 2):
  - [x] Install authentication dependencies (`@nestjs/jwt`, `@nestjs/passport`, `passport-jwt`, `bcrypt`, `@types/bcrypt`)
  - [x] Write `AuthService` handling login logic and password hashing
  - [x] Write `AuthController` exposing `/auth/login` and `/auth/register-tenant`
  - [x] Configure JWT Strategy and guards to protect corporate resources
- [x] Verification & compiler health checks
