# chotshatami

Admin panel of the real-estate catalogue urielt.by: sign in, list, add, edit, hide and delete objects. React 19,
Redux, React Router 8, Vite, plain JavaScript. The texts of the interface are Russian. There is no server here: every
request goes to `/api` on the same host, which is the repository `VoIlAlex/urialt` (Flask).

## Layout

- `src/App.jsx`: the routes. Before signing in there are only the login and the password page.
- `src/pages/`: one folder per page. `add-object-page` is the form for a new and for an existing object, it holds the
  state of all sections.
- `src/components/`: `add-object-components` and `rent` are the sections of that form, one specification component per
  category; `all-objet-components` is the table
- `src/redux/objects/objectsActions.js`, `src/redux/user/userActions.js`: nearly all calls of the API. The rest is in
  `ProductImage.jsx` (upload and delete images).
- `src/utils/states.js`: the empty values of each section. A field that is missing there is not filled in from an object.
- `src/utils/accodanceCategory.js`: the numbers of the categories (6, 7, 8, 10, 11, 12, 14, 15). The API stores them as
  `parent`.
- `src/config.js`: the only place that reads the environment
- `docker/nginx.conf.template`: serves the build, forwards `/api`

## Commands

`task --list` shows all. First `task install`, it also creates `.env`.

- `task dev`: http://localhost:3000. Start urialt for the data (its `task dev` listens on port 5000).
- `task test`, `task lint`, `task fmt`, `task build`
- `task up`, `task logs`, `task down`: the nginx image, on http://127.0.0.1:8080

The only test opens the login page. Check other changes in the browser. `task lint` has warnings that are known, but no
errors.

## Settings

`.env.example` lists them all.

- `VITE_SITE_URL` is fixed when the site is built and everybody can read it. In Docker it is a build argument: change it
  in `.env` and build again. A new one goes into `src/config.js`, `.env.example`, `Dockerfile` and `compose.yaml`.
- `API_UPSTREAM` is read by nginx when the container starts, `DEV_API_UPSTREAM` by the development server.

## Traps

- `location.state` of `/add_object` decides what the form does: `{update: true}` turns the save buttons on,
  `{mainCategory, additionalCategory}` preselects the category of a new object.
- `/categories` clears the loaded object while it renders. Links to a new object go through this page.
- Keep the build in `build/` with its files under `/static`: urialt serves a copy from its own `static/` folder, and
  `/assets` is where it keeps uploaded images.
- Icons are imported as `{ReactComponent as Name}`, `vite-plugin-svgr` is configured for it.
- `index.html` needs `#drop-hook` and `#global-hook`, the overlays are rendered there.
- Do not add `"type": "module"` to `package.json`: the default import of `react-paginate` breaks in the build.

## Deployment

`compose.yaml` starts one container on 127.0.0.1; TLS and the public address belong to the proxy in front. It needs a
running urialt, whose address is `API_UPSTREAM`. The site starts without it and answers 502 under `/api` until it is up.
