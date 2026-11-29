# Project 2 · Task Trail

Build a small task tracker for one owner. You sign in with a passphrase, add tasks, and mark them complete. React displays the state, the Express API validates and authorizes requests, and PostgreSQL stores the tasks and sessions.

```mermaid
flowchart LR
    browser["Browser · React UI"]
    proxy["Vite dev server"]
    api["Node.js · Express API"]
    db[("PostgreSQL")]
    browser -->|Development requests| proxy
    proxy -->|Forwards /api| api
    browser -->|Production requests| api
    api -->|Queries and migrations| db
```

## Choose your starting point

- **Frontend** · Run the [standalone React starter](../../modules/07-frontend-development/starter/README.md), then compare it with `app/src/main.jsx`.
- **Backend** · Start with the [API lab](../../modules/08-backend-development-and-apis/lab.md) and [SQL lab](../../modules/09-databases-and-sql/lab.md), then trace their equivalents in the full app.
- **Testing or deployment** · Use the completed app in `app/` and follow the setup below.

## Build it in slices

1. Write the HTML form and list. Add and toggle tasks with local state. Try an empty list and a keyboard-only pass.
2. Agree on the API before wiring it up. Build an in-memory API with list, create, and update. Validate a blank title on the server.
3. Replace the in-memory store with PostgreSQL. Run the migration, use placeholders for values, and verify that refreshing the page preserves a task.
4. Connect React to the API, handling loading and errors. Add session-gated task access, then confirm logout revokes the session. Finish with tests and the production build.

| Request | Result |
| --- | --- |
| GET `/api/health` | 200 if a database query succeeds, 503 if unavailable |
| POST `/api/login` with `{ "password": "…" }` | 204 and a session cookie for a valid passphrase |
| POST `/api/logout` | 204 and session removal |
| GET `/api/tasks` | 200 and the signed-in owner's list |
| POST `/api/tasks` with `{ "title": "Read the docs" }` | 201 and the created task |
| PATCH `/api/tasks/1` with `{ "done": true }` | 200 and the updated task |

Mutating requests send `X-Task-Trail: 1`. The capstone serves the UI and API from one origin in production. During development Vite forwards the browser's relative `/api` requests.

## Run locally

Open a terminal in `projects/02-full-stack-app/app`. Use Node.js 26 LTS. On Windows PowerShell, replace `npm` with `npm.cmd` if the script wrapper is blocked.

1. Copy `.env.example` to `.env` with `Copy-Item .env.example .env` in PowerShell or `cp .env.example .env` on macOS/Linux. Replace `APP_PASSWORD` with your own local passphrase of at least 16 characters. Keep `.env` private.
2. Start PostgreSQL using one of these approaches.
   - **Local PostgreSQL installation** · Open `psql -U postgres -d postgres` as your local administrator. Run `CREATE ROLE tasktrail LOGIN;`, then `\password tasktrail` and choose a local database password. Run `CREATE DATABASE tasktrail OWNER tasktrail;`. Use the role password in `DATABASE_URL` in `.env`. Percent-encode special characters in the URL password.
   - **Database in Docker** · Run `docker compose up -d --wait db`. Keep the example database URL with the local demo credentials.
3. Run `npm ci`, then `npm run api`. The API applies pending migrations during startup. Run `npm run migrate` if you want to apply them as a separate step.
4. In a second terminal in the same folder, run `npm run dev`. Open `http://127.0.0.1:5173` and sign in with your passphrase.
5. Check `http://127.0.0.1:3000/api/health`. Stop the API and dev server with Ctrl+C when done.

If port 3000 is in use, stop the process holding it or update both `PORT` and the Vite proxy target. If PostgreSQL rejects the connection, check the role, password, database name, and port.

## Run everything with Docker

Start Docker and create `.env` as above. Stop any local API or PostgreSQL instance occupying ports 3000 or 5432. From `app/` run:

```sh
docker compose config --quiet
docker compose up --build -d
docker compose ps
docker compose logs app
```

Open `http://127.0.0.1:3000`. Run `docker compose down` to stop the stack while retaining the named database volume. If you only started the database, the same command stops it. The Compose database credential is for loopback-only learning use.

## Run the tests

Run `npm test` from `app/`. Unit tests run immediately. To enable the HTTP/database test, create a separate `tasktrail_test` database and set its connection URL in the terminal. The test applies migrations and creates and removes practice rows. GitHub Actions provisions its own disposable test database.

With Compose PostgreSQL already running, create it once:

```sh
docker compose exec db createdb -U tasktrail tasktrail_test
```

With native PostgreSQL instead, use `createdb -U postgres -O tasktrail tasktrail_test` and substitute your actual role password in the examples below.

**PowerShell**

```powershell
$env:TEST_DATABASE_URL = 'postgresql://tasktrail:local_dev_only@127.0.0.1:5432/tasktrail_test'
npm.cmd test
Remove-Item Env:TEST_DATABASE_URL
```

**macOS/Linux**

```sh
TEST_DATABASE_URL=postgresql://tasktrail:local_dev_only@127.0.0.1:5432/tasktrail_test npm test
```

For a browser check, try an invalid passphrase, sign in, add and toggle a task, refresh, sign out, and check that the task list requires a new login. Do one pass using only the keyboard.

## Read the code

| Start here | Follow it to |
| --- | --- |
| [src/main.jsx](app/src/main.jsx) | UI state, forms, HTTP requests |
| [server/app.js](app/server/app.js) | Routes, validation, sessions, task queries |
| [server/db.js](app/server/db.js) | Connection pool and transactional migration runner |
| [001-initial.sql](app/server/migrations/001-initial.sql) | Tables, constraints, and generated IDs |
| [api.test.js](app/test/api.test.js) | Real HTTP requests, cookies, and database-backed assertions |

The single-owner model keeps the exercise small. A multi-user design requires user identities, per-user task authorization, account recovery, and a production-grade authentication and rate-limiting strategy.

[Continue to deployment and operations](../03-deploy-and-operate/README.md) · [Roadmap](../../ROADMAP.md)
