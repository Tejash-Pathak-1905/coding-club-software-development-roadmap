# 15 · Cloud deployment

Deploy a managed web service backed by PostgreSQL and verify it over HTTPS.

**Before you start** · [05 · Networking, HTTP, DNS, and SSH](../05-networking-http-dns-and-ssh/README.md), [13 · Local deployment, Docker, and Compose](../13-local-deployment-docker-and-compose/README.md), [14 · Continuous integration and delivery](../14-ci-cd/README.md)

## Decide what the host needs to run

Static hosting serves files such as HTML, CSS, and JavaScript. It fits a frontend that can reach an existing backend. A managed web service runs an application process, receives web traffic, and provides deployment and logging tools. A virtual machine gives you more control over the operating system and leaves you responsible for updates, firewall settings, and how the app starts. Managed PostgreSQL runs separately and provides a durable place for tasks.

Task Trail compiles the React frontend into static assets and serves them from the same Express process as the API. A managed web service can run that process while a managed PostgreSQL service stores data. The browser reaches the app over public HTTPS. Express reaches PostgreSQL through its database URL.

## Follow one release from source to HTTPS

| Stage | What to confirm |
| --- | --- |
| Build | The platform installs the locked packages and runs `npm run build`. |
| Start | Express reads its configuration, applies migrations, and binds to the platform’s port. |
| Route | The platform sends HTTPS requests to the app and checks `/api/health`. |
| Store | The app connects to PostgreSQL using the database credentials configured server-side. |
| Verify | Sign in, create a practice task, refresh, and check its state. Repeat after a redeploy. |

For the hosted exercise, use `HOST=0.0.0.0`, let the platform supply `PORT`, and set `COOKIE_SECURE=true` for HTTPS. Set `DATABASE_URL` and `APP_PASSWORD` in the service’s environment settings. Keep those values out of the source and browser bundle. The [deployment walkthrough](../../projects/03-deploy-and-operate/README.md#host-the-practice-app-on-render) gives the exact build and start commands and covers pricing checkpoints and cleanup.

## Tell a deployment problem from an application problem

Start with the most recent change and the first failing stage. If the build fails, check dependencies and the service root directory. If build passes but the health check fails, read the runtime logs for migration or database errors, then check the bind address and port. If the page loads but login fails, check the API status and cookie attributes over HTTPS. If a saved task disappears after a redeploy, confirm that both releases used the same persistent database.

A service can pass CI and fail to deploy because deployment adds real environment variables, network routes, and a hosted database. This is why a short **smoke test** is useful after every release. You can rehearse the release locally by running the [production build](../../projects/03-deploy-and-operate/README.md#rehearse-the-release-locally) before signing up for any provider.

**Check your understanding** · HTTPS verifies and protects the browser’s connection to the app. Persistence across deploys comes from storing records in the database.

## Practice

Follow [Deploy and operate](../../projects/03-deploy-and-operate/README.md). The local-only route uses the same production build and smoke test. The hosted route adds a Git-connected Render service and a database.

**Finish check** · On the hosted route, verify HTTPS, a successful `/api/health` response, and a task that survives redeployment. On the local route, verify the production build, health response, and task persistence after an app restart. Find the build output and runtime logs for your route.

**If you get stuck** · Look at whether a failure happened during build, migration, startup, or the health check. Check HOST, PORT, and database configuration before changing application code.

## Further reading

- Read the Git-connected web service setup. [Your first Render deploy](https://render.com/docs/your-first-deploy)
- Read how to use a same-region internal connection URL. [Render PostgreSQL](https://render.com/docs/postgresql-creating-connecting)
- Check sleep, storage, expiry, and usage before selecting a plan. [Render free limitations](https://render.com/docs/free)

## Continue

[16 · Observability and maintenance](../16-observability-and-maintenance/README.md)

[All routes and modules](../../ROADMAP.md)
