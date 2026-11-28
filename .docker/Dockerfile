FROM node:24.22.1-alpine3.24
RUN corepack enable yarn
# Pre-create node_modules owned by the container user (1000:1000, set in
# compose.yaml): a fresh anonymous volume at /app/node_modules inherits this
# ownership, otherwise Yarn install fails with EACCES.
WORKDIR /app
RUN mkdir -p /app/node_modules && chown 1000:1000 /app/node_modules
