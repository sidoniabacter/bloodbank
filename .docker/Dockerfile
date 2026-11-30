FROM node:24.22.1-alpine3.24
RUN corepack enable yarn
# System chromium for the Playwright tests: the Chromium that Playwright
# downloads targets glibc and does not run on Alpine (musl). Baked into the
# image because the container's writable layer is wiped on every
# docker compose down.
RUN apk add --no-cache chromium
# Pre-create node_modules owned by the container user (1000:1000, set in
# compose.yaml): a fresh anonymous volume at /app/node_modules inherits this
# ownership, otherwise Yarn install fails with EACCES.
WORKDIR /app
RUN mkdir -p /app/node_modules && chown 1000:1000 /app/node_modules
