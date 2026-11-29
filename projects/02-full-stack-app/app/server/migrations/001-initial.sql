CREATE TABLE tasks (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  title text NOT NULL CHECK (char_length(title) BETWEEN 1 AND 120),
  done boolean NOT NULL DEFAULT false
);

CREATE TABLE sessions (
  token_hash text PRIMARY KEY,
  expires_at timestamptz NOT NULL
);
