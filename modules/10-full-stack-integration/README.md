# 10 · Full-stack integration

Follow a single action from a browser control to a database row and back.

**Before you start** · [07 · Frontend development with React](../07-frontend-development/README.md), [08 · Backend development and APIs](../08-backend-development-and-apis/README.md), [09 · Databases and SQL](../09-databases-and-sql/README.md) Use the finish check in any prerequisite to decide whether to review it.

## Learn in this order

1. Agree on the request and response shape before connecting the UI and API.
2. Trace a relative fetch URL through the Vite development proxy, and learn what makes an origin.
3. Use the database as the source of truth. Handle pending requests, empty results, validation errors, and network failures.

## Worked idea

Trace one feature as a chain: browser event → HTTP request → server route → SQL → response → UI update. If something goes wrong, inspect the request and response before guessing whether the bug is in React, Express, or PostgreSQL.

## Resources

- Practice JSON requests and check response.ok before treating a request as a success. [MDN Fetch API guide](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch)
- Read the proxy example and compare it with the capstone configuration. [Vite server options](https://vite.dev/config/server-options#server-proxy)

## Practice

Use [Task Trail](../../projects/02-full-stack-app/README.md). Sign in, open DevTools Network, and add a task. Follow the POST in `src/main.jsx`, the route in `server/app.js`, and the SQL insert. Change the successful UI message or add a task counter.

**Finish check** · You can narrate the request and response in order. A task stays present after a page refresh and a failed request gets feedback.

**If you get stuck** · A proxy error suggests the API process is down or listening on a different port. Bind the API and proxy to the same address and port.

## Continue

[11 · Testing](../11-testing/README.md), [12 · Authentication and application security](../12-authentication-and-application-security/README.md), [13 · Local deployment, Docker, and Compose](../13-local-deployment-docker-and-compose/README.md)

[All routes and modules](../../ROADMAP.md)
