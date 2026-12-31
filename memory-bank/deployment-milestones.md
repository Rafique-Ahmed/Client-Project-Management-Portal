# Deployment Milestones — Client & Project Management Portal

## M1 — Fix hard-coded API URL ✅ DONE
- File: `frontend/src/config/site.ts`
- Change: `apiBaseUrl` now reads `process.env.NEXT_PUBLIC_API_BASE_URL` with dev fallback `http://127.0.0.1:8000/api`

## M2 — Add health-check endpoint ✅ DONE
- File: `backend/routes/api.php`
- Change: Added `GET /api/health` returning `{ status: 'ok' }` (no auth required)

## M3 — Backend Dockerfile (multi-stage, non-root) ✅ DONE
- Files: `backend/Dockerfile`, `backend/docker-entrypoint.sh`, `backend/.dockerignore`
- Multi-stage: `composer:2` (deps) → `php:8.3-fpm-alpine` (runtime)
- Non-root: `www-data` user
- Entrypoint: `key:generate` → `migrate --force` → `config:cache` → `route:cache` → `serve`

## M4 — Frontend Dockerfile (multi-stage, standalone) ✅ DONE
- Files: `frontend/Dockerfile`, `frontend/.dockerignore`
- Modified: `frontend/next.config.js` — added `output: 'standalone'`
- Multi-stage: `node:20-alpine` (build) → `node:20-alpine` (runner)
- Non-root: `nextjs` user (UID 1001)
- CMD: `node server.js` on port 3000 (internal only)

## M5 — docker-compose.yml + Caddyfile ✅ DONE
- Files: `docker-compose.yml`, `docker/caddy/Caddyfile`
- Services: db (MySQL 8), redis (7-alpine), backend (Laravel), frontend (Next.js), caddy (reverse proxy + TLS)
- Internal network `app-net`; only Caddy exposes ports 80/443
- Health checks on all services; backend depends on db+redis, frontend depends on backend, caddy depends on both
- Volumes: db_data, redis_data, backend_storage, caddy_data, caddy_config
- Env vars referenced (not embedded): DB_*, APP_*, SANCTUM_STATEFUL_DOMAINS, NEXT_PUBLIC_API_BASE_URL, CADDY_EMAIL, DOMAIN

## M6 — GitHub Actions CI/CD + GHCR push ✅ COMPLETE
Status: COMPLETE — green CI run #7, GHCR `sha-*` images confirmed
- File: `.github/workflows/deploy.yml`
- Jobs: lint, test-backend, test-frontend, build-and-push, deploy (placeholder stub)
- Secrets referenced (names only): GITHUB_TOKEN, LIGHTSAIL_HOST, LIGHTSAIL_SSH_KEY, LIGHTSAIL_USER, PRODUCTION_BACKEND_ENV, PRODUCTION_FRONTEND_ENV, PRODUCTION_CADDYFILE, DB_ROOT_PASSWORD, NEXT_PUBLIC_API_BASE_URL
- Image tags: git SHA + latest
- CI run: #7, commit `6a23c85`, duration 3m 19s — all jobs green
- GHCR images:
  - `ghcr.io/rafique-ahmed/client-project-management-portal-backend:sha-6a23c85` and `:latest`
  - `ghcr.io/rafique-ahmed/client-project-management-portal-frontend:sha-6a23c85` and `:latest`
- Blocker resolved: CI green; GHCR images pushed

## M7 — Lightsail provisioning
Status: Documented, not executed — portfolio scope (no cloud resources created)
- See `docs/DEPLOYMENT.md`

## M8 — Deploy to Lightsail, verify HTTPS
Status: Documented, not executed — portfolio scope (no cloud resources created)
- See `docs/DEPLOYMENT.md`

## M9 — Monitoring + backups + restore test
Status: Documented, not executed — portfolio scope (no cloud resources created)
- See `docs/BACKUP_RESTORE.md` and `docs/DEPLOYMENT.md`

## M10 — Security hardening
Status: Documented, not executed — portfolio scope (no cloud resources created)
- See `docs/SECURITY.md`

## Notes
- No cloud resources provisioned yet
- No `.env` values stored in this file
- Portfolio scope: no Lightsail provisioning, no domain, no cost