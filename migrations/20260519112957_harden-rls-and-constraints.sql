-- waitlist와 users 테이블 보강

------------------------------------------------------------
-- 1. waitlist: 과도하게 열린 SELECT 정책 제거
------------------------------------------------------------
DROP POLICY IF EXISTS waitlist_select_authenticated ON waitlist;

------------------------------------------------------------
-- 2. waitlist: 익명 INSERT 정책 강화
------------------------------------------------------------
DROP POLICY IF EXISTS waitlist_insert_anon ON waitlist;

-- 레이트 리밋은 엣지 함수나 CAPTCHA로 추가 보강하는 것이 다음 단계다.
CREATE POLICY waitlist_insert_anon
  ON waitlist
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    source IN ('landing')
    AND (referrer IS NULL OR char_length(referrer) <= 512)
    AND notes IS NULL
  );

------------------------------------------------------------
-- 3. waitlist: 이메일 정규화와 대소문자 무시 유니크 인덱스
------------------------------------------------------------
ALTER TABLE waitlist DROP CONSTRAINT IF EXISTS waitlist_email_key;
DROP INDEX IF EXISTS waitlist_email_lower_idx;

CREATE OR REPLACE FUNCTION public.waitlist_normalize_email()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  NEW.email := lower(trim(NEW.email));
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS waitlist_normalize_email_guard ON waitlist;
CREATE TRIGGER waitlist_normalize_email_guard
  BEFORE INSERT OR UPDATE ON waitlist
  FOR EACH ROW
  EXECUTE FUNCTION public.waitlist_normalize_email();

UPDATE waitlist SET email = lower(trim(email));

DELETE FROM waitlist
WHERE id IN (
  SELECT id
  FROM (
    SELECT
      id,
      row_number() OVER (
        PARTITION BY email
        ORDER BY created_at ASC, id ASC
      ) AS rn
    FROM waitlist
  ) ranked
  WHERE rn > 1
);

CREATE UNIQUE INDEX waitlist_email_lower_idx ON waitlist (lower(email));

------------------------------------------------------------
-- 4. waitlist: 길이와 형식 제약
------------------------------------------------------------
ALTER TABLE waitlist DROP CONSTRAINT IF EXISTS waitlist_email_format_chk;
ALTER TABLE waitlist DROP CONSTRAINT IF EXISTS waitlist_source_len_chk;
ALTER TABLE waitlist DROP CONSTRAINT IF EXISTS waitlist_referrer_len_chk;
ALTER TABLE waitlist DROP CONSTRAINT IF EXISTS waitlist_notes_len_chk;

ALTER TABLE waitlist
  ADD CONSTRAINT waitlist_email_format_chk
    CHECK (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$' AND char_length(email) <= 320) NOT VALID,
  ADD CONSTRAINT waitlist_source_len_chk
    CHECK (char_length(source) <= 64) NOT VALID,
  ADD CONSTRAINT waitlist_referrer_len_chk
    CHECK (referrer IS NULL OR char_length(referrer) <= 512) NOT VALID,
  ADD CONSTRAINT waitlist_notes_len_chk
    CHECK (notes IS NULL OR char_length(notes) <= 1000) NOT VALID;

ALTER TABLE waitlist VALIDATE CONSTRAINT waitlist_email_format_chk;
ALTER TABLE waitlist VALIDATE CONSTRAINT waitlist_source_len_chk;
ALTER TABLE waitlist VALIDATE CONSTRAINT waitlist_referrer_len_chk;
ALTER TABLE waitlist VALIDATE CONSTRAINT waitlist_notes_len_chk;

------------------------------------------------------------
-- 5. users: 본인 행만 SELECT 가능하도록 제한
------------------------------------------------------------
DROP POLICY IF EXISTS users_select_authenticated ON users;
DROP POLICY IF EXISTS users_select_own ON users;

CREATE POLICY users_select_own
  ON users FOR SELECT
  TO authenticated
  USING (id = auth.uid());

------------------------------------------------------------
-- 6. users: 신뢰 필드(email, provider) 클라이언트 변조 방지
------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.users_protect_trusted_fields()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, auth
AS $$
DECLARE
  v_auth_email text;
  v_auth_provider text;
BEGIN
  IF TG_OP = 'INSERT' THEN
    SELECT
      email,
      raw_app_meta_data->>'provider'
    INTO v_auth_email, v_auth_provider
    FROM auth.users
    WHERE id = NEW.id;

    IF v_auth_provider IS NULL THEN
      SELECT provider
      INTO v_auth_provider
      FROM auth.identities
      WHERE user_id = NEW.id
      ORDER BY created_at ASC
      LIMIT 1;
    END IF;

    IF v_auth_email IS NOT NULL THEN
      NEW.email := v_auth_email;
    END IF;

    IF v_auth_provider IS NOT NULL THEN
      NEW.provider := v_auth_provider;
    END IF;
  ELSIF TG_OP = 'UPDATE' THEN
    NEW.email := OLD.email;
    NEW.provider := OLD.provider;
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS users_trusted_fields_guard ON users;
CREATE TRIGGER users_trusted_fields_guard
  BEFORE INSERT OR UPDATE ON users
  FOR EACH ROW
  EXECUTE FUNCTION public.users_protect_trusted_fields();

------------------------------------------------------------
-- 7. users: UPDATE 때마다 updated_at 갱신
------------------------------------------------------------
DROP TRIGGER IF EXISTS users_set_updated_at ON users;
CREATE TRIGGER users_set_updated_at
  BEFORE UPDATE ON users
  FOR EACH ROW
  EXECUTE FUNCTION system.update_updated_at();
