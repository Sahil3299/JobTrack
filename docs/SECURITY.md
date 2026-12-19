# Security

## Authentication

Passwords are hashed using bcrypt with a cost factor of 12. The password hash is excluded from normal user queries and is never returned to the frontend.

JWT sessions are issued after registration or login and stored in an HTTP-only cookie named `jobtrack_token`.

The browser receives a separate CSRF value and stores it in memory. CSRF-protected state-changing requests send `X-CSRF-Token`.

## Authorization

Controllers derive the authenticated user from `req.user`, assigned after JWT verification.

Private application and interview queries include `{ userId: req.user._id }`. A frontend-supplied user ID is not accepted or trusted.

Application details verify both application ID and authenticated owner before returning interviews.

## CSRF

For cookie-authenticated `POST`, `PUT`, `PATCH`, and `DELETE` requests, the server compares `X-CSRF-Token` with the `jobtrack_csrf` cookie.

Bearer-token API clients are not subject to the cookie-based CSRF block because the CSRF middleware only applies when `jobtrack_token` is present.

## CORS

CORS origins are derived from `CLIENT_URL`. Credentials are enabled. Unlisted origins are rejected.

## Security headers

Helmet is enabled. The server disables the `X-Powered-By` header.

## Request validation

express-validator validates route parameters, request bodies, and query values. Mongoose schemas provide final model validation. Invalid IDs, enum values, URLs, dates, times, and field lengths are rejected.

## MongoDB injection protection

The sanitize middleware recursively removes request keys that begin with `$` or contain dots before request bodies reach controllers.

## Rate limiting

Authentication endpoints use a dedicated authentication limiter. All API traffic uses a general limiter.

## CSV export

CSV values are quoted. Embedded quotes are doubled. Formula-like prefixes beginning with `=`, `+`, `-`, `@`, tab, or carriage return are prefixed with an apostrophe.

## Error handling

The centralized error middleware returns status, safe message, and optional validation details. Production responses do not expose stack traces or internal database errors.

## Secrets

MongoDB credentials and JWT secrets belong in server environment variables. No real secret is included in environment templates or source control.

## Known security scope

Not implemented:

- Email verification
- Password reset
- Two-factor authentication
- External identity provider
- Security audit by a third party
