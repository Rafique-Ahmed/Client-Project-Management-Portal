# Backup and Restore — Client & Project Management Portal

## Backup Schedule

| Item | Method | Schedule | Retention |
|------|--------|----------|-----------|
| MySQL database | `mysqldump` via `scripts/backup-db.sh` | Daily 2 AM | 7 days local, 30 days off-site (S3) |
| `storage/` volume | tar + S3 upload | Daily 2 AM | 7 days |
| Caddy certs/config | Docker volume backup | Weekly | 30 days |
| Lightsail instance | Lightsail automatic snapshots | Daily/weekly | Configurable in console |

## Backup Script

See `scripts/backup-db.sh` in `docs/DEPLOYMENT.md` section 9.1.

## Restore Script

See `scripts/restore-db.sh` in `docs/DEPLOYMENT.md` section 9.2.

## Monthly Restore Verification

1. Download latest backup from S3
2. Spin up a temporary MySQL container
3. Run `scripts/restore-db.sh`
4. Verify `/api/health` returns 200
5. Destroy temporary container
6. Log result in this document

## Off-Site Storage

- AWS S3 bucket (versioning enabled, lifecycle policy to expire after 30 days)
- Alternative: Lightsail object storage or any S3-compatible endpoint

## Disaster Recovery

If Lightsail instance is lost:
1. Provision new Lightsail instance (Ubuntu LTS)
2. Install Docker + Docker Compose
3. Clone repository
4. Restore database from latest S3 backup
5. Run `docker compose up -d`
6. Verify HTTPS and health endpoints