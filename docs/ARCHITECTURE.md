# Architecture

## Client

React uses route-level workspace pages, an `AuthContext` for session restoration, a `ThemeContext`, focused services for HTTP access, and reusable forms, dialogs, status badges, loading, empty, and error states. Authentication is never stored in localStorage. The browser carries an HTTP-only session cookie and holds the CSRF value only in memory after login or `/auth/me`.

## API

Express routes delegate to controllers. Middleware layers apply Helmet, CORS, JSON-size limits, sanitization, rate limits, authentication, CSRF checks, validation, 404 handling, and safe errors. Controllers use `req.user` for all private resource queries; a client-supplied user ID is ignored.

## Data flow

`React page → service → Express route → auth/validation → controller → Mongoose → MongoDB`

Application deletion cascades to its interviews and application-scoped activities. A user-level deletion activity is retained.
