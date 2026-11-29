CREATE TABLE lists (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name text NOT NULL
);

CREATE TABLE practice_tasks (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  list_id integer NOT NULL REFERENCES lists(id),
  title text NOT NULL,
  done boolean NOT NULL DEFAULT false
);

INSERT INTO lists (name) VALUES ('Web basics'), ('Later');
INSERT INTO practice_tasks (list_id, title, done)
VALUES (1, 'Make a semantic form', true), (1, 'Try keyboard navigation', false);
