# JobTrack

JobTrack is a private job-application workspace for tracking opportunities, interview rounds, follow-ups, and progress. It is a MERN application built for the Frigga Cloud Labs internship assessment.

## What it includes

- HTTP-only JWT cookie authentication with CSRF protection for authenticated writes.
- Private, ownership-scoped applications with search, filters, pagination, history, CSV export, and safe formula escaping.
- Interview scheduling, a real-data calendar, dashboard, Kanban board, and analytics.
- Profile, password, theme, date-format, and timezone preferences.
- Helmet, restrictive CORS, rate limits, request-size limits, validation, NoSQL-operator stripping, and safe API errors.

## Stack

React 18 + Vite, React Router, React Hook Form/Zod, Recharts, FullCalendar, dnd-kit; Node.js, Express, MongoDB/Mongoose, JWT, bcrypt, express-validator.

## Quick start

1. Copy `server/.env.example` to `server/.env` and provide MongoDB Atlas (or local MongoDB) details plus a strong `JWT_SECRET`.
2. Copy `client/.env.example` to `client/.env` if the API is not at `http://localhost:5000/api`.
3. In separate terminals run:

```bash
cd server
npm install
npm run dev
```

```bash
cd client
npm install
npm run dev
```

Open the URL Vite reports (normally `http://localhost:5173`).

## Commands

```bash
cd server && npm test
cd client && npm run build
```

## API overview

All private endpoints require a valid session cookie. The principal endpoint groups are `/api/auth`, `/api/applications`, `/api/interviews`, `/api/dashboard`, `/api/analytics`, `/api/users`, and `/api/activity`. See [API documentation](docs/API_DOCUMENTATION.md) for endpoint details.

## Architecture and data

The Express API owns validation, authentication, authorization, data access, CSV generation, and calculation. The React client is a presentation layer that only sends fields for the current user; it never sends or trusts a user ID. See [architecture](docs/ARCHITECTURE.md) and [database schema](docs/DATABASE_SCHEMA.md).

## Deployment

Deploy the client as a Vite static site and the server as a Node service, then set the exact frontend origin in `CLIENT_URL`. If the sites are on separate HTTPS registrable domains, set `CROSS_SITE_COOKIES=true`; the frontend obtains a short-lived in-memory CSRF value from login/session restoration. Full instructions are in [deployment](docs/DEPLOYMENT.md).

## Screenshots

Capture screenshots after configuring a database and adding representative personal test data:

- Dashboard overview
- Applications filters and details
- Kanban pipeline
- Calendar and interview schedule

## Known limitations

- There is no email verification, password reset, avatar upload storage, or external reminder provider.
- The included automated tests cover API health, unauthenticated access, validation, and safe 404 behavior. Database-backed CRUD tests require a configured isolated MongoDB test database.
- Calendar events link to existing workflow pages; event creation is intentionally handled through the validated interview form.
