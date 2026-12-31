# Deployment Brief — Client & Project Management Portal

## Goal
Deploy Laravel 13 API + Next.js 15 frontend to AWS Lightsail (Ubuntu LTS) using Docker, Docker Compose, GHCR, GitHub Actions CI/CD, Caddy + Let's Encrypt, with monitoring and backups.

## Current State (Verified)
- Backend: Laravel 13, PHP 8.3.30, MySQL, Sanctum token auth
- Frontend: Next.js 15 App Router, React 19, TypeScript
- Tests: Frontend 10/10, Backend 6/6
- Running locally: backend :8000, frontend :3000

## Critical Blockers (must fix before build)
1. Hard-coded API URL: `http://127.0.0.1:8000/api` in `frontend/src/config/site.ts`
2. No `/api/health` endpoint
3. No Dockerfiles / docker-compose / CI/CD

## Milestones (M1–M12)
| # | Phase | Description | Status |
|---|-------|-------------|--------|
| M1 | 1 | Fix API URL → env var (`NEXT_PUBLIC_API_BASE_URL`) | In progress |
| M2 | 1 | Add health-check endpoint `GET /api/health` | Pending |
| M3 | 1 | Backend Dockerfile (multi-stage, non-root) | Pending |
| M4 | 1 | Frontend Dockerfile (multi-stage, standalone) | Pending |
| M5 | 1 | docker-compose.yml + Caddyfile | Pending |
| M6 | 2 | GitHub Actions CI/CD + GHCR push | Pending |
| M7 | 3 | Lightsail provisioning | Pending |
| M8 | 3 | Deploy to Lightsail, verify HTTPS | Pending |
| M9 | 3 | Monitoring + backups + restore test | Pending |
| M10 | 3 | Security hardening | Pending |

## Next Step
M1 + M2 in progress.

## Rules
- No `.env` values in this file
- Update status after each milestone
- No cloud resources provisioned yet