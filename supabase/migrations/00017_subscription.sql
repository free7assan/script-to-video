-- Subscription system: Free and paid Pro, with managed cancellation.
-- Run after 00016_youcanpay.sql. Idempotent.

ALTER TABLE users ADD COLUMN IF NOT EXISTS plan TEXT NOT NULL DEFAULT 'free';
ALTER TABLE users ADD COLUMN IF NOT EXISTS plan_started_at TIMESTAMPTZ;
ALTER TABLE users ADD COLUMN IF NOT EXISTS plan_expires_at TIMESTAMPTZ;
ALTER TABLE users ADD COLUMN IF NOT EXISTS cancel_at_period_end BOOLEAN NOT NULL DEFAULT false;

-- Legacy rows used 'unlimited'; the product now sells exactly two plans.
UPDATE users SET plan = 'pro' WHERE plan = 'unlimited';

-- Only free and pro are valid from here on.
ALTER TABLE users DROP CONSTRAINT IF EXISTS users_plan_check;
ALTER TABLE users ADD CONSTRAINT users_plan_check CHECK (plan IN ('free', 'pro'));

CREATE INDEX IF NOT EXISTS idx_users_plan_expires ON users(plan_expires_at);

-- Expire lapsed Pro periods. Safe to call repeatedly.
CREATE OR REPLACE FUNCTION expire_lapsed_plans()
RETURNS INTEGER
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  affected INTEGER;
BEGIN
  UPDATE users
     SET plan = 'free', cancel_at_period_end = false
   WHERE plan = 'pro'
     AND plan_expires_at IS NOT NULL
     AND plan_expires_at < NOW();
  GET DIAGNOSTICS affected = ROW_COUNT;
  RETURN affected;
END;
$$;

NOTIFY pgrst, 'reload schema';
