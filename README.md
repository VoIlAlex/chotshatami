# chotshatami

Admin panel of the real-estate catalogue urielt.by: a React application that signs in, lists, adds, edits and hides
the objects. It has no server of its own and calls the API of [urialt](https://github.com/VoIlAlex/urialt) under `/api`.

## Development

Needs Node.js 24 and [Task](https://taskfile.dev). Corepack installs the pnpm version from `package.json`.

```sh
task install   # also creates .env
task dev       # http://localhost:3000, forwards /api to urialt on http://127.0.0.1:5000
task test
task lint
task build     # into build/
```

`task --list` shows all commands, `.env.example` describes the settings.

## Docker

nginx serves the build and forwards `/api` to urialt, whose address is `API_UPSTREAM`.

```sh
task up        # http://127.0.0.1:8080
task down
```
