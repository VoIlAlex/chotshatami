# syntax=docker/dockerfile:1

# The result is the same on every platform, so it is built on the builder's own.
FROM --platform=$BUILDPLATFORM node:24.24-alpine AS builder
ENV COREPACK_ENABLE_DOWNLOAD_PROMPT=0 CI=1
WORKDIR /app
# package.json names the pnpm version, which corepack downloads.
COPY package.json pnpm-lock.yaml ./
RUN --mount=type=cache,id=pnpm,target=/pnpm/store \
    corepack enable && pnpm install --frozen-lockfile --store-dir=/pnpm/store
COPY index.html vite.config.mjs ./
COPY public ./public
COPY src ./src
# Written into the JavaScript by the build, see .env.example
ARG VITE_SITE_URL=https://urielt.by
RUN VITE_SITE_URL="$VITE_SITE_URL" pnpm build

FROM nginxinc/nginx-unprivileged:1.30-alpine-slim
# Fills NGINX_LOCAL_RESOLVERS for the configuration template
ENV NGINX_ENTRYPOINT_LOCAL_RESOLVERS=1
COPY docker/nginx.conf.template /etc/nginx/templates/default.conf.template
COPY --from=builder /app/build /usr/share/nginx/html
USER 101:101
EXPOSE 8080
# A fast stop: SIGQUIT, the default, waits until every open connection is done.
STOPSIGNAL SIGTERM
HEALTHCHECK --interval=30s --timeout=3s --start-period=10s --start-interval=1s \
    CMD ["wget", "-q", "-O", "/dev/null", "http://127.0.0.1:8080/healthz"]
