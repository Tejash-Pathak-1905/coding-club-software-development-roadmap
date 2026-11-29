# Project 3 · Deploy and operate

Use the included [Task Trail app](../02-full-stack-app/README.md) to practice a release. Start with the production build on your computer. Continue to Render when you have a GitHub repository and want an HTTPS URL.

## Rehearse the release locally

From `projects/02-full-stack-app/app`, set up `.env` and PostgreSQL as described in the [app guide](../02-full-stack-app/README.md#run-locally). Stop the dev API and frontend first, then run:

```sh
npm ci
npm run build
npm test
npm start
```

Open `http://127.0.0.1:3000`. Check `/api/health` for `{"status":"ok"}`, sign in, create and complete a task, refresh, then sign out. Record the Git commit and the result of each check. Run the [database-backed tests](../02-full-stack-app/README.md#run-the-tests) before treating the rehearsal as a passing release.

## Host the practice app on Render

Use only practice data here. Review free instance limits and current costs before creating a service. A free web service can sleep and a free database expires. Pick the intended compute plan for the web service and the database separately. [Free instance limits](https://render.com/docs/free) · [Pricing](https://render.com/pricing)

1. Put a copy of the release exercise in your own GitHub practice repository. Enable Actions if needed and verify that the `CI` workflow runs on `main`. Create a Render PostgreSQL 17 database and a Git-connected Node Web Service in the same region. Use the database's **internal** URL from the service. [Render PostgreSQL setup](https://render.com/docs/postgresql-creating-connecting)
2. Configure the service with the following settings.

   | Setting | Value |
   | --- | --- |
   | Branch | `main` |
   | Root Directory | `projects/02-full-stack-app/app` |
   | Runtime | Node |
   | Build Command | `npm ci --include=dev && npm run build` |
   | Start Command | `npm start` |
   | Health Check Path | `/api/health` |
   | `DATABASE_URL` | Render internal connection URL |
   | `APP_PASSWORD` | Unique, strong practice passphrase |
   | `HOST` | `0.0.0.0` |
   | `COOKIE_SECURE` | `true` |

   The package's Node engine range selects Node 26. Use Render's `PORT` environment variable as provided. The app applies pending migrations at startup. [Root directory](https://render.com/docs/monorepo-support) · [Node version](https://render.com/docs/node-version)
3. Verify the service's first deploy over HTTPS. Repeat the local smoke test and use the service logs to distinguish build, migration, startup, and runtime errors. [Health checks](https://render.com/docs/health-checks)
4. Set **Auto-Deploy → After CI Checks Pass** in Render. In your practice repository, test the deployment gate with a pull request that changes the page heading. Confirm tests and build pass before merging to `main`. Verify the new release shows the updated heading and the old task. A change outside the configured service root may not trigger this deploy. [Deploy and CI integration](https://render.com/docs/deploys)
5. Optionally add your own domain using the provider's DNS records. The default hosted HTTPS URL is enough for the exercise. [Custom domains](https://render.com/docs/custom-domains)

## Practice operations

### Diagnose a local outage

Start Compose and confirm `/api/health` returns 200. Use `docker compose stop db` on this practice stack. Refresh the health URL and look for 503. Read `docker compose logs app`, then run `docker compose up -d --wait db` and retry. Confirm health is back to 200 and your existing task is still present. Note the symptom, cause, and check that proved recovery.

### Restore a backup into a new database

With the practice stack running, use these commands from `app/`. Choose a fresh name ending in `_restore` if you already used the example name. Keep the backup inside the temporary practice container for this drill.

```sh
docker compose exec db pg_dump -U tasktrail -d tasktrail -Fc -f /tmp/tasktrail.dump
docker compose exec db createdb -U tasktrail tasktrail_restore
docker compose exec db pg_restore -U tasktrail -d tasktrail_restore --exit-on-error /tmp/tasktrail.dump
docker compose exec db psql -U tasktrail -d tasktrail -c "SELECT count(*) FROM tasks;"
docker compose exec db psql -U tasktrail -d tasktrail_restore -c "SELECT count(*) FROM tasks;"
```

Compare row counts and sample task titles. The dump also contains session records. Use only fake data and throwaway sign-ins for the drill. In an actual service, restrict backup access and plan how to invalidate restored sessions.

### Roll back application code

In a hosted practice service with two successful, schema-compatible deployments, use the dashboard to roll back a heading-only change. Check the heading, health URL, and task after the rollback. The dashboard rollback turns off automatic deployment. Re-enable it once the branch contains the fix. On a local-only route, keep the previous commit in a separate checkout, rebuild it with its own dependencies, and run it after stopping the newer version. [Render rollbacks](https://render.com/docs/rollbacks)

## Finish and clean up

Record the commit, CI status, service URL or local address, smoke test result, and restore result. Stop local Compose with `docker compose down`. If you created hosted practice resources, retain any needed practice data, then delete the practice web service and database when finished and check your usage dashboard. Restoring a backup changes data, so use a separate database for drills.

[Cloud deployment](../../modules/15-cloud-deployment/README.md) · [Maintenance](../../modules/16-observability-and-maintenance/README.md) · [Roadmap](../../ROADMAP.md)
