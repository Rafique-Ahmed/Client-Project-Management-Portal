# Client & Project Management Portal

A full-stack Client & Project Management Portal built with a **Laravel 13** backend API and a **Next.js** frontend. The frontend uses **Framer Motion** for animations and **React Toastify** for toast notifications.

## 📦 Repository Structure

```
CLIENT & PROJECT MANAGEMENT PORTAL/
├── backend/              # Laravel 13 API
├── frontend/             # Next.js (App Router) + Framer Motion + React Toastify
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
1. Install Scramble:
   ```bash
   composer require dedoc/scramble
   ```
2. Access OpenAPI docs:
   ```
   http://127.0.0.1:8000/docs/api
   ```
3. Optional - Publish config:
   ```bash
   php artisan vendor:publish --tag=scramble-config
   ```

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

## 🧠 Memory Bank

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