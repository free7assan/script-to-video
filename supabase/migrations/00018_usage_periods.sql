-- Monthly usage periods.
--
-- Plan limits are "per month", so usage has to be counted from the start of
-- the current period rather than over the account's whole lifetime.
-- `usage_period_start` is stamped when the account is created and moved
-- forward on every renewal (see activatePaidPeriod / the subscriptions cron).

alter table public.users
  add column if not exists usage_period_start timestamptz not null default now();

-- Backfill: existing accounts start their current period now, so nobody is
-- retroactively blocked by rows created before this migration.
update public.users
   set usage_period_start = now()
 where usage_period_start is null;

create index if not exists users_usage_period_start_idx
  on public.users (usage_period_start);
