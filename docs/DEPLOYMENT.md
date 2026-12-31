# Deployment Runbook — Client & Project Management Portal

**Purpose:** Step-by-step commands to provision AWS Lightsail and deploy the application.  
**Scope:** Documentation only — no cloud resources are created by reading this file.  
**Secrets:** Never paste actual values here. Use environment variables or secret references.

---

## M7 — Lightsail Provisioning

### Prerequisites
- AWS CLI installed and configured (`aws configure`)
- Lightsail account active
- Domain registered with DNS access

### 7.1 Create Lightsail Instance

```bash
INSTANCE_NAME="portal-instance"
AVAILABILITY_ZONE="us-east-1a"
BLUEPRINT_ID="ubuntu_22_04"
BUNDLE_ID="small_2_0"

aws lightsail create-instances \
    --instance-names "$INSTANCE_NAME" \
    --availability-zone "$AVAILABILITY_ZONE" \
    --blueprint-id "$BLUEPRINT_ID" \
    --bundle-id "$BUNDLE_ID" \
    --key-pair-name "portal-ssh-key"
```

### 7.2 Create and Attach Static IP

```bash
aws lightsail allocate-static-ip --static-ip-name "portal-static-ip"
aws lightsail attach-static-ip \
    --static-ip-name "portal-static-ip" \
    --instance-name "$INSTANCE_NAME"

aws lightsail get-instance --instance-name "$INSTANCE_NAME" \
    --query 'instance.publicIpAddress' --output text
```

### 7.3 Configure Firewall

```bash
ADMIN_IP=$(curl -s https://checkip.amazonaws.com)

aws lightsail put-instance-public-ports \
    --instance-name "$INSTANCE_NAME" \
    --port-infos \
    "[{\"fromPort\":80,\"toPort\":80,\"protocol\":\"tcp\",\"cidrs\":[\"0.0.0.0/0\"]},{\"fromPort\":443,\"toPort\":443,\"protocol\":\"tcp\",\"cidrs\":[\"0.0.0.0/0\"]},{\"fromPort\":22,\"toPort\":22,\"protocol\":\"tcp\",\"cidrs\":[\"$ADMIN_IP/32\"]}]"
```

### 7.4 DNS Records

Create A records at your DNS provider:
- `@` → Lightsail static IP
- `www` → Lightsail static IP
- `api` → Lightsail static IP

Wait for DNS propagation.

---

## M8 — Deploy to Lightsail

### 8.1 Connect to Instance

```bash
ssh ubuntu@<STATIC_IP>
```

### 8.2 Install Docker and Docker Compose

```bash
sudo apt-get update && sudo apt-get upgrade -y
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh
sudo usermod -aG docker $USER
newgrp docker
sudo apt-get install -y docker-compose-plugin
docker --version
docker compose version
```

### 8.3 Clone Repository

```bash
git clone https://github.com/<owner>/<repo>.git
cd <repo>
```

### 8.4 Create Production Environment Files

**Backend** (`backend/.env.production`):

```
APP_NAME=Laravel
APP_ENV=production
APP_DEBUG=false
APP_KEY=base64:...
APP_URL=https://api.<DOMAIN>

DB_CONNECTION=mysql
DB_HOST=db
DB_PORT=3306
DB_DATABASE=<db_name>
DB_USERNAME=<db_user>
DB_PASSWORD=<db_password>

SESSION_DRIVER=database
QUEUE_CONNECTION=database
CACHE_STORE=database
REDIS_HOST=redis
REDIS_PORT=6379

SANCTUM_STATEFUL_DOMAINS=api.<DOMAIN>
FILESYSTEM_DISK=local
```

**Frontend** (`.env.production`):

```
NEXT_PUBLIC_API_BASE_URL=https://api.<DOMAIN>/api
```

### 8.5 Pull Images and Start

```bash
echo "$GHCR_TOKEN" | docker login ghcr.io -u <USERNAME> --password-stdin
docker compose pull
docker compose up -d
```

### 8.6 Verify Deployment

```bash
docker compose ps
curl -f http://localhost:8000/api/health
curl -f http://localhost:3000/
curl -I https://api.<DOMAIN>/health
curl -I https://<DOMAIN>/
```

Expected: `HTTP/2 200` on all endpoints, valid TLS certificate.

---

## M9 — Monitoring and Backups

### 9.1 Backup Script (`scripts/backup-db.sh`)

```bash
#!/usr/bin/env bash
set -euo pipefail

BACKUP_DIR="/backups"
DATE=$(date +%Y%m%d_%H%M%S)
DB_CONTAINER="portal-db"
DB_NAME="${DB_DATABASE}"
DB_USER="${DB_USERNAME}"
DB_PASSWORD="${DB_PASSWORD}"

mkdir -p "$BACKUP_DIR"

docker exec "$DB_CONTAINER" mysqldump \
    -u "$DB_USER" -p"$DB_PASSWORD" "$DB_NAME" \
    > "$BACKUP_DIR/db_$DATE.sql"

gzip "$BACKUP_DIR/db_$DATE.sql"

aws s3 cp "$BACKUP_DIR/db_$DATE.sql.gz" \
    "s3://<BACKUP_BUCKET>/db_$DATE.sql.gz"

find "$BACKUP_DIR" -name "db_*.sql.gz" -mtime +7 -delete
```

Add to crontab:
```
0 2 * * * /path/to/scripts/backup-db.sh >> /var/log/backup.log 2>&1
```

### 9.2 Restore Script (`scripts/restore-db.sh`)

```bash
#!/usr/bin/env bash
set -euo pipefail

BACKUP_FILE="$1"
DB_CONTAINER="portal-db"
DB_NAME="${DB_DATABASE}"
DB_USER="${DB_USERNAME}"
DB_PASSWORD="${DB_PASSWORD}"

if [ -z "$BACKUP_FILE" ]; then
    echo "Usage: $0 <backup_file.sql.gz>"
    exit 1
fi

gunzip -c "$BACKUP_FILE" | docker exec -i "$DB_CONTAINER" mysql \
    -u "$DB_USER" -p"$DB_PASSWORD" "$DB_NAME"

echo "Restore complete from $BACKUP_FILE"
```

### 9.3 Monthly Restore Verification

1. Copy latest backup to a staging container
2. Run restore script
3. Verify app connects and `/api/health` returns 200
4. Document result

### 9.4 Monitoring

| Layer | Tool | Command |
|-------|------|---------|
| Uptime | curl + cron | `curl -f https://api.<DOMAIN>/health` |
| Container resources | `docker stats` | `docker stats --no-stream` |
| Laravel logs | `docker logs` | `docker logs portal-backend --tail 100` |
| Caddy logs | `docker logs` | `docker logs portal-caddy --tail 100` |

Optional: Deploy Uptime Kuma on Lightsail for dashboard monitoring.

---

## M10 — Security Hardening

### 10.1 SSH Security

```bash
sudo sed -i 's/#PasswordAuthentication yes/PasswordAuthentication no/' /etc/ssh/sshd_config
sudo sed -i 's/#PermitRootLogin prohibit-password/PermitRootLogin no/' /etc/ssh/sshd_config
sudo systemctl restart sshd
```

### 10.2 Fail2Ban (optional)

```bash
sudo apt-get install -y fail2ban
sudo systemctl enable fail2ban
sudo systemctl start fail2ban
```

### 10.3 Application Security

- `APP_ENV=production`, `APP_DEBUG=false`
- `SESSION_SECURE_COOKIE=true` behind HTTPS
- `SANCTUM_STATEFUL_DOMAINS=api.<DOMAIN>`
- CORS restricted to production frontend domain
- Rate limiting on `/login`, `/register`

---

## Rollback Procedure

```bash
docker compose pull backend:<PREVIOUS_SHA>
docker compose up -d backend
php artisan migrate:rollback --step=1 --force
```

---

## Troubleshooting

| Issue | Check |
|-------|-------|
| Container won't start | `docker compose logs <service>` |
| Health check fails | `curl http://localhost:8000/api/health` |
| HTTPS cert not issued | `docker logs portal-caddy` |
| DB connection refused | `docker compose ps db` |
| Frontend can't reach API | Verify `NEXT_PUBLIC_API_BASE_URL` |