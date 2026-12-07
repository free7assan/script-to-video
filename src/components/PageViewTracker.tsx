"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { useAuth } from "@/components/AuthProvider";

/**
 * Records one page_view per client-side route change for signed-in users.
 * Renders nothing. Skips the first render until auth resolves, so a signed-out
 * visitor never posts.
 */
export function PageViewTracker() {
  const pathname = usePathname();
  const { user, loading } = useAuth();
  const lastPath = useRef<string | null>(null);

  useEffect(() => {
    if (loading || !user || !pathname) return;
    if (lastPath.current === pathname) return;
    const previous = lastPath.current;
    lastPath.current = pathname;

    fetch("/api/events/page-view", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ path: pathname, referrer: previous }),
      keepalive: true,
    }).catch(() => {});
  }, [pathname, user, loading]);

  return null;
}
