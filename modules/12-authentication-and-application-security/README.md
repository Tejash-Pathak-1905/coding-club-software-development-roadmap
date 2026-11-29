# 12 · Authentication and application security

Explain how a signed-in session is established, checked, and ended.

**Before you start** · [08 · Backend development and APIs](../08-backend-development-and-apis/README.md), [09 · Databases and SQL](../09-databases-and-sql/README.md) Use the finish check in any prerequisite to decide whether to review it.

## Learn in this order

1. Separate authentication, which establishes identity, from authorization, which decides access. Trace an opaque session cookie to its server-side record.
2. Keep passphrases out of Git and client bundles. Use secure cookie settings for HTTPS and parameterized SQL for database writes.
3. Review defensive controls including server-side input validation, request limits, session expiry, origin boundaries, and dependency updates.

## Worked idea

A session token is like a temporary key. The browser stores it in a cookie and sends it back automatically. The server checks the session before returning protected data. Deleting the session server-side makes that key unusable.

## Resources

- Read password guidance and protection against automated attempts. [OWASP authentication guidance](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html)
- Read cookie attributes, renewal, and expiry. [OWASP session management guidance](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html)

## Practice

Read the [capstone API](../../projects/02-full-stack-app/app/server/app.js). Trace login, task access, and logout. In your local instance confirm GET `/api/tasks` returns 401 when signed out, login issues an HttpOnly cookie, and signing out revokes the session. Describe how the design would need to change for separate users.

**Finish check** · You can point to the server-side session lookup and explain why a future multi-user app also needs task ownership on every read and write.

**If you get stuck** · If a secure cookie fails on local HTTP, use the local settings from the capstone. Enable `COOKIE_SECURE=true` on the HTTPS deployment.

## Continue

[13 · Local deployment, Docker, and Compose](../13-local-deployment-docker-and-compose/README.md), [15 · Cloud deployment](../15-cloud-deployment/README.md)

[All routes and modules](../../ROADMAP.md)
