-- YouCanPay monthly Pro subscription.
-- Replaces the one-time charge model: Pro now has a billing period that
-- must be renewed, and lapses back to free when it expires.

ALTER TABLE users ADD COLUMN IF NOT EXISTS plan TEXT NOT NULL DEFAULT 'free';
ALTER TABLE users ADD COLUMN IF NOT EXISTS plan_expires_at TIMESTAMPTZ;
ALTER TABLE users ADD COLUMN IF NOT EXISTS plan_started_at TIMESTAMPTZ;

CREATE TABLE IF NOT EXISTS payments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  order_id TEXT NOT NULL UNIQUE,
  plan TEXT NOT NULL DEFAULT 'pro',
  amount INTEGER NOT NULL,
  currency TEXT NOT NULL DEFAULT 'MAD',
  status TEXT NOT NULL DEFAULT 'pending'
    CHECK (status IN ('pending', 'paid', 'failed', 'refunded')),
  provider TEXT NOT NULL DEFAULT 'youcanpay',
  transaction_id TEXT,
  sandbox BOOLEAN NOT NULL DEFAULT false,
  -- Subscription bookkeeping
  period_start TIMESTAMPTZ,
  period_end TIMESTAMPTZ,
  renewal BOOLEAN NOT NULL DEFAULT false,
  metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  paid_at TIMESTAMPTZ
);

-- Older installs may already have the table without the subscription columns.
ALTER TABLE payments ADD COLUMN IF NOT EXISTS period_start TIMESTAMPTZ;
ALTER TABLE payments ADD COLUMN IF NOT EXISTS period_end TIMESTAMPTZ;
ALTER TABLE payments ADD COLUMN IF NOT EXISTS renewal BOOLEAN NOT NULL DEFAULT false;

CREATE INDEX IF NOT EXISTS idx_payments_user_id ON payments(user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_payments_status ON payments(status);
CREATE INDEX IF NOT EXISTS idx_users_plan_expires ON users(plan_expires_at);

ALTER TABLE payments ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can read own payments" ON payments;
CREATE POLICY "Users can read own payments" ON payments
  FOR SELECT
  USING (auth.uid() = user_id);

-- Expire lapsed subscriptions. Called on read (getUserPlan) and by the
-- daily cron endpoint, so a missed cron never leaves a user on a stale plan.
CREATE OR REPLACE FUNCTION expire_lapsed_plans()
RETURNS INTEGER
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  affected INTEGER;
BEGIN
  UPDATE users
     SET plan = 'free'
   WHERE plan IN ('pro', 'unlimited')
     AND plan_expires_at IS NOT NULL
     AND plan_expires_at < NOW();
  GET DIAGNOSTICS affected = ROW_COUNT;
  RETURN affected;
END;
$$;

NOTIFY pgrst, 'reload schema';
