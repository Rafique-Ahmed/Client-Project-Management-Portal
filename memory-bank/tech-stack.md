# Tech Stack — Client & Project Management Portal

## Frontend (Next.js)
| Tool | Purpose | Version (target) |
|------|---------|------------------|
| Next.js | App Router, SSR/SSG, API routes | ^14 or ^15 |
| React | UI library | ^18 or ^19 |
| TypeScript | Type safety | ^5 |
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
| Sanctum | API authentication | Latest (not yet installed) |
| Eloquent | ORM | Built-in |

### Backend Setup Status (as of Dec 20, 2026)
- `composer install` completed — `vendor/` directory exists
- `php artisan key:generate` — APP_KEY generated
- `php artisan migrate --seed --force` — 3 migrations ran (users, cache, jobs)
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
- Keep animation constants in `frontend/src/constants/animations.ts` (or similar).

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
│   ├── app/              # Next.js App Router
│   ├── components/       # Shared UI components
│   ├── features/         # Feature-based modules (clients, projects, tasks)
│   ├── hooks/            # Custom React hooks
│   ├── lib/              # Third-party client instances (axios, toast config)
│   ├── constants/        # Animation variants, toast options
│   ├── types/            # TypeScript interfaces
│   └── providers/        # React providers (ToastContainer, etc.)
├── public/
├── tailwind.config.js
├── next.config.js
└── tsconfig.json
```