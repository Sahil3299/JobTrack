# Database Schema

## users

| Field | Type | Required | Validation / behavior |
| --- | --- | --- | --- |
| `_id` | ObjectId | Yes | MongoDB identifier |
| `name` | String | Yes | 2–80 characters, trimmed |
| `email` | String | Yes | Unique, normalized, lowercase, maximum 254 |
| `passwordHash` | String | Yes | bcrypt hash, not selected by normal queries |
| `profileImage` | String | No | Maximum 2048 characters |
| `preferences.theme` | String | No | `light`, `dark`, or `system` |
| `preferences.dateFormat` | String | No | Default `DD MMM YYYY` |
| `preferences.timezone` | String | No | Default `Asia/Kolkata` |
| `createdAt` | Date | Yes | Mongoose timestamp |
| `updatedAt` | Date | Yes | Mongoose timestamp |

Indexes:

- unique index on `email`

## applications

| Field | Type | Required | Validation / behavior |
| --- | --- | --- | --- |
| `_id` | ObjectId | Yes | MongoDB identifier |
| `userId` | ObjectId | Yes | Owner reference |
| `company` | String | Yes | 1–120 characters |
| `jobTitle` | String | Yes | 1–160 characters |
| `location` | String | No | Maximum 120 |
| `employmentType` | String | Yes | Full-time, Internship, Part-time, Contract, Freelance |
| `workArrangement` | String | Yes | Remote, Hybrid, On-site |
| `source` | String | No | Maximum 100 |
| `applicationDate` | Date | Yes | Indexed |
| `jobUrl` | String | No | HTTP/HTTPS URL |
| `companyWebsite` | String | No | HTTP/HTTPS URL |
| `recruiterName` | String | No | Maximum 100 |
| `recruiterEmail` | String | No | Valid normalized email |
| `recruiterPhone` | String | No | Maximum 32 |
| `salaryRange` | String | No | Maximum 100 |
| `currency` | String | No | Default `INR`, maximum 8 |
| `status` | String | No | Applied, Under Review, Shortlisted, Interview Scheduled, Interview Completed, Offer Received, Rejected, Withdrawn |
| `priority` | String | No | Low, Medium, High |
| `notes` | String | No | Maximum 10000 |
| `followUpDate` | Date | No | Optional |
| `createdAt` | Date | Yes | Mongoose timestamp |
| `updatedAt` | Date | Yes | Mongoose timestamp |

Indexes:

- `{ userId: 1, applicationDate: -1 }`
- `{ userId: 1, status: 1 }`
- `{ userId: 1, company: 1, jobTitle: 1 }`

## interviews

| Field | Type | Required | Validation / behavior |
| --- | --- | --- | --- |
| `_id` | ObjectId | Yes | MongoDB identifier |
| `userId` | ObjectId | Yes | Owner reference |
| `applicationId` | ObjectId | Yes | Owned application reference |
| `interviewRound` | String | Yes | HR, Technical, Coding, Managerial, Assignment, Final, Other |
| `interviewType` | String | No | Maximum 80 |
| `interviewDate` | Date | Yes | Indexed |
| `startTime` | String | Yes | `HH:MM` |
| `endTime` | String | Yes | `HH:MM`, after start time |
| `interviewMode` | String | Yes | Online, In-person, Phone |
| `meetingLink` | String | No | HTTP/HTTPS URL |
| `venue` | String | No | Maximum 300 |
| `interviewerName` | String | No | Maximum 100 |
| `interviewerEmail` | String | No | Valid normalized email |
| `notes` | String | No | Maximum 5000 |
| `status` | String | No | Scheduled, Completed, Rescheduled, Cancelled |
| `createdAt` | Date | Yes | Mongoose timestamp |
| `updatedAt` | Date | Yes | Mongoose timestamp |

Indexes:

- `{ userId: 1, interviewDate: 1, startTime: 1 }`
- `userId`, `applicationId`, `interviewDate`, and `status` schema indexes

## activities

| Field | Type | Required | Validation / behavior |
| --- | --- | --- | --- |
| `_id` | ObjectId | Yes | MongoDB identifier |
| `userId` | ObjectId | Yes | Owner reference |
| `applicationId` | ObjectId | No | Optional application reference |
| `interviewId` | ObjectId | No | Optional interview reference |
| `eventType` | String | Yes | Known activity enum |
| `previousValue` | Mixed | No | Relevant previous value |
| `newValue` | Mixed | No | Relevant new value |
| `message` | String | No | Maximum 300 |
| `createdAt` | Date | Yes | Mongoose timestamp |

Indexes:

- `{ userId: 1, createdAt: -1 }`
- `{ applicationId: 1, createdAt: -1 }`

## Relationships and deletion

```text
User -> Applications
User -> Interviews
User -> Activities
Application -> Interviews
Application -> Activities
```

Every private lookup includes `userId: req.user._id`. Deleting an application removes associated interviews and application activities. A user-level application-deletion activity remains with no application reference.
