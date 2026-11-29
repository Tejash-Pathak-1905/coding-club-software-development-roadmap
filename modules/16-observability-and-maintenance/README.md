# 16 · Observability and maintenance

Use logs and health checks to diagnose a failure, then restore or roll back safely.

**Before you start** · [09 · Databases and SQL](../09-databases-and-sql/README.md), [13 · Local deployment, Docker, and Compose](../13-local-deployment-docker-and-compose/README.md) Use the finish check in any prerequisite to decide whether to review it.

## Learn in this order

1. Distinguish logs, metrics, traces, and health probes. Learn what to record and what to redact.
2. Practice a short incident sequence. Check recent changes, reproduce the symptom, find a matching log, and verify recovery.
3. Treat application rollback and data restore as separate operations. Practice restoring a PostgreSQL backup into a fresh database.

## Worked idea

A health response tells you whether the service is ready right now. Logs explain events in individual requests or failures. A rollback changes the application version, while a restore rebuilds data from a backup.

## Resources

- Compare logs, metrics, and traces. [OpenTelemetry signals](https://opentelemetry.io/docs/concepts/signals/)
- Focus on SQL dumps and restore procedures. [PostgreSQL backup and restore](https://www.postgresql.org/docs/17/backup.html)
- Read the HTTP readiness check section. [Render health checks](https://render.com/docs/health-checks)

## Practice

Run the [operations drills](../../projects/03-deploy-and-operate/README.md#practice-operations). Stop the local demo database to trigger a degraded health check, then recover it. Restore a dump to a separate database and compare rows.

**Finish check** · You can show the failing and recovered health responses and confirm the restored task count without overwriting the source database.

**If you get stuck** · If a rollback restores the code but the app still fails, check whether the old code works with the current schema.

## Continue

[Review the roadmap](../../ROADMAP.md#where-to-go-next) for topics to study next.

[All routes and modules](../../ROADMAP.md)
