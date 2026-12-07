"use client";

import Link from "next/link";
import { useAuth } from "@/components/AuthProvider";

/**
 * Primary landing CTA. Signed-out visitors are sent to pricing; signed-in users
 * get a direct route into the app instead of a second signup page.
 */
export function GetStartedCta() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <span className="lk-btn lk-btn-pending" aria-hidden>
        Get started
      </span>
    );
  }

  if (user) {
    return (
      <Link href="/dashboard" className="lk-btn">
        Dashboard
      </Link>
    );
  }

  return (
    <Link href="/#pricing" className="lk-btn">
      Get started
    </Link>
  );
}
