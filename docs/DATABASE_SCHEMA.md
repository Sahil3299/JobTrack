# Database schema

`users`: name, normalized unique email, non-selected password hash, optional profile image, preferences, timestamps.

`applications`: owner, company, role, location, employment/work type, source, URLs, contact fields, dates, salary/currency, status, priority, notes, timestamps. Indexed by owner/date, owner/status, and owner/company/role.

`interviews`: owner, application, round/type, date and times, mode, link/venue, interviewer details, notes, status, timestamps. Indexed by owner/date/time.

`activities`: owner, optional application/interview, event type, non-sensitive previous/new values, message, created timestamp. Indexed by owner/time and application/time.

Every private lookup includes the current authenticated user ID.
