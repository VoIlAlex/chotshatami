# chotshatami

Admin panel of the real-estate catalogue urielt.by: a React application that signs in, lists, adds, edits and hides
the objects. It has no server of its own and calls the API of [urialt](https://github.com/VoIlAlex/urialt) under `/api`.

## Development

Needs Node.js 24. The pnpm version is in `package.json`, Corepack installs it: `corepack enable`.

```sh
pnpm install
pnpm dev      # http://localhost:3000, forwards /api to urialt on http://127.0.0.1:5000
pnpm test
pnpm lint
pnpm build    # into build/
```

Settings are optional, `.env.example` describes them.

## Docker

nginx serves the build and forwards `/api` to urialt, whose address is `API_UPSTREAM`.

```sh
cp .env.example .env
docker compose up -d --build --wait   # http://127.0.0.1:8080
```
