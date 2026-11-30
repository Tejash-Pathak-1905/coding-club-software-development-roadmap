# 12 · Authentication and application security

Explain how a signed-in session is established, checked, and ended.

**Before you start** · [08 · Backend development and APIs](../08-backend-development-and-apis/README.md), [09 · Databases and SQL](../09-databases-and-sql/README.md)

## Identity and permission answer different questions

**Authentication** establishes who is making the request. **Authorization** checks whether that identity is allowed to perform the action. In Task Trail, a valid owner passphrase establishes the session, and protected routes check the session before providing task access. A multi-user app also needs an ownership or role check for each protected record.

| Result | Meaning |
| --- | --- |
| `401 Unauthorized` | The request lacks a valid sign-in, or the session expired. |
| `403 Forbidden` | The server refuses the requested action, for example when the identity lacks the required permission. |

## Follow a session from login to logout

1. The user submits a passphrase over HTTPS in a hosted deployment. The server validates it and generates a random session token.
2. The server stores a hash of the token and its expiry. The browser receives the original token in a cookie.
3. On a protected request, the server hashes the presented token and looks for an unexpired record. The record is the server-side sign-in state.
4. On logout, the server removes the record and clears the cookie. The removed session can no longer authorize a request.

In DevTools, look at the login response headers after signing in to your local practice app. Observe the cookie’s attributes without copying the token. `HttpOnly` prevents page JavaScript from reading the cookie. `Secure` restricts sending it to secure connections and is enabled for the HTTPS deployment. `SameSite` limits cross-site sending. Keep the session lifetime limited, and avoid putting tokens, passwords, or database URLs in logs or client bundles.

## Defend each boundary

- **Request input.** Validate required fields and acceptable lengths on the server. Use SQL parameters to keep submitted values separate from the SQL syntax.
- **Session and permissions.** Check access on the server for every protected operation. Hiding a button in the browser still leaves the route callable. For multiple users, scope database reads and writes to the owner or an authorized role.
- **Browser requests.** A browser can send cookies automatically. Task Trail uses a same-origin API and requires a custom header on state-changing requests. The session check still determines who gets access.
- **Credentials and limits.** Keep the passphrase and connection string in environment configuration. Set limits on sign-in attempts and request body size. In a multi-instance service, use a shared rate-limit store or an upstream control.

Task Trail is a single-owner teaching example. A multi-user service needs account enrollment and recovery, per-user authorization, and an authentication strategy suited to how the service is deployed.

**Check your understanding** · A real session cookie establishes a signed-in identity. A separate authorization check decides whether that person is allowed to change a particular task.

## Practice

Read the [capstone API](../../projects/02-full-stack-app/app/server/app.js). Trace login, task access, and logout. In your local instance confirm GET `/api/tasks` returns 401 when signed out, login issues an HttpOnly cookie, and signing out revokes the session. Describe how the design would need to change for separate users.

**Finish check** · You can point to the server-side session lookup and explain why a future multi-user app also needs task ownership on every read and write.

**If you get stuck** · If a secure cookie fails on local HTTP, use the local settings from the capstone. Enable `COOKIE_SECURE=true` on the HTTPS deployment.

## Further reading

- Read password guidance and protection against automated attempts. [OWASP authentication guidance](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html)
- Read cookie attributes, renewal, and expiry. [OWASP session management guidance](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html)

## Continue

[13 · Local deployment, Docker, and Compose](../13-local-deployment-docker-and-compose/README.md), [15 · Cloud deployment](../15-cloud-deployment/README.md)

[All routes and modules](../../ROADMAP.md)
