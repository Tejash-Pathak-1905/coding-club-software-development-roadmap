# 09 · Databases and SQL

Model data with a relational schema and query it safely.

**Before you start** · [03 · Programming fundamentals](../03-programming-fundamentals/README.md) Use the finish check in any prerequisite to decide whether to review it.

## Learn in this order

1. Learn tables, rows, types, primary keys, foreign keys, and constraints.
2. Practice SELECT, INSERT, UPDATE, DELETE, JOIN, and aggregation inside an exercise database.
3. Use transaction boundaries for related writes. Learn why parameters matter and how migrations track schema changes.

## Worked idea

A primary key identifies one row. A foreign key connects a row to another table and lets PostgreSQL reject an invalid reference. A transaction groups changes so a failure can roll them back together.

## Resources

- Start with the SQL language chapter, then read transactions. [PostgreSQL tutorial](https://www.postgresql.org/docs/17/tutorial.html)
- Study parameterized queries before writing SQL from a handler. [node-postgres queries](https://node-postgres.com/features/queries)

## Practice

Use the independent [SQL lab](lab.md) with PostgreSQL. Create lists and tasks, then group tasks by list. Try a transaction, update a task, and roll it back.

**Finish check** · The query reports two lists, including the empty one. A foreign key prevents an orphaned task. Rolling back preserves the original value.

**If you get stuck** · If an empty list is missing, try a LEFT JOIN and count a task column instead of counting every joined row.

## Continue

[10 · Full-stack integration](../10-full-stack-integration/README.md), [12 · Authentication and application security](../12-authentication-and-application-security/README.md), [16 · Observability and maintenance](../16-observability-and-maintenance/README.md)

[All routes and modules](../../ROADMAP.md)
