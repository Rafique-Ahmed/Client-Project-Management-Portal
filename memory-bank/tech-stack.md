# Tech Stack — Client & Project Management Portal

## Frontend (Next.js)
| Tool | Purpose | Version (target) |
|------|---------|------------------|
| Next.js | App Router, SSR/SSG, API routes | ^15 |
| React | UI library | ^19 |
| TypeScript | Type safety | ^6 |
| Tailwind CSS | Utility-first styling | ^3 |
| Framer Motion | Animations, gestures, layout | ^10 or ^11 |
| React Toastify | Toast notifications | ^10 |
| Lucide React | Icons | ^0.x |

## Backend (Laravel)
| Tool | Purpose | Version |
|------|---------|---------|
| Laravel | PHP framework | 13.x |
| PHP | Runtime | ^8.3 (8.3.30 installed) |
| Composer | Dependency manager | 2.11.4 (at E:\composer) |
| Sanctum | API authentication | Installed (personal_access_tokens table) |
| Scramble | OpenAPI documentation (auto-generated) | 0.13.55 (dedoc/scramble) |
| Eloquent | ORM | Built-in |

### Backend Setup Status (as of Dec 20, 2026)
- `composer install` completed — `vendor/` directory exists
- `php artisan key:generate` — APP_KEY generated
- `php artisan migrate --seed --force` — 7 migrations ran (users, cache, jobs, personal_access_tokens, clients, projects, tasks)
- `php artisan serve` — running on http://127.0.0.1:8000 (HTTP 200 verified)
- Composer binary: `E:\composer\composer.phar`
- **Database: MySQL**

### MySQL Configuration
Update `.env` in `backend/`:
```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=client_project_portal
DB_USERNAME=your_username
DB_PASSWORD=your_password
```

Then run: `php artisan migrate --force`

## Framer Motion Usage Notes
- Use `motion` components for animated elements.
- Define `variants` objects for enter/exit/stagger animations.
- Wrap conditional content with `AnimatePresence` for exit animations.
- Use `layoutId` for shared layout animations between pages.
- Keep animation constants in `frontend/src/lib/animations.ts` (exports `pageVariants`, `fadeIn`, `slideUp`, `scaleIn`, `staggerContainer`, `listItem`, `hoverScale`, `tapScale`, `modalVariants`, `backdropVariants`).

## React Toastify Usage Notes
- Add `<ToastContainer />` once in the root layout or `providers.tsx`.
- Use `toast.success`, `toast.error`, `toast.warn`, `toast.info`.
- Auto-dismiss default: 3000ms (configurable per toast).
- Position: `top-right` (default) — adjustable in `decisions.md`.
- Custom toast styling via `css` or `ToastContainer` theme props.

## Folder Convention (frontend/)
```
frontend/
├── src/
│   ├── app/              # Next.js App Router (pages + new/[id] routes)
│   ├── components/       # Shared UI components (ui/, layout/, feedback/)
│   ├── features/         # Feature modules: auth, clients, projects, tasks, dashboard
│   │   └── <feature>/
│   │       ├── components/  # Feature UI
│   │       ├── hooks/       # useX + useXMutation
│   │       ├── api/         # data access (XApi.ts)
│   │       ├── schemas/     # hand-written validation (Zod not installed)
│   │       ├── types.ts     # feature types
│   │       └── utils.ts     # status helpers, mappers
│   ├── hooks/            # Shared hooks (useClients, useProjects) + re-export shims
│   ├── lib/              # api.ts, api-client.ts, animations.ts, cn.ts
│   ├── config/           # site.ts (apiBaseUrl, NAV_ITEMS)
│   ├── providers/        # toast-provider.tsx
│   └── styles/globals.css
├── public/
├── tests/                # node --test (*.test.mjs)
├── next.config.js
├── tailwind.config.js
└── tsconfig.json
```