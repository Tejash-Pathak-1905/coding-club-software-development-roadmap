# 09 · Databases and SQL

Model data with a relational schema and query it safely.

**Before you start** · [03 · Programming fundamentals](../03-programming-fundamentals/README.md)

## Model the data and its rules

A relational database stores information in tables. Each row is one record and each column has a data type. A **primary key** identifies a row. A **foreign key** connects a row to another table and prevents a reference to a parent that does not exist. A constraint states a rule the database enforces even when multiple applications write to it.

Here is a small schema for a disposable practice database. Run it in `psql` if you want to follow along. The [SQL lab](lab.md) shows how to create a database and load a larger exercise.

~~~sql
CREATE TABLE lesson_lists (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name text NOT NULL UNIQUE
);

CREATE TABLE lesson_tasks (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  list_id integer NOT NULL REFERENCES lesson_lists(id),
  title text NOT NULL CHECK (char_length(title) BETWEEN 1 AND 120),
  done boolean NOT NULL DEFAULT false
);

INSERT INTO lesson_lists (name) VALUES ('Today'), ('Later');
INSERT INTO lesson_tasks (list_id, title)
SELECT id, 'Learn SQL' FROM lesson_lists WHERE name = 'Today';
~~~

PostgreSQL generates the IDs. Tasks can share a list and each task points to one existing list. The database fills in `false` when an insert leaves out `done`.

## Read across tables

A `JOIN` combines rows using a relationship. A `LEFT JOIN` keeps rows from the left table even if there is no match. Group by each list and count the matching task IDs:

~~~sql
SELECT l.name, COUNT(t.id) AS task_count
FROM lesson_lists AS l
LEFT JOIN lesson_tasks AS t ON t.list_id = l.id
GROUP BY l.id, l.name
ORDER BY l.id;
~~~

Expect `Today | 1` and `Later | 0`. The left join provides a row with null task columns for the empty list. `COUNT(t.id)` ignores that null, whereas `COUNT(*)` also counts the placeholder row.

## Change data safely

Use a `WHERE` clause to identify which rows an `UPDATE` or `DELETE` should affect. Run a `SELECT` with the same condition first to inspect the target set. A transaction groups operations so they can commit together or be discarded:

~~~sql
BEGIN;
UPDATE lesson_tasks SET done = true WHERE title = 'Learn SQL';
SELECT title, done FROM lesson_tasks;
ROLLBACK;
SELECT title, done FROM lesson_tasks;
~~~

The first query shows `true` and the second shows `false`. An application can keep SQL structure separate from user values by using parameters. In node-postgres, `db.query('SELECT id FROM lesson_tasks WHERE title = $1', [title])` passes the title as data.

A **migration** is a versioned schema change. Task Trail’s migration runner records which SQL files ran. Add a new migration when a shared schema needs to change so an existing database can advance in order.

**Check your understanding** · Use a left join and count a non-null task column to keep empty lists with a count of zero.

## Practice

Use the independent [SQL lab](lab.md) with PostgreSQL. Create lists and tasks, then group tasks by list. Try a transaction, update a task, and roll it back.

**Finish check** · The query reports two lists, including the empty one. A foreign key prevents an orphaned task. Rolling back preserves the original value.

**If you get stuck** · If an empty list is missing, try a LEFT JOIN and count a task column instead of counting every joined row.

## Further reading

- Start with the SQL language chapter, then read transactions. [PostgreSQL tutorial](https://www.postgresql.org/docs/17/tutorial.html)
- Study parameterized queries before writing SQL from a handler. [node-postgres queries](https://node-postgres.com/features/queries)

## Continue

[10 · Full-stack integration](../10-full-stack-integration/README.md), [12 · Authentication and application security](../12-authentication-and-application-security/README.md), [16 · Observability and maintenance](../16-observability-and-maintenance/README.md)

[All routes and modules](../../ROADMAP.md)
