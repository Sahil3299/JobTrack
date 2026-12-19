# JobTrack API Documentation

Base URL in development: `http://localhost:5000/api`

All success responses use:

```json
{
  "success": true,
  "data": {},
  "message": "Optional"
}
```

Errors use an appropriate status and:

```json
{
  "success": false,
  "message": "Human-readable error",
  "errors": []
}
```

## Authentication

Private endpoints require `jobtrack_token`, an HTTP-only JWT cookie. A separate `jobtrack_csrf` cookie contains the CSRF value.

Authenticated `POST`, `PUT`, and `DELETE` requests must send:

```http
X-CSRF-Token: <csrf-token>
```

## POST /api/auth/register

Authentication: No.

Request:

```json
{
  "name": "Demo User",
  "email": "demo@example.com",
  "password": "StrongPassword123"
}
```

Success: `201`

```json
{
  "success": true,
  "data": {
    "user": {
      "id": "mongodb-object-id",
      "name": "Demo User",
      "email": "demo@example.com",
      "profileImage": "",
      "preferences": {},
      "createdAt": "ISO date",
      "updatedAt": "ISO date"
    },
    "csrfToken": "hex-token"
  }
}
```

Errors: `400` validation, `409` duplicate email, `429` rate limit.

## POST /api/auth/login

Authentication: No.

```json
{
  "email": "demo@example.com",
  "password": "StrongPassword123"
}
```

Success: `200` with safe user and CSRF token.

Errors: `400` validation, `401` invalid credentials, `429` rate limit.

## POST /api/auth/logout

Authentication: Yes. CSRF: Yes.

Request body: none.

Success: `200`

```json
{
  "success": true,
  "message": "You have been logged out"
}
```

Errors: `401` missing/expired session, `403` invalid CSRF.

## GET /api/auth/me

Authentication: Yes.

Success: `200` with safe user and CSRF token.

Errors: `401`.

## Applications

All application endpoints require authentication and scope records to `req.user._id`.

## POST /api/applications

CSRF: Yes.

Request body:

```json
{
  "company": "Northstar Labs",
  "jobTitle": "Frontend Developer",
  "location": "Bengaluru, India",
  "employmentType": "Full-time",
  "workArrangement": "Hybrid",
  "source": "Professional network",
  "applicationDate": "2026-12-12",
  "jobUrl": "https://example.com/jobs/frontend",
  "companyWebsite": "https://example.com",
  "recruiterName": "Sample Recruiter",
  "recruiterEmail": "recruiter@example.com",
  "recruiterPhone": "",
  "salaryRange": "10-14 LPA",
  "currency": "INR",
  "status": "Applied",
  "priority": "High",
  "notes": "Initial application submitted.",
  "followUpDate": "2026-12-22"
}
```

Required: `company`, `jobTitle`, `employmentType`, `workArrangement`, and `applicationDate`.

Success: `201` with `data.application`.

Errors: `400` validation, `401`, `403` CSRF.

## GET /api/applications

Authentication: Yes.

Query parameters:

| Parameter | Values |
| --- | --- |
| `search` | Company, job title, or location text |
| `status` | Applied, Under Review, Shortlisted, Interview Scheduled, Interview Completed, Offer Received, Rejected, Withdrawn |
| `employmentType` | Full-time, Internship, Part-time, Contract, Freelance |
| `workArrangement` | Remote, Hybrid, On-site |
| `priority` | Low, Medium, High |
| `from` | ISO date |
| `to` | ISO date |
| `sort` | newest, oldest, company, status |
| `page` | Positive integer |
| `limit` | 1–100 |

Success:

```json
{
  "success": true,
  "data": {
    "applications": [],
    "pagination": {
      "page": 1,
      "limit": 20,
      "total": 0,
      "pages": 1
    }
  }
}
```

Errors: `400` invalid query, `401`.

## GET /api/applications/:id

Authentication: Yes.

Success: `200` with `data.application` and associated authenticated-user `data.interviews`.

Errors: `400` invalid ID, `401`, `404` missing or unauthorized record.

## PUT /api/applications/:id

Authentication: Yes. CSRF: Yes.

Request body: one or more valid application fields.

Success: `200` with updated `data.application`.

Status changes create a status activity. Other updates create an application-updated activity.

Errors: `400`, `401`, `403`, `404`.

## DELETE /api/applications/:id

Authentication: Yes. CSRF: Yes.

Success: `200`.

The delete operation removes the application, associated interviews for that application, and application-scoped activity records.

Errors: `400`, `401`, `403`, `404`.

## GET /api/applications/export

Authentication: Yes.

Accepts the same `search`, `status`, `employmentType`, `workArrangement`, `priority`, `from`, `to`, and `sort` query parameters as list.

Success: `200` CSV attachment.

The CSV protects formula-like values with a leading apostrophe and escapes commas, quotes, and line breaks.

Errors: `400`, `401`.

## GET /api/applications/:id/activity

Authentication: Yes.

Success: `200` with authenticated application activity records.

Errors: `400`, `401`, `404`.

## Interviews

All interview endpoints require authentication and ownership scoping.

## POST /api/interviews

CSRF: Yes.

```json
{
  "applicationId": "mongodb-object-id",
  "interviewRound": "Technical",
  "interviewType": "Role discussion",
  "interviewDate": "2026-12-21",
  "startTime": "10:00",
  "endTime": "11:00",
  "interviewMode": "Online",
  "meetingLink": "https://example.com/demo-meeting",
  "venue": "",
  "interviewerName": "",
  "interviewerEmail": "",
  "notes": "",
  "status": "Scheduled"
}
```

Required: `applicationId`, `interviewRound`, `interviewDate`, `startTime`, `endTime`, and `interviewMode`.

Success: `201` with `data.interview`.

Errors: `400`, `401`, `403`, `404` when the selected application is missing or not owned.

## GET /api/interviews

Authentication: Yes.

Query parameters:

- `status`: Scheduled, Rescheduled, Completed, Cancelled
- `applicationId`: MongoDB ObjectId
- `from`: ISO date
- `to`: ISO date

Success: `200` with `data.interviews`.

Errors: `400`, `401`.

## GET /api/interviews/:id

Authentication: Yes.

Success: `200` with `data.interview`.

Errors: `400`, `401`, `404`.

## PUT /api/interviews/:id

Authentication: Yes. CSRF: Yes.

Request body: one or more valid interview fields.

Success: `200` with `data.interview`.

Errors: `400`, `401`, `403`, `404`.

## DELETE /api/interviews/:id

Authentication: Yes. CSRF: Yes.

Success: `200`.

Errors: `400`, `401`, `403`, `404`.

## Dashboard

All dashboard endpoints require authentication.

## GET /api/dashboard/stats

Success: total application count and status distribution.

## GET /api/dashboard/recent

Success: up to six recent applications and up to eight recent activity records.

## GET /api/dashboard/upcoming

Success: upcoming scheduled/rescheduled interviews and follow-ups dated from today through seven days ahead.

## Analytics

All analytics endpoints require authentication.

## GET /api/analytics/overview

Success: status, employment type, work arrangement, and twelve-month application distribution.

## GET /api/analytics/applications

Success: average days to status change, sample count, and offer/rejection trends.

## GET /api/analytics/conversion

Success: completed-interview application count, offer count, sufficient-data flag, and interview-to-offer rate.

## Users

All user endpoints require authentication.

## GET /api/users/profile

Success: `200` with safe `data.user`.

## PUT /api/users/profile

CSRF: Yes.

```json
{
  "name": "Demo User",
  "profileImage": "https://example.com/profile.png"
}
```

Success: `200` with updated safe user.

## PUT /api/users/password

CSRF: Yes.

```json
{
  "currentPassword": "CurrentPassword123",
  "newPassword": "NewPassword123"
}
```

Success: `200`.

Errors: `400` incorrect or reused password, `401`.

## PUT /api/users/preferences

CSRF: Yes.

```json
{
  "theme": "light",
  "dateFormat": "DD MMM YYYY",
  "timezone": "Asia/Kolkata"
}
```

Allowed theme values: `light`, `dark`, `system`.

Success: `200` with updated safe user.

## Activity

## GET /api/activity

Authentication: Yes.

Query parameters:

- `page`
- `limit`
- `applicationId`

Success: paginated activity records.

## GET /api/activity/applications/:id

Authentication: Yes.

This alternate route is defined and returns activity for the owned application.

Application details also use `GET /api/applications/:id/activity`.
