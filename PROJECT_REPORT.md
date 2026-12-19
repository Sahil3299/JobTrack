# JobTrack

## Personal Job Application Management System

**Software Developer Intern Technical Assessment**

---

# Abstract

JobTrack is a MERN-stack personal job application management platform. It provides authenticated users with private application records, status pipelines, interview schedules, follow-up dates, activity history, dashboard metrics, analytics, filtering, pagination, and CSV export.

The frontend is implemented with React, Vite, React Router, React Hook Form, Zod, Recharts, FullCalendar, and dnd-kit. The backend uses Node.js, Express, MongoDB, Mongoose, JWT cookies, bcrypt, express-validator, Helmet, CORS, and rate limiting. The implementation also includes ownership-scoped database queries and CSRF protection.

Automated verification currently covers backend health and application-list safety behavior, plus selected frontend loading, search, empty, error, and export-related behavior.

# 1. Introduction

Job searching involves multiple applications, recruiters, interview rounds, follow-up deadlines, and changing statuses. JobTrack provides one private workspace for these activities.

The project is not a public recruitment platform or job board. Every application, interview, and activity belongs to an authenticated user.

# 2. Problem statement

Candidates commonly distribute job-search records across spreadsheets, email, notes, and calendars. This can lead to missed follow-ups, unknown application states, duplicate applications, incomplete recruiter information, and weak reporting.

# 3. Existing system and limitations

No integrated system was supplied beyond the existing starter repository. Typical manual approaches are:

- Spreadsheets: limited workflow and reminder support.
- Notes: difficult to search and organize.
- Email: fragmented from application context.
- Separate calendars: not linked to application status or history.

# 4. Proposed system

JobTrack provides:

- Private application CRUD.
- Search and backend filtering.
- Kanban status management.
- Interview management.
- Real-data calendar events.
- Dashboard and analytics.
- Profile and preferences.
- Activity history.
- Safe CSV export.

# 5. Project objectives

1. Maintain an accurate private application pipeline.
2. Associate interviews with applications.
3. Persist status changes and important activity.
4. Use real database records for dashboard and analytics.
5. Prevent cross-user access.
6. Provide a responsive and accessible interface.
7. Apply practical security controls.
8. Produce maintainable documentation and tests.

# 6. Functional requirements

| ID | Requirement | Status |
| --- | --- | --- |
| FR-01 | Register and log in | Implemented |
| FR-02 | Log out and restore session | Implemented |
| FR-03 | Create, read, update, and delete applications | Implemented |
| FR-04 | Search, filter, sort, and paginate applications | Implemented |
| FR-05 | Export filtered applications to CSV | Implemented |
| FR-06 | Drag applications between status columns | Implemented |
| FR-07 | Schedule, edit, and delete interviews | Implemented |
| FR-08 | Filter interviews by status and date | Implemented |
| FR-09 | Show real interview and follow-up calendar events | Implemented |
| FR-10 | Show dashboard statistics and upcoming items | Implemented |
| FR-11 | Show analytics based on authenticated data | Implemented |
| FR-12 | Update profile and preferences | Implemented |
| FR-13 | Change password | Implemented |
| FR-14 | Display application activity history | Implemented |

# 7. Non-functional requirements

- Responsive layout.
- HTTP-only JWT session cookies.
- CSRF protection for authenticated writes.
- Centralized API validation and error handling.
- Backend ownership enforcement.
- Formula-safe CSV generation.
- Pagination for larger application lists.
- Database indexes for ownership and sorting fields.
- Loading, empty, error, success, and retry states.
- Production build support.

# 8. Technology selection

React and Vite provide a modular browser application with a fast development server. Express provides a lightweight API layer. MongoDB and Mongoose support document storage and schema validation. JWT cookies provide persistent browser sessions while bcrypt protects passwords. Recharts and FullCalendar provide charts and calendar views. dnd-kit supports accessible pointer/touch drag interactions.

# 9. System architecture

```text
Browser
  |
  | Axios + HTTP-only cookie
  v
Express Application
  |- Helmet / CORS / body limits / sanitization
  |- rate limiting
  |- authentication / CSRF
  |- express-validator
  |- route controllers
  v
Mongoose
  v
MongoDB Collections
```

## Data flow

```text
React page
  -> Service module
  -> Express route
  -> Auth and CSRF middleware
  -> Validation middleware
  -> Controller
  -> Mongoose model
  -> MongoDB
```

# 10. Database schema and relationships

## Users

- `name`
- `email`
- `passwordHash`
- `profileImage`
- `preferences.theme`
- `preferences.dateFormat`
- `preferences.timezone`
- timestamps

## Applications

The application collection stores company, role, location, employment type, work arrangement, source, dates, URLs, recruiter information, salary/currency, status, priority, notes, follow-up date, and timestamps.

## Interviews

The interview collection stores owner and application references, round, type, date, start/end time, mode, meeting link, venue, interviewer details, notes, status, and timestamps.

## Activities

The activity collection stores owner and optional application/interview references, event type, previous/new values, message, and creation timestamp.

Relationships:

```text
User 1 ─── * Applications
User 1 ─── * Interviews
Application 1 ─── * Interviews
Application 1 ─── * Activities
Interview 1 ─── * Activities
```

Every private application query includes `{ userId: req.user._id }`.

# 11. Module descriptions

## Authentication

Registration validates name, email, and password, hashes the password with bcrypt, creates the user, and issues the session cookies. Login verifies normalized email and password and issues a new session. Logout clears the session and is protected with CSRF.

## Application management

Applications support company, role, location, source, dates, URLs, recruiter, salary, status, priority, and notes. The API applies search, filter, sort, and pagination rules.

## Kanban

dnd-kit updates the card state first and sends the new status to the server. On failure, the original application state is restored and an error notice is displayed.

## Interviews

Interviews validate the associated application ownership, date, time, mode, meeting URL, and end-time relationship. Updating or deleting an interview creates an activity record.

## Dashboard

Dashboard values are generated from MongoDB:

- total applications
- status distribution
- recent applications
- upcoming scheduled/rescheduled interviews
- follow-ups in the next seven days
- recent activity

## Analytics

Implemented metrics include:

- applications by status
- applications by employment type
- applications by work arrangement
- applications by month
- interview-to-offer rate
- average time to status change
- offer and rejection status-change trends

The interview-to-offer formula is:

```text
Offer Received applications / Applications with at least one completed interview
```

The metric is not presented as meaningful if no completed interview exists.

# 12. UI/UX design decisions

- Neutral white, grey, and charcoal visual palette.
- Fixed desktop sidebar and responsive mobile navigation.
- Moderate cards and borders rather than excessive gradients or shadows.
- Consistent page headers and reusable loading/empty/error components.
- Real empty states with calls to action.
- Status, priority, and interview badges.
- Accessible form labels and keyboard-friendly controls.
- Retained status editor access alongside Kanban drag-and-drop.

# 13. Authentication workflow

```text
Register/Login
  -> validate request
  -> verify or create user
  -> issue JWT cookie
  -> issue CSRF cookie and in-memory frontend token
  -> return safe user object

Protected request
  -> verify JWT cookie or bearer header
  -> load user
  -> scope private queries to user ID

State-changing request
  -> verify CSRF token against jobtrack_csrf cookie
```

# 14. Security implementation

- Password hashes are not returned or selected normally.
- JWT secret is environment-configured.
- Cookies are HTTP-only.
- CORS has an explicit allowlist.
- Helmet headers are enabled.
- Request bodies are limited to 100 KB.
- Authentication endpoints use a dedicated rate limiter.
- General requests use a general rate limiter.
- MongoDB operator-shaped keys are stripped from request objects.
- Private resource queries contain ownership conditions.
- CSV formula prefixes are neutralized.
- Error responses hide internal implementation details in production.

# 15. Testing methodology

Backend tests use Jest and Supertest. Frontend tests use Vitest and React Testing Library.

Actual execution status:

| Area | Result |
| --- | --- |
| Backend suites | 2 passed |
| Backend tests | 20 passed |
| Frontend suites | 2 passed |
| Frontend tests | 6 passed |
| Frontend production build | Passed |

Database-backed integration tests are not yet implemented or verified.

# 16. Deployment process

1. Configure an Atlas or local MongoDB database.
2. Set backend environment variables.
3. Deploy the server and verify `/api/health`.
4. Configure `CLIENT_URL` with exact frontend origin.
5. Deploy the Vite client with `VITE_API_URL`.
6. Configure cross-site cookies only for separate HTTPS origins.

The repository includes Render and Vercel configuration templates. No live deployment is claimed.

# 17. Challenges and solutions

## FullCalendar blank-page issue

The React package used v7 while all plugins used v6. This was resolved by aligning `@fullcalendar/react` and plugins to v6.1.22.

## Route-level bundle size

Heavy pages are lazy-loaded through React `lazy` and `Suspense`.

## Cross-user access

Private controllers and queries use `req.user._id` and validate resource ownership instead of trusting request user IDs.

# 18. Limitations

- No email verification or password reset.
- No external notification provider.
- No avatar file storage.
- No live deployment.
- No isolated database-backed integration suite.
- No browser-based screenshot package was created.

# 19. Future scope

- Password reset and optional email verification.
- Browser and email notifications.
- Cloud avatar storage.
- Attachments for resume or job posting documents.
- Saved filters and custom dashboard preferences.
- Exported PDF reports.
- Full end-to-end automated tests.

# 20. Conclusion

JobTrack implements a private full-stack application for managing the complete job-search process. The implementation includes real database-backed CRUD, ownership security, interview and calendar workflows, a persistent pipeline, dashboard and analytics, profile settings, and CSV export. Verification has established passing backend and frontend automated suites and a successful frontend build. Database-backed integration, live deployment, and real-screenshot capture remain environment-dependent future verification steps.
