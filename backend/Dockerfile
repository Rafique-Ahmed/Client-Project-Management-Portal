# ============================================================================
# Backend Dockerfile — Laravel 13 API (multi-stage, non-root)
# ============================================================================

# Stage 1: Composer dependencies
FROM composer:2 AS vendor

WORKDIR /app

# Install only production dependencies for smaller image
COPY composer.json composer.lock ./
RUN composer install --optimize-autoloader --no-dev --no-interaction --no-plugins --no-scripts

# Stage 2: Runtime
FROM php:8.3-fpm-alpine

WORKDIR /var/www/html

# Install PHP extensions needed by Laravel
RUN apk add --no-cache \
        bash \
        icu-dev \
        libzip-dev \
        oniguruma-dev \
        postgresql-dev \
        sqlite-dev \
        zlib-dev \
        libxml2-dev \
        curl-dev \
    && docker-php-ext-install \
        intl \
        pdo \
        pdo_mysql \
        pdo_sqlite \
        zip \
        mbstring \
        xml \
        dom \
        bcmath \
        curl \
    && docker-php-ext-enable pdo_mysql

# Copy Composer vendor from builder
COPY --from=vendor /app/vendor ./vendor

# Copy application source
COPY . .

# Ensure storage and bootstrap/cache are writable
RUN chown -R www-data:www-data /var/www/html/storage /var/www/html/bootstrap/cache \
    && chmod -R 775 /var/www/html/storage /var/www/html/bootstrap/cache \
    && chmod +x /var/www/html/docker-entrypoint.sh

# Switch to non-root user
USER www-data

# Expose Laravel dev server port (internal only, reverse-proxied by Caddy)
EXPOSE 8000

# Health check for standalone container
HEALTHCHECK --interval=30s --timeout=10s --retries=3 \
    CMD wget --no-verbose --tries=1 --spider http://localhost:8000/api/health || exit 1

# Entrypoint runs migrations then starts the server
ENTRYPOINT ["bash", "docker-entrypoint.sh"]