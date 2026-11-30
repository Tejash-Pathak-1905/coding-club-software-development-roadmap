# 08 · Backend development and APIs

Build a small JSON API and reason about its response codes.

**Before you start** · [03 · Programming fundamentals](../03-programming-fundamentals/README.md), [05 · Networking, HTTP, DNS, and SSH](../05-networking-http-dns-and-ssh/README.md)

## What an API promises

A JSON API is a contract between a client and server. The contract says which method and path to use, how to encode input, and what a successful or failed response looks like. A resource is the thing the API exposes, such as a task or a collection of tasks.

| Request | Meaning | Example result |
| --- | --- | --- |
| `GET /tasks` | List the tasks. | `200` with an array, even when it is empty. |
| `POST /tasks` | Create a task using a JSON body. | `201` with the created task. |
| `PATCH /tasks/1` | Change selected fields of task 1. | `200` with the updated task. |
| `GET /missing` | Request an unknown route. | `404` with an error body. |

## Follow a request through the server

A handler receives a method, path, headers, and sometimes a body. A router chooses the handler based on the method and path. Middleware can parse JSON, check a session, or transform an error before the response is sent. The handler should validate input before writing to a database or changing in-memory data.

A create handler typically follows this sequence:

1. Read `title` from the JSON body. Check it is a string before calling `trim()`.
2. Reject blank or oversized values with `400` and an error body the client understands.
3. Store the validated title. Assign the new task an ID and an initial completion state.
4. Return `201` with the task as saved. The client can use that ID for later changes.

The API validates even if the browser already checks input. A server sees requests from multiple clients, including command-line scripts.

## Inspect a real response

From this module folder, run `node api.mjs`. The small server listens on `127.0.0.1:3000` and keeps its data in memory. In a second terminal, run `curl -i http://127.0.0.1:3000/tasks`, or use `curl.exe` in PowerShell. You should see `200 OK` and `[]`.

From a POSIX shell, create a task with:

~~~sh
curl -i -H 'Content-Type: application/json' -d '{"title":"Read API docs"}' http://127.0.0.1:3000/tasks
~~~

Use the [PowerShell steps in the lab](lab.md) if needed. The response should have status `201` and a body like `{"id":1,"title":"Read API docs","done":false}`. Repeat the GET request to retrieve the task. After a restart, the in-memory list is empty. A database makes that state persistent.

Express adds routing and middleware on top of Node’s HTTP server. Examine the [capstone API](../../projects/02-full-stack-app/app/server/app.js) to see how Express handlers follow the same request → validate → store → respond sequence.

**Check your understanding** · A malformed request body belongs in a `400` response. An absent task belongs in a `404` response. An unexpected database error belongs in a server error response, with details recorded in logs.

## Practice

Run `node api.mjs` from this module and send the included requests in [API lab](lab.md). Implement an in-memory PATCH route for `done`. Compare the route with the full app's [server](../../projects/02-full-stack-app/app/server/app.js).

**Finish check** · GET returns JSON, valid POST returns 201, blank input returns 400, and an unknown path or task returns 404.

**If you get stuck** · Check the port, method, and `Content-Type: application/json`. Use DevTools or curl to inspect the actual response.

## Further reading

- Study route methods, parameters, and routers. [Express routing](https://expressjs.com/en/guide/routing/)
- Look up 200, 201, 400, 401, 404, and 500. [MDN HTTP status codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status)

## Continue

[09 · Databases and SQL](../09-databases-and-sql/README.md), [10 · Full-stack integration](../10-full-stack-integration/README.md), [11 · Testing](../11-testing/README.md), [12 · Authentication and application security](../12-authentication-and-application-security/README.md)

[All routes and modules](../../ROADMAP.md)
