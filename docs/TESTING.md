# Testing

## Executed test commands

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

Frontend build:

```bash
cd client
npm run build
```

## Actual backend results

Executed Jest/Supertest result:

- Suites: 2 passed
- Tests: 20 passed
- Failures: 0

## Actual frontend results

Executed Vitest/React Testing Library result:

- Suites: 2 passed
- Tests: 6 passed
- Failures: 0

## Actual build result

The Vite production build completed successfully. Route-level lazy-loading split the dashboard, application, interview, calendar, analytics, Kanban, and settings pages into separate bundles.

## Backend test cases

| ID | Feature | Scenario | Expected | Actual | Status |
| --- | --- | --- | --- | --- | --- |
| BT-01 | Health | Request `/api/health` | 200 with service status | 200 and JobTrack API status | Pass |
| BT-02 | Authentication | Access applications without token | 401 | 401 | Pass |
| BT-03 | Registration validation | Submit invalid registration fields | 400 validation response | 400 validation response | Pass |
| BT-04 | Application list | Request empty filter values | 200 and normal pagination | 200 with expected pagination | Pass |
| BT-05 | Application search | Search company, title, or location | Literal case-insensitive filters | Search filter verified | Pass |
| BT-06 | Literal search | Search regex characters such as `[` | Character is escaped | Escaped filter verified | Pass |
| BT-07 | Filters | Status, priority, employment, arrangement | Matching MongoDB filter | Filter verified | Pass |
| BT-08 | Date range | `from` and `to` query values | Application date boundaries | Date filter verified | Pass |
| BT-09 | Sorting | newest, oldest, company, status | Matching sort object | Sort verified | Pass |
| BT-10 | Pagination | Page 3 with limit 2 | Correct skip and pagination | Skip 4 and 3 pages verified | Pass |
| BT-11 | Empty list | No matching records | 200 empty list and pages 1 | Empty response verified | Pass |
| BT-12 | Invalid query | Invalid status | 400 validation error | 400 validation error | Pass |
| BT-13 | Export | Export search set | Same filtered records and CSV query | CSV path verified | Pass |
| BT-14 | Ownership | Request applications without auth | 401 and no query | 401 and no query | Pass |
| BT-15 | Ownership | Authenticated request | Query includes authenticated user ID | Ownership filter verified | Pass |

## Frontend test cases

| ID | Feature | Scenario | Expected | Actual | Status |
| --- | --- | --- | --- | --- | --- |
| FT-01 | Applications loading | Pending application request | Loading state displayed | Loading state displayed | Pass |
| FT-02 | Applications search | Search and empty result | Search request and empty state | Search request and empty state verified | Pass |
| FT-03 | Network error | Application request fails | Retry button and useful message | Retry behavior verified | Pass |
| FT-04 | Validation error | API returns 400 | Error message without retry | Validation behavior verified | Pass |
| FT-05 | Application date range | Select from/to dates | Date filters sent and chips shown | Behavior verified | Pass |
| FT-06 | Application services | Service response mapping | Service calls return expected data | Service tests passed | Pass |

## Environment-dependent verification

Not claimed as passed:

- MongoDB connection.
- Database-backed application registration/login CRUD.
- Two-account cross-user access.
- Interview CRUD against MongoDB.
- Dashboard values against seeded MongoDB records.
- Live deployment.
- Browser screenshots.

Before submission, run these manual checks with a disposable database:

1. Register two accounts.
2. Add applications under account A.
3. Confirm account B receives 404 for account A's application IDs.
4. Update and delete only account-owned records.
5. Schedule interviews and confirm calendar events.
6. Export CSV values containing commas, quotes, and `=`.
7. Exercise invalid IDs and missing fields.
8. Log out and confirm protected routes are denied.
