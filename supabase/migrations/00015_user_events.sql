-- Admin-only user activity log. Written server-side with the service role.
CREATE TABLE IF NOT EXISTS user_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  event_name TEXT NOT NULL,
  properties JSONB NOT NULL DEFAULT '{}'::jsonb,
  path TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_user_events_created_at ON user_events(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_user_events_user_created ON user_events(user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_user_events_name_created ON user_events(event_name, created_at DESC);

-- RLS on with no policies: only the service role (which bypasses RLS) can read/write.
ALTER TABLE user_events ENABLE ROW LEVEL SECURITY;
