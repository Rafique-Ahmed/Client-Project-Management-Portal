#!/usr/bin/env bash
set -euo pipefail

# Ensure .env exists (copy from example if missing)
if [ ! -f .env ]; then
    cp .env.example .env
fi

# Generate APP_KEY if missing
if ! grep -q '^APP_KEY=' .env || [ -z "$(grep '^APP_KEY=' .env | cut -d= -f2)" ]; then
    php artisan key:generate --force --no-interaction
fi

# Run migrations (production-safe)
php artisan migrate --force --no-interaction

# Cache config and routes for performance
php artisan config:cache --no-interaction 2>/dev/null || true
php artisan route:cache --no-interaction 2>/dev/null || true

# Start Laravel development server (reverse-proxied by Caddy)
exec php artisan serve --host=0.0.0.0 --port=8000