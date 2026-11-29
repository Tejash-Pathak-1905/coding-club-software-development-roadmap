# PostgreSQL lab

Install [PostgreSQL 17](https://www.postgresql.org/download/) and open a terminal with `psql`. Use a fresh practice database. Replace `postgres` with your local PostgreSQL administrator if it has another name. On Windows you can use the installed SQL Shell or add PostgreSQL's `bin` folder to PATH.

```text
createdb -U postgres roadmap_sql
psql -U postgres -d roadmap_sql -v ON_ERROR_STOP=1 -f lab.sql
psql -U postgres -d roadmap_sql
```

The seed script is for a fresh database. It creates one list with two tasks and another with zero. Run the following in `psql`.

```sql
SELECT l.name, COUNT(t.id) AS task_count
FROM lists AS l
LEFT JOIN practice_tasks AS t ON t.list_id = l.id
GROUP BY l.id, l.name
ORDER BY l.id;

BEGIN;
UPDATE practice_tasks SET done = TRUE WHERE id = 2;
SELECT id, done FROM practice_tasks ORDER BY id;
ROLLBACK;
SELECT id, done FROM practice_tasks ORDER BY id;
```

Expect `Web basics | 2` and `Later | 0`. Task 2 should be false again after the rollback. Try adding a task with a nonexistent list ID and read the constraint error. As a stretch, add a column that counts completed tasks per list. Enter `\q` to leave `psql`.

[Back to databases](README.md)
