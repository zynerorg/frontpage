FROM node:26-alpine AS build-stage
WORKDIR /app
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN npm install -g corepack && corepack enable && corepack install
RUN pnpm install --frozen-lockfile
COPY ./ .
RUN pnpm run build

FROM node:26-alpine AS production-stage
WORKDIR /app
COPY --from=build-stage /app/.output .output
ENV HOST=0.0.0.0
ENV PORT=80
ENV NITRO_HOST=0.0.0.0
ENV NITRO_PORT=80
LABEL org.opencontainers.image.source="https://github.com/zynerorg/frontpage" \
  org.opencontainers.image.url="https://zyner.org" \
  org.opencontainers.image.licenses="GPL-3.0-only" \
  org.opencontainers.image.vendor="Zyner"
EXPOSE 80
CMD ["node", ".output/server/index.mjs"]
