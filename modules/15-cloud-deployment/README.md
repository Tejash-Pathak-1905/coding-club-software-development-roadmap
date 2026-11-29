# 15 · Cloud deployment

Deploy a managed web service backed by PostgreSQL and verify it over HTTPS.

**Before you start** · [05 · Networking, HTTP, DNS, and SSH](../05-networking-http-dns-and-ssh/README.md), [13 · Local deployment, Docker, and Compose](../13-local-deployment-docker-and-compose/README.md), [14 · Continuous integration and delivery](../14-ci-cd/README.md) Use the finish check in any prerequisite to decide whether to review it.

## Learn in this order

1. Distinguish static hosting, managed web services, VMs, and managed databases.
2. Choose a region, configure the service's bind address and database connection, and learn how TLS and DNS fit together.
3. Connect deployment to passing CI, verify the health endpoint, and check usage and cleanup.

## Worked idea

The cloud service runs your process and forwards public traffic to its listening port. PostgreSQL runs separately. The service receives its database connection through an environment variable, while the browser uses the public HTTPS URL.

## Resources

- Read the Git-connected web service setup. [Your first Render deploy](https://render.com/docs/your-first-deploy)
- Read how to use a same-region internal connection URL. [Render PostgreSQL](https://render.com/docs/postgresql-creating-connecting)
- Check sleep, storage, expiry, and usage before selecting a plan. [Render free limitations](https://render.com/docs/free)

## Practice

Follow [Deploy and operate](../../projects/03-deploy-and-operate/README.md). The local-only route uses the same production build and smoke test. The hosted route adds a Git-connected Render service and a database.

**Finish check** · The HTTPS URL serves the app, `/api/health` succeeds, and a task survives a redeploy. You can locate the service build and runtime logs.

**If you get stuck** · Look at whether a failure happened during build, migration, startup, or the health check. Check HOST, PORT, and database configuration before changing application code.

## Continue

[16 · Observability and maintenance](../16-observability-and-maintenance/README.md)

[All routes and modules](../../ROADMAP.md)
