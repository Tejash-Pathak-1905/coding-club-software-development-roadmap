# 16 · Observability and maintenance

Use logs and health checks to diagnose a failure, then restore or roll back safely.

**Before you start** · [09 · Databases and SQL](../09-databases-and-sql/README.md), [13 · Local deployment, Docker, and Compose](../13-local-deployment-docker-and-compose/README.md)

## Choose the signal that answers your question

**Logs** record individual events and errors. **Metrics** measure values over time, such as response latency or error rate. **Traces** connect the work done across one request and its dependencies. A health check answers a narrower question about whether a service is ready to handle traffic now.

| Question | Useful signal |
| --- | --- |
| Is the app ready now? | The readiness endpoint and its status. |
| When did errors increase? | The error-rate metric around the reported time. |
| Which database operation failed? | A structured error log with timestamp and request identifier. |
| Which service used most of a request’s time? | A trace broken into spans. |

Include details like the route, timestamp, and status when diagnosing a problem. Avoid logging session tokens, credentials, and private task text. Keep browser symptoms and backend logs on the same timeline so you can connect a request to an error.

## Diagnose a controlled outage

Use a local practice stack. Start with a working page and a saved task. Call `http://127.0.0.1:3000/api/health` and confirm `200`. In another terminal, run `docker compose stop db` inside the capstone’s `app/` folder. Repeat the health request. Task Trail returns `503` when its database query fails. Check `docker compose logs --tail 20 app`. Then run `docker compose up -d --wait db` and verify that health returns to `200` and the task is still present.

Record what broke, what evidence identified the dependency, and what check proved recovery. A successful process start alone is weak evidence. Make one request that uses the dependent service.

## Know when to roll back or restore

An **application rollback** runs a previous version of the code. It can fix a code regression if that version is compatible with the current database schema. A **data restore** recreates records from a backup. Test the restore in a new database before considering an operation on live data.

A logical PostgreSQL backup can be made with `pg_dump`. A custom-format dump can be loaded using `pg_restore`. The [operations drill](../../projects/03-deploy-and-operate/README.md#practice-operations) shows how to dump the practice database, restore to a separate database, and compare the results. Compare a row count and individual sample records. A dump file existing on disk establishes only that a file was created.

**Check your understanding** · Rolling back the app may fix a broken screen. It cannot bring back a database row that was deleted. Recovering that row requires a suitable backup or other data recovery mechanism.

## Practice

Run the [operations drills](../../projects/03-deploy-and-operate/README.md#practice-operations). Stop the local demo database to trigger a degraded health check, then recover it. Restore a dump to a separate database and compare rows.

**Finish check** · You can show the failing and recovered health responses and confirm the restored task count without overwriting the source database.

**If you get stuck** · If a rollback restores the code but the app still fails, check whether the old code works with the current schema.

## Further reading

- Compare logs, metrics, and traces. [OpenTelemetry signals](https://opentelemetry.io/docs/concepts/signals/)
- Focus on SQL dumps and restore procedures. [PostgreSQL backup and restore](https://www.postgresql.org/docs/17/backup.html)
- Read the HTTP readiness check section. [Render health checks](https://render.com/docs/health-checks)

## Continue

[Review the roadmap](../../ROADMAP.md#where-to-go-next) for topics to study next.

[All routes and modules](../../ROADMAP.md)
