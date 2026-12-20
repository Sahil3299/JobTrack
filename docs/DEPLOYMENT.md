# Deployment

This document describes the configuration for an environment deployment. It does not claim that a live deployment was performed.

## Backend on Render

Use the included `render.yaml` as a starting template.

Required environment variables:

| Variable | Example |
| --- | --- |
| `NODE_ENV` | `production` |
| `MONGO_URI` | MongoDB Atlas connection string |
| `JWT_SECRET` | Random secret of at least 32 characters |
| `JWT_EXPIRES_IN` | `7d` |
| `CLIENT_URL` | `https://jobtrack.example.com` |
| `CROSS_SITE_COOKIES` | `false` or `true` |

Build command:

```bash
npm install
```

Start command:

```bash
npm start
```

Health endpoint:

```text
GET /api/health
```

## Frontend on Vercel

The `client/vercel.json` SPA rewrite serves `index.html` for React routes.

Set during build:

```text
VITE_API_URL=https://api.example.com/api
```

Build commands:

```bash
cd client
npm install
npm run build
```

Deploy the `client/dist` output or configure the repository's `client` directory.

## MongoDB Atlas

1. Create a database.
2. Create a least-privilege database user.
3. Restrict network access to expected deployment hosts.
4. Store the connection string only in server environment configuration.

## CORS

Set `CLIENT_URL` to the exact deployed frontend origin, such as
`https://jobtrack-frontend-gules.vercel.app` (no trailing slash). Multiple origins
may be comma-separated.

Do not use unrestricted `*` CORS with credentials.

## Cookies

Same origin or same-site configuration:

```text
CROSS_SITE_COOKIES=false
```

Cross-site HTTPS frontend/API:

```text
CROSS_SITE_COOKIES=true
```

The Render blueprint enables this setting. It uses `SameSite=None; Secure` for
authentication and CSRF cookies, which allows the browser to send the session
cookie from a Vercel frontend to a Render API. After changing these settings,
redeploy or restart the API, clear the site's cookies, and sign in again.

## Production verification checklist

- `/api/health` returns 200.
- Register and login work.
- `/api/auth/me` restores the session.
- Protected pages do not accept other-user IDs.
- Logout clears cookies.
- No secrets appear in browser bundles.
- Frontend routes refresh without 404.
- CSV export downloads in the authenticated user's browser.

