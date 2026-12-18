# API documentation

Responses use `{ success, data?, message?, errors? }`. Validation errors use 400, missing authentication 401, CSRF failures 403, missing records 404, conflicts 409, and rate-limit failures 429.

| Group | Endpoints |
| --- | --- |
| Auth | `POST /auth/register`, `POST /auth/login`, `POST /auth/logout`, `GET /auth/me` |
| Applications | `GET, POST /applications`, `GET, PUT, DELETE /applications/:id`, `GET /applications/:id/activity`, `GET /applications/export` |
| Interviews | `GET, POST /interviews`, `GET, PUT, DELETE /interviews/:id` |
| Dashboard | `GET /dashboard/stats`, `/recent`, `/upcoming` |
| Analytics | `GET /analytics/overview`, `/applications`, `/conversion` |
| User | `GET /users/profile`, `PUT /users/profile`, `/password`, `/preferences` |
| Activity | `GET /activity` |

List filters: applications accept `search`, `status`, `priority`, `employmentType`, `workArrangement`, `from`, `to`, `sort`, `page`, and `limit`; interviews accept `status`, `from`, and `to`.

For authenticated `POST`, `PUT`, and `DELETE` requests, clients must include `X-CSRF-Token` matching the CSRF value supplied by login or `/auth/me`.
