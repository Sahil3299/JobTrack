# JobTrack

**Personal Job Application Management System**

JobTrack is a full-stack MERN application for managing job applications, interview schedules, follow-ups, application status, and job-search analytics in one private workspace.

Built for the Frigga Cloud Labs Software Developer Intern technical assessment.

## Problem statement

Candidates applying to multiple roles often use spreadsheets, emails, notes, and separate calendars. This makes it difficult to remember application status, recruiter details, interview dates, follow-ups, offers, and rejections.

JobTrack centralizes these records in an authenticated private workspace.

## Objectives

- Maintain a private record of every job application.
- Support a complete application lifecycle from Applied to Offer Received or Rejected.
- Schedule and track interviews associated with applications.
- Provide real dashboard and analytics information.
- Support calendar, Kanban, CSV export, and activity history.
- Apply authentication, authorization, validation, CSRF, and data-isolation controls.

## Key features

- User registration, login, logout, and persistent authenticated sessions.
- Application create, edit, view, delete, search, filtering, sorting, pagination, and CSV export.
- Eight-column Kanban workflow with drag-and-drop status updates and an editor alternative.
- Interview scheduling, editing, deletion, status filtering, and date filtering.
- Monthly, weekly, and daily calendar views using real interview and follow-up data.
- Dashboard statistics, recent applications, upcoming interviews, follow-ups, and activity.
- Analytics for application totals, status, employment type, work arrangement, conversion, timing, and offer/rejection trends.
- Profile management, password change, and persisted theme/date/timezone preferences.
- Application and interview activity history.
- Responsive desktop, tablet, and mobile layouts.
- Loading, empty, retry, success, and validation states.

## Technology stack

| Area | Technology |
| --- | --- |
| Frontend | React 18, Vite, React Router, React Hook Form, Zod, Axios |
| UI | Tailwind-style custom CSS, Lucide React |
| Analytics and calendar | Recharts, FullCalendar |
| Kanban | dnd-kit |
| Backend | Node.js, Express |
| Database | MongoDB, Mongoose |
| Authentication | JWT in HTTP-only cookies, bcryptjs, CSRF token |
| Security | Helmet, CORS, express-rate-limit, express-validator, request-size limits |
| Testing | Jest, Supertest, Vitest, React Testing Library |

## Architecture

```text
React/Vite Client
  -> Axios service
  -> Express routes
  -> authentication / CSRF / validation middleware
  -> controllers
  -> Mongoose models
  -> MongoDB
```

See [Architecture](docs/ARCHITECTURE.md), [API documentation](docs/API_DOCUMENTATION.md), and [database schema](docs/DATABASE_SCHEMA.md).

## Folder structure

```text
JobTrack/
  client/
    src/
      components/
      context/
      hooks/
      pages/
      routes/
      services/
      styles/
      utils/
  server/
    config/
    controllers/
    middleware/
    models/
    routes/
    tests/
    utils/
    validators/
  docs/
  PROJECT_REPORT.md
```

## Installation

Prerequisites:

- Node.js 18 or newer
- npm
- MongoDB local instance or MongoDB Atlas

```bash
git clone <repository-url>
cd JobTrack

cd server
npm install
cp .env.example .env

cd ../client
npm install
cp .env.example .env
```

## Environment variables

Server:

| Variable | Purpose |
| --- | --- |
| `NODE_ENV` | `development`, `test`, or `production` |
| `PORT` | Express listening port |
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret used to sign JWT session tokens |
| `JWT_EXPIRES_IN` | Token lifetime, for example `7d` |
| `CLIENT_URL` | Comma-separated allowed frontend origins |
| `CROSS_SITE_COOKIES` | Set `true` for cross-site HTTPS frontend/API cookies |

Client:

| Variable | Purpose |
| --- | --- |
| `VITE_API_URL` | Backend origin or API base URL, for example `https://your-api.onrender.com` or `http://localhost:5000/api`; the client appends `/api` when needed |

Never place MongoDB credentials or `JWT_SECRET` in the client environment.

## Startup

Backend:

```bash
cd server
npm run dev
```

Frontend:

```bash
cd client
npm run dev
```

Default URLs:

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:5000`
- Health endpoint: `http://localhost:5000/api/health`

## API overview

| Group | Base path |
| --- | --- |
| Authentication | `/api/auth` |
| Applications | `/api/applications` |
| Interviews | `/api/interviews` |
| Dashboard | `/api/dashboard` |
| Analytics | `/api/analytics` |
| Users/preferences | `/api/users` |
| Activity | `/api/activity` |

Private endpoints require the authenticated HTTP-only cookie. Authenticated `POST`, `PUT`, and `DELETE` requests require `X-CSRF-Token`. Full request and response documentation is in [API documentation](docs/API_DOCUMENTATION.md).

## Database overview

- `users`
- `applications`
- `interviews`
- `activities`

Private resource queries include the authenticated `userId`. Application deletion removes associated interviews and application activity records.

## Authentication and security

- bcrypt password hashes
- JWT sessions in HTTP-only cookies
- CSRF token validation for state-changing requests
- Unique normalized email addresses
- Authentication rate limiting
- Helmet security headers
- Configured CORS origins
- MongoDB operator-shaped request-key stripping
- Express-validator and Mongoose validation
- Ownership checks on private resources
- Formula-injection protection in CSV export

## Testing

Backend:

```bash
cd server
npm test
```

Frontend:

```bash
cd client
npm test
```

Production frontend build:

```bash
cd client
npm run build
```

Actual executed results:

- Backend: 20 tests passed across 2 suites.
- Frontend: 6 tests passed across 2 suites.
- Frontend production build completed successfully.

Database-backed integration tests require an isolated MongoDB instance and credentials.

## Deployment

The repository includes:

- [Vercel SPA configuration](client/vercel.json)
- [Render API configuration](render.yaml)

Use [Deployment documentation](docs/DEPLOYMENT.md) for environment and cookie configuration.

No live deployment was claimed or verified in this repository.

## Known limitations

- No email verification, password reset, or two-factor authentication.
- No avatar file upload storage.
- No external notification or reminder provider.
- Database-backed integration testing is environment-dependent.
- Timezone/date-format preferences are stored but may require broader UI application.
- No screenshots are included in this documentation package.

## Future improvements

- Database-backed integration and end-to-end test suites.
- Web or email reminder provider integration.
- Password reset and optional email verification.
- Avatar upload with object storage.
- Global timezone-aware date formatting.
- Application attachments and richer document management.
- Saved filter presets and advanced reporting exports.

