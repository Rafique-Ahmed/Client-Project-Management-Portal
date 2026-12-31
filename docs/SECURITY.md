# Security Checklist — Client & Project Management Portal

## Secrets Management

- [ ] `.env` files are in `.gitignore` and never committed
- [ ] Production secrets stored in GitHub Secrets (`PRODUCTION_BACKEND_ENV`, `PRODUCTION_FRONTEND_ENV`, `PRODUCTION_CADDYFILE`)
- [ ] `APP_KEY` generated and stored securely (never logged)
- [ ] Database passwords not hard-coded in compose file (use `${DB_PASSWORD}`)

## Network Security

- [ ] Only Caddy exposes ports 80/443 to internet
- [ ] MySQL (3306) and Redis (6379) not published to host — internal Docker network only
- [ ] SSH (22) restricted to admin IP(s) only via Lightsail firewall
- [ ] Static IP assigned to Lightsail instance

## HTTPS / TLS

- [ ] Caddy + Let's Encrypt configured for `api.<DOMAIN>` and `<DOMAIN>`
- [ ] `Strict-Transport-Security` header set
- [ ] `X-Content-Type-Options: nosniff` header set
- [ ] Laravel `SESSION_SECURE_COOKIE=true` behind HTTPS
- [ ] `SANCTUM_STATEFUL_DOMAINS=api.<DOMAIN>`

## Container Security

- [ ] Backend runs as `www-data` (non-root)
- [ ] Frontend runs as `nextjs` (non-root, UID 1001)
- [ ] No `--privileged` flags
- [ ] `.dockerignore` excludes secrets, vendor, node_modules, `.env`

## Application Security

- [ ] `APP_ENV=production`
- [ ] `APP_DEBUG=false`
- [ ] CORS restricted to production frontend domain
- [ ] Rate limiting on `/login`, `/register` (add if needed)
- [ ] Resources return filtered fields (never raw Eloquent models)
- [ ] Logs sanitize passwords and tokens

## Access Control

- [ ] SSH key-based authentication only (password auth disabled)
- [ ] Root login disabled via SSH
- [ ] Fail2Ban installed (optional but recommended)
- [ ] Least-privilege MySQL user (not root for app connections)

## Backup Security

- [ ] Backups encrypted at rest (S3 SSE or client-side encryption)
- [ ] Backup access keys stored in GitHub Secrets or AWS IAM roles
- [ ] Monthly restore test performed and documented