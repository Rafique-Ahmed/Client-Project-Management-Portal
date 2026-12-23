# Architecture Decisions — Client & Project Management Portal

## 1. Monorepo Layout
**Decision:** Backend (`backend/`) and frontend (`frontend/`) live in the same repository, separated by folder.
**Rationale:** Simplifies versioning, deployment coordination, and shared CI/CD. Each has its own dependency manifest (`composer.json` / `package.json`).

## 2. Frontend Framework: Next.js App Router
**Decision:** Use Next.js with App Router (not Pages Router).
**Rationale:** Server Components reduce client-side JS; file-based routing is intuitive; API routes can proxy to Laravel if needed.

## 3. Animation Library: Framer Motion
**Decision:** Framer Motion for all UI animations.
**Rationale:** Declarative API, strong React integration, built-in `AnimatePresence` for exit animations, `layout` prop for shared-element transitions, and gesture support (hover, tap, drag).

**Conventions:**
- Animation variants stored in `src/constants/animations.ts`.
- Page transitions use `AnimatePresence` + `motion` with `initial`, `animate`, `exit`.
- Modal/drawer overlays use `animate` with opacity/scale.
- List items use `staggerChildren` variants.

## 4. Toast Notifications: React Toastify
**Decision:** React Toastify for all user-facing toast messages.
**Rationale:** Lightweight, easy to customize, supports auto-close, progress bar, close button, and promise-based toasts.

**Conventions:**
- `<ToastContainer />` rendered once in `src/providers/toast-provider.tsx` or root layout.
- Default position: `top-right`.
- Default auto-close: 3000ms.
- Success = green, Error = red, Warn = yellow, Info = blue.
- Promise toasts used for async actions (e.g., "Saving…" → "Saved!").

## 5. State Management
**Decision:** React Query (TanStack Query) for server state; React `useState`/`useReducer` or Zustand for client UI state.
**Rationale:** Reduces boilerplate for data fetching, caching, and synchronization with Laravel API.

## 6. API Communication
**Decision:** Axios instance with interceptors for auth tokens and error handling.
**Rationale:** Centralized request/response handling; easy to attach Laravel Sanctum tokens.

## 7. Styling
**Decision:** Tailwind CSS.
**Rationale:** Utility-first, consistent spacing/color tokens, easy dark-mode support, small production CSS.

## Revisiting Decisions
Any change to these decisions must be recorded here with:
- Date
- Previous decision
- New decision
- Rationale
- Impacted files

## 8. API Documentation: Scramble with Sanctum Bearer Auth
**Decision:** Use dedoc/scramble (v0.13.55) with `MiddlewareAuthSecurityStrategy` to auto-document API security based on `auth:sanctum` middleware. Scheme named "bearer" (type: http, scheme: bearer).
**Rationale:** Scramble auto-generates OpenAPI docs from routes, FormRequests, and Resources. MiddlewareAuthSecurityStrategy automatically marks protected routes with a lock icon and accepts a Bearer token in the "Try it out" UI, while public routes are marked `security: []`. No manual annotations needed.
**Config:** `backend/config/scramble.php` → `security_strategy` set to array form with `MiddlewareAuthSecurityStrategy::class` and `SecurityScheme::http('bearer')->as('bearer')`.
**Impacted files:** `backend/config/scramble.php`, `backend/routes/api.php` (unchanged — middleware already correct).