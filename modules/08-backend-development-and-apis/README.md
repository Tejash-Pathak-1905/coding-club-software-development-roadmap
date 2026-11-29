# 08 · Backend development and APIs

Build a small JSON API and reason about its response codes.

**Before you start** · [03 · Programming fundamentals](../03-programming-fundamentals/README.md), [05 · Networking, HTTP, DNS, and SSH](../05-networking-http-dns-and-ssh/README.md) Use the finish check in any prerequisite to decide whether to review it.

## Learn in this order

1. Start with a listening HTTP server, then use Express to route requests.
2. Design resources and map GET, POST, and PATCH to list, create, and update operations.
3. Validate all input on the server, return errors consistently, and keep server-side details out of responses.

## Worked idea

One URL can support more than one method. `GET /tasks` reads the collection, while `POST /tasks` adds an item to it. Keep the request contract explicit so the client knows which fields to send and which status codes to handle.

## Resources

- Study route methods, parameters, and routers. [Express routing](https://expressjs.com/en/guide/routing/)
- Look up 200, 201, 400, 401, 404, and 500. [MDN HTTP status codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status)

## Practice

Run `node api.mjs` from this module and send the included requests in [API lab](lab.md). Implement an in-memory PATCH route for `done`. Compare the route with the full app's [server](../../projects/02-full-stack-app/app/server/app.js).

**Finish check** · GET returns JSON, valid POST returns 201, blank input returns 400, and an unknown path or task returns 404.

**If you get stuck** · Check the port, method, and `Content-Type: application/json`. Use DevTools or curl to inspect the actual response.

## Continue

[09 · Databases and SQL](../09-databases-and-sql/README.md), [10 · Full-stack integration](../10-full-stack-integration/README.md), [11 · Testing](../11-testing/README.md), [12 · Authentication and application security](../12-authentication-and-application-security/README.md)

[All routes and modules](../../ROADMAP.md)
