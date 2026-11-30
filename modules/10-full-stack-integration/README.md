# 10 · Full-stack integration

Follow a single action from a browser control to a database row and back.

**Before you start** · [07 · Frontend development with React](../07-frontend-development/README.md), [08 · Backend development and APIs](../08-backend-development-and-apis/README.md), [09 · Databases and SQL](../09-databases-and-sql/README.md)

## Agree on the contract first

A full-stack feature spans the browser, API, and storage. Start with the action and its contract. In Task Trail, adding a task sends `POST /api/tasks` with JSON such as `{"title":"Read the module"}`. Success is `201` plus the saved task with its ID and `done` value. A blank title gives `400` and an error message. The API requires a signed-in session and expects the app’s `X-Task-Trail` header on state-changing requests.

The database is the source of truth for saved tasks. When the API returns a task, render that response instead of guessing its ID or assuming that the database accepted the draft. After reloading the page, the app retrieves the saved list again.

## Follow the browser request

Try this in the DevTools console on your running local Task Trail page **after signing in**. It adds one practice task to your local database.

~~~js
const response = await fetch('/api/tasks', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'X-Task-Trail': '1',
  },
  body: JSON.stringify({ title: 'Trace this request' }),
});
const result = await response.json();
if (!response.ok) throw new Error(result.error);
console.log(result);
~~~

`fetch()` returns a response for HTTP errors such as `400`. Check `response.ok` before treating the result as success. A network failure can reject the promise before a response exists. Give the user feedback for either case and preserve their input so they can retry.

## See where the request goes

An origin consists of the scheme, hostname, and port. In development, the browser requests the relative path `/api/tasks` from the Vite page at `http://127.0.0.1:5173`. Vite forwards it to Express on port `3000`. This lets the browser use one origin while the frontend and backend run as separate processes. In production, Express serves the built frontend and the API from the same origin.

1. The form handler in [the React UI](../../projects/02-full-stack-app/app/src/main.jsx) starts the request.
2. [The Express route](../../projects/02-full-stack-app/app/server/app.js) checks the session and validates the title.
3. PostgreSQL inserts the row and returns the task. The route sends the JSON response.
4. React updates its list and clears the form after success.

| Symptom | First check |
| --- | --- |
| Network panel shows no request | Check the submit handler and any browser form validation. |
| Vite reports a proxy connection failure | Confirm the Express process and port. |
| The API returns `401` | Check whether the user is signed in and the browser sent the session cookie. |
| A task disappears after refresh | Compare the create response with the list response and check storage. |

**Check your understanding** · Find the request body, response status, and returned ID in DevTools Network. Each answers a different question about the same action.

## Practice

Use [Task Trail](../../projects/02-full-stack-app/README.md). Sign in, open DevTools Network, and add a task. Follow the POST in `src/main.jsx`, the route in `server/app.js`, and the SQL insert. Change the successful UI message or add a task counter.

**Finish check** · You can narrate the request and response in order. A task stays present after a page refresh and a failed request gets feedback.

**If you get stuck** · A proxy error suggests the API process is down or listening on a different port. Check that the proxy target matches the address and port where Express is listening.

## Further reading

- Practice JSON requests and check response.ok before treating a request as a success. [MDN Fetch API guide](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch)
- Read the proxy example and compare it with the capstone configuration. [Vite server options](https://vite.dev/config/server-options#server-proxy)

## Continue

[11 · Testing](../11-testing/README.md), [12 · Authentication and application security](../12-authentication-and-application-security/README.md), [13 · Local deployment, Docker, and Compose](../13-local-deployment-docker-and-compose/README.md)

[All routes and modules](../../ROADMAP.md)
