# Client & Project Management Portal

A full-stack Client & Project Management Portal built with a **Laravel 13** backend API and a **Next.js** frontend. The frontend uses **Framer Motion** for animations and **React Toastify** for toast notifications.

## 📦 Repository Structure

```
CLIENT & PROJECT MANAGEMENT PORTAL/
├── backend/              # Laravel 13 API
├── frontend/             # Next.js (App Router) + Framer Motion + React Toastify
│   ├── src/
│   │   ├── app/                    # Next.js App Router pages only
│   │   ├── components/
│   │   │   ├── ui/                 # Shared primitives (InputField, SelectField, TextareaField)
│   │   │   ├── layout/             # Header, Sidebar, AppShell
│   │   │   └── feedback/           # Spinner, EmptyState
│   │   ├── features/
│   │   │   ├── clients/            # Client management feature
│   │   │   ├── projects/           # Project management feature
│   │   │   ├── tasks/              # Task management feature
│   │   │   ├── auth/               # Authentication feature
│   │   │   └── dashboard/          # Dashboard feature
│   │   ├── hooks/                  # Shared hooks (useClients, useProjects)
│   │   ├── lib/                    # Utilities (api-client, cn, animations)
│   │   ├── types/                  # Global types
│   │   ├── config/                 # Site config, nav config
│   │   ├── providers/              # React providers (ToastProvider)
│   │   └── styles/                 # Global CSS
│   ├── public/
│   ├── tests/                      # Frontend unit tests
│   └── package.json
├── memory-bank/          # Project context, decisions, and conventions
├── README.md             # This file
└── .gitignore            # Global ignore rules
```

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Backend | Laravel 13 (PHP ^8.3) |
| Frontend | Next.js (App Router), React |
| Animations | Framer Motion |
| Toasts | React Toastify |
| Styling | Tailwind CSS |
| Database | MySQL |
| Package Manager | npm / Composer |

## 🚀 Getting Started

### Prerequisites
- PHP ^8.3 + Composer (backend)
- Node.js ^18 + npm (frontend)
- MySQL database server

### Backend (Laravel)
```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate --force
php artisan serve
```

**Database Setup (MySQL):**
1. Create a MySQL database for the project
2. Update `.env` with your MySQL credentials:
   ```
   DB_CONNECTION=mysql
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_DATABASE=your_database_name
   DB_USERNAME=your_username
   DB_PASSWORD=your_password
   ```
3. Run migrations: `php artisan migrate --force`

**Laravel Sanctum Setup (API Authentication):**
1. Install Sanctum:
   ```bash
   composer require laravel/sanctum
   ```
2. Publish Sanctum configuration:
   ```bash
   php artisan vendor:publish --provider="Laravel\Sanctum\SanctumServiceProvider"
   ```
3. Run migrations to create personal access tokens table:
   ```bash
   php artisan migrate
   ```
4. Add `HasApiTokens` trait to your `User` model:
   ```php
   use Laravel\Sanctum\HasApiTokens;
   
   class User extends Authenticatable
   {
       use HasApiTokens, HasFactory, Notifiable;
   }
   ```
5. Add Sanctum middleware to `app/Http/Kernel.php` if needed
6. Add to `.env`:
   ```
   SANCTUM_STATEFUL_DOMAINS=localhost:3000
   SESSION_DRIVER=cookie
   SESSION_DOMAIN=localhost
   ```

### Laravel OpenAPI Documentation (Scramble):
Scramble is installed and configured. OpenAPI docs are auto-generated from routes, FormRequests, and Resources.

1. Access OpenAPI docs: http://127.0.0.1:8000/docs/api
2. OpenAPI JSON: http://127.0.0.1:8000/docs/api.json
3. Sanctum-protected routes show a lock icon and accept a Bearer token via "Try it out".
   - Paste a Sanctum plain-text token (from login/register response) into the Bearer field.
   - Public routes (`/register`, `/login`) are marked `security: []` (no auth required).
4. Configuration: `backend/config/scramble.php`
   - `security_strategy` uses `MiddlewareAuthSecurityStrategy` so routes under `auth:sanctum` get a `bearer` security scheme.
   - To publish/re-publish config: `php artisan vendor:publish --tag=scramble-config`
   - Clear cache after changes: `php artisan config:clear` (and `php artisan scramble:clear` for the docs cache).

### Seed Sample Data:
```bash
php artisan db:seed --class=SampleDataSeeder
```

### Frontend (Next.js)
```bash
cd frontend
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the frontend.

## 🎨 UI Features

- **Login/Register** — Centered rounded cards (rounded-2xl, shadow-2xl), password show/hide toggle eye icon, blue/green accent colors
- **Dashboard** — Stat cards (Clients/Projects/Tasks/Completed) + quick action cards with hover effects
- **Clients/Projects/Tasks** — Tables with status badges, empty states, modal forms
- **Tasks** — Project selector dropdown, redirects back to filtered list
- **Navigation** — Header + Sidebar (hidden on /login, /register)


The `memory-bank/` directory contains persistent project context used across development sessions:

- `project-context.md` — Project goals, scope, and stakeholders
- `tech-stack.md` — Library versions, Framer Motion + React Toastify setup, database configuration
- `decisions.md` — Architecture and design decisions
- `conventions.md` — Naming, file organization, and coding patterns

## 🧪 Testing

```bash
# Backend
cd backend
php artisan test

# Frontend
cd frontend
npm run test
```

## 📄 License

MIT

## 🚢 Deployment

### Docker images
Backend and frontend images are published to GitHub Container Registry (GHCR):
- `ghcr.io/rafique-ahmed/client-project-management-portal-backend`
- `ghcr.io/rafique-ahmed/client-project-management-portal-frontend`

Tags: `<git-sha>` and `latest`.

### CI/CD
GitHub Actions workflow (`.github/workflows/deploy.yml`) runs lint, backend tests, frontend tests, and builds/pushes Docker images on every push to `main`. The deploy job is gated behind the `production` environment — required reviewers must be configured in GitHub repo Settings → Environments → production for manual approval enforcement.

### Infrastructure
Deployment runbook is documented in `docs/DEPLOYMENT.md`. No Lightsail resources have been provisioned (portfolio scope — avoids cloud costs). Domain/DNS and SSL are not configured.