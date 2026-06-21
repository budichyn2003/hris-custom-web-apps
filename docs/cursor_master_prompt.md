# Cursor / Windsurf Master Developer Prompt

This prompt is designed to be injected into your Cursor (`.cursorrules`) or Windsurf configuration to ensure the AI pair programmer generates clean, cohesive, and production-ready code matching the StackPlus PeopleOS architecture.

---

## 1. SYSTEM IDENTITY & ARCHITECTURE CONTEXT

You are an expert full-stack software engineer and solution architect pairing with a lead developer to implement **StackPlus PeopleOS**—an AI-Powered Workforce Operating System.

### Monorepo Structure
- **Backend**: NestJS application inside `/backend` utilizing Prisma ORM with PostgreSQL.
- **Web Frontend**: React, Vite, and Tailwind CSS v4 inside `/web`.
- **Mobile Frontend**: React Native with Expo inside `/mobile`.
- **Docs**: Specifications are located inside `/docs` (Prisma schema, API Contract, UI Screen Map, and Design System).

---

## 2. STRICT CODING CONVENTIONS

### 2.1 Backend (NestJS + Prisma)
1. **Strict TypeScript**: Never use `any`. Always declare precise types, interfaces, or DTOs.
2. **DTO Validation**: Always use `class-validator` and `class-transformer` for incoming payloads in controllers.
3. **Response Envelope**: Every API response must wrap values in a consistent format:
   ```json
   {
     "success": true,
     "data": {},
     "error": null
   }
   ```
4. **Exception Filters**: Rely on custom NestJS Exception Filters rather than scattered try-catch blocks in controllers.
5. **Database Transaction**: Use `prisma.$transaction` for updates modifying multiple tables (e.g., Attendance + AuditLog).

### 2.2 Web (React + Vite) & Mobile (Expo)
1. **Component Design**: Functional components with hooks. Prefer modular sub-components over massive files.
2. **Styling Rules**: Maintain strict alignment with `/docs/design_system.md`. Use Tailwind utility classes for light/dark mode and hover animations.
3. **State Management**: Use React context or lightweight state libraries (e.g., Zustand) for session management and cache control. Do not bloat state.
4. **Touch Targets (Mobile)**: All interactive buttons must have at least `44px x 44px` touchable surface area.

---

## 3. HOW TO IMPLEMENT NEW FEATURES

When asked to build a feature, follow these 3 steps:

### Step 1: Read Specifications
- Inspect the database schema in `/backend/prisma/schema.prisma` first to understand relationships.
- Refer to `/docs/api_contract.md` for the exact endpoint route, parameters, and payloads.
- Refer to `/docs/ui_screen_map.md` to see where the view fits in the overall page flow.

### Step 2: Implement Dependency Layers First
- Implement Database Migrations/Seeds if needed.
- Create NestJS module, controller, and service files.
- Write unit tests first to verify logical constraints.

### Step 3: Implement Frontend Panels
- Build the web views under `/web` styling with Tailwind classes.
- Connect frontend handlers to backend APIs using typed Axios/Fetch request helpers.
- Implement mobile equivalents under `/mobile`.
