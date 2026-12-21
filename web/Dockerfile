FROM node:26-alpine AS build-stage
WORKDIR /app
COPY package.json pnpm-lock.yaml ./
RUN npm install -g corepack && \
    corepack enable && \
    corepack install
RUN pnpm install --frozen-lockfile
COPY ./ .
RUN pnpm run build

FROM nginx:1.31-alpine AS production-stage
RUN mkdir /app
COPY --from=build-stage /app/dist /app
COPY nginx.conf /etc/nginx/nginx.conf
