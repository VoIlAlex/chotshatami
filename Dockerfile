# syntax=docker/dockerfile:1

FROM node:24.24-alpine AS builder
ENV COREPACK_ENABLE_DOWNLOAD_PROMPT=0 CI=1
WORKDIR /app
COPY . .
# package.json names the pnpm version, which corepack downloads.
RUN corepack enable && pnpm install --frozen-lockfile
# Written into the JavaScript by the build, see .env.example
ARG VITE_SITE_URL=https://urielt.by
RUN VITE_SITE_URL="$VITE_SITE_URL" pnpm build

FROM nginxinc/nginx-unprivileged:1.30-alpine
# Fills NGINX_LOCAL_RESOLVERS for the configuration template
ENV NGINX_ENTRYPOINT_LOCAL_RESOLVERS=1
COPY docker/nginx.conf.template /etc/nginx/templates/default.conf.template
COPY --from=builder /app/build /usr/share/nginx/html
USER 101:101
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=3s --start-period=10s --start-interval=1s \
    CMD ["wget", "-q", "-O", "/dev/null", "http://127.0.0.1:8080/healthz"]
