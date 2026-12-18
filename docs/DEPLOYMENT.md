# Deployment

1. Create a MongoDB Atlas database/user with a least-privilege connection string.
2. Deploy `server/` to a Node host such as Render. Configure `NODE_ENV=production`, `MONGO_URI`, a random 32+ character `JWT_SECRET`, `CLIENT_URL`, and `PORT` supplied by the host.
3. Deploy `client/` as a Vite static site (Vercel-compatible). Set `VITE_API_URL=https://your-api.example.com/api` during its build.
4. Set `CLIENT_URL` to the exact deployed frontend origin; do not use `*` with credentials.
5. When frontend and API are different sites, use HTTPS and set `CROSS_SITE_COOKIES=true`. The server will use `SameSite=None; Secure` cookies and the client uses the CSRF value returned from session restoration.
6. Visit `/api/health`, register a non-production test user, and exercise a private write after deployment.

Never expose `MONGO_URI` or `JWT_SECRET` in frontend variables.
