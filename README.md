# eshop.frontend-vue3

The eShop demo frontend built with Vue 3 and Vite.
It talks to [eshop.backend-nodejs](https://github.com/ianSuCode/eshop.backend-nodejs) (or the .NET version, [eshop.backend-netcore](https://github.com/ianSuCode/eshop.backend-netcore)).
The same app written in React is [eshop.frontend-react](https://github.com/ianSuCode/eshop.frontend-react).

![](https://iansucode.github.io/assets/eshop/eshop-vue.png)

## Features

- **Sign-up with approval**: new members wait for an admin to activate them.
- **Bearer authentication**: the token is kept in `localStorage`; an expired token logs you out.
- **Shopping cart**: add items, change counts, tick items and see the total, then check out.
- **Batch ordering**: order several ticked items at once.
- **Account page**: your profile and your orders.
- **Admin dashboard** (users with the `Admin` role only, also checked by the router): activate or delete users, change order state, delete orders.

Built with Vue Router and Pinia stores for auth, cart and alerts.

## Run it

The easiest way is the Docker Compose file in [eshop.backend-nodejs](https://github.com/ianSuCode/eshop.backend-nodejs#quick-start-everything-in-docker), which starts the database, the API and this app together at http://localhost:5174.

To run only this app (Node.js 20.19+), with the API already running on port 8000:

```bash
npm install
cp .env.example .env   # VITE_API_URL=http://localhost:8000
npm run dev
```

Sign in as **iansucode@mail.com** / **0000** (admin, from the backend's seed data).

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server on http://localhost:5173 |
| `npm run build` | Production build in `dist/` |
| `npm run preview` | Serve the build |

The `Dockerfile` builds the app and serves it with nginx; pass the API address as a build argument: `docker build --build-arg VITE_API_URL=http://localhost:8000 .`

## Project structure

```
src/
  App.vue        Layout and navigation
  router/        Routes and the sign-in / admin guard
  stores/        Pinia stores (auth, cart, product, alert)
  helpers/       fetch wrapper that adds the bearer token
  views/         Pages (product list, cart, account, admin, ...)
```
