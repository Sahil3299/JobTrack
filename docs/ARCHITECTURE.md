# Architecture

## System context

JobTrack is a browser SPA and a REST API backed by MongoDB. It is not a public job board and does not share users' private records.

```text
[ React SPA ]
     |
     | HTTPS / HTTP cookie / JSON
     v
[ Express API ]
  - Helmet
  - CORS
  - sanitization
  - rate limiting
  - auth / CSRF
  - validation
  - controllers
     |
     v
[ Mongoose ]
     |
     v
[ MongoDB ]
```

## Frontend structure

- `pages/`: route-level dashboard and feature screens.
- `components/`: reusable layout, forms, dialogs, loading, empty, and status components.
- `services/`: Axios and endpoint wrappers.
- `context/`: authentication and theme state.
- `routes/`: public and protected route guards.
- `hooks/`: auth and debouncing helpers.
- `utils/`: constants and date helpers.

Major routes are lazy-loaded with React `lazy` and `Suspense`.

## Backend structure

- `routes/`: HTTP route declarations.
- `controllers/`: request handling and response formation.
- `validators/`: express-validator rules.
- `middleware/`: auth, CSRF, validation, sanitization, rate limiting, and errors.
- `models/`: Mongoose schemas.
- `utils/`: activity, CSV, cookies, API errors, and async handling.

## Request flow

```text
React service
  -> Axios
  -> Express route
  -> auth / CSRF middleware
  -> express-validator
  -> controller
  -> Mongoose
  -> MongoDB
  -> JSON response
```

## Ownership model

The user identity is obtained from the verified JWT in `requireAuth`. Resource controllers use `req.user._id`. The frontend does not send or determine a user ID.

Examples:

```javascript
Application.findOne({ _id: req.params.id, userId: req.user._id })
Interview.find({ applicationId: application._id, userId: req.user._id })
Activity.find({ userId: req.user._id })
```

## Data relationships

```text
User
  1:* Application
  1:* Interview
Application
  1:* Interview
  1:* Activity
Interview
  1:* Activity
```

Application deletion removes associated interviews and application activity records.
