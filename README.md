# frontpage

The public site and the membership API.

## web

```bash
cd web
pnpm install
pnpm dev
```

The dev server listens on port 3000. `pnpm build` writes the static site to `web/.output/public`.

## api

```bash
cd api
cp .env.example .env
pnpm install
pnpm build
pnpm start
```
