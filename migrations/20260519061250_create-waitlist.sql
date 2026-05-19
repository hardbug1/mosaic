-- Waitlist for Mosaic — captures emails from the landing page CTA
CREATE TABLE waitlist (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email       text NOT NULL UNIQUE,
  source      text NOT NULL DEFAULT 'landing',
  referrer    text,
  notes       text,
  created_at  timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX waitlist_created_at_idx ON waitlist (created_at DESC);

ALTER TABLE waitlist ENABLE ROW LEVEL SECURITY;

-- Anonymous visitors may insert their own email (signup form)
CREATE POLICY waitlist_insert_anon
  ON waitlist
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- Only authenticated users may read the waitlist (admin dashboard)
CREATE POLICY waitlist_select_authenticated
  ON waitlist
  FOR SELECT
  TO authenticated
  USING (true);
