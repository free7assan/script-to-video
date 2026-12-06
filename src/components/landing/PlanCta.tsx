"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useAuth } from "@/components/AuthProvider";
import { PLANS, type PlanId } from "@/lib/plans";

const RANK: Record<PlanId, number> = { free: 0, starter: 1, pro: 2 };

interface Props {
  plan: PlanId;
  /** Signed-out destination, e.g. /signup?plan=starter */
  signupHref: string;
}

/**
 * Plan card CTA. Signed out: the plan's signup link. Signed in: "Current plan"
 * on the active card, "Upgrade" for a higher plan, "Downgrade" for a lower one.
 */
export function PlanCta({ plan, signupHref }: Props) {
  const { user, loading } = useAuth();
  const [current, setCurrent] = useState<PlanId | null>(null);

  useEffect(() => {
    if (!user) {
      setCurrent(null);
      return;
    }
    let cancelled = false;
    fetch("/api/subscription")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (!cancelled && d?.subscription?.plan) setCurrent(d.subscription.plan as PlanId);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [user]);

  const startLabel = `Start with ${PLANS[plan].name}`;

  if (loading || (user && current === null)) {
    return (
      <span className="lk-btn lk-btn-pending" aria-hidden>
        {startLabel}
      </span>
    );
  }

  if (!user) {
    return (
      <Link href={signupHref} className="lk-btn">
        {startLabel}
      </Link>
    );
  }

  if (current === plan) {
    return (
      <span className="lk-btn lk-btn-current" aria-current="true">
        Current plan
      </span>
    );
  }

  const direction = RANK[plan] > RANK[current!] ? "Upgrade" : "Downgrade";
  return (
    <Link href={`/pricing/pro?plan=${plan}`} className="lk-btn">
      {direction} to {PLANS[plan].name}
    </Link>
  );
}
