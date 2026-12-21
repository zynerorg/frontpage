FROM node:26-alpine AS build-stage
WORKDIR /app
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN npm install -g corepack && corepack enable && corepack install
RUN pnpm install --frozen-lockfile
COPY ./ .
RUN pnpm run build

FROM nginx:1.31-alpine AS production-stage
COPY --from=build-stage /app/.output/public /app
COPY --from=build-stage /app/.output/security-headers.conf /etc/nginx/security-headers.conf
COPY nginx.conf /etc/nginx/nginx.conf
LABEL org.opencontainers.image.source="https://github.com/zynerorg/frontpage" \
  org.opencontainers.image.url="https://zyner.org" \
  org.opencontainers.image.licenses="GPL-3.0-only" \
  org.opencontainers.image.vendor="Zyner"
EXPOSE 80
