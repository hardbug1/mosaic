-- public.users — application profile mirror for auth.users
-- Populated by app code after sign-in via insforge.database.from('users').upsert(...)
CREATE TABLE users (
  id          uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email       text NOT NULL,
  name        text,
  avatar_url  text,
  provider    text,                              -- 'google', 'github', 'email', etc.
  created_at  timestamptz NOT NULL DEFAULT now(),
  updated_at  timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX users_email_idx ON users (email);

ALTER TABLE users ENABLE ROW LEVEL SECURITY;

-- Anyone signed in can read public profile data
CREATE POLICY users_select_authenticated
  ON users FOR SELECT
  TO authenticated
  USING (true);

-- A user can insert only their own profile row (first-time sign-in)
CREATE POLICY users_insert_own
  ON users FOR INSERT
  TO authenticated
  WITH CHECK (id = auth.uid());

-- A user can update only their own profile row
CREATE POLICY users_update_own
  ON users FOR UPDATE
  TO authenticated
  USING (id = auth.uid())
  WITH CHECK (id = auth.uid());
