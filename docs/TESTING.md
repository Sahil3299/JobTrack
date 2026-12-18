# Testing

Run `cd server && npm test` for the Jest/Supertest safety suite. It verifies health, safe 404s, early registration validation, and denial of unauthenticated application access without requiring a database.

Run `cd client && npm run build` for the production compilation check.

For end-to-end verification, configure a disposable MongoDB database, create two accounts, and confirm that an ID from account A returns 404 to account B for applications and interviews. Exercise CSV export with commas, quotes, and a value beginning with `=` to confirm escaping.
