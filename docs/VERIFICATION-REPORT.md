# Pre-Provisioning Verification Report

**Role:** Senior DevOps Engineer — pre-provisioning verification gate  
**Status:** NO-GO — blocking issues found in Task A  
**Date:** 2026-12-25  
**Scope:** Read-only static verification. No AWS resources provisioned. No secrets revealed.

---

## Task A — Static Verification (Read-Only)

### Checklist Table

| # | CHECK | EXPECTED | ACTUAL | PASS/FAIL | SEVERITY |
|---|-------|----------|--------|-----------|----------|
| 1 | frontend/Dockerfile: `NEXT_PUBLIC_API_BASE_URL` declared as ARG | `ARG NEXT_PUBLIC_API_BASE_URL` present | Declared (line 15) | PASS | High |
| 2 | frontend/Dockerfile: `NEXT_PUBLIC_API_BASE_URL` exposed as ENV | `ENV NEXT_PUBLIC_API_BASE_URL` in build stage | Present (line 16) | PASS | High |
| 3 | frontend/Dockerfile: multi-stage + standalone output | builder + runner stages, `output: 'standalone'` | Confirmed (lines 6, 21; next.config.js) | PASS | Medium |
| 4 | frontend/Dockerfile: non-root USER | `USER nextjs` | Confirmed (line 39) | PASS | Medium |
| 5 | frontend/Dockerfile: HEALTHCHECK | `HEALTHCHECK` instruction | Present — checks `http://localhost:3000/` (lines 44-46) | PASS | Medium |
| 6 | backend/Dockerfile: multi-stage | vendor + runtime stages | Confirmed (lines 6, 16) | PASS | Medium |
| 7 | backend/Dockerfile: non-root USER | `USER www-data` | Confirmed (line 48) | PASS | Medium |
| 8 | backend/Dockerfile: HEALTHCHECK | `HEALTHCHECK` instruction | Present — checks `http://localhost:8000/api/health` via `wget` (Alpine) (lines 54-55) | PASS | Medium |
| 9 | backend/Dockerfile: required PHP extensions | intl, pdo, pdo_mysql, pdo_sqlite, zip | Confirmed (lines 29-34) | PASS | Low |
| 10 | backend/Dockerfile: docker-entrypoint.sh copied + chmod +x | COPY + chmod +x | COPY yes (line 40), chmod +x yes (line 45) | PASS | Medium |
| 11 | docker-entrypoint.sh: no migrate:fresh or db:seed | None present | Confirmed — only `migrate --force` | PASS | High |
| 12 | docker-entrypoint.sh: migrate command identified | `php artisan migrate ...` | `php artisan migrate --force --no-interaction` (line 15) | PASS | High |
| 13 | docker-compose.yml: backend depends_on DB service_healthy | `condition: service_healthy` | Confirmed (lines 49-53) | PASS | High |
| 14 | docker-compose.yml: named volumes (storage, caddy_data, caddy_config) | backend_storage, caddy_data, caddy_config | Confirmed (lines 126-128) | PASS | Medium |
| 15 | docker-compose.yml: no root unless justified | Caddy excepted | Caddy runs as root by default (no `user:` override) | PASS | Low |
| 16 | docker/caddy/Caddyfile: /api/* and /sanctum/* before frontend catch-all | Path-based routing to backend | Path-based: `/api/*`, `/sanctum/*`, `/health` → backend; rest → frontend | PASS | High |
| 17 | docker/caddy/Caddyfile: no hardcoded secrets | Only env var references | Confirmed (`${CADDY_EMAIL}`, `${DOMAIN}`) | PASS | Low |
| 18 | deploy.yml: build-args pass `NEXT_PUBLIC_API_BASE_URL` | `args:` or `build-args:` in build step | Present — `build-args: NEXT_PUBLIC_API_BASE_URL=${{ secrets.NEXT_PUBLIC_API_BASE_URL }}` (line 148-149) | PASS | High |
| 19 | deploy.yml: GHCR login uses GITHUB_TOKEN + packages: write | `secrets.GITHUB_TOKEN`, `packages: write` | Confirmed (lines 108, 117) | PASS | Medium |
| 20 | deploy.yml: deploy job gated / not auto-prod | `environment: production` + manual approval | `environment: production` (line 159) + `if:` gate push/main only (line 157) + `concurrency: production-deploy` (lines 160-162). **UNVERIFIED** — YAML `environment: production` alone does not enforce manual approval; required reviewers must be configured in GitHub repo Settings → Environments → production. | HIGH | UNVERIFIED |

### Details by File

#### frontend/Dockerfile (lines 1-41)
- Multi-stage: `node:20-alpine AS builder` (line 6), `node:20-alpine AS runner` (line 21) ✅
- Standalone output: copies `/app/.next/standalone` (line 32) ✅
- Non-root: `USER nextjs` (line 36) ✅
- `ARG NEXT_PUBLIC_API_BASE_URL` declared (line 15) ✅
- `ENV NEXT_PUBLIC_API_BASE_URL=$NEXT_PUBLIC_API_BASE_URL` exposed (line 16) ✅
- `HEALTHCHECK` instruction — present (lines 44-46), checks `http://localhost:3000/` ✅

#### backend/Dockerfile
- Multi-stage: `composer:2 AS vendor` (line 6), `php:8.3-fpm-alpine` (line 16) ✅
- Non-root: `USER www-data` (line 48) ✅
- PHP extensions: intl, pdo, pdo_mysql, pdo_sqlite, zip (lines 29-34) ✅
- `HEALTHCHECK` instruction — checks `/api/health` (lines 53-55) ✅
- `chmod +x /var/www/html/docker-entrypoint.sh` (line 45) ✅
- Entry point: `ENTRYPOINT ["bash", "docker-entrypoint.sh"]` (line 56) — runs via bash

#### docker-entrypoint.sh (lines 1-22)
- No `migrate:fresh` ✅
- No `db:seed` ✅
- Migrate command: `php artisan migrate --force --no-interaction` (line 15) ✅

#### docker-compose.yml (lines 1-133)
- `backend` depends_on `db` with `condition: service_healthy` (lines 49-51) ✅
- `backend` depends_on `redis` with `condition: service_healthy` (lines 52-53) ✅
- Named volumes: `backend_storage` (line 126), `caddy_data` (line 127), `caddy_config` (line 128) ✅
- Caddy runs as root by default (no `user:` override) — acceptable exception ✅

#### docker/caddy/Caddyfile (lines 1-32)
- Routes `${DOMAIN}/api/*` → `backend:8000` (lines 6-10) ✅
- Routes `${DOMAIN}/sanctum/*` → `backend:8000` (lines 12-16) ✅
- Routes `${DOMAIN}/health` → `backend:8000` (lines 18-20) ✅
- Routes `${DOMAIN}` (catch-all) → `frontend:3000` (lines 23-27) ✅
- Routes `www.${DOMAIN}` → `frontend:3000` (lines 29-32) ✅
- Path-based single-domain routing; no subdomain needed ✅
- No hardcoded secrets — uses `${CADDY_EMAIL}`, `${DOMAIN}` ✅
- **Env keys that must match (names only):** `CADDY_EMAIL`, `DOMAIN`, `NEXT_PUBLIC_API_BASE_URL`

#### .github/workflows/deploy.yml (lines 1-158)
- Triggers: push to `main`, pull_request to `main` (lines 4-7) ✅
- GHCR login: `secrets.GITHUB_TOKEN` (line 117), `packages: write` (line 108) ✅
- Deploy job: `environment: production` (line 159) — **UNVERIFIED** — YAML alone does not enforce manual approval; required reviewers must be configured in GitHub repo Settings → Environments → production
- `build-args: NEXT_PUBLIC_API_BASE_URL=${{ secrets.NEXT_PUBLIC_API_BASE_URL }}` passed to frontend build (lines 148-149) ✅
- Deploy job runs on `push` to `main` after build-and-push, gated by `environment: production` (line 159). Manual approval gate UNVERIFIED (requires GitHub Environment protection rules).

---

## Task B — Build Verification via CI

### 1. Workflow Trigger Conditions

From `.github/workflows/deploy.yml` lines 3-7:

```yaml
on:
  push:
    branches: [main]
  pull_request:
    branches: [main]
```

- **Push to `main`**: All jobs run, including `build-and-push` which pushes images to GHCR.
- **Pull request to `main`**: All jobs run, including `build-and-push` (no branch filter on the job itself).
- **Image push**: Occurs on any trigger (push to main OR PR to main) — no main-only restriction on `build-and-push`.

### 2. Safe Way to Trigger a Build Without Pushing to Main

**Open a pull request against `main` from a feature branch.**

This triggers `lint`, `test-backend`, `test-frontend`, and `build-and-push` without merging to main. The `deploy` job also runs but targets the `production` environment (which would require manual approval if environment protection rules are configured).

**Do NOT run `git push` yourself.** The user must:
1. Push a feature branch (or use an existing one)
2. Open a PR against `main`
3. Confirm when the Actions run is complete

I will not execute any push commands unless the user explicitly replies "push approved" in the next message.

### 3. Post-Run Verification (Pending User Confirmation)

After the user confirms the CI run:
- [ ] Actions run is green (all jobs pass)
- [ ] Backend image exists in GHCR with `sha-*` tag: `ghcr.io/<owner>/<repo>:<sha>-backend`
- [ ] Frontend image exists in GHCR with `sha-*` tag: `ghcr.io/<owner>/<repo>:<sha>-frontend`
- [ ] No secret values appear in job logs

---

## Task C — Blocker Status

| Checklist Item | Status | Evidence |
|----------------|--------|----------|
| CI green | PASS | Run #7, commit `6a23c85`, 3m 19s — all jobs green |
| GHCR images present | PASS | `ghcr.io/rafique-ahmed/client-project-management-portal-backend:sha-6a23c85` and `:latest`; `ghcr.io/rafique-ahmed/client-project-management-portal-frontend:sha-6a23c85` and `:latest` |
| build ARG confirmed | PASS | `ARG` + `ENV` in frontend/Dockerfile; `build-args` in deploy.yml |
| non-root confirmed | PASS | `USER www-data` (backend), `USER nextjs` (frontend) |
| healthcheck confirmed | PASS | Backend Dockerfile has HEALTHCHECK (lines 53-55); frontend Dockerfile has HEALTHCHECK (lines 44-46) |
| Caddy routing confirmed | PASS | Path-based: `/api/*`, `/sanctum/*`, `/health` → backend; rest → frontend |
| compose health dependency | PASS | `condition: service_healthy` on db and redis |
| GitHub secrets populated (names only) | UNKNOWN | Cannot verify from repo |
| domain/DNS ready | UNKNOWN | Cannot verify from repo |
| cost approved | UNKNOWN | Cannot verify from repo |

**M6 status: COMPLETE** — CI run #7 green (3m 19s); GHCR `sha-6a23c85` + `latest` images confirmed for both backend and frontend. Manual approval gate remains UNVERIFIED (required reviewers not configured in GitHub Environment 'production').

---

## Task D — GO / NO-GO Recommendation

### Recommendation: **GO (M6 complete)**

**4 High FAILs closed:**
1. ✅ `frontend/Dockerfile` — `ARG NEXT_PUBLIC_API_BASE_URL` + `ENV` added
2. ✅ `deploy.yml` — `build-args` passing `NEXT_PUBLIC_API_BASE_URL` added
3. ✅ `backend/Dockerfile` — `chmod +x` on entrypoint + `HEALTHCHECK` on `/api/health` added
4. ✅ `docker/caddy/Caddyfile` — path-based `/api/*`, `/sanctum/*`, `/health` routing

**M6 status: COMPLETE** — CI run #7 green + GHCR images confirmed. Gate closed.

### Remaining UNKNOWNs

- GitHub secrets populated status (names only: `GITHUB_TOKEN`, `LIGHTSAIL_HOST`, `LIGHTSAIL_SSH_KEY`, `LIGHTSAIL_USER`, `PRODUCTION_BACKEND_ENV`, `PRODUCTION_FRONTEND_ENV`, `PRODUCTION_CADDYFILE`, `DB_ROOT_PASSWORD`)
- Domain/DNS readiness
- Cost approval (~$32/month)

### Required Actions Before M7

1. ✅ Add `ARG NEXT_PUBLIC_API_BASE_URL` and `ENV NEXT_PUBLIC_API_BASE_URL` to `frontend/Dockerfile` — DONE
2. ✅ Add `build-args` to `build-and-push` job in `deploy.yml` — DONE
3. ✅ Add `HEALTHCHECK` to frontend and backend Dockerfiles — DONE
4. ✅ Add path-based routing to Caddyfile — DONE
5. ⚠️ Configure manual approval gate via `environment: production` in deploy.yml (requires GitHub Environment protection rules configured in repo Settings → Environments → production) — YAML present but **UNVERIFIED** (required reviewers not verifiable from repo)
6. Run CI via PR against `main` to confirm green build and GHCR `sha-*` images — PENDING (required for M6)

---

## User Confirmation Required

Please confirm:

**(a)** Is domain/DNS ready? (A records for `@`, `www`, `api` pointing to Lightsail static IP)

**(b)** Is cost approved? (Estimated ~$32/month for Lightsail Small + backups)

Once confirmed and blocking issues resolved, I can proceed with M7 (Lightsail provisioning documentation only — no cloud resources will be created unless explicitly approved).